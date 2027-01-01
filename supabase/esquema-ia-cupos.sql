alter table public.ia_uso add column if not exists fotos integer not null default 0;

create or replace function public.registrar_ia_uso_tipo(p_tipo text)
returns integer language plpgsql security definer set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  c integer;
  f integer;
begin
  if uid is null then
    raise exception 'Necesitas una sesión para usar el coach IA.' using errcode = '42501';
  end if;
  if p_tipo is null or p_tipo not in ('chat', 'foto') then
    raise exception 'Tipo de uso no válido.' using errcode = '22023';
  end if;
  if public.es_admin() then return -1; end if;

  c := (p_tipo = 'chat')::int;
  f := (p_tipo = 'foto')::int;

  insert into public.ia_uso as u (usuario, dia, consultas, fotos)
  values (uid, current_date, c, f)
  on conflict (usuario) do update
    set dia = current_date,
        consultas = case when u.dia = current_date then u.consultas else 0 end + c,
        fotos = case when u.dia = current_date then u.fotos else 0 end + f
  where u.dia <> current_date
     or (p_tipo = 'chat' and u.consultas < 25)
     or (p_tipo = 'foto' and u.fotos < 10)
  returning case when p_tipo = 'chat' then u.consultas else u.fotos end into c;

  if not found then
    raise exception 'Has llegado al límite diario de %. Vuelve mañana.',
      case when p_tipo = 'chat' then '25 preguntas al coach' else '10 fotos' end
      using errcode = 'P0001';
  end if;
  return c;
end;
$$;

revoke all on function public.registrar_ia_uso_tipo(text) from public, anon;
grant execute on function public.registrar_ia_uso_tipo(text) to authenticated;
