# FASE 1.4 — CIERRE DE INCIDENCIAS Y PREPARACIÓN DE VALIDACIÓN

> **Revisión:** 1.4 · **Fecha:** 2026-11-23  
> **Punto de partida:** revisión 1.3 de la Fase 1 (`SQL_PROPUESTO_FASE_1.sql`).  
> **Estado:** documento de cierre, diseño y preparación. **No se ha ejecutado SQL. No se ha iniciado la Fase 2. No se han hecho commits.**  
> **Restricción vigente:** se requiere autorización expresa del propietario antes de cualquier ejecución, instalación o conexión con fines de prueba.

---

## 0. Alcance y punto de partida

Este documento cierra el trabajo analítico de la Fase 1.3 y deja preparada la validación dinámica, sin cruzar la frontera de ejecución.

Trabajo realizado en esta fase, **solo en local y de forma no destructiva**:

- Revisión estática del SQL 1.3, de `js/alimentos.js` y de `supabase/esquema.sql`.
- Búsqueda del texto original del Bloque F en documentación, backups temporales, logs de Git, 479 objetos Git sueltos y 1 pack con 61 objetos / 36 blobs.
- Comprobación de herramientas disponibles en el equipo (`Get-Command`, solo lectura).
- Creación de un backup previo de `DOCUMENTACION/` en `.tmp/fase1-4-backup-20261123-142411`.

No se ha hecho ninguna de estas cosas:

- No se ha ejecutado `BEGIN`, `COMMIT`, `ROLLBACK`, `CREATE`, `ALTER`, `DROP`, `GRANT` ni `REVOKE` contra Supabase ni contra otra base.
- No se ha conectado a Supabase para leer, exportar ni modificar datos reales.
- No se han instalado dependencias ni levantado PostgreSQL.
- No se ha modificado `supabase/`, `js/`, `css/`, `index.html`, `sw.js` ni ningún otro archivo funcional.
- No se ha tocado el estado real de `perfiles`, `datos`, `avisos`, `catalogos` ni `ia_uso`.
- No se han alterado los cambios uncommitted previos de Fase 0.1.

**Estado real que sigue vigente:** solo existen las cinco tablas anteriores; los 17 nombres nutricionales siguen devolviendo `404 PGRST205`; `service_role` sigue devolviendo `403 42501` en `datos`/`perfiles`; `catalogos` sigue siendo tabla; `js/alimentos.js` sigue siendo el único motor nutricional.

---

## 1. Incidencias resueltas

### 1.1 Cierres heredados de la Fase 1.3, confirmados en revisión estática

| Incidencia | Resolución adoptada | Verificación estática | Estado |
|---|---|---|---|
| **HALLAZGO 1** — limpieza global de policies/triggers | Sustituida por preflight de propiedad con etiqueta `DANTAL_FASE1:1.3`. Cualquier objeto ajeno o con etiqueta distinta aborta. Solo se sustituyen objetos propios. | `0` apariciones de `drop policy if exists` y `0` de `drop trigger if exists` en el borrador; compuertas de etiqueta en §0.4, §10.0.2, §10.0.3 y §11.8. | Cerrado en diseño; pendiente de prueba dinámica. |
| **HALLAZGO 2** — `aplicar_operacion()` marcaba `aplicada` sin DML | Sustituida por `registrar_operacion_pendiente()`. Nunca devuelve ni almacena `aplicada`; el único resultado posible es `registrada`, `duplicada`, `conflicto` o `rechazada`. | Firma y cuerpo revisados en §10.0.1; `aplicada_at` se inserta explícitamente `null`; comentario `pendiente_de_rpc_transaccional`. | Cerrado en diseño; la RPC real se diseña en §3. |
| **HALLAZGO 3** — propietario, `search_path` y privilegios de funciones | 14 funciones con `search_path` fijo, `REVOKE ... FROM PUBLIC` y GRANT explícitos. El usuario se toma de `auth.uid()`, nunca de parámetros del cliente. | 14/14 funciones con `search_path`; 14 `REVOKE`; 12 `GRANT EXECUTE`; 0 firmas con `p_usuario_id`. | Cerrado en diseño; pendiente de prueba con roles reales. |
| **HALLAZGO 4** — borrado físico de históricos | Sin policies `FOR DELETE` en snapshots; triggers `BEFORE DELETE` que distinguen borrado directo de cascada legítima; FK del diario al catálogo con `NO ACTION DEFERRABLE INITIALLY DEFERRED`. | 0 policies `for delete` en `diario_entrada_nutrientes` ni `consumo_suplemento_nutrientes`; triggers en §10; FK en §3 y §5 del SQL. | Cerrado en diseño; la cascada de cuenta debe verificarse dinámicamente (§4 y §6). |
| **INC-C5** — creación destructiva | Estrategia aditiva: Crear si no existe, etiquetar, verificar, y solo después sustituir objetos propios. | `begin;` en línea 78, `commit;` en línea 1901, sin `CREATE INDEX CONCURRENTLY`. | Cerrado en diseño. |
| **D-13** — `service_role` | No se conceden privilegios nuevos de tabla a `service_role`; solo GRANT de ejecución documentales a las 6 funciones auxiliares/RPC permitidas. | Línea 1899: «service_role: NO se conceden privilegios nuevos de tabla». | Cerrado en diseño; el `403 42501` real sigue igual hasta ejecución autorizada. |
| **Inventario estructural** | 37 tablas, 37 RLS, 103 policies, 3 vistas `security_invoker`, 14 funciones. | Conteos estáticos de la revisión 1.3. | Cerrado documentalmente. |

### 1.2 Revisiones adicionales solicitadas en la Fase 1.4

