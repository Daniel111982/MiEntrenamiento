-- =====================================================================
-- DanTal · Bloqueo del canje beta legacy (FASE 1B, Parte 1E)
-- ---------------------------------------------------------------------
-- Migración incremental. NO elimina ni modifica la función canjear_beta.
-- Objetivo: impedir que PUBLIC/anon/authenticated ejecuten el canje legacy.
--
-- Contexto: el sistema beta nuevo usa codigos_beta + activar_beta_registro
-- (service_role). canjear_beta valida DTB con secreto legacy público y no
-- debe quedar ejecutable por usuarios normales.
-- =====================================================================

-- Revocar permisos de ejecución (idempotente).
revoke execute on function public.canjear_beta(text) from public;
revoke execute on function public.canjear_beta(text) from anon;
revoke execute on function public.canjear_beta(text) from authenticated;

-- No conceder a service_role explícitamente: no es necesario para el nuevo
-- flujo y evita permisos innecesarios. service_role no depende de este grant
-- para administración interna, pero la función queda fuera del flujo operativo.

-- Verificación (falla la migración si queda algún grant a roles no deseados).
do $$
declare
  v_bad int;
begin
  select count(*)
    into v_bad
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    join aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a on true
   where n.nspname = 'public'
     and p.proname = 'canjear_beta'
     and pg_get_function_identity_arguments(p.oid) = 'text'
     and a.privilege_type = 'EXECUTE'
     and a.grantee::regrole::text in ('anon', 'authenticated');

  if v_bad > 0 then
    raise exception 'canjear_beta todavía tiene EXECUTE para anon/authenticated';
  end if;

  select count(*)
    into v_bad
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    join aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a on true
   where n.nspname = 'public'
     and p.proname = 'canjear_beta'
     and pg_get_function_identity_arguments(p.oid) = 'text'
     and a.privilege_type = 'EXECUTE'
     and a.grantee = 0; -- PUBLIC

  if v_bad > 0 then
    raise exception 'canjear_beta todavía tiene EXECUTE para PUBLIC';
  end if;

  -- Comprobar que service_role no tiene grant explícito innecesario.
  select count(*)
    into v_bad
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    join aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a on true
   where n.nspname = 'public'
     and p.proname = 'canjear_beta'
     and pg_get_function_identity_arguments(p.oid) = 'text'
     and a.privilege_type = 'EXECUTE'
     and a.grantee::regrole::text = 'service_role';

  if v_bad > 0 then
    raise exception 'canjear_beta tiene EXECUTE explícito para service_role (innecesario)';
  end if;
end;
$$;

-- =====================================================================
-- Fin. Función no eliminada, no modificada.
-- =====================================================================