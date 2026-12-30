-- DanTal · Eliminar un mensaje propio («Tus mensajes», 2026-12-30)
-- PREPARADO, SIN EJECUTAR. Solo con autorización expresa de Daniel.
-- Idempotente. Sin esto, eliminar un mensaje ya enviado falla en
-- claro y el mensaje sigue en la lista; nada se borra a medias.
create or replace function public.borrar_mi_incidencia(p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  delete from public.incidencias where id = p_id and autor_id = auth.uid();
  get diagnostics n = row_count;
  return n > 0;
end $$;
revoke all on function public.borrar_mi_incidencia(uuid) from public, anon;
grant execute on function public.borrar_mi_incidencia(uuid) to authenticated;
select exists(select 1 from pg_proc where proname='borrar_mi_incidencia') as correccion_aplicada;