| Revisión | Hallazgo | Conclusión |
|---|---|---|
| **`es_admin()` con las FK nuevas** | `public.es_admin()` es `SECURITY DEFINER`, `STABLE`, con `search_path = public` y lee `perfiles` por `auth.uid()` (`supabase/esquema.sql`, §4). | No depende de las tablas nuevas, así que las FK no alteran su lógica. Sí depende de que exista exactamente una fila de perfil para el llamador. Debe incluirse en las pruebas de RLS con `SET ROLE authenticated`. |
| **`borrar_mi_cuenta()` con las FK nuevas** | Borra `datos`, `perfiles` y `auth.users` en ese orden (`supabase/esquema.sql`, §11). Las FK `usuario_id ... ON DELETE CASCADE` de las 37 tablas nuevas permiten que el borrado de `auth.users` arrastre las filas del usuario. | Diseño compatible. El punto delicado son los triggers de snapshots: están escritos para permitir la cascada cuando el padre ya no existe (§10 del SQL 1.3). **Debe verificarse dinámicamente**; es la prueba `T17` de §3.5. |
| **`borrar_usuario_admin()` con las FK nuevas** | Comprueba `es_admin()`, prohíbe borrarse a sí mismo y borra `datos`, `perfiles` y `auth.users` del objetivo (§14 de `esquema.sql`). | La misma compatibilidad de cascada. Además, `avisos.autor` y `catalogos.autor` usan `ON DELETE SET NULL`, así que el borrado no rompe esas tablas. |
| **Trazabilidad administrativa** | Las dos funciones de borrado **no escriben ningún registro de auditoría**. `sync_operaciones` no sirve: su `usuario_id` se elimina en cascada y su propósito es sincronización de usuario, no actividad del administrador. | **Pendiente**, no resuelto en esta fase. Se propone diseño en §6, sin implementarlo. |
| **14 funciones / 14 REVOKE / 12 GRANT** | 8 funciones de integridad/trigger, 4 auxiliares de visibilidad, 1 validación de restricciones y 1 RPC de registro = 14. Se revoca `PUBLIC` a las 14. Se da EXECUTE a 6 para `authenticated` y a las mismas 6 para `service_role` = 12. | Justificación completa en §1.3. Nota: las funciones de trigger no necesitan GRANT a `authenticated` para ejecutarse al dispararse; el permiso se comprueba al crear el trigger, lo hace el rol propietario de la migración. Debe confirmarse en la prueba `T14`. |
| **D-9, equivalencia de `vw_consumo_diario` con `js/alimentos.js`** | `entradaNutrientes()` (`js/alimentos.js`, líneas 324-349) calcula macro/micros desde `macros100`, receta con ingredientes o catálogo. `consumoNutrientes()` (líneas 365-370) suma con `sumarMacros`/`sumarMicros`. `vw_consumo_diario` (líneas 940-952) **no calcula totales**: devuelve una fila por entrada no borrada con su `macros_snapshot`, más suplementos independientes. `vw_nutricion_resumen` agrega JSON por día, no suma macros. | Revisión estática realizada. **No se declara equivalencia dinámica**: para comparar cifras hace falta el arnés con datos semilla y ejecutar JavaScript, y aquí no hay `node`. Queda como `D-9` pendiente (§2). |

### 1.3 Justificación detallada del inventario de funciones

| # | Función | Por qué existe | ¿EXECUTE a `authenticated`? |
|---:|---|---|---|
| 1 | `tocar_actualizado()` | Mantiene `updated_at` en UPDATE. | No: trigger interno. |
| 2 | `incrementar_version()` | Control optimista de concurrencia: `version = old.version + 1`. | No: trigger interno. |
| 3 | `proteger_snapshot()` | Bloquea UPDATE que cambie `macros_snapshot` o `nutrientes_version`. | No: trigger interno. |
| 4 | `proteger_snapshot_nutrientes()` | Bloquea UPDATE que cambie valor/estado/verificación/confianza de una cifra histórica. | No: trigger interno. |
| 5 | `proteger_diario_nutrientes_delete()` | Impide DELETE directo de nutrientes de snapshot; permite cascada de cuenta. | No: trigger interno. |
| 6 | `proteger_consumo_nutrientes_delete()` | Igual, para suplementos. | No: trigger interno. |
| 7 | `archivar_alimento_version()` | Congela cada versión de ficha en `alimento_versiones`. | No: trigger interno. |
| 8 | `verificar_tipo_entrada()` | Impide mezclar suplementos como `tipo_entrada='alimento'`. | No: trigger interno. |
| 9 | `alimento_visible(uuid)` | Reutiliza la regla de visibilidad de catálogo en policies. | Sí. |
| 10 | `alimento_propio(uuid)` | Comprueba propiedad sin exponer SQL dinámico al cliente. | Sí. |
| 11 | `receta_visible(uuid)` | Visibilidad de recetas privadas/compartidas/globales. | Sí. |
| 12 | `receta_propia(uuid)` | Propiedad de receta. | Sí. |
| 13 | `evaluar_restricciones(uuid)` | Evalúa alergias/intolerancias del usuario. | Sí. |
| 14 | `registrar_operacion_pendiente(...)` | Único punto de entrada para encolar operaciones; **no aplica DML**. | Sí. |

`service_role` recibe EXECUTE solo en las funciones 9-14, sin nuevos privilegios de tabla. `anon` recibe ninguno.

**Aviso de inventario futuro:** cuando se implemente la RPC de §3 será la función **15**, por lo que el inventario pasará a 15 funciones / 15 REVOKE / 13 GRANT EXECUTE (uno más para `authenticated`, ninguno para `service_role` ni `anon`). Ese cambio debe reflejarse en la auditoría final, no en este documento.

---

## 2. Incidencias pendientes

| ID | Incidencia | Qué bloquea | Estado |
|---|---|---|---|
| **D-14** | Texto original del **Bloque F** truncado en «Hist…». | No puede confirmarse el histórico de objetivos/peso/medidas que el bloque describía. | **Sin resolver. No se inventa su contenido.** |
| **D-15** | Autorización expresa para ejecutar SQL. | Impide cualquier prueba dinámica, instalación o contacto con Supabase. | Sin resolver. |
| **D-9** | Equivalencia numérica real entre `vw_consumo_diario`/`vw_nutricion_resumen` y `js/alimentos.js`. | Requiere base de pruebas, datos semilla y arnés JS. | Revisado estáticamente; pendiente de prueba. |
| **D-2 / D-7 / D-10 / D-12 / D-13** | Recomendaciones técnicas de la Fase 1.3 aún no aprobadas. | Determinación final de índices, precedencia, migración de datos y privilegios. | Pendientes de decisión (§7). |
| **D-16** (nueva) | ¿`delete` de `diario_entradas` debe ser baja lógica o DELETE físico? | Define el contrato de la RPC de §3. | Recomendación: baja lógica; DELETE físico solo por cascada de cuenta. |
| **D-17** (nueva) | ¿Crear tabla de auditoría administrativa? | Trazabilidad de `borrar_usuario_admin()` y futuras acciones de admin. | Recomendación: sí, en fase posterior. |
| **D-18** (nueva) | PostgreSQL 17 o 15 para el entorno aislado. | Afecta al `pg_dump`/`pg_restore` y a la equivalencia con Supabase. | Recomendación técnica: 17, con 15 como alternativa. |
| **D-19** (nueva) | Origen del esquema base de pruebas. | Define si se usa `supabase/esquema.sql` + datos sintéticos o un volcado sanitizado. | Recomendación: esquema del repo + datos sintéticos; sin tocar Supabase. |
| **Auditoría admin** | Las funciones de borrado no dejan rastro. | No puede responderse «quién borró qué cuándo». | Pendiente; propuesta en §6. |
| **Entorno local** | No hay `psql`, `postgres`, `initdb`, `docker`, `podman`, `node` ni `npm` en PATH. | No pueden ejecutarse las pruebas aquí. | Detectado; sin instalar. |

