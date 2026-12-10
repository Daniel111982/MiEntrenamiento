# FASE 1.8 — AUDITORÍA DE REFERENCIAS Y SEGURIDAD DEL MODELO NUTRICIONAL

> **Estado:** auditoría completada, fallos corregidos y verificados en PostgreSQL 17 local sobre `dantal_pruebas`.  
> **No se ha conectado a Supabase. No se han modificado datos de producción, código funcional de DanTal, SQL 1.3 ni SQL 1.7. No se ha iniciado la Fase 2. No se han hecho commits.**  
> Parche aplicado: `DOCUMENTACION/SQL_PROPUESTO_FASE_1_8.sql` (copia de trabajo independiente).  
> Veredicto: **se detectaron 16 tablas con `fuente_id` sin validar, 10 columnas de referencia adicionales y 2 funciones `SECURITY DEFINER` con filtrado insuficiente. Todo ello ha sido corregido y verificado con usuarios A y B. No quedan referencias cruzadas indebidas en las relaciones relevantes probadas.**

---

## 1. Copias de seguridad

| Archivo | Tamaño | Momento |
|---|---:|---|
| `.tmp/fase1-8/backup_antes_fase1_8.dump` | 304.313 bytes | Antes de cualquier cambio |
| `.tmp/fase1-8/backup_despues_fase1_8.dump` | 307.310 bytes | Tras parche y pruebas |

---

## 2. Alcance y metodología

Se han revisado las **37 tablas del modelo nutricional** (41 tablas en `public`: las 37 del modelo más 4 heredadas de `supabase/esquema.sql`: `perfiles`, `datos`, `avisos`, `catalogos`).

Para cada tabla se ha examinado en el catálogo local (`pg_constraint`, `pg_policy`, `pg_proc`, `pg_trigger`, `information_schema`):

- Columnas de referencia: `fuente_id`, `alimento_id`, `alimento_ingrediente_id`, `receta_id`, `receta_version_id`, `usuario_id`, `momento_id`, `correccion_de`, `diario_entrada_id`, `consumo_id`, `racion_id`, `perfil_version_id`, `peso_referencia_id`, `revisado_por`.
- Policies `INSERT` / `UPDATE` / `ALL` (`USING` y `WITH CHECK`) y su rol Destino.
- Foreign keys: se ha aplicado el criterio de que **una FK demuestra existencia, no autorización**. Las comprobaciones referenciales de PostgreSQL no aplican RLS de la tabla referenciada.
- Triggers: todos los existentes son de integridad/snapshot (`verificar_tipo_entrada`, `proteger_snapshot`, `archivar_alimento_version`, `tocar_actualizado`, `incrementar_version`, …); **ninguno validaba autorización**.
- Funciones `SECURITY DEFINER` que reciben parámetros del cliente.

Se ha complementado el catálogo en vivo con una auditoría estática de `SQL_PROPUESTO_FASE_1.sql`, `SQL_PROPUESTO_FASE_1_7.sql` y `supabase/esquema.sql` (solo lectura).

---

## 3. Tablas revisadas

### 3.1 Tablas con riesgo confirmado y corregidas

| Tabla | Columnas corregidas | Gap original |
|---|---|---|
| `alimentos` | `fuente_id` | Solo comprobaba `usuario_id` y `visibilidad` |
| `recetas` | `fuente_id` | Solo comprobaba `usuario_id` y `visibilidad` |
| `perfil_nutricional_versiones` | `fuente_id` | Solo comprobaba `usuario_id` |
| `usuario_alergias` | `fuente_id` | Solo comprobaba `usuario_id` |
| `alimento_alergenos` | `fuente_id` | Solo comprobaba `alimento_propio(alimento_id)` |
| `alimento_conversiones` | `fuente_id` | Solo comprobaba `alimento_propio(alimento_id)` |
| `alimento_identificadores` | `fuente_id` | Solo comprobaba `alimento_propio(alimento_id)` |
| `alimento_info_comercial` | `fuente_id` | Solo comprobaba `alimento_propio(alimento_id)` |
| `alimento_ingredientes` | `fuente_id`, `alimento_ingrediente_id` | El ingrediente referenciado no se validaba |
| `alimento_multimedia` | `fuente_id` | Solo comprobaba `alimento_propio(alimento_id)` |
| `alimento_nutrientes` | `fuente_id`, `racion_id` | `racion_id` no se validaba |
| `consumos_suplemento` | `fuente_id`, `alimento_id`, `diario_entrada_id` | Solo comprobaba `usuario_id` |
| `consumo_suplemento_nutrientes` | `fuente_id` | Validaba el padre, no la fuente |
| `diario_entrada_nutrientes` | `fuente_id` | Validaba el padre, no la fuente |
| `diario_entradas` | `momento_id`, `receta_version_id`, `correccion_de` | La Fase 1.7 no cubría estas tres columnas |
| `receta_usos` | `receta_version_id`, `diario_entrada_id` | Validaba `receta_id`, no la versión ni la entrada |
| `objetivos_nutricionales` | `perfil_version_id`, `peso_referencia_id` | Solo comprobaba `usuario_id` |
| `alimento_relaciones` | `revisado_por` | Permitía atribuir una revisión a otro usuario |

**Funciones corregidas**

| Función | Gap |
|---|---|
| `evaluar_restricciones(uuid)` | `SECURITY DEFINER` con `p_alimento_id` del cliente: A podía leer las declaraciones de alérgenos del alimento privado de B con RLS bypassed |
| `registrar_operacion_pendiente(...)` | La comprobación de idempotencia buscaba solo por `operacion_uuid`: A podía sondear el UUID de una operación de B y recibir su resultado |

### 3.2 Tablas revisadas y consideradas seguras

| Tabla(s) | Motivo |
|---|---|
| `fuentes_datos` | Creación/edición restringidas a `tipo='usuario'`, `usuario_id=auth.uid()` y `codigo='usuario:'||uid`; lectura global activa o propia. A no puede suplantar la fuente de B |
| `unidades`, `nutrientes`, `alergenos`, `calidad_reglas`, `marcas` | Diccionarios globales: solo lectura pública/autenticada; escritura únicamente `es_admin()` |
| `catalogo_versiones`, `alimento_versiones` | Sin escritura para `authenticated`. `alimento_versiones` hereda `fuente_id` del trigger desde `alimentos`, por lo que queda cubierta indirectamente; `catalogo_versiones` es admin-only |
| `alimento_raciones` | `alimento_propio(alimento_id)` en `USING` y `WITH CHECK` |
| `alimento_relaciones` (extremos) | Ya exigía propio en un extremo y visible en el otro; solo se añadió `revisado_por` |
| `suplementos` | `alimento_propio(alimento_id)`; no tiene `fuente_id` |
| `receta_versiones` | `receta_propia(receta_id)` |
| `receta_favoritos` | `auth.uid()=usuario_id AND receta_visible(receta_id)` en `USING` y `WITH CHECK` |
| `diario_momentos` | Lectura global activa o propia; escritura solo propia; sin referencias cruzadas |
| `agua_diaria`, `mediciones`, `metas_micros`, `ia_insights` | Sin FK a registros privados de otros usuarios |
| `sync_operaciones` | Sin `INSERT` directo para usuario; solo lectura propia. El registro lo hace la función corregida |
| `perfiles`, `datos`, `avisos`, `catalogos` | Modelo legacy; RLS por `auth.uid()`/`es_admin()`; no intervienen en el modelo nutricional |

### 3.3 Matiz sin gap práctico

`diario_entradas.alimento_version`: la FK compuesta `(alimento_id, alimento_version) → alimento_versiones(alimento_id, version)` obliga a que la versión pertenezca al mismo `alimento_id`, que ya está validado por `alimento_visible()`. Queda cubierta por indirección.

---

## 4. Correcciones aplicadas

### 4.1 Estrategia

- Se reforzaron **policies RLS existentes**; no se crearon políticas duplicadas. Se reutilizaron `fuente_visible(uuid)`, `alimento_visible(uuid)`, `receta_visible(uuid)` y `auth.uid()`.
- Se creó **una sola función nueva**, `diario_entrada_propia(uuid)`, necesaria para validar autorreferencias de diario desde una policy sin recursión RLS.
- No se añadieron FK, triggers de validación, roles ni permisos administrativos.
- No se modificaron las policies de administrador ni las de lectura, salvo donde era imprescindible para que `WITH CHECK` cubriera la columna afectada.
- Todas las comprobaciones cubren **INSERT y UPDATE** cuando existe policy de UPDATE para el usuario.

### 4.2 Seguridad de la función nueva

`public.diario_entrada_propia(uuid)`:

