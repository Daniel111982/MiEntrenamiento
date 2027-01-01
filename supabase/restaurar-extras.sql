-- DanTal · Extras de restauración (lo que el volcado lógico no incluye).
-- Ejecutar SOLO en un proyecto de prueba, después de restaurar
-- roles.sql, schema.sql y data.sql. Nunca en producción sin
-- autorización expresa de Daniel.

create trigger al_crear_usuario after insert on auth.users
  for each row execute function public.nuevo_perfil();

insert into storage.buckets (id, name, public)
  values ('exercise-media', 'exercise-media', true) on conflict (id) do nothing;

create policy "exercise-media - lectura publica" on storage.objects
  for select to anon, authenticated using (bucket_id = 'exercise-media');

create policy "exercise-media - admin escribe" on storage.objects
  for all to authenticated
  using (bucket_id = 'exercise-media' and public.es_admin())
  with check (bucket_id = 'exercise-media' and public.es_admin());