### 2.1 Solicitud exacta al propietario para D-14

> Necesito que pegues el **fragmento original del Bloque F**, tal como aparecía antes de cortarse en «Hist…», incluyendo su encabezado y todas sus líneas.  
> No voy a reconstruirlo, resumirlo ni deducir su contenido: solo puedo cerrar D-14 si recibo el texto literal.  
> La única referencia encontrada es esta: `DOCUMENTACION/FASE_1_1_AUDITORIA_TECNICA.md`, línea 216: «Texto truncado del Bloque F («Hist…») — Requiere información adicional — Sin el original no puede confirmarse el histórico de objetivos/peso/medidas.»

---

## 3. Diseño de sincronización (RPC transaccional futura)

**Estado: DISEÑO. NO IMPLEMENTAR. NO EJECUTAR.**  
Sustituirá a `registrar_operacion_pendiente()` en una fase posterior, cuando exista autorización, base de pruebas y batería de pruebas aprobada.

### 3.1 Contrato propuesto

| Elemento | Regla |
|---|---|
| Nombre | `public.aplicar_operacion_transaccional(...)` |
| Propietario | Rol que ejecute la migración (`postgres` en Supabase). |
| Seguridad | `SECURITY DEFINER`, `set search_path = public, auth, pg_temp`. |
| Usuario | `v_uid := auth.uid()`. **No existe parámetro `p_usuario_id`.** |
| Caller | `authenticated`. Sin GRANT a `anon`. Sin GRANT nuevo a `service_role`. |
| Idempotencia | `sync_operaciones.operacion_uuid` como clave. `INSERT ... ON CONFLICT DO NOTHING`; si ya existe, se devuelve el resultado original. |
| Payload duplicado | Se guarda `md5(p_payload::text)` en `resultado_detalle.payload_hash`. Si el mismo UUID llega con payload distinto → `rechazada`, motivo `uuid_reutilizado`. |
| Versión de registro | `p_base_version` debe igualar `version` de la fila destino. Si no → `conflicto`, sin DML. |
| Versión de esquema | `p_esquema_version` debe igualar la constante del servidor (`'1.3'` en este diseño). Si no → `rechazada`, sin DML. |
| Propiedad | Las consultas de versión llevan `id = p_entidad_id AND usuario_id = v_uid`. El INSERT fuerza `usuario_id = v_uid`. |
| Campos reservados | `id`, `usuario_id`, `version`, `created_at`, `updated_at`, `deleted_at`, `deleted_by_device`, `restored_de`, `motivo_baja`, `aplicada_at`, `resultado`, `resultado_detalle`, `intentos`, `ultimo_error`, `operacion_uuid`. El cliente no puede enviarlos. |
| Campos permitidos | Lista blanca por entidad y tipo de operación. Cualquier clave desconocida → `rechazada`. |
| DML | Explícito por entidad, sin SQL dinámico. INSERT/UPDATE/DELETE reales donde la política de conservación lo permita. |
| Transacción | Un solo `COMMIT` de la llamada: DML + actualización de `sync_operaciones` ocurren juntos. |
| Errores inesperados | Bloque `EXCEPTION` interno: se revierte solo el bloque DML, se registra `resultado='error'`, `ultimo_error` e `intentos+1`. El cliente recibe `error`, no una excepción opaca. |

### 3.2 Máquina de estados de `sync_operaciones.resultado`

```text
(inserción del reclamo) → registrada
        ├─ validación/propiedad/versión fallida → rechazada | conflicto
        ├─ DML correcto                          → aplicada (aplicada_at = now())
        ├─ error inesperado en DML              → error (sin cambios parciales)
        └─ misma operación_uuid repetida        → duplicada (devuelve el resultado original)
```

`registrada` solo puede existir mientras la llamada está en curso; al terminar, toda fila debe estar en `aplicada`, `conflicto`, `rechazada`, `error` o `duplicada`. No se permite que una respuesta al cliente diga `aplicada` sin DML confirmado.

### 3.3 Matriz entidad × operación

| Entidad | INSERT | UPDATE | DELETE | RESTORE | Nota de conservación |
|---|---|---|---|---|---|
| `diario_entradas` | Sí | Sí | **Baja lógica** (`deleted_at`, `deleted_by_device`, `motivo_baja`) | Sí | No se propone DELETE físico; los snapshots se conservan. Decisión D-16. |
| `recetas` | Sí | Sí | **DELETE físico** | No | Ya existe policy `for delete`. Las recetas globales (`usuario_id IS NULL`) quedan fuera:propiedad falla. |
| `mediciones` | Sí | Sí | **DELETE físico** | No | Tabla con columnas comunes añadidas por §8.1. |
| `usuario_alergias` | Sí | Sí | **DELETE físico** | No | Vigilar `unique (usuario_id, alergeno_codigo, tipo)` → `conflicto`. |
| `objetivos_nutricionales` | Sí | Sí | **DELETE físico** | No | `perfil_version_id` es obligatorio y CASCADE; validar existencia. |
| `consumos_suplemento` | Solo si se aprueba ampliación | Solo si se aprueba ampliación | Solo si se aprueba ampliación | Solo si se aprueba ampliación | El registro actual excluye esta entidad; no se amplía silenciosamente. |

### 3.4 Esqueleto SQL propuesto (`NO EJECUTAR`)

