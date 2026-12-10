-- =====================================================================
-- MiEntrenamiento · PARCHE DE AUDITORÍA FASE 1.8
-- ---------------------------------------------------------------------
-- ENTORNO LOCAL / COPIA DE TRABAJO. NO PRODUCCIÓN.
-- Se aplica DESPUÉS de SQL_PROPUESTO_FASE_1.sql y SQL_PROPUESTO_FASE_1_7.sql.
-- NO sobrescribe ninguna versión anterior.
--
-- Amplía la corrección de referencias al resto del modelo:
--   · fuente_id en todas las tablas escritas por usuario;
--   · alimento_id / alimento_ingrediente_id / racion_id;
--   · momento_id, receta_version_id, correccion_de, diario_entrada_id;
--   · perfil_version_id y peso_referencia_id.
--
-- Reutiliza fuente_visible(uuid), alimento_visible(uuid), receta_visible(uuid)
-- y auth.uid(). No añade permisos administrativos nuevos.
-- =====================================================================

\set ON_ERROR_STOP on

-- ---------------------------------------------------------------------
-- 1. Helper para autorreferencia de diario (evita recursión RLS)
-- ---------------------------------------------------------------------
create or replace function public.diario_entrada_propia(p_id uuid) returns boolean
language sql stable security definer
set search_path = public, auth, pg_temp
as $$
  select exists (
    select 1 from public.diario_entradas e
    where e.id = p_id and e.usuario_id = auth.uid()
  );
$$;

revoke all on function public.diario_entrada_propia(uuid) from public;
grant execute on function public.diario_entrada_propia(uuid) to authenticated, service_role;

comment on function public.diario_entrada_propia(uuid) is
  'Fase 1.8 — entrada de diario propia según auth.uid(); evita recursión RLS';

-- ---------------------------------------------------------------------
-- 2. fuente_id en alimentos y recetas
-- ---------------------------------------------------------------------
drop policy if exists "alimentos propios: insertar" on public.alimentos;
create policy "alimentos propios: insertar" on public.alimentos
for insert to authenticated
with check (
  auth.uid() is not null
  and usuario_id = auth.uid()
  and visibilidad in ('privada','compartida')
  and public.fuente_visible(fuente_id)
);

drop policy if exists "alimentos propios: editar" on public.alimentos;
create policy "alimentos propios: editar" on public.alimentos
for update to authenticated
using (usuario_id = auth.uid())
with check (
  auth.uid() is not null
  and usuario_id = auth.uid()
  and visibilidad in ('privada','compartida')
  and public.fuente_visible(fuente_id)
);

drop policy if exists "recetas propias: insertar" on public.recetas;
create policy "recetas propias: insertar" on public.recetas
for insert to authenticated
with check (
  auth.uid() is not null
  and usuario_id = auth.uid()
  and visibilidad in ('privada','compartida')
  and public.fuente_visible(fuente_id)
);

drop policy if exists "recetas propias: editar" on public.recetas;
create policy "recetas propias: editar" on public.recetas
for update to authenticated
using (usuario_id = auth.uid())
with check (
  auth.uid() is not null
  and usuario_id = auth.uid()
  and visibilidad in ('privada','compartida')
  and public.fuente_visible(fuente_id)
);

-- ---------------------------------------------------------------------
-- 3. fuente_id en perfil nutricional y alergias del usuario
-- ---------------------------------------------------------------------
drop policy if exists "perfil nutricional: propio" on public.perfil_nutricional_versiones;
create policy "perfil nutricional: propio" on public.perfil_nutricional_versiones
for all to authenticated
using (auth.uid() is not null and auth.uid() = usuario_id and public.fuente_visible(fuente_id))
with check (auth.uid() is not null and auth.uid() = usuario_id and public.fuente_visible(fuente_id));

