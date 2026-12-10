# FASE 1.7 — CORRECCIÓN DE FALLOS DE SEGURIDAD P1, P2 Y P3b

> **Estado:** corregido y verificado en PostgreSQL 17 local sobre la base `dantal_pruebas`.  
> **No se ha conectado a Supabase. No se han modificado datos de producción, código funcional, políticas de producción ni la revisión 1.3 del SQL. No se ha iniciado la Fase 2. No se han hecho commits.**  
> Informe de partida: `DOCUMENTACION/FASE_1_6_RESULTADO_PRUEBA_FUNCIONAL.md`.  
> Parche aplicado: `DOCUMENTACION/SQL_PROPUESTO_FASE_1_7.sql` (copia de trabajo independiente).  
> Veredicto: **P1, P2 y P3b corregidos; P3a sigue funcionando; operaciones legítimas preservadas. Criterio de éxito cumplido en local.**

---

## 1. Copia de seguridad previa

Antes de tocar la base se creó:

| Archivo | Tamaño | Verificación |
|---|---:|---|
| `.tmp/fase1-7/backup_antes_fase1_7.dump` | 302.659 bytes | `pg_restore -l` correcto (785 entradas) |

Tras las correcciones y las pruebas se creó también:

| Archivo | Tamaño |
|---|---:|
| `.tmp/fase1-7/backup_despues_fase1_7.dump` | 304.313 bytes |

---

## 2. Análisis de causas

### 2.1 P1 — `diario_entradas` acepta alimentos privados ajenos

| Elemento | Detalle |
|---|---|
| Tabla afectada | `public.diario_entradas` |
| Campos | `alimento_id`, `receta_id`, `suplemento_id` |
| Policy existente | `diario: insertar` → `with check (auth.uid() = usuario_id)`. `diario: editar` → `using/with check (auth.uid() = usuario_id)`. |
| FK existentes | `alimento_id → alimentos(id)`, `receta_id → recetas(id)`, `suplemento_id → suplementos(alimento_id)`, todas `NO ACTION DEFERRABLE`; además `(alimento_id, alimento_version) → alimento_versiones(alimento_id, version)`. |
| Triggers existentes | `diario_tipo_entrada` (`verificar_tipo_entrada()`), `diario_snapshot` (`proteger_snapshot()`), `upd_diario_entradas`, `ver_diario_entradas`. Ninguno comprueba visibilidad. |
| Funciones que intervienen | `auth.uid()` solo para propiedad de la fila. Existían `public.alimento_visible()` y `public.receta_visible()`, pero **no se usaban en estas policies**. |
| Motivo exacto | El INSERT superaba `WITH CHECK` porque `auth.uid()=usuario_id` era cierto para A. La FK solo comprobaba que el UUID existiera en `alimentos`, sin aplicar RLS sobre esa tabla. El trigger de tipo solo verificaba coherencia `tipo_entrada`/suplemento. Por tanto A podía referenciar el alimento privado de B. |

### 2.2 P2 — `receta_ingredientes` acepta alimentos privados ajenos

| Elemento | Detalle |
|---|---|
| Tabla afectada | `public.receta_ingredientes` |
| Campos | `alimento_id` (y `fuente_id`, sin validar) |
| Policy existente | `ingredientes receta: dueño` → `using/with check (public.receta_propia(receta_id))`. `ingredientes receta: lectura` → `receta_visible(receta_id)`. |
| FK existentes | `receta_id → recetas(id) ON DELETE CASCADE`, `alimento_id → alimentos(id) ON DELETE CASCADE`, `fuente_id → fuentes_datos(id) NO ACTION DEFERRABLE`. |
| Triggers existentes | Ninguno en esta tabla. |
| Funciones que intervienen | `public.receta_propia()`, `public.receta_visible()` y `public.alimento_visible()`. Esta última no se usaba aquí. |
| Motivo exacto | `WITH CHECK` solo exigía que la receta fuera propia. La FK confirmaba existencia del alimento, no su visibilidad. Un UPDATE tampoco estaba restringido por el alimento. A podía añadir el alimento privado de B a su propia receta. |

### 2.3 P3b — `diario_entradas` acepta fuentes privadas ajenas