```sql
-- ############################################################################
-- # DISEÑO FUTURO — NO EJECUTAR
-- # Sustituye a registrar_operacion_pendiente() cuando se apruebe D-15 y exista
-- # base de pruebas. No está incluido en SQL_PROPUESTO_FASE_1.sql (rev. 1.3).
-- ############################################################################

create or replace function public.aplicar_operacion_transaccional(
  p_operacion_uuid uuid,
  p_device_id      uuid,
  p_entidad        text,
  p_entidad_id     uuid,
  p_tipo_operacion text,
  p_base_version   int,
  p_esquema_version text,
  p_payload        jsonb default '{}'::jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
  v_uid       uuid := auth.uid();
  v_esperado  constant text := '1.3';
  v_hash      text := md5(p_payload::text);
  v_insertado boolean;
  v_estado    text;
  v_detalle   jsonb;
  v_hash_previo text;
  v_version   int;
  v_resultado text;
  v_motivo    text;
  v_sqlstate  text;
  v_mensaje   text;
begin
  -- 1. Sesión. El usuario jamás viene del cliente.
  if v_uid is null then
    raise exception 'Se requiere una sesión autenticada';
  end if;

  -- 2. Reclamo de idempotencia. El perdedor de una carrera espera al ganador
  --    y devuelve su resultado; nunca ejecuta el DML dos veces.
  insert into public.sync_operaciones (
    operacion_uuid, usuario_id, device_id, entidad, entidad_id,
    tipo_operacion, base_version, esquema_version, payload,
    aplicada_at, resultado, resultado_detalle, intentos
  ) values (
    p_operacion_uuid, v_uid, p_device_id, p_entidad, p_entidad_id,
    p_tipo_operacion, p_base_version, p_esquema_version, p_payload,
    null, 'registrada',
    jsonb_build_object('payload_hash', v_hash, 'motivo', 'en_proceso'), 1
  )
  on conflict (operacion_uuid) do nothing;

  v_insertado := found;

  if not v_insertado then
    select s.resultado,
           s.resultado_detalle,
           nullif(s.resultado_detalle->>'payload_hash', '')
      into v_estado, v_detalle, v_hash_previo
      from public.sync_operaciones s
     where s.operacion_uuid = p_operacion_uuid
       for update;

    if v_hash_previo is distinct from v_hash then
      return jsonb_build_object(
        'resultado', 'rechazada', 'motivo', 'uuid_reutilizado',
        'operacion_uuid', p_operacion_uuid);
    end if;

    return jsonb_build_object(
      'resultado', v_estado, 'duplicada', true,
      'resultado_original', v_detalle, 'operacion_uuid', p_operacion_uuid);
  end if;

  -- 3. Validaciones comunes. Cualquier rechazo actualiza la fila y devuelve.
  if p_esquema_version is distinct from v_esperado then
    update public.sync_operaciones
       set resultado = 'rechazada',
           resultado_detalle = jsonb_build_object(
             'motivo', 'esquema_version_no_soportada',
             'esperada', v_esperado, 'recibida', p_esquema_version),
           ultimo_error = null, intentos = intentos + 1
     where operacion_uuid = p_operacion_uuid;
    return jsonb_build_object('resultado', 'rechazada',
      'motivo', 'esquema_version_no_soportada', 'operacion_uuid', p_operacion_uuid);
  end if;

  if p_entidad not in ('diario_entradas','recetas','mediciones',
                       'usuario_alergias','objetivos_nutricionales')
     or p_tipo_operacion not in ('insert','update','delete','restore') then
    update public.sync_operaciones
       set resultado = 'rechazada',
           resultado_detalle = jsonb_build_object('motivo', 'entidad_u_operacion_no_permitida'),
           intentos = intentos + 1
     where operacion_uuid = p_operacion_uuid;
    return jsonb_build_object('resultado', 'rechazada',
      'motivo', 'entidad_u_operacion_no_permitida', 'operacion_uuid', p_operacion_uuid);
  end if;

  if p_payload ?| array[
       'id','usuario_id','version','created_at','updated_at','deleted_at',
       'deleted_by_device','restored_de','motivo_baja','aplicada_at',
       'resultado','resultado_detalle','intentos','ultimo_error','operacion_uuid'
     ] then
    update public.sync_operaciones
       set resultado = 'rechazada',
           resultado_detalle = jsonb_build_object('motivo', 'campo_reservado_en_payload'),
           intentos = intentos + 1
     where operacion_uuid = p_operacion_uuid;
    return jsonb_build_object('resultado', 'rechazada',
      'motivo', 'campo_reservado_en_payload', 'operacion_uuid', p_operacion_uuid);
  end if;

  begin
    -- 4. Propiedad y versión. Consultas estáticas, sin SQL dinámico.
    v_version := case p_entidad
      when 'diario_entradas' then
        (select version from public.diario_entradas
          where id = p_entidad_id and usuario_id = v_uid)
      when 'recetas' then
        (select version from public.recetas
          where id = p_entidad_id and usuario_id = v_uid)
      when 'mediciones' then
        (select version from public.mediciones
          where id = p_entidad_id and usuario_id = v_uid)
      when 'usuario_alergias' then
        (select version from public.usuario_alergias
          where id = p_entidad_id and usuario_id = v_uid)
      when 'objetivos_nutricionales' then
        (select version from public.objetivos_nutricionales
          where id = p_entidad_id and usuario_id = v_uid)
    end;

    -- INSERT: la fila no debe existir; el id lo genera el cliente y el
    -- usuario se impone desde el JWT.
    if p_tipo_operacion = 'insert' then
      if v_version is not null then
        v_resultado := 'rechazada'; v_motivo := 'entidad_ya_existe';
      elsif p_base_version <> 1 then
        v_resultado := 'conflicto'; v_motivo := 'base_version_insert_debe_ser_1';
      else
        -- Ejemplo para una entidad; repetir con la lista blanca de cada tabla.
        -- IMPORTANTE: no usar jsonb_populate_record() sin lista blanca previa.
        insert into public.mediciones (
          id, usuario_id, fecha, tipo, valor, unidad, nota, fuente_dispositivo,
          version, created_at, updated_at
        ) values (
          p_entidad_id, v_uid,
          (p_payload->>'fecha')::date,
          p_payload->>'tipo',
          (p_payload->>'valor')::numeric,
          p_payload->>'unidad',
          p_payload->>'nota',
          p_payload->>'fuente_dispositivo',
          1, now(), now()
        );
        v_resultado := 'aplicada'; v_version := 1;
      end if;

    elsif v_version is null then
      v_resultado := 'rechazada'; v_motivo := 'entidad_inexistente_o_ajena';

    elsif p_base_version <> v_version then
      v_resultado := 'conflicto'; v_motivo := 'version_desactualizada';

    elsif p_tipo_operacion = 'update' then
      -- UPDATE real; incrementar_version() eleva version en +1.
      update public.mediciones
         set fecha             = coalesce(p_payload->>'fecha', fecha)::date,
             valor             = coalesce((p_payload->>'valor')::numeric, valor),
             unidad            = coalesce(p_payload->>'unidad', unidad),
             nota              = coalesce(p_payload->>'nota', nota),
             fuente_dispositivo = coalesce(p_payload->>'fuente_dispositivo', fuente_dispositivo)
       where id = p_entidad_id and usuario_id = v_uid
         and p_entidad = 'mediciones';
      v_resultado := 'aplicada'; v_version := v_version + 1;

    elsif p_tipo_operacion = 'delete' then
      if p_entidad = 'diario_entradas' then
        -- D-16: baja lógica; el snapshot histórico no desaparece.
        update public.diario_entradas
           set deleted_at = now(),
               deleted_by_device = p_device_id,
               motivo_baja = coalesce(p_payload->>'motivo_baja', 'baja_usuario')
         where id = p_entidad_id and usuario_id = v_uid;
        v_resultado := 'aplicada'; v_version := v_version + 1;
      else
        -- DELETE físico real para las entidades de la matriz §3.3.
        -- Se repite rama por entidad con su tabla concreta:
        -- delete from public.recetas             where id=p_entidad_id and usuario_id=v_uid;
        -- delete from public.usuario_alergias    where id=p_entidad_id and usuario_id=v_uid;
        -- delete from public.objetivos_nutricionales where id=p_entidad_id and usuario_id=v_uid;
        if p_entidad = 'recetas' then
          delete from public.recetas where id = p_entidad_id and usuario_id = v_uid;
        elsif p_entidad = 'mediciones' then
          delete from public.mediciones where id = p_entidad_id and usuario_id = v_uid;
        elsif p_entidad = 'usuario_alergias' then
          delete from public.usuario_alergias where id = p_entidad_id and usuario_id = v_uid;
        elsif p_entidad = 'objetivos_nutricionales' then
          delete from public.objetivos_nutricionales
                where id = p_entidad_id and usuario_id = v_uid;
        end if;
        v_resultado := 'aplicada';
      end if;

    elsif p_tipo_operacion = 'restore' and p_entidad = 'diario_entradas' then
      update public.diario_entradas
         set deleted_at = null,
             deleted_by_device = null,
             restored_de = p_device_id,
             motivo_baja = null
       where id = p_entidad_id and usuario_id = v_uid
         and deleted_at is not null;
      v_resultado := case when found then 'aplicada' else 'rechazada' end;
      if v_resultado = 'rechazada' then v_motivo := 'no_hay_baja_activa'; end if;
      v_version := v_version + 1;
    else
      v_resultado := 'rechazada'; v_motivo := 'operacion_no_soportada_para_entidad';
    end if;

  exception
    when others then
      -- El bloque EXCEPTION revierte los cambios DML de este bloque. La fila
      -- de sync_operaciones se creó fuera del bloque y sobrevive como 'error'.
      get stacked diagnostics v_sqlstate = returned_sqlstate, v_mensaje = message_text;
      update public.sync_operaciones
         set resultado = 'error',
             ultimo_error = v_sqlstate || ': ' || v_mensaje,
             intentos = intentos + 1
       where operacion_uuid = p_operacion_uuid;
      return jsonb_build_object(
        'resultado', 'error', 'sqlstate', v_sqlstate,
        'operacion_uuid', p_operacion_uuid);
  end;

  -- 5. Cierre atómico: el DML y este UPDATE se confirman juntos.
  update public.sync_operaciones
     set resultado = v_resultado,
         aplicada_at = case when v_resultado = 'aplicada' then now() else null end,
         resultado_detalle = jsonb_build_object(
           'motivo', v_motivo,
           'payload_hash', v_hash,
           'version_anterior', p_base_version,
           'version_posterior', v_version),
         ultimo_error = null
   where operacion_uuid = p_operacion_uuid;

  return jsonb_build_object(
    'resultado', v_resultado, 'motivo', v_motivo,
    'version_anterior', p_base_version, 'version_posterior', v_version,
    'entidad', p_entidad, 'entidad_id', p_entidad_id,
    'operacion_uuid', p_operacion_uuid);
end $$;

revoke all on function public.aplicar_operacion_transaccional(
  uuid,uuid,text,uuid,text,int,text,jsonb) from public;

grant execute on function public.aplicar_operacion_transaccional(
  uuid,uuid,text,uuid,text,int,text,jsonb) to authenticated;

comment on function public.aplicar_operacion_transaccional(
  uuid,uuid,text,uuid,text,int,text,jsonb)
  is 'DANTAL_FASE1:1.4:DISENO';
```