drop policy if exists "alergias: propias" on public.usuario_alergias;
create policy "alergias: propias" on public.usuario_alergias
for all to authenticated
using (auth.uid() is not null and auth.uid() = usuario_id and public.fuente_visible(fuente_id))
with check (auth.uid() is not null and auth.uid() = usuario_id and public.fuente_visible(fuente_id));

-- ---------------------------------------------------------------------
-- 4. Hijos de alimentos: fuente_id + referencias al alimento
-- ---------------------------------------------------------------------
drop policy if exists "alergenos alimento: dueño" on public.alimento_alergenos;
create policy "alergenos alimento: dueño" on public.alimento_alergenos
for all to authenticated
using (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id))
with check (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id));

drop policy if exists "conversiones: dueño" on public.alimento_conversiones;
create policy "conversiones: dueño" on public.alimento_conversiones
for all to authenticated
using (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id))
with check (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id));

drop policy if exists "identificadores: dueño" on public.alimento_identificadores;
create policy "identificadores: dueño" on public.alimento_identificadores
for all to authenticated
using (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id))
with check (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id));

drop policy if exists "info comercial: dueño" on public.alimento_info_comercial;
create policy "info comercial: dueño" on public.alimento_info_comercial
for all to authenticated
using (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id))
with check (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id));

drop policy if exists "ingredientes: dueño" on public.alimento_ingredientes;
create policy "ingredientes: dueño" on public.alimento_ingredientes
for all to authenticated
using (
  public.alimento_propio(alimento_id)
  and (alimento_ingrediente_id is null or public.alimento_visible(alimento_ingrediente_id))
  and public.fuente_visible(fuente_id)
)
with check (
  public.alimento_propio(alimento_id)
  and (alimento_ingrediente_id is null or public.alimento_visible(alimento_ingrediente_id))
  and public.fuente_visible(fuente_id)
);

drop policy if exists "multimedia: dueño" on public.alimento_multimedia;
create policy "multimedia: dueño" on public.alimento_multimedia
for all to authenticated
using (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id))
with check (public.alimento_propio(alimento_id) and public.fuente_visible(fuente_id));

drop policy if exists "nutrientes alimento: dueño" on public.alimento_nutrientes;
create policy "nutrientes alimento: dueño" on public.alimento_nutrientes
for all to authenticated
using (
  public.alimento_propio(alimento_id)
  and (racion_id is null or exists (
        select 1 from public.alimento_raciones r
        where r.id = racion_id and public.alimento_visible(r.alimento_id)
      ))
  and public.fuente_visible(fuente_id)
)
with check (
  public.alimento_propio(alimento_id)
  and (racion_id is null or exists (
        select 1 from public.alimento_raciones r
        where r.id = racion_id and public.alimento_visible(r.alimento_id)
      ))
  and public.fuente_visible(fuente_id)
);

-- ---------------------------------------------------------------------
-- 5. Consumos de suplementos y sus snapshots
-- ---------------------------------------------------------------------
drop policy if exists "consumos suplemento: insertar" on public.consumos_suplemento;
create policy "consumos suplemento: insertar" on public.consumos_suplemento
for insert to authenticated
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and public.alimento_visible(alimento_id)
  and (diario_entrada_id is null or public.diario_entrada_propia(diario_entrada_id))
  and public.fuente_visible(fuente_id)
);

drop policy if exists "consumos suplemento: editar" on public.consumos_suplemento;
create policy "consumos suplemento: editar" on public.consumos_suplemento
for update to authenticated
using (auth.uid() = usuario_id)
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and public.alimento_visible(alimento_id)
  and (diario_entrada_id is null or public.diario_entrada_propia(diario_entrada_id))
  and public.fuente_visible(fuente_id)
);

drop policy if exists "consumo nutrientes: insertar" on public.consumo_suplemento_nutrientes;
create policy "consumo nutrientes: insertar" on public.consumo_suplemento_nutrientes
for insert to authenticated
with check (
  exists (
    select 1 from public.consumos_suplemento c
    where c.id = consumo_id and c.usuario_id = auth.uid()
  )
  and public.fuente_visible(fuente_id)
);