| Elemento | Detalle |
|---|---|
| Tabla afectada | `public.diario_entradas` |
| Campo | `fuente_id` (NOT NULL) |
| Policy existente | `diario: insertar` / `diario: editar` solo comprobaban `auth.uid()=usuario_id`. No existía ninguna comprobación de fuente. |
| FK existente | `fuente_id → fuentes_datos(id) NO ACTION DEFERRABLE`. |
| Triggers existentes | Ninguno validaba `fuente_id`. |
| Funciones que intervienen | `fuentes: lectura` (`usuario_id is null and activo or usuario_id=auth.uid()`) protegía la lectura directa, pero **no existía `fuente_visible()`** para políticas de escritura. |
| Motivo exacto | RLS de `fuentes_datos` no se aplica desde una FK. La policy de inserción de diario no miraba `fuente_id`, así que A pudo usar la fuente privada de B aunque no pudiera leerla directamente (P3a sí pasaba). |

> Nota: las FK de PostgreSQL garantizan **existencia**, no **autorización**. Reforzarlas no sustituye a las policies RLS; por eso la corrección se hizo en las policies con funciones auxiliares explícitas.

---

## 3. Corrección aplicada

### 3.1 Estrategia

- Se reforzaron las **policies RLS de INSERT y UPDATE** de las tres tablas implicadas.
- Se reutilizaron los helpers existentes `public.alimento_visible()` y `public.receta_visible()`.
- Se creó un helper nuevo `public.fuente_visible()` con el mismo patrón que los anteriores.
- **No se añadieron triggers**: las comprobaciones de autorización pertenecen a RLS; los triggers actuales de `diario_entradas` son de integridad/snapshot y no deben duplicar las policies. Añadir un trigger también afectaría a roles con `BYPASSRLS` como `service_role`, alterando el comportamiento previo.
- **No se tocaron FK, tablas, roles ni permisos administrativos.**

### 3.2 Seguridad de las funciones

`public.fuente_visible(uuid)`:

- `SECURITY DEFINER` solo para evitar recursión RLS al consultar `fuentes_datos` desde una policy.
- `search_path = public, auth, pg_temp` fijado.
- Devuelve **solo un booleano**; no filtra ni expone filas.
- Comprueba explícitamente: fuente global activa **o** `f.usuario_id = auth.uid()` con `auth.uid() IS NOT NULL`.
- **No acepta `usuario_id` del cliente**; la identidad sale únicamente de `auth.uid()`.
- **No incluye `es_admin()`**: no se añade ningún permiso administrativo nuevo. Las policies de administrador ya existentes permanecen intactas.
- Se hizo `REVOKE ALL ... FROM PUBLIC` y `GRANT EXECUTE` solo a `authenticated` y `service_role`, igual que los helpers ya presentes.

Las policies reforzadas exigen además `auth.uid() IS NOT NULL`, de modo que una sesión sin usuario autenticado no puede escribir aunque conozca IDs globales válidos.

### 3.3 Comportamiento sin autenticación

| Situación | Comportamiento |
|---|---|
| `auth.uid()` es NULL | `auth.uid() IS NOT NULL` falla → INSERT/UPDATE rechazados con SQLSTATE `42501`. |
| `alimento_visible()` con UID NULL | Puede devolver cierto para alimentos globales/compartidos, pero la policy sigue fallando por la comprobación de identidad y por `auth.uid()=usuario_id`. |
| `fuente_visible()` con UID NULL | Solo devolvería cierto para fuentes globales activas; nuevamente la policy falla por identidad/propiedad. |
| Rol `anon` | No tiene policies de escritura en estas tablas; queda sin acceso. |
| `service_role` | Mantiene `BYPASSRLS` como en Supabase; las policies RLS no se le aplican. Ver limitaciones. |

---

## 4. Objetos SQL modificados en la base local

| Tipo | Objeto | Acción |
|---|---|---|
| Función | `public.fuente_visible(uuid)` | Creada (SECURITY DEFINER, search_path fijo) |
| ACL | `public.fuente_visible(uuid)` | `REVOKE ALL FROM PUBLIC`; `GRANT EXECUTE TO authenticated, service_role` |
| Comment | `public.fuente_visible(uuid)` | Añadido |
| Policy | `diario: insertar` (`public.diario_entradas`) | Eliminada y recreada con visibilidad de alimento/receta/suplemento + fuente |
| Policy | `diario: editar` (`public.diario_entradas`) | Eliminada y recreada con las mismas comprobaciones en `WITH CHECK` |
| Policy | `ingredientes receta: dueño` (`public.receta_ingredientes`) | Eliminada y recreada con propiedad de receta + visibilidad de alimento + fuente |

**No se modificaron**: tablas, columnas, FK, triggers, roles, `auth.uid()`, políticas de administrador, políticas de lectura ni el SQL 1.3.

