-- Migración 6: el administrador de empresa carga el logotipo de su empresa.
create or replace function public.set_company_logo(p_company uuid, p_path text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  if p_path is not null and p_path not like p_company::text || '/%' then perform public._raise('Ruta inválida'); end if;
  update companies set logo_path = p_path where id = p_company;
end $$;
revoke all on function public.set_company_logo(uuid, text) from public, anon;
grant execute on function public.set_company_logo(uuid, text) to authenticated, service_role;