drop policy if exists "diario nutrientes: insertar" on public.diario_entrada_nutrientes;
create policy "diario nutrientes: insertar" on public.diario_entrada_nutrientes
for insert to authenticated
with check (
  exists (
    select 1 from public.diario_entradas e
    where e.id = entrada_id and e.usuario_id = auth.uid()
  )
  and public.fuente_visible(fuente_id)
);

-- ---------------------------------------------------------------------
-- 6. Diario: momento, versión de receta y corrección
-- ---------------------------------------------------------------------
drop policy if exists "diario: insertar" on public.diario_entradas;
create policy "diario: insertar" on public.diario_entradas
for insert to authenticated
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and (alimento_id   is null or public.alimento_visible(alimento_id))
  and (receta_id     is null or public.receta_visible(receta_id))
  and (suplemento_id is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
  and exists (
    select 1 from public.diario_momentos m
    where m.id = momento_id
      and ((m.usuario_id is null and m.activo) or m.usuario_id = auth.uid())
  )
  and (receta_version_id is null or exists (
        select 1 from public.receta_versiones rv
        where rv.id = receta_version_id and public.receta_visible(rv.receta_id)
      ))
  and (correccion_de is null or public.diario_entrada_propia(correccion_de))
);

drop policy if exists "diario: editar" on public.diario_entradas;
create policy "diario: editar" on public.diario_entradas
for update to authenticated
using (auth.uid() = usuario_id)
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and (alimento_id   is null or public.alimento_visible(alimento_id))
  and (receta_id     is null or public.receta_visible(receta_id))
  and (suplemento_id is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
  and exists (
    select 1 from public.diario_momentos m
    where m.id = momento_id
      and ((m.usuario_id is null and m.activo) or m.usuario_id = auth.uid())
  )
  and (receta_version_id is null or exists (
        select 1 from public.receta_versiones rv
        where rv.id = receta_version_id and public.receta_visible(rv.receta_id)
      ))
  and (correccion_de is null or public.diario_entrada_propia(correccion_de))
);

-- ---------------------------------------------------------------------
-- 7. Usos de receta y objetivos nutricionales
-- ---------------------------------------------------------------------
drop policy if exists "usos receta: propios" on public.receta_usos;
create policy "usos receta: propios" on public.receta_usos
for insert to authenticated
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and public.receta_visible(receta_id)
  and (receta_version_id is null or exists (
        select 1 from public.receta_versiones rv
        where rv.id = receta_version_id and public.receta_visible(rv.receta_id)
      ))
  and (diario_entrada_id is null or public.diario_entrada_propia(diario_entrada_id))
);

drop policy if exists "objetivos: propios" on public.objetivos_nutricionales;
create policy "objetivos: propios" on public.objetivos_nutricionales
for all to authenticated
using (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and exists (
    select 1 from public.perfil_nutricional_versiones p
    where p.id = perfil_version_id and p.usuario_id = auth.uid()
  )
  and (peso_referencia_id is null or exists (
        select 1 from public.mediciones m
        where m.id = peso_referencia_id and m.usuario_id = auth.uid()
      ))
)
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and exists (
    select 1 from public.perfil_nutricional_versiones p
    where p.id = perfil_version_id and p.usuario_id = auth.uid()
  )
  and (peso_referencia_id is null or exists (
        select 1 from public.mediciones m
        where m.id = peso_referencia_id and m.usuario_id = auth.uid()
      ))
);

