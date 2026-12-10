# FASE 1.5 — PRIMERA PRUEBA FUNCIONAL DEL MODELO NUTRICIONAL

> **Estado:** informe breve de preparación. **No se ha ejecutado SQL. No se ha instalado nada. No se ha tocado Supabase ni el código funcional.**  
> Referencia: `DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql`, revisión 1.3, sin modificaciones.

---

## 1. Herramientas disponibles

Comprobación local de solo lectura:

| Herramienta | Disponible | Uso previsto |
|---|---|---|
| `psql`, `postgres`, `initdb`, `pg_ctl`, `createdb`, `pg_isready` | **No** | Bloqueante para la prueba. |
| `docker`, `podman` | **No** | No se instalará: no aporta ventaja necesaria. |
| `wsl` | **Sí**, pero sin distribución instalada (`wsl -l -q` solo muestra ayuda) | Alternativa secundaria. |
| `winget`, `choco` | **Sí** | Gestores disponibles, **no utilizados**. |
| `python` | **Sí** | Solo para inspección local; no sustituye PostgreSQL. |
| `node`, `npm` | **No** | No hace falta para esta prueba. |
| `git` | **No** en PATH | No se harán commits. |

**Conclusión:** no existe ninguna herramienta PostgreSQL usable. La vía más sencilla es instalar **PostgreSQL 17 nativo en Windows** (instalador EDB o gestor de paquetes), sin Docker. WSL sería la alternativa si se prefiere.

---

## 2. Tablas que se van a probar

No se validan las 37 tablas. Subconjunto mínimo:

| Bloque | Tablas | Origen |
|---|---|---|
| Perfiles | `auth.users`, `public.perfiles` | `supabase/esquema.sql` (ya existen; no las crea el SQL 1.3). |
| Fuentes y diccionarios | `fuentes_datos`, `unidades`, `nutrientes` | SQL 1.3. Semilla indispensable. |
| Catálogo de alimentos | `alimentos`, `alimento_versiones` | SQL 1.3. |
| Alimentos personales | `alimentos` con `usuario_id = auth.uid()`, `visibilidad='privada'` | Misma tabla; no se crea otra. |
| Recetas | `recetas`, `receta_versiones`, `receta_ingredientes` | SQL 1.3. |
| Diario | `diario_momentos`, `diario_entradas`, `diario_entrada_nutrientes` | SQL 1.3. |
| Objetivos | `perfil_nutricional_versiones`, `objetivos_nutricionales` | SQL 1.3. `metas_micros` y `mediciones` quedan fuera salvo que haga falta `peso_referencia_id`. |

Dependencias detectadas:

```text
auth.users ──> perfiles                         (trigger nuevo_perfil)
fuentes_datos ──> alimentos
fuentes_datos ──> recetas
fuentes_datos ──> perfil_nutricional_versiones
unidades, nutrientes ──> alimento_nutrientes / receta_ingredientes
alimentos ──(trigger alimentos_snapshot_version)──> alimento_versiones
alimentos + alimento_versiones ──> diario_entradas
diario_momentos ──> diario_entradas
diario_entradas ──> diario_entrada_nutrientes
perfil_nutricional_versiones ──> objetivos_nutricionales
```

Puntos de semilla previos, porque RLS los restringe:

- `unidades`, `nutrientes`, `diario_momentos` globales y `fuentes_datos` globales: los inserta el rol administrador de la base de pruebas.
- Un alimento global (`usuario_id IS NULL`, `visibilidad='global'`) también lo inserta el administrador.
- Cada usuario ficticio crea su propia fuente `usuario:<uuid>`.
- `diario_entradas` con `tipo_entrada='alimento'` exige `alimento_version`; el trigger `alimentos_snapshot_version` genera la versión 1 al insertar el alimento.

---

## 3. Qué hace falta para ejecutar la prueba

1. **Autorización expresa** para instalar PostgreSQL 17 en local. Sin Docker.
2. Crear una base aislada, por ejemplo `dantal_fase1_test`.
3. Crear el shim mínimo que el SQL 1.3 necesita fuera de Supabase: esquema `auth`, tabla `auth.users`, función `auth.uid()` y roles `anon` / `authenticated` / `service_role`.
4. Crear el esquema base desde `supabase/esquema.sql` y aplicar el SQL 1.3 sin modificarlo, con `ON_ERROR_STOP=1`.
5. Sembrar dos usuarios ficticios A y B con sus perfiles, un par de unidades/nutrientes/momentos globales y un alimento global.
6. Un script de prueba pequeño, que se crearía solo tras la autorización, dejando `SQL_PROPUESTO_FASE_1.sql` intacto.
7. **No se usará Supabase de producción** bajo ningún concepto.

No se instalará Node, Docker ni dependencias adicionales para esta prueba.

---

## 4. Operaciones que se comprobarán

| # | Operación | Usuario | Resultado esperado |
|---:|---|---|---|
| 1 | Crear alimento personal | A | INSERT permitido con `usuario_id=A`, `visibilidad='privada'` y fuente `usuario:A`. Trigger crea `alimento_versiones` v1. |
| 2 | Crear alimento global | Admin de prueba | INSERT permitido con `usuario_id=NULL`, `visibilidad='global'`. |
| 3 | Consultar catálogo global | B | Ve el alimento global; **no ve** el alimento privado de A. |
| 4 | Crear receta privada | A | INSERT permitido con `usuario_id=A`, `visibilidad='privada'`. |
| 5 | Añadir ingredientes | A | INSERT en `receta_ingredientes` apuntando al alimento global y a un alimento propio. |
| 6 | Registrar comida en el diario | A | INSERT en `diario_entradas` con momento global, fuente propia, `alimento_version=1` y `macros_snapshot`. Se verifica el hijo `diario_entrada_nutrientes`. |
| 7 | Consultar objetivos | A | INSERT/SELECT de `perfil_nutricional_versiones` y `objetivos_nutricionales` propios. |
| 8 | Aislamiento entre usuarios | B | `SELECT` sobre alimentos, recetas, diario y objetivos de A devuelve 0 filas; intento de INSERT con `usuario_id=A` falla por RLS. |

Si alguna falla, se anota el error real de PostgreSQL y se propone la corrección mínima antes de tocar cualquier archivo SQL.

---

## 5. Problemas detectados en el modelo (revisión estática)

No se han ejecutado; son riesgos visibles en el SQL 1.3 que la prueba debe confirmar.

| ID | Problema | Evidencia | Corrección propuesta (para después) |
|---|---|---|---|
| **P1** | `diario_entradas` no valida que `alimento_id` / `receta_id` sean visibles para el usuario. | Policy `diario: insertar` solo exige `auth.uid()=usuario_id` (línea 1730). La FK no aplica RLS sobre la tabla referenciada. Un usuario podría referenciar el UUID de un alimento privado ajeno. | Ampliar `WITH CHECK`: si `alimento_id IS NOT NULL` entonces `public.alimento_visible(alimento_id)`; si `receta_id IS NOT NULL` entonces `public.receta_visible(receta_id)`. |
| **P2** | `receta_ingredientes` no valida visibilidad del alimento referenciado. | Policy `ingredientes receta: dueño` solo exige `public.receta_propia(receta_id)` (líneas 1696-1697). | Añadir a `WITH CHECK`: `alimento_id IS NULL OR public.alimento_visible(alimento_id)`. |
| **P3** | `fuente_id` no se valida como propio/global en varias tablas escritas por el usuario. |Las políticas de `alimentos`, `recetas`, `diario_entradas`, `perfil_nutricional_versiones` y `receta_ingredientes` comprueban propiedad de la fila, pero no la fuente. La FK tampoco aplica RLS. | Añadir validación `EXISTS (SELECT 1 FROM fuentes_datos f WHERE f.id=fuente_id AND (f.usuario_id IS NULL OR f.usuario_id=auth.uid()))` mediante trigger o `WITH CHECK`. |
| **P4** | Crear alimentos o recetas globales solo es posible como administrador. | `alimentos propios: insertar` y `recetas propias: insertar` exigen `usuario_id=auth.uid()` y visibilidad no global; la ruta global pasa por la policy `admin`. | No es necesariamente un defecto: se decidirá si se mantiene o se añade un flujo de propuesta/revisión. Para esta prueba se resuelve sembrando el global como admin. |
| **P5** | `diario_entradas.tipo_entrada='alimento'` depende de `alimento_versiones`. | `diario_version_ck` y la FK `(alimento_id, alimento_version)` (líneas 638-641) + trigger de archivado (línea 1382). | No es un defecto, pero la prueba debe insertar el alimento antes que la comida y usar `alimento_version=1`. |

Estas correcciones **no se aplicarán ahora**. El SQL 1.3 permanece como referencia intacta.

---

## 6. Autorización necesaria para continuar

Necesito una respuesta explícita con estos puntos:

1. **Instalar PostgreSQL 17 local** con el instalador nativo de Windows (recomendado) o WSL + `postgresql-17`. Sin Docker.
2. Crear la base aislada `dantal_fase1_test` y ejecutar en ella el shim de `auth`, `supabase/esquema.sql` y `SQL_PROPUESTO_FASE_1.sql`.
3. Crear un script de prueba con dos usuarios ficticios y ejecutar las 8 operaciones de §4.
4. Confirmar que **no** debe conectarse a Supabase de producción.

Con esa autorización, el siguiente paso es la prueba real y un informe de resultados corto con los fallos concretos. Sin ella, me detengo aquí.

**No se ha iniciado la Fase 2. No se han hecho commits. No se ha modificado código, Supabase ni la revisión 1.3 del SQL.**
