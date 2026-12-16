# Guía de publicación en Vercel + Supabase

> **No se ha publicado nada ni se ha contratado ningún servicio.** Esta guía describe los pasos para cuando HIGIASA lo autorice. Antes de producción, complete los pendientes de [PENDIENTES_JURIDICOS.md](../PENDIENTES_JURIDICOS.md), en particular el **contrato de encargo del tratamiento** con cada empleador.

## 1. Supabase (base de datos, autenticación y archivos)

1. Cree un proyecto en Supabase. Elija la región según la evaluación de transferencia internacional de datos (pendiente C7).
2. Aplique las migraciones desde su equipo:
   ```bash
   npx supabase login
   ```
   ```bash
   npx supabase link --project-ref <ref-del-proyecto>
   ```
   ```bash
   npx supabase db push
   ```
3. **No cargue la semilla de prueba** (`supabase/seed.sql`) en producción: contiene usuarios ficticios. En su lugar, cargue solo la configuración base (temas, reglas normativas, aviso de privacidad, contenidos del curso, mapeo de columnas). Puede generarla con `npm run seed:build` y quitar los bloques de empresas y usuarios de prueba. El superadministrador real se crea desde el panel de Supabase Auth; después marque `platform_role = 'superadmin'` en `profiles`.
4. **Auth → URL configuration:** *Site URL* = `https://<su-dominio>`; *Redirect URLs* = `https://<su-dominio>/**`.
5. **Auth → Email templates:** copie las plantillas de `public/email-templates/` (confirmación, recuperación, invitación). Usan enlaces `token_hash` hacia `/auth/confirm`.
6. **Auth → Providers → Email:** active la confirmación del correo; contraseña mínima de 10 caracteres con minúsculas, mayúsculas y dígitos.
7. **Auth → Multi-factor:** active TOTP.
8. **Auth → SMTP:** configure un SMTP propio (con SPF, DKIM y DMARC) solo cuando se autorice el envío real de correos.
9. **Storage:** la migración `20261216000005_storage.sql` crea los buckets privados `evidencias`, `logos`, `comprobantes` y `videos`. Verifique que no sean públicos.
10. Active las copias de seguridad (PITR) según el plan contratado.

## 2. Vercel (aplicación Next.js)

1. Importe el repositorio en Vercel (framework: Next.js; el build usa `npm run build`).
2. Configure las **variables de entorno** (el MFA de administradores y la zona horaria America/Guayaquil no requieren variables) (Production y Preview), cifradas:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://<su-dominio>` |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave anon (pública) |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave service_role (**secreta**; solo servidor) |
| `STORAGE_DRIVER` | `supabase` (el disco de Vercel no es persistente: **no use `local`**) |
| `FILE_URL_SIGNING_SECRET` | Cadena aleatoria de 32 bytes o más (solo se usa con el driver local) |
| `RATE_LIMIT_SALT` | Cadena aleatoria de 32 bytes o más |

No configure en Vercel `DATABASE_URL`, `JWT_SECRET`, `POSTGRES_PASSWORD`, `AUTHENTICATOR_PASSWORD` ni `AUTH_ADMIN_PASSWORD`: solo los usa el stack local.

3. Límites: las acciones del servidor aceptan hasta 60 MB (`next.config.ts`). En Vercel el cuerpo de las funciones tiene un límite menor (alrededor de 4,5 MB). Las evidencias (5 MB como máximo) pueden superarlo: si ocurre, cambie la carga a una **subida directa a Supabase Storage con URL firmada**. Los videos del curso deben subirse directamente a Supabase Storage (bucket `videos`) y registrarse en el módulo.
4. Dominio: configúrelo en Vercel con HTTPS (automático). La cabecera HSTS ya está activa.
5. Región de las funciones: elija la más cercana a la región de Supabase.

## 3. Verificación después de publicar

- [ ] Registro con código → correo de confirmación → registro PENDIENTE.
- [ ] Un administrador con MFA aprueba el registro.
- [ ] Curso: avance, evaluación, encuesta y certificado (con los módulos aprobados).
- [ ] QR del certificado → `/verificar/<código>` en el dominio de producción.
- [ ] Exportaciones en CSV, Excel y PDF.
- [ ] Evidencias: carga y descarga con enlace temporal.
- [ ] Ejecutar las pruebas contra un entorno de staging (`E2E_BASE_URL=https://staging… npx playwright test`). **No las ejecute contra producción:** reinician la base de datos.

## 4. Envío de correos (cuando se autorice)

La tabla `email_outbox` acumula las notificaciones (registro pendiente, etc.). Para enviarlas, implemente un proceso (Vercel Cron o Supabase Edge Function) que lea los pendientes, los envíe con el proveedor elegido y actualice `status = 'enviado'` y `sent_at`. Los correos de autenticación ya los envía Supabase Auth con su SMTP.
