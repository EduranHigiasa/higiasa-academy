-- Roles y esquemas equivalentes a los que crea la imagen oficial de Supabase.
-- Solo para el modo local "sin Docker". En Supabase (local con Docker o nube) ya existen.
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon nologin noinherit; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin noinherit; end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role nologin noinherit bypassrls; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticator') then
    execute format('create role authenticator login noinherit password %L', current_setting('bootstrap.authenticator_password'));
  end if;
  if not exists (select 1 from pg_roles where rolname = 'supabase_auth_admin') then
    execute format('create role supabase_auth_admin login createrole noinherit password %L', current_setting('bootstrap.auth_admin_password'));
  end if;
end $$;
grant anon, authenticated, service_role to authenticator;
create schema if not exists auth authorization supabase_auth_admin;
create schema if not exists extensions;
grant usage on schema extensions to anon, authenticated, service_role;
create extension if not exists pgcrypto with schema extensions;
create extension if not exists "uuid-ossp" with schema extensions;
grant usage on schema auth to anon, authenticated, service_role, postgres;
grant create on database postgres to supabase_auth_admin;
alter role supabase_auth_admin set search_path = auth;
grant usage on schema public to anon, authenticated, service_role;
alter default privileges for role supabase_auth_admin in schema auth grant select on tables to postgres;
