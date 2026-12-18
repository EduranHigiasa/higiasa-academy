# Producción — estado de la publicación

Publicado el 16/12/2026 con planes gratuitos, con autorización del responsable de HIGIASA S.A.

| Elemento | Valor |
|---|---|
| Sitio web | https://higiasa-academy.vercel.app |
| Vercel | proyecto `higiasa-academy`, región de funciones `pdx1` |
| Supabase | proyecto `zrdsxxrimdprckhlzdzq` (us-west-2, PostgreSQL 17) |
| Migraciones aplicadas | 0001 a 0007 (0007 el 18/12/2026; antes se renumeró a «1.0.1» una copia del aviso 1.0 republicada como «1.1» sin aceptaciones) |
| Semilla | `supabase/seed.prod.sql`: curso, preguntas y reglas; sin empresas ni usuarios ficticios |
| Superadministrador | creado con `scripts/create-superadmin.mjs` (MFA obligatorio en el primer ingreso) |

Las claves (anon, service_role, FILE_URL_SIGNING_SECRET y RATE_LIMIT_SALT) están **solo** en las variables
de entorno de Vercel. No están en el repositorio.

## Configuración de Auth aplicada (Management API)
- `site_url` y lista de redirecciones: `https://higiasa-academy.vercel.app/**`.
- Confirmación de correo **desactivada temporalmente (18/12/2026)** hasta configurar el SMTP corporativo; al configurarlo, reactivar `mailer_autoconfirm=false`; contraseña de 10 caracteres o más, con minúsculas, mayúsculas y dígitos.
- MFA TOTP habilitado; usuarios anónimos deshabilitados; rotación de refresh tokens.

## Pendientes
1. **SMTP corporativo (higiasa.com).** Hasta configurarlo, Supabase solo envía correos a miembros del equipo del
   proyecto y no permite cambiar las plantillas. Después de configurarlo en Supabase → Authentication → SMTP,
   aplique las plantillas de `public/email-templates/` (confirmación, recuperación e invitación).
   La aplicación espera los enlaces con `token_hash` hacia `/auth/confirm` que usan esas plantillas.
2. Revocar el token personal de Supabase usado para la publicación, si quedó expuesto, y activar 2FA en Vercel.
3. Revisión jurídica de los módulos (siguen en BORRADOR, por lo que no se emiten certificados), firmante del
   certificado y RUC de HIGIASA.
4. El plan gratuito de Supabase pausa el proyecto tras 7 días sin actividad; se reactiva desde el panel.

## Volver a publicar
Con la CLI de Vercel vinculada al proyecto: `vercel deploy --prod`. Las migraciones nuevas se aplican en orden,
sin editar las ya aplicadas.