> Notas de implementación pendientes antes de convertir este esqueleto en código real:
>
> 1. Completar la lista blanca de columnas por entidad; el fragmento anterior usa `mediciones` como ejemplo.
> 2.Resolver `fuente_id`: debe validarse contra `public.fuentes_datos` y pertenecer al usuario o ser global; no debe aceptarse ciegamente.
> 3. Decidir D-16 antes de fijar `delete` de `diario_entradas`.
> 4. Añadir comprobación de `unique` violations como `conflicto` con detalle, no como `error` genérico.
> 5. Actualizar el inventario a 15 funciones / 15 REVOKE / 13 GRANT EXECUTE.
> 6. No añadir GRANT a `service_role`: D-13 se mantiene.

### 3.5 Batería de pruebas de la RPC

| ID | Escenario | Preparación | Resultado esperado | Comprobación |
|---|---|---|---|---|
| T1 | INSERT correcto | Usuario A, `mediciones`, `base_version=1`, payload válido | `aplicada`, `version=1` | Fila creada con `usuario_id=A`; `sync_operaciones.resultado='aplicada'`, `aplicada_at` no nulo. |
| T2 | Misma `operacion_uuid` repetida | Repetir T1 con payload idéntico | `duplicada` | No hay segunda fila; no hay segunda medición. |
| T3 | Mismo UUID, payload distinto | Repetir T1 cambiando `valor` | `rechazada`, `uuid_reutilizado` | Fila original intacta. |
| T4 | UPDATE con versión correcta | Fila en `version=1`, `p_base_version=1` | `aplicada`, `version=2` | Trigger `incrementar_version` actuó una sola vez. |
| T5 | UPDATE con versión obsoleta | Fila en `version=2`, `p_base_version=1` | `conflicto` | Fila sigue en `version=2`; sin DML. |
| T6 | UPDATE de fila ajena | Usuario B intenta editar fila de A | `rechazada`, `entidad_inexistente_o_ajena` | Fila de A intacta. |
| T7 | DELETE físico de `recetas` | Receta propia | `aplicada` | Fila desaparece; no quedan hijos huérfanos. |
| T8 | DELETE de `diario_entradas` | Entrada con nutrientes snapshot | `aplicada`, baja lógica | `deleted_at` no nulo; filas de `diario_entrada_nutrientes` siguen existiendo. |
| T9 | RESTORE de baja | Salida de T8 | `aplicada`, `version+1`, `restored_de=p_device_id` | `deleted_at IS NULL`. |
| T10 | RESTORE sin baja activa | Entrada no borrada | `rechazada`, `no_hay_baja_activa` | Sin cambios. |
| T11 | Campo reservado en payload | Incluir `usuario_id` o `resultado` | `rechazada`, `campo_reservado_en_payload` | Sin DML. |
| T12 | Campo desconocido en payload | Incluir clave inventada | `rechazada` | Sin DML; la lista blanca se aplica antes del INSERT. |
| T13 | `esquema_version` incorrecta | Enviar `'1.2'` | `rechazada`, `esquema_version_no_soportada` | Sin DML. |
| T14 | Llamada como `anon` | `SET ROLE anon` | `permission denied for function` | No se crea fila de sync. |
| T15 | Error forzado en DML | Payload que viole un CHECK | `error` | Sin cambios parciales; `intentos=2`; `ultimo_error` con SQLSTATE. |
| T16 | Carrera por el mismo UUID | Dos sesiones concurrentes | Una `aplicada`, otra `duplicada` | Una sola fila destino y una sola fila de sync. |
| T17 | Carrera por la misma versión | Dos UPDATE con `base_version=1` | Una `aplicada`, otra `conflicto` | `version=2`; un solo cambio real. |
| T18 | Borrado de cuenta con snapshots | `borrar_mi_cuenta()` con diario + suplementos | Éxito | Los triggers permiten la cascada; no queda fila del usuario. |
| T19 | Borrado admin con histórico | `borrar_usuario_admin(id)` con entradas que referencian catálogo | Éxito | FK `NO ACTION DEFERRABLE` se comprueba al final y no bloquea. |
| T20 | Borrar alimento con entradas históricas | DELETE de catálogo referenciado | Debe rechazarse o exigir baja lógica | Las entradas históricas no desaparecen. |