- `SECURITY DEFINER` para consultar `diario_entradas` desde una policy sin recursión RLS.
- `search_path = public, auth, pg_temp` fijado.
- Devuelve solo un booleano; filtra estrictamente por `e.usuario_id = auth.uid()`.
- No acepta `usuario_id` del cliente; no incluye `es_admin()`.
- `REVOKE ALL FROM PUBLIC` y `GRANT EXECUTE` solo a `authenticated` y `service_role`, igual que los helpers existentes.

### 4.3 Objetos creados/modificados en local

| Tipo | Objeto | Acción |
|---|---|---|
| Función | `diario_entrada_propia(uuid)` | Creada |
| ACL | `diario_entrada_propia(uuid)` | `REVOKE` de `PUBLIC`; `GRANT` a `authenticated`, `service_role` |
| Función | `evaluar_restricciones(uuid)` | Recreada con guardia `alimento_visible(p_alimento_id)` |
| Función | `registrar_operacion_pendiente(...)` | Recreada con idempotencia acotada a `usuario_id = auth.uid()` |
| Policies | 21 policies reforzadas | `DROP POLICY IF EXISTS` + `CREATE POLICY` con el mismo nombre |

Estado final del catálogo: **41 tablas, 112 policies, 23 funciones, 3 vistas, 0 funciones duplicadas**. El número de policies no cambió: todas se recrearon con su nombre original.

---

## 5. Pruebas ejecutadas

Ejecución real: `psql -X -v ON_ERROR_STOP=1 -U postgres -d dantal_pruebas`.

Logs:

- `.tmp/fase1-8/01_correcciones.log` — 0 errores.
- `.tmp/fase1-8/02_tests.log` y `.console.log` — 37 bloques de prueba, **67 aserciones `NOTICE: OK`, 0 fallos de aserción**.
- `.tmp/fase1-8/03_verificacion.log` — verificación final de estado.

| ID | Prueba | Resultado |
|---|---|---|
| SETUP | Catálogos, suplementos, perfiles, mediciones, raciones, versiones y datos privados de B | SUPERADA |
| F1.1 | A crea alimento con fuente global | SUPERADA |
| F1.2 / F1.3 | A crea/edita alimento con fuente privada de B | SUPERADA (rechazado `42501`) |
| F1.4 / F1.5 | A crea/edita receta con fuente privada de B | SUPERADA (rechazado `42501`) |
| F1.6 | B intenta usar fuente privada de A | SUPERADA (rechazado) |
| F2.1 | A crea perfil con fuente global | SUPERADA |
| F2.2 / F2.3 | A crea/edita perfil con fuente de B | SUPERADA (rechazado) |
| F2.4 / F2.5 | A declara/edita alergia con fuente de B | SUPERADA (rechazado) |
| F3.1 | `alimento_nutrientes`: fuente de B en INSERT y UPDATE | SUPERADA (rechazado) + fuente global aceptada |
| F3.2 | `alimento_nutrientes`: `racion_id` de B rechazada, propia aceptada | SUPERADA |
| F3.3 | `alimento_ingredientes`: `alimento_ingrediente_id` de B en INSERT y UPDATE | SUPERADA (rechazado) |
| F3.4 | `alimento_ingredientes`: fuente de B | SUPERADA (rechazado) |
| F3.5 | Alergenos, identificadores, multimedia, info comercial y conversiones con fuente de B (5 tablas) | SUPERADA (5 rechazos) |
| F3.6 | Hijos de alimento con fuente global; UPDATE a fuente de B | SUPERADA |
| F4.1 | `consumos_suplemento` con alimento privado de B | SUPERADA (rechazado) |
| F4.2 | `consumos_suplemento` con `diario_entrada_id` de B | SUPERADA (rechazado) |
| F4.3 | `consumos_suplemento` con fuente de B en INSERT y UPDATE | SUPERADA (rechazado) + global aceptada |
| F4.4 | `consumo_suplemento_nutrientes` con consumo de B y con fuente de B | SUPERADA (2 rechazos) + fuente global aceptada |
| F4.5 | `diario_entrada_nutrientes` con entrada de B y con fuente de B | SUPERADA (2 rechazos) + fuente global aceptada |
| F5.1 | Diario con `momento_id` privado de B en INSERT y UPDATE | SUPERADA (rechazado) |
| F5.2 | Diario con `receta_version_id` de B rechazada; versión de A aceptada | SUPERADA |
| F5.3 | Diario con `correccion_de` de B rechazada; propia aceptada | SUPERADA |
| F6.1 | `receta_usos`: versión de B y entrada de B rechazadas; datos propios aceptados | SUPERADA |
| F6.2 | `objetivos_nutricionales`: perfil de B y medición de B rechazados | SUPERADA |
| F6.3 | `objetivos_nutricionales`: UPDATE a perfil/medición de B rechazado; propios aceptados | SUPERADA |
| F7.1 | `alimento_relaciones.revisado_por` de B rechazado; propio aceptado | SUPERADA |
| F8.1 | `evaluar_restricciones` no devuelve la declaración 'presente' del alimento privado de B; propio sigue funcionando | SUPERADA (`riesgo_B=0`, `propias=1`) |
| F8.2 | A no recibe la operación de B al sonar su `operacion_uuid` | SUPERADA (`entidad_inexistente_o_ajena`) |
| F8.3 | Registro y idempotencia con datos propios siguen funcionando | SUPERADA |
| R1 | P3a: A no puede leer fuente privada de B | SUPERADA |
| R2 | P1/P3b: A no puede registrar alimento ni fuente de B en diario | SUPERADA |
| R3 | P2: A no puede añadir alimento de B a su receta | SUPERADA |
| R4 | Operación legítima de Fase 1.7 (alimento + fuente globales) | SUPERADA |

