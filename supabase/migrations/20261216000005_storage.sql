-- =====================================================================
-- Migración 5: Supabase Storage (buckets privados + políticas).
-- Se ejecuta solo si existe el esquema "storage" (Supabase con Docker o nube).
-- En el modo local sin Docker se usa el driver de archivos "local" con enlaces firmados.
-- Convención de rutas: <company_id>/<membership_id|general>/<uuid>.<ext>
-- =====================================================================
do $$
begin
  if not exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    raise notice 'Esquema storage no disponible: se omite (driver local).';
    return;
  end if;
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
    ('evidencias', 'evidencias', false, 5242880, array['application/pdf','image/jpeg','image/png']),
    ('logos', 'logos', false, 1048576, array['image/png','image/jpeg']),
    ('comprobantes', 'comprobantes', false, 5242880, array['application/pdf','image/jpeg','image/png']),
    ('videos', 'videos', false, 524288000, array['video/mp4','text/vtt'])
  on conflict (id) do nothing;

  execute $p$create policy "lectura evidencias empresa" on storage.objects for select to authenticated
    using (bucket_id in ('evidencias','comprobantes','logos') and (
      public.is_company_admin(((storage.foldername(name))[1])::uuid)
      or ((storage.foldername(name))[2] <> 'general' and public.owns_membership(((storage.foldername(name))[2])::uuid))))$p$;
  execute $p$create policy "lectura videos" on storage.objects for select to authenticated using (bucket_id = 'videos')$p$;
  -- Las cargas se realizan desde el servidor tras validar tipo, tamaño y autorización (clave de servicio).
end $$;
