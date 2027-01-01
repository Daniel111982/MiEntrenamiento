-- =====================================================================
-- DanTal · Aceptación de la política por la propia cuenta (reaceptación)
-- ---------------------------------------------------------------------
-- SQL NUEVO Y SEPARADO: no está aplicado en producción. Ejecutar en el
-- SQL Editor de Supabase antes de publicar la app que llama a la RPC.
-- Si la app saliera antes, la aceptación seguiría guardándose en el
-- dispositivo (estado.rgpd) y la app reintentaría el registro en el
-- servidor en la siguiente sincronización; no se bloquea a nadie.
--
-- Hasta ahora la aceptación solo llegaba a perfiles al crear la cuenta
-- (guardar_aceptacion_politica, server-only). Al reaceptar una versión
-- nueva, el registro vivía solo en el dispositivo y en el JSON
-- sincronizado. Esta RPC deja constancia junto a la cuenta:
--
--   · aceptar_mi_politica(p_version): la llama la persona autenticada
--     sobre SU propio perfil (auth.uid()); no acepta otro usuario.
--   · Respeta el trigger proteger_campos: marca «dantal.canje = si»
--     dentro de la transacción, igual que guardar_aceptacion_politica
--     y el canje beta, porque el trigger revierte politica_* si lo
--     toca un usuario normal directamente.
--   · La fecha la pone el servidor (now()), no el cliente.
--   · No permite bajar de versión: si ya consta una versión mayor,
--     devuelve error y no toca nada. Versiones «mayor.menor» numéricas.
--
-- Idempotente: se puede ejecutar más de una vez.
-- =====================================================================

create or replace function public.aceptar_mi_politica(p_version text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_version text := trim(coalesce(p_version, ''));
  v_actual text;
  v_fecha timestamptz;
begin
  if v_uid is null then
    raise exception 'Necesitas una sesión para aceptar la política.'
      using errcode = '42501';
  end if;
  if v_version !~ '^[0-9]+\.[0-9]+$' or length(v_version) > 20 then
    raise exception 'Versión de política inválida.';
  end if;

  select politica_version into v_actual
    from public.perfiles
   where id = v_uid
   for update;
  if not found then
    raise exception 'No existe el perfil del usuario.';
  end if;

  if v_actual ~ '^[0-9]+\.[0-9]+$'
     and (split_part(v_version, '.', 1)::int, split_part(v_version, '.', 2)::int)
       < (split_part(v_actual, '.', 1)::int, split_part(v_actual, '.', 2)::int) then
    raise exception 'Ya consta aceptada una versión posterior de la política (%).', v_actual;
  end if;

  perform set_config('dantal.canje', 'si', true);

  update public.perfiles
     set politica_version = v_version,
         politica_aceptada_en = now(),
         actualizado = now()
   where id = v_uid
  returning politica_aceptada_en into v_fecha;

  return jsonb_build_object(
    'ok', true,
    'politica_version', v_version,
    'politica_aceptada_en', v_fecha
  );
end;
$$;

comment on function public.aceptar_mi_politica(text) is
  'Registra la aceptación de la política en el perfil de la persona autenticada (reaceptación). Respeta proteger_campos vía dantal.canje.';

revoke all on function public.aceptar_mi_politica(text) from public, anon;
grant execute on function public.aceptar_mi_politica(text) to authenticated;