Verificación final (`.tmp/fase1-8/03_verificacion.log`):

```text
alimentos_con_fuente_b        = 0
diario_nuevo                  = 3
consumos_nuevos               = 3
objetivos_ajenos              = 0
relaciones_revisadas_por_B    = 0
operacion_B_presente          = 1   (dato de B intacto, no visible para A)
```

### 5.1 Incidencia documentada en la ejecución

La primera ejecución de `02_tests.sql` terminó con un error **después de ejecutarse todas las aserciones**: la consulta final de verificación comparaba `uuid` con `LIKE '…%'`, lo que PostgreSQL 17 rechaza con `operator does not exist: uuid ~~ unknown`. **Ninguna prueba falló**; el fallo fue exclusivamente de la sentencia de comprobación de estado. Se corrigió el script (`id::text LIKE`) y la consulta se reejecutó correctamente en `03_verificacion.log`. No se oculta este resultado.

También se documentan los ajustes de datos de prueba necesarios durante el desarrollo de la batería (columnas `grupo` en `alergenos`, `tipo`/`nombre_normalizado` en `alimentos`, `clave` en `diario_momentos`, `via` en la PK de `alimento_alergenos`, valores válidos de `resultado` en `sync_operaciones` y código de nutriente `prot`). Todos ellos se resolvieron en el script de pruebas, no en el modelo.

---

## 6. `service_role` y `BYPASSRLS`

`service_role` conserva `BYPASSRLS` en esta base local, igual que en Supabase. **No se ha intentado eliminar esa característica ni se le han concedido permisos nuevos.**

Consecuencias:

- Las policies `to authenticated` **no se aplican** a `service_role`. Las comprobaciones añadidas en esta fase protegen a usuarios reales, no al backend que usa ese rol.
- Los helpers (`fuente_visible`, `alimento_visible`, `receta_visible`, `diario_entrada_propia`) tienen `GRANT EXECUTE` a `service_role` por coherencia con el resto, pero sus comprobaciones son inoperantes cuando ese rol ejecuta DML directo.
- Las policies de administrador (`es_admin()`) tampoco se han tocado: un administrador puede seguir creando referencias a registros privados de cualquier usuario. Es una excepción deliberada y documentada, no un permiso nuevo.

**Controles que deben aplicar las funciones y servicios que usen `service_role`:**

1. Derivar la identidad del JWT (`auth.uid()`), nunca de un `usuario_id` enviado por el cliente.
2. Validar explícitamente propiedad/visibilidad de **toda** referencia presente en el payload (`fuente_id`, `alimento_id`, `receta_id`, …) con los mismos helpers antes de escribir.
3. No asumir que una FK o una policy RLS validará la referencia: con `BYPASSRLS` ambas quedan fuera de la ruta de autorización de la aplicación.
4. Mantener `search_path` fijo en cualquier función `SECURITY DEFINER` y no aceptar parámetros de identidad del cliente.
5. Si se exigiera que ni siquiera el backend pueda generar referencias cruzadas, haría falta un trigger de validación; no se ha añadido para no alterar el comportamiento administrativo previo.

---

## 7. Tablas pendientes y fuera de alcance