---

## 4. Preparación del entorno de pruebas

### 4.1 Herramientas disponibles y detectadas

Comprobación local de solo lectura:

| Herramienta | Disponible | Ruta / nota |
|---|---|---|
| `psql`, `postgres`, `pg_ctl`, `initdb`, `createdb`, `pg_isready` | **No** | No hay cliente ni servidor PostgreSQL en PATH. |
| `pg_format` | **No** | Sin formateador SQL. |
| `docker`, `podman` | **No** | Sin contenedores. |
| `node`, `npm` | **No** | No puede ejecutarse el arnés de `js/alimentos.js`. |
| `git` | **No** en PATH | Existe `.git`, pero no se usa ni se hacen commits. |
| `wsl` | **Sí** | `C:\Windows\system32\wsl.exe`. |
| `winget`, `choco` | **Sí** | Gestores disponibles, **no utilizados**. |
| `python` / `py` | **Sí** | Se usó solo para inspeccionar objetos Git sueltos y el pack. |

### 4.2 Versión recomendada

**Recomendación técnica: PostgreSQL 17**, porque Supabase self-hosted y la plataforma usan 17 por defecto en 2026 (documentación oficial de Supabase: *Self-hosted Supabase ships with Postgres 17 by default*).  
**Alternativa: PostgreSQL 15** si se confirma que el proyecto real sigue en 15; en ese caso el entorno aislado debe usar 15 para reflejar el comportamiento de `auth`, RLS y `ON DELETE DEFERRABLE`.

Esta recomendación está supeditada a **D-18**. No se ha instalado nada.

### 4.3 Dependencias necesarias

| Dependencia | Para qué | Estado |
|---|---|---|
| PostgreSQL 17 server + client (`postgres`, `initdb`, `pg_ctl`, `psql`) | Ejecutar el SQL y las consultas de verificación. | No instalado. |
| `pg_dump` / `pg_restore` | Restaurar la base de pruebas. | No instalado (viene con el cliente). |
| WSL2 con Ubuntu 22.04/24.04, **o** instalador nativo de EDB | Soportar el servidor en Windows. | WSL disponible; distro no comprobada. |
| Repositorio APT de PGDG si se elige PG17 en Ubuntu | Ubuntu 24.04 trae PG16 por defecto; PG17 requiere el repo de PGDG. | No configurado. |
| `auth.users`, `auth.uid()`, roles `anon`, `authenticated`, `service_role` | El SQL 1.3 depende de ellos; PostgreSQL vanilla no los trae. | Debe crearse un shim de pruebas (§4.4). |
| Esquema base del repo (`supabase/esquema.sql`) | Recrear `perfiles`, `datos`, `avisos`, `catalogos`, `ia_uso`, `es_admin()`, `borrar_*`. | Disponible en el repo; no ejecutado. |
| Node.js (solo para D-9) | Ejecutar `js/alimentos.js` y comparar cifras. | No instalado. |

### 4.4 Shim mínimo indispensable para PostgreSQL vanilla

Este SQL es **documentación de pruebas**, no parte del migrador. Solo tendría sentido ejecutarse en la base aislada y con autorización.

```sql
-- NO EJECUTAR. SOLO EN BASE AISLADA.
create schema if not exists auth;

create table if not exists auth.users (
  id uuid primary key,
  email text
);

create or replace function auth.uid()
returns uuid
language sql
stable
set search_path = auth, public, pg_temp
as $$
  select nullif(current_setting('dantal.test_uid', true), '')::uuid;
$$;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin bypassrls;
  end if;
end $$;

grant usage on schema auth to anon, authenticated, service_role;
grant execute on function auth.uid() to anon, authenticated, service_role;
```

Simulación de sesión de usuario en las pruebas:

```sql
-- NO EJECUTAR. SOLO EN BASE AISLADA.
set role authenticated;
set dantal.test_uid = '11111111-1111-4111-8111-111111111111';
reset role;
```

### 4.5 Procedimiento de instalación (`NO EJECUTAR`)

Opción A — WSL2 + PGDG (recomendada para PG17):

```bash
# NO EJECUTAR SIN AUTORIZACIÓN
wsl --install -d Ubuntu-22.04
# Dentro de WSL:
sudo apt update
sudo apt install -y curl ca-certificates gnupg lsb-release
sudo install -d /usr/share/postgresql-common/pgdg
sudo curl -o /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc \
  https://www.postgresql.org/media/keys/ACCC4CF8.asc
sudo sh -c 'echo "deb [signed-by=/usr/share/postgresql-common/pgdg/apt.postgresql.org.asc] https://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list'
sudo apt update
sudo apt install -y postgresql-17 postgresql-client-17
psql --version
pg_isready
```

Opción B — Windows nativo (EDB installer):

```text
# NO EJECUTAR SIN AUTORIZACIÓN
1. Descargar el instalador de PostgreSQL 17 de EDB.
2. Instalar solo servidor + cliente + pgAdmin si se desea; sin extensiones extra.
3. Verificar: psql --version, pg_isready.
```

Opción C — si D-18 decide PostgreSQL 15: sustituir `postgresql-17` por `postgresql-15`. No mezclar versiones entre base de origen y destino de `pg_dump`.

### 4.6 Restauración de la base de pruebas (`NO EJECUTAR`)

Fuente recomendada: **esquema del repo + datos sintéticos**. Sin conexión a Supabase.

```bash
# NO EJECUTAR SIN AUTORIZACIÓN
createdb dantal_fase1_test
psql -v ON_ERROR_STOP=1 -d dantal_fase1_test -f supabase/esquema.sql
psql -v ON_ERROR_STOP=1 -d dantal_fase1_test -f <shim_de_autenticacion.sql>
psql -v ON_ERROR_STOP=1 -d dantal_fase1_test -f <datos_sinteticos.sql>
```

Si más adelante el propietario autoriza un volcado sanitizado:

