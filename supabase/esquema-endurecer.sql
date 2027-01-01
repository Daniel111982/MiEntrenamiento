-- Endurecer permisos y límites (2027-01-01)
-- Ejecutar solo con autorización expresa de Daniel. No revoca es_admin:
-- lo usan las políticas RLS.

revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke truncate, references, trigger on tables from anon, authenticated;

revoke execute on function public.nuevo_perfil() from public, anon, authenticated;
revoke execute on function public.proteger_campos() from public, anon, authenticated;

alter table public.datos add constraint datos_tamano
  check (octet_length(contenido::text) <= 5242880);
alter table public.conflictos_sync add constraint conflictos_tamano
  check (octet_length(contenido_local::text) <= 5242880
     and octet_length(contenido_remoto::text) <= 5242880);

create or replace function public.limitar_conflictos()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.conflictos_sync
   where usuario = new.usuario and estado <> 'pendiente' and clave <> new.clave;
  if (select count(*) from public.conflictos_sync
       where usuario = new.usuario and clave <> new.clave) >= 20 then
    raise exception 'Tienes demasiados conflictos sin resolver.';
  end if;
  return new;
end;
$$;
revoke execute on function public.limitar_conflictos() from public, anon, authenticated;
create trigger conflictos_limite before insert on public.conflictos_sync
  for each row execute function public.limitar_conflictos();