- **Pendiente de decisión, no de auditoría:** `catalogo_versiones` y `alimento_versiones` quedan fuera del alcance de usuario (solo admin/trigger). Si en el futuro se abre escritura a `authenticated`, deberán recibir las mismas comprobaciones.
- **No auditadas en profundidad:** las 4 tablas legacy (`perfiles`, `datos`, `avisos`, `catalogos`), ajenas al modelo nutricional.
- **No probadas con PostgREST/JWT reales:** `auth.uid()` sigue siendo el shim local que lee `dantal.test_uid`.
- **D-14 sigue sin resolver:** falta el texto literal del Bloque F truncado en «Hist…». No se ha reconstruido.

---

## 8. Riesgos restantes

1. **Regresión potencial heredada de 1.7 (no modificada):** la policy `ingredientes receta: dueño` lleva las comprobaciones de visibilidad también en `USING`. Si una fuente o un alimento global se da de baja (`activo=false`), el usuario podría perder SELECT/UPDATE/DELETE sobre su propia fila histórica. No se ha cambiado para no sobrescribir Fase 1.7; se recomienda dividirla en policies separadas en una revisión futura.
2. **Administradores:** las policies `es_admin()` permiten referencias privadas ajenas por diseño. Documentado, no ampliado.
3. **Reejecutabilidad de la compuerta 1.3:** las policies recreadas en Fase 1.7 y 1.8 no conservan la etiqueta `DANTAL_FASE1:1.3`, por lo que volver a ejecutar la compuerta de la revisión 1.3 sobre esta copia fallaría. No se han etiquetado falsamente como policies 1.3. Requiere decisión futura.
4. **`receta_version_id` y `diario_entrada_id`:** la validación comprueba propiedad/visibilidad del registro referenciado, pero no existe FK de coherencia que obligue a que la versión pertenezca a `receta_id`. Con registros propios/visibles no hay fuga entre usuarios, pero sí podría haber incoherencia interna.
5. **`racion_id`:** la FK compuesta `(racion_id, alimento_id)` ya impide la mayoría de los casos cruzados; la comprobación RLS añadida es defensa en profundidad.
6. **Filas inválidas históricas de Fase 1.6:** se conservan como evidencia; el parche es prospectivo, no retroactivo.
7. **`service_role`:** ver sección 6.

---

## 9. SQL propuesto

El parche completo está en `DOCUMENTACION/SQL_PROPUESTO_FASE_1_8.sql`, listo para aplicar después de la revisión 1.3 y del parche 1.7. **No debe incorporarse a producción sin autorización explícita de migración y sin resolver D-14.**

Puntos clave:

```sql
create or replace function public.diario_entrada_propia(p_id uuid) returns boolean
language sql stable security definer
set search_path = public, auth, pg_temp
as $$
  select exists (
    select 1 from public.diario_entradas e
    where e.id = p_id and e.usuario_id = auth.uid()
  );
$$;
```

```sql
-- Patrón aplicado a las 14 tablas de usuario con fuente_id
with check (
  auth.uid() is not null
  and /* propiedad de la fila */
  and public.fuente_visible(fuente_id)
);
```

```sql
-- Referencias cruzadas
and (alimento_ingrediente_id is null or public.alimento_visible(alimento_ingrediente_id))
and (receta_version_id is null or exists (
      select 1 from public.receta_versiones rv
      where rv.id = receta_version_id and public.receta_visible(rv.receta_id)
    ))
and (correccion_de is null or public.diario_entrada_propia(correccion_de))
and (revisado_por is null or revisado_por = auth.uid())
```

---

## 10. Criterio de éxito

| Criterio | Cumplimiento |
|---|---|
| No existen referencias cruzadas indebidas en las relaciones relevantes probadas | Sí — 0 filas ilegítimas en verificación final |
| Todas las tablas con `fuente_id` escritas por usuario validan la fuente | Sí — 16 tablas corregidas (14 directas + 2 ya cubiertas en 1.7) |
| INSERT y UPDATE comprobados | Sí |
| Usuarios A y B, accesos legítimos e intentos cruzados | Sí — 37 bloques, 67 aserciones |
| Registros globales siguen funcionando | Sí — F1.1, F2.1, F3.1, F3.6, F4.3, F4.4, F4.5, R4 |
| Regresión Fase 1.7 conservada | Sí — R1, R2, R3, R4 |
| `service_role` documentado sin cambios de permisos | Sí |
| Fallos documentados sin ocultarlos | Sí — sección 5.1 |
| Sin Supabase, sin Fase 2, sin commits, sin tocar 1.3/1.7 ni código funcional | Sí |

**Fase 1.8 completada. No se avanza a otra fase sin autorización.**
