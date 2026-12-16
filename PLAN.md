# PLAN — HIGIASA ACADEMY · Capacitación en Igualdad Salarial

## Objetivo
Sitio web con acceso por usuario (no LMS corporativo) para que participantes de varias empresas se registren con el
código de su empresa, realicen el curso virtual de 10 horas, registren capacitaciones externas con evidencia y obtengan
su certificado, conforme al AM MDT-2025-006 reformado por el AM MTDH-2026-049.

## Arquitectura
| Capa | Decisión |
|---|---|
| Frontend + servidor | Next.js 15 (App Router) + TypeScript + Tailwind CSS 4 + componentes estilo shadcn/ui (copiados en `src/components/ui`) |
| Autenticación | Supabase Auth (GoTrue): correo + contraseña, verificación de correo, recuperación, MFA TOTP para administradores |
| Datos | PostgreSQL (Supabase) con migraciones versionadas en `supabase/migrations` y **RLS en todas las tablas** |
| Acceso a datos | `@supabase/ssr` con la sesión del usuario (RLS aplica). Operaciones sensibles (calificación, emisión de certificados, verificación pública) en funciones `SECURITY DEFINER` / servidor |
| Archivos | Abstracción `src/lib/storage`: driver `supabase` (Storage privado + URL firmadas) o `local` (disco + URL firmadas HMAC de 5 min) |
| PDF / QR / Excel | `pdf-lib`, `qrcode`, `exceljs` en el servidor |
| Validación | Zod en cliente y servidor (`src/lib/validation`) |
| Correo | Cola `email_outbox` (no se envían correos reales); en local, Supabase Auth usa un buzón SMTP local |

### Ejecución local
- **Con Docker:** `npx supabase start` (config en `supabase/`).
- **Sin Docker:** `npm run stack:start` → PostgreSQL nativo + binarios oficiales de Supabase Auth y PostgREST + gateway + buzón SMTP local (`local-stack/`). Mismo esquema `auth`, mismos roles (`anon`, `authenticated`, `service_role`).

## Modelo de datos (resumen)
- Normativa: `normative_rules` (por periodo), `topics`, `app_settings` (políticas internas).
- Multiempresa: `companies`, `company_registration_codes`, `company_period_plans`, `company_admins`, `company_complaint_channels`.
- Personas: `profiles` (1:1 auth.users), `memberships` (persona × empresa × periodo, estado de aprobación).
- Privacidad: `privacy_notices` (versionado), `privacy_acceptances`, `data_subject_requests`, `retention_policies`.
- Curso: `courses`, `modules`, `lessons`, `module_cases`, `questions` (no legibles por participantes).
- Avance: `lesson_progress`, `case_responses`, `activity_submissions`, `time_tracking`, `assessment_attempts`, `attempt_grants`, `module_completions`, `satisfaction_surveys`.
- Externas: `external_trainings`; Sensibilización: `awareness_actions`, `awareness_participants`.
- Certificados: `certificate_settings`, `certificates`; verificación: `verification_rate_limits`.
- Reportes: `sut_column_mappings`, `sut_reports`.
- Auditoría: `audit_log` (solo inserción).

## Fases
1. Base de datos, multiempresa y RLS.
2. Página pública, registro y autenticación.
3. Panel de empresa y aprobación de registros.
4. Curso, avance y evaluaciones.
5. Capacitaciones externas y sensibilización.
6. Certificados y verificación.
7. Reportes y exportaciones.
8. Seguridad, pruebas y preparación para publicación.

## Fuera de alcance (preparado para después)
Campañas de sensibilización con flujo propio, ISO 9001, expediente ZIP, eficacia 30/60/90, envío real de correos, importación masiva.
La arquitectura deja: cola de correo, tablas por periodo, tabla de mapeos de exportación y auditoría genérica.