```bash
# NO EJECUTAR SIN AUTORIZACIÓN EXPRESA
pg_dump -Fc --no-owner --no-acl -d <base_origen_sanitizada> -f dantal_base.dump
dropdb dantal_fase1_test
createdb dantal_fase1_test
pg_restore -v ON_ERROR_STOP=1 -d dantal_fase1_test dantal_base.dump
```

Reglas:

- El volcado de origen **no debe contener datos personales reales**.
- No se debe conectar a Supabase para exportar sin autorización escrita.
- Cada intento de validación empieza desde una base recién restaurada; nunca se reutiliza una base con fallos previos.

### 4.7 Ejecución controlada del SQL (`NO EJECUTAR`)

```bash
# NO EJECUTAR SIN AUTORIZACIÓN
psql -v ON_ERROR_STOP=1 -d dantal_fase1_test -f DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql
```

Controles:

- `ON_ERROR_STOP=1` para que cualquier error detenga el script.
- El propio archivo tiene `begin;` (línea 78) y `commit;` (línea 1901): un error antes del `commit` deja **cero** cambios.
- No usar `CREATE INDEX CONCURRENTLY` (no aparece en el archivo).
- Registrar salida completa a un log local antes de cualquier comparación.
- Solo después de un `commit` correcto se ejecutan las comprobaciones de §4.8.

### 4.8 Verificación posterior a la ejecución

```sql
-- NO EJECUTAR. SOLO EN BASE AISLADA DESPUÉS DEL COMMIT AUTORIZADO.

-- Inventario estructural
select count(*) filter (where relkind='r') as tablas,
       count(*) filter (where relkind='v') as vistas
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public';

select count(*) as policies_totales from pg_policies where schemaname='public';

select count(*) as rls_habilitadas
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relkind='r' and c.relrowsecurity;

select count(*) as funciones_con_search_path
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public'
  and p.proconfig @> array['search_path=public, auth, pg_temp'];

-- No debe haber objetos ajenos con nombre de esta migración sin etiqueta
select c.relname, obj_description(c.oid)
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public'
  and c.relname like any(array['%alimento%','%diario%','%sync%'])
  and obj_description(c.oid) is distinct from 'DANTAL_FASE1:1.3';

-- Vistas con security_invoker
select c.relname, c.reloptions
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relkind='v'
  and c.relname in ('vw_identificador_principal','vw_consumo_diario','vw_nutricion_resumen');
```

Pruebas funcionales a ejecutar con roles:

| Grupo | Prueba | Método |
|---|---|---|
| RLS | Usuario A no ve filas de usuario B | `SET ROLE authenticated; SET dantal.test_uid=...; SELECT ...` |
| RLS | `anon` no ve ninguna tabla nueva | `SET ROLE anon; SELECT ...` debe fallar o devolver 0. |
| Permisos | `authenticated` no puede INSERT en `sync_operaciones` | Expected: `permission denied`. |
| Permisos | `authenticated` sí puede UPDATE en tabla con trigger tras `REVOKE ... FROM PUBLIC` | Verifica que los triggers no necesitan EXECUTE del usuario. |
| Funciones | `es_admin()` devuelve falso para no admin, verdadero para admin | Dos `test_uid` distintos. |
| Funciones | `borrar_mi_cuenta()` elimina usuario con snapshots | Prueba T18 de §3.5. |
| FK | Borrar alimento referenciado por diario | Prueba T20 de §3.5. |
| FK | Borrar cuenta con entradas + catálogo | Prueba T19 de §3.5. |
| D-9 | Comparar snapshots con cálculo JS | Requiere Node; pendiente. |

---

## 5. Revisión de rollback

### 5.1 Hechos comprobados en el SQL 1.3

- `begin;` aparece una vez, en la línea 78.
- `commit;` aparece una vez, en la línea 1901.
- No hay `rollback;` en el archivo.
- No hay `CREATE INDEX CONCURRENTLY`, que no es transaccional y rompería esta estrategia.
- Todas las compuertas de preflight se ejecutan dentro de esa transacción.

### 5.2 Rollback antes de `COMMIT`

Si el script se ejecuta en una sesión y se emite `ROLLBACK;` antes de la línea 1901, PostgreSQL revierte **todas** las sentencias del archivo: tablas, tipos, índices, vistas, policies, triggers, funciones, GRANT y REVOKE incluidos. DDL es transaccional en PostgreSQL.

También se revierte automáticamente si:

- Una compuerta hace `RAISE EXCEPTION`.
- `psql` se ejecuta con `ON_ERROR_STOP=1` y aparece un error.
- La conexión se cae antes del `commit`.

En ese escenario el estado final es equivalente al inicial: no queda «media migración». Es el camino de rollback preferido y no necesita script compensatorio.

### 5.3 Fallo durante la migración

| Momento del fallo | Comportamiento | Acción |
|---|---|---|
| Preflight detecta objeto ajeno | `RAISE EXCEPTION` antes de crear nada. | Revisar el objeto ajeno; no borrarlo. Corregir el borrador o pedir decisión. |
| Fallo al crear tabla/tipo/índice | Error dentro de la transacción. | La transacción se aborta; `ROLLBACK` automático al desconectar. |
| Fallo al crear policy o trigger | Igual. | Sin objetos parciales. |
| Fallo en etiquetado/verificación final | Igual. | Sin `commit`; no queda estado publicado. |
| Caída de red / sesión | PostgreSQL aborta la transacción al cerrar la conexión. | Reintentar desde una base limpia. |

**No existe un modo seguro de «seguir desde donde falló» dentro de la misma transacción.** Cada reintento parte de cero.

### 5.4 Recuperación después de `COMMIT`

**Después de `COMMIT` ya no existe `ROLLBACK` posible.** Cualquier afirmación en sentido contrario sería falsa.

Opciones reales, todas con decisión del propietario:

1. **Migración compensatoria**: script nuevo y revisado que elimine solo objetos con `comment = 'DANTAL_FASE1:1.3'`, en orden inverso de dependencias (policies → triggers → vistas → funciones → tablas). Debe escribirse y probarse; **no existe hoy**.
2. **PITR / restore**: restaurar la base a un momento anterior al `commit`. Implica ventana de pérdida de datos y es APTA solo si hay backups/PITR habilitados.
3. **Recrear desde cero**: en el entorno aislado, `dropdb` + `createdb` + `pg_restore` + nueva ejecución. Es la opción recomendada para pruebas.

Si se hubieran importado datos, la compensación no se limita a `DROP`: habría que borrar esos registros por criterio explícito. El SQL 1.3 no importa datos, pero el plan futuro podría hacerlo.

### 5.5 Restauración desde copia de seguridad