-- ---------------------------------------------------------------------
-- 8. alimento_relaciones.revisado_por: no atribuir revisión a otro usuario
-- ---------------------------------------------------------------------
drop policy if exists "relaciones: dueño" on public.alimento_relaciones;
create policy "relaciones: dueño" on public.alimento_relaciones
for all to authenticated
using (
  (
    (public.alimento_propio(alimento_a) and public.alimento_visible(alimento_b))
    or (public.alimento_propio(alimento_b) and public.alimento_visible(alimento_a))
  )
  and (revisado_por is null or revisado_por = auth.uid())
)
with check (
  (
    (public.alimento_propio(alimento_a) and public.alimento_visible(alimento_b))
    or (public.alimento_propio(alimento_b) and public.alimento_visible(alimento_a))
  )
  and (revisado_por is null or revisado_por = auth.uid())
);

-- ---------------------------------------------------------------------
-- 9. evaluar_restricciones(uuid): la función es SECURITY DEFINER y recibe
--    el alimento como parámetro del cliente. Sin esta guardia, A puede
--    leer las declaraciones de alérgenos del alimento privado de B con
--    RLS bypassed. Se reutiliza alimento_visible(); no se crea otra función.
-- ---------------------------------------------------------------------
create or replace function public.evaluar_restricciones(p_alimento_id uuid)
returns table(alergeno_codigo text, nivel text, detalle text)
language sql stable security definer
set search_path = public, auth, pg_temp
as $$
  with declaraciones as (
    select aa.alergeno_codigo,
           bool_or(aa.estado in ('presente','trazas')) as hay_riesgo,
           bool_and(aa.estado = 'ausencia_confirmada') as todo_confirmado,
           bool_or(f.tipo in ('catalogo','fabricante')) as fuente_fiable
    from public.alimento_alergenos aa
    join public.fuentes_datos f on f.id = aa.fuente_id
    where aa.alimento_id = p_alimento_id
      and public.alimento_visible(p_alimento_id)
    group by aa.alergeno_codigo
  ),
  persona as (
    select ua.alergeno_codigo from public.usuario_alergias ua
    where ua.usuario_id = auth.uid() and ua.estado = 'activa'
  ),
  universo as (
    select alergeno_codigo from declaraciones
    union
    select alergeno_codigo from persona
  )
  select u.alergeno_codigo,
         case
           when coalesce(d.hay_riesgo, false) then 'riesgo'
           when p.alergeno_codigo is not null
                and coalesce(d.todo_confirmado, false)
                and coalesce(d.fuente_fiable, false) then 'seguro'
           else 'insuficiente'
         end as nivel,
         case
           when coalesce(d.hay_riesgo, false) then 'Presente o trazas declaradas'
           when p.alergeno_codigo is not null
                and coalesce(d.todo_confirmado, false)
                and coalesce(d.fuente_fiable, false) then 'Ausencia confirmada por fuente fiable'
           else 'No se puede garantizar; comprueba la etiqueta'
         end as detalle
  from universo u
  left join declaraciones d on d.alergeno_codigo = u.alergeno_codigo
  left join persona p on p.alergeno_codigo = u.alergeno_codigo;
$$;

-- ---------------------------------------------------------------------
-- 10. registrar_operacion_pendiente(): la comprobación de idempotencia
--     era SECURITY DEFINER y buscaba solo por operacion_uuid, por lo que
--     A podía sondear el UUID de una operación de B y recibir su resultado.
--     Se acota al usuario autenticado. No se toca el resto de la función.
-- ---------------------------------------------------------------------
create or replace function public.registrar_operacion_pendiente(
  p_operacion_uuid uuid,
  p_device_id uuid,
  p_entidad text,
  p_entidad_id uuid,
  p_tipo_operacion text,
  p_base_version integer,
  p_esquema_version text,
  p_payload jsonb default '{}'::jsonb
) returns jsonb
language plpgsql security definer
set search_path = public, auth, pg_temp
as $function$
declare
  v_uid uuid := auth.uid();
  v_resultado text;
  v_motivo text;
  v_version_actual int;
  v_guardado jsonb;