---

## 5. Pruebas ejecutadas y resultado individual

Ejecución real con `psql -X -v ON_ERROR_STOP=1 -U postgres -d dantal_pruebas`.  
Logs: `.tmp/fase1-7/01_correcciones.log`, `.tmp/fase1-7/02_tests.log` y sus `.console.log`. **0 errores SQL** en ambos.

| ID | Prueba | Esperado | Observado | Resultado |
|---|---|---|---|---|
| SETUP | Crear recetas de A/B y entrada válida de A para UPDATE | Permitido | `OK SETUP` | SUPERADA |
| T1.1 | A registra alimento **global** con fuente **global** | Permitido | `OK T1.1` | SUPERADA |
| T1.2 | A registra su **alimento personal** con su **fuente personal** | Permitido | `OK T1.2` | SUPERADA |
| T1.3 | A intenta registrar alimento privado de B | Rechazado | `OK T1.3 bloqueado por RLS` (`42501`) | SUPERADA |
| T1.4 | A registra su alimento con fuente global | Permitido | `OK T1.4` | SUPERADA |
| T1.5 | A intenta usar fuente privada de B | Rechazado | `OK T1.5 bloqueado por RLS` (`42501`) | SUPERADA |
| T1.6 | A intenta alimento de B + fuente de B | Rechazado | `OK T1.6 bloqueado por RLS` (`42501`) | SUPERADA |
| T1.7 | A intenta diario con receta privada de B | Rechazado | `OK T1.7 bloqueado por RLS` (`42501`) | SUPERADA |
| T2.1 | A añade alimento global a su receta | Permitido | `OK T2.1` | SUPERADA |
| T2.2 | A añade su alimento personal a su receta | Permitido | `OK T2.2` | SUPERADA |
| T2.3 | A intenta añadir alimento privado de B | Rechazado | `OK T2.3 bloqueado por RLS` (`42501`) | SUPERADA |
| T2.4 | A intenta añadir ingrediente a receta de B | Rechazado | `OK T2.4 bloqueado por RLS` (`42501`) | SUPERADA |
| T3.1 | B intenta diario con alimento privado de A | Rechazado | `OK T3.1 bloqueado por RLS` (`42501`) | SUPERADA |
| T3.2 | B intenta usar fuente privada de A | Rechazado | `OK T3.2 bloqueado por RLS` (`42501`) | SUPERADA |
| T3.3 | B intenta añadir alimento de A a su receta | Rechazado | `OK T3.3 bloqueado por RLS` (`42501`) | SUPERADA |
| T3.4 | B intenta leer directamente fuente privada de A | 0 filas | `OK T3.4` | SUPERADA |
| T4 | **P3a**: A intenta leer directamente fuente privada de B | 0 filas | `OK T4 (P3a sigue funcionando)` | SUPERADA |
| T5.1 | A intenta `UPDATE` de alimento válido → alimento de B | Rechazado | `OK T5.1 bloqueado por RLS` (`42501`) | SUPERADA |
| T5.2 | A intenta `UPDATE` de fuente válida → fuente de B | Rechazado | `OK T5.2 bloqueado por RLS` (`42501`) | SUPERADA |
| T5.3 | A intenta `UPDATE` de ingrediente válido → alimento de B | Rechazado | `OK T5.3 bloqueado por RLS` (`42501`) | SUPERADA |
| T5.4 | A actualiza legítimamente `cantidad` de su entrada | Permitido | `OK T5.4`, referencias intactas | SUPERADA |
| T6 | Sin `auth.uid()`, intento de inserción aparentemente válida | Rechazado | `OK T6 bloqueado: auth.uid() es NULL` | SUPERADA |

Verificación final de estado:

```text
entradas_legitimas_presentes       = 4
entradas_ilegitimas_presentes      = 0
ingredientes_legitimos_presentes   = 2
ingredientes_ilegitimos_presentes  = 0
```

**Resultado: 22/22 pruebas superadas, 0 fallidas.**

---

## 6. Posibles efectos secundarios

1. **Las policies `USING` de `ingredientes receta: dueño` se han hecho más estrictas**, pero la policy separada `ingredientes receta: lectura` sigue permitiendo SELECT sobre recetas visibles. Por eso las filas inválidas creadas antes del parche siguen sendo legibles por A. No se han borrado para conservar la evidencia de Fase 1.6.
2. **No se han purgado las filas inválidas históricas** de Fase 1.6:
   - `diario_entradas` `61000000-…0001` (P1).
   - `diario_entradas` `62000000-…0001` (P3b).
   - `receta_ingredientes` de la receta `30000000-…0001` que referencia el alimento privado de B (P2).
   Siguen en la base de pruebas; el parche es **prospectivo**, no retroactivo. Su eliminación requeriría autorización expresa.