| Escenario | Procedimiento | Precaución |
|---|---|---|
| Base aislada de pruebas | `dropdb dantal_fase1_test` → `createdb` → `pg_restore -d ...` → reintentar. | Rápido y seguro; no afecta a producción. |
| Entorno con datos semilla | Restaurar dump semilla + shim + esquema base. | No reutilizar la base fallida. |
| Supabase real, **solo si el propietario autoriza** | Usar PITR a timestamp anterior al `commit` o restore full. | Requiere knowledge de hora exacta, ventana de datos y aprobación; no se ejecuta en esta fase. |
| Commit confirmado con minutos de uso real | No hay «deshacer» limpio: compensación o PITR con pérdida. | Decisión explícita; documentar hora y alcance. |

### 5.6 Regla que debe quedar escrita

> `ROLLBACK` solo protege la ventana entre `BEGIN` y `COMMIT`.  
> Una vez confirmado el `COMMIT`, la recuperación es una operación distinta: migración compensatoria, PITR o restauración desde copia.  
> Ningún documento de esta fase debe decir que un `COMMIT` puede revertirse con un `ROLLBACK` posterior.

---

## 6. Riesgos restantes

| Riesgo | Impacto | Mitigación / estado |
|---|---|---|
| D-14 sin texto original | El histórico de objetivos/peso/medidas del Bloque F no puede validarse. | Pedir fragmento literal (§2.1). No inventar. |
| Ausencia de autorización D-15 | Ninguna prueba dinámica puede realizarse. | Esperar autorización expresa, preferiblemente limitada primero a base de pruebas. |
| `auth.uid()` y `auth.users` no existen en PostgreSQL vanilla | El SQL fallaría fuera de Supabase si no se crea el shim. | Shim documentado en §4.4, no ejecutado. |
| `SECURITY DEFINER` en la RPC futura | Puede saltarse RLS si la comprobación de propiedad falla. | Todas las ramas llevan `usuario_id = v_uid`; pruebas T6 y T14. |
| Triggers de snapshot con cascada | Si el orden de borrado no es el esperado, `borrar_mi_cuenta()` podría fallar. | Pruebas T18/T19. Diseño actual distingue padre presente vs. eliminado. |
| Baja lógica vs. DELETE físico en diario | Cambia semántica de sincronización y conservación. | Decisión D-16 antes de implementar la RPC. |
| Trazabilidad administrativa ausente | No puede auditarse quién borró una cuenta desde el panel. | Propuesta: tabla `auditoria_administrativa` con `actor_id`, `accion`, `target_usuario_id` **sin FK en cascada**, `motivo`, `created_at`. Solo escritura por funciones `SECURITY DEFINER`; `anon` sin acceso. **No implementar en esta fase.** |
| D-9 sin ejecución de JS | No hay evidencia de que los snapshots-SQL coincidan con los cálculos reales. | Requiere Node + datos semilla. No se afirma equivalencia. |
| Herramientas ausentes | No se puede validar sintaxis real de ~100 KB de SQL. | Instalación pendiente de autorización. |
| Preflight estricto | Si el propio intento anterior dejó objetos etiquetados de forma distinta, abortará. | Revisión humana; no limpieza global. |
| Transacción única larga | Puede mantener bloqueos y catalog locks durante toda la migración. | Aceptable en ventana controlada; documentar en el plan de ejecución. |
| `service_role` con `403 42501` real | Sigue igual hasta que se ejecute y verifique el SQL. | No se promete cambio sin ejecución. |
| Inventario de funciones cambiará con la RPC | 14 → 15 funciones; 12 → 13 GRANT. | Actualizar auditoría al implementar, no antes. |

---

## 7. Decisiones que debe tomar el propietario

| ID | Decisión | Opciones | Recomendación técnica | Estado |
|---|---|---|---|---|
| D-2 | Índice de búsqueda de alimentos | A = btree · B = `pg_trgm` | **A** (ya reflejado en el SQL; no instalar extensión). | Pendiente de aprobación. |
| D-7 | Precedencia de catálogo local vs. global | A = local gana · B = global gana | **A**. | Pendiente. |
| D-10 | Estrategia de carga de datos | A = todo en un commit · B = por lotes · C = validación y carga diferida tras compuertas | **C**. | Pendiente. |
| D-12 | Política de administrador sobre tablas nuevas | A = matriz RLS de 37 tablas revisada · B = `service_role` amplio | **A**. | Pendiente. |
| D-13 | Privilegios de `service_role` | A = sin GRANT de tabla nuevo · B = ampliar | **A**. | Pendiente. |
| D-14 | Texto literal del Bloque F | Pegar fragmento exacto | No hay alternativa técnica. | **Bloqueante.** |
| D-15 | Autorización de ejecución | A = solo base de pruebas aislada · B = también producción · C = ninguna | **A**, por ahora. | **Bloqueante.** |
| D-16 | `delete` de `diario_entradas` | A = baja lógica · B = DELETE físico | **A**. | Nueva, pendiente. |
| D-17 | Auditoría de acciones admin | A = tabla de auditoría en fase posterior · B = sin auditoría | **A**. | Nueva, pendiente. |
| D-18 | Versión de PostgreSQL aislado | A = 17 · B = 15 | **A**; B si se confirma que producción sigue en 15. | Nueva, pendiente. |
| D-19 | Origen del esquema base de pruebas | A = `supabase/esquema.sql` + sintéticos · B = volcado sanitizado | **A**. | Nueva, pendiente. |

No se solicita autorización para Fase 2, ni para commits, ni para modificar código.

---

## 8. Veredicto de preparación para pruebas

**Veredicto: APTO CON CONDICIONES PARA PREPARAR LA VALIDACIÓN; NO APTO PARA EJECUTAR.**

La Fase 1.4 deja cerradas las incidencias que podían cerrarse con información disponible: HALLAZGOS 1-4, el falso estado `aplicada`, la matriz RLS/permisos, la justificación de 14/14/12, el análisis de `es_admin()`/`borrar_*()` frente a las FK y el diseño completo de la RPC transaccional futura con sus pruebas.

**Condiciones que deben cumplirse antes de pasar a la ejecución:**

1. El propietario entrega el texto original del Bloque F (D-14), o acepta dejarlo documentado como pendiente con su impacto.
2. El propietario autoriza expresamente la creación de un entorno PostgreSQL aislado (D-15, opción A recomendada).
3. Se decide D-18 (17 o 15) y D-19 (origen del esquema base).
4. Se decide D-16 antes de implementar la RPC de §3.
5. Se instalan las dependencias **después** de la autorización, nunca antes.
6. Se ejecuta primero en base de pruebas, con `ON_ERROR_STOP=1`, desde una base recién restaurada.
7. Solo con todas las compuertas en verde se plantea una siguiente fase; esta fase termina aquí.

**Estado final de esta sesión:** sin SQL ejecutado, sin Supabase modificado, sin código modificado, sin dependencias instaladas, sin Fase 2 iniciada y sin commits. Se espera autorización expresa.