begin
  -- El usuario NUNCA se recibe como parámetro: siempre se toma del JWT.
  if v_uid is null then
    raise exception 'Se requiere una sesión autenticada';
  end if;

  -- Idempotencia real: una operación repetida no genera cambios repetidos.
  -- Fase 1.8: el UUID de operación también se acota al usuario autenticado.
  select jsonb_build_object(
           'resultado', 'duplicada', 'resultado_original', resultado,
           'operacion_uuid', operacion_uuid
         )
    into v_guardado
    from public.sync_operaciones
   where operacion_uuid = p_operacion_uuid
     and usuario_id = v_uid;
  if v_guardado is not null then
    return v_guardado;
  end if;

  -- Listas blancas estrictas de entidad y operación.
  if p_entidad not in ('diario_entradas','recetas','mediciones',
                       'usuario_alergias','objetivos_nutricionales')
     or p_tipo_operacion not in ('insert','update','delete','restore') then
    return jsonb_build_object('resultado','rechazada','motivo','entidad_u_operacion_no_permitida',
                              'operacion_uuid',p_operacion_uuid);
  end if;

  -- Campos reservados: el cliente no puede enviarlos aunque todavía no haya DML.
  if p_payload ?| array['id','usuario_id','version','created_at','updated_at',
                        'deleted_at','deleted_by_device','restored_de',
                        'aplicada_at','resultado','resultado_detalle','intentos',
                        'ultimo_error','operacion_uuid'] then
    return jsonb_build_object('resultado','rechazada','motivo','campo_reservado_en_payload',
                              'operacion_uuid',p_operacion_uuid);
  end if;

  -- Propiedad y versión, con consultas estáticas (sin SQL dinámico).
  v_version_actual := case p_entidad
    when 'diario_entradas' then
      (select version from public.diario_entradas where id=p_entidad_id and usuario_id=v_uid)
    when 'recetas' then
      (select version from public.recetas where id=p_entidad_id and usuario_id=v_uid)
    when 'mediciones' then
      (select version from public.mediciones where id=p_entidad_id and usuario_id=v_uid)
    when 'usuario_alergias' then
      (select version from public.usuario_alergias where id=p_entidad_id and usuario_id=v_uid)
    when 'objetivos_nutricionales' then
      (select version from public.objetivos_nutricionales where id=p_entidad_id and usuario_id=v_uid)
  end;

  if v_version_actual is null then
    return jsonb_build_object('resultado','rechazada','motivo','entidad_inexistente_o_ajena',
                              'operacion_uuid',p_operacion_uuid);
  end if;
  if p_base_version <> v_version_actual then
    return jsonb_build_object('resultado','conflicto','version_actual',v_version_actual,
                              'operacion_uuid',p_operacion_uuid);
  end if;

  v_resultado := 'registrada';
  v_motivo := 'pendiente_de_rpc_transaccional';

  insert into public.sync_operaciones (
    operacion_uuid, usuario_id, device_id, entidad, entidad_id, tipo_operacion,
    base_version, esquema_version, payload, aplicada_at, resultado, resultado_detalle
  ) values (
    p_operacion_uuid, v_uid, p_device_id, p_entidad, p_entidad_id, p_tipo_operacion,
    p_base_version, p_esquema_version, p_payload, null, v_resultado,
    jsonb_build_object('motivo',v_motivo,'version_actual',v_version_actual)
  );

  -- Si la inserción falla, la excepción revierte toda la transacción: nunca
  -- queda una operación marcada como aplicada sin DML real.
  return jsonb_build_object('resultado',v_resultado,'motivo',v_motivo,
                            'version_actual',v_version_actual,
                            'entidad',p_entidad,'entidad_id',p_entidad_id,
                            'operacion_uuid',p_operacion_uuid);
end $function$;

-- ---------------------------------------------------------------------
-- Fin del parche Fase 1.8
-- ---------------------------------------------------------------------