3. **`alimento_visible()` sigue considerando visibles los alimentos `compartida` activos**, no solo globales y propios. Esto era así en 1.3 y se mantiene: un alimento que el usuario puede consultar puede usarse como referencia. Si se interpreta que solo deben permitirse globales y propios, hará falta un helper más estricto.
4. **Las policies de administrador no se han tocado**. Un admin con `es_admin()` conserva sus rutas de inserción/edición anteriores. No se añadió ningún permiso nuevo.
5. **No se han modificado las policies de lectura de `diario_entradas`** para no ocultar snapshots históricos cuando un alimento o fuente global se dé de baja. El acceso a los datos privados en sí sigue bloqueado por RLS en `alimentos` y `fuentes_datos`.

---

## 7. Limitaciones pendientes

- `service_role` conserva `BYPASSRLS`; las policies RLS no se aplican a ese rol, igual que en Supabase. Si se exigiera que ni siquiera `service_role` pudiera crear referencias inválidas, haría falta un trigger adicional; no se añadió para no alterar el comportamiento administrativo previo.
- El parche cubre solo `diario_entradas` y `receta_ingredientes`. Existen otras tablas con `fuente_id` (por ejemplo `alimentos`, `recetas`, `perfil_nutricional_versiones`) que no han sido auditadas con esta batería. Queda pendiente una revisión ampliada.
- No se ha validado el parche sobre PostgREST/JWT reales: `auth.uid()` sigue siendo el shim local que lee `dantal.test_uid`.
- D-14 (texto literal del Bloque F truncado en «Hist…») sigue pendiente y no se ha reconstruido.
- Queda prohibido y sin ejecutar: migración a Supabase, sincronización definitiva, importaciones masivas, IA, cambios web y Fase 2.

---

## 8. SQL corregido propuesto para el modelo definitivo

El parche completo, listo para aplicar **después** de `SQL_PROPUESTO_FASE_1.sql`, está en:

`DOCUMENTACION/SQL_PROPUESTO_FASE_1_7.sql`

Puntos clave que contiene:

```sql
create or replace function public.fuente_visible(p_id uuid) returns boolean
language sql stable security definer
set search_path = public, auth, pg_temp
as $$
  select exists (
    select 1 from public.fuentes_datos f
    where f.id = p_id
      and (
        (f.usuario_id is null and f.activo)
        or (auth.uid() is not null and f.usuario_id = auth.uid())
      )
  );
$$;

revoke all on function public.fuente_visible(uuid) from public;
grant execute on function public.fuente_visible(uuid) to authenticated, service_role;
```

```sql
-- diario_entradas: INSERT y UPDATE
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and (alimento_id   is null or public.alimento_visible(alimento_id))
  and (receta_id     is null or public.receta_visible(receta_id))
  and (suplemento_id is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
);
```

```sql
-- receta_ingredientes: propietario de receta + alimento visible + fuente visible
using (
  auth.uid() is not null
  and public.receta_propia(receta_id)
  and (alimento_id is null or public.alimento_visible(alimento_id))
  and public.fuente_visible(fuente_id)
)
with check ( /* mismas condiciones */ );
```

**No debe incorporarse a producción sin: (a) resolver D-14, (b) auditar el resto de tablas con `fuente_id`, y (c) autorización explícita de migración.**

---

## 9. Criterio de éxito

| Criterio | Cumplimiento |
|---|---|
| P1 corregido | Sí — T1.3, T1.6, T3.1, T5.1 |
| P2 corregido | Sí — T2.3, T2.4, T3.3, T5.3 |
| P3b corregido | Sí — T1.5, T1.6, T3.2, T5.2 |
| P3a sigue funcionando | Sí — T4 y T3.4 |
| Operaciones legítimas siguen funcionando | Sí — T1.1, T1.2, T1.4, T2.1, T2.2, T5.4 |
| Sin acceso indirecto en nuevas escrituras | Sí — 0 filas ilegítimas en la verificación final |
| Pruebas ejecutadas realmente en PostgreSQL local | Sí — PostgreSQL 17.12, base `dantal_pruebas`, logs adjuntos |
| Sin avance de fase ni cambios prohibidos | Sí |

**Fase 1.7 completada. No se avanza a la siguiente fase sin autorización.**
