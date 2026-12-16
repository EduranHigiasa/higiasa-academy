# HIGIASA ACADEMY · Capacitación en Igualdad Salarial

Sitio web de HIGIASA S.A. (Quito) para la capacitación obligatoria en igualdad salarial establecida por el Acuerdo Ministerial **MDT-2025-006**, reformado por el Acuerdo Ministerial **MTDH-2026-049**.

Las personas participantes se registran con el **código de su empresa** y toman un curso asincrónico de **10 horas** (5 módulos de 120 minutos). También registran capacitaciones externas con evidencia y, al cumplir todos los requisitos, obtienen un **certificado en PDF con código único y QR verificable**. Cada empresa tiene un panel para aprobar registros, validar capacitaciones externas y exportar la matriz en **Excel, CSV y PDF**, que sirve de insumo para el reporte en el SUT.

> **Importante.** El certificado acredita la participación en una capacitación del empleador; **no** es una certificación del Ministerio de Trabajo y Desarrollo Humano. La plataforma **no** declara compatibilidad con el SUT ni pide sus credenciales. Los textos jurídicos quedan en **BORRADOR** hasta que la superadministración los apruebe (ver [REQUISITOS_LEGALES.md](REQUISITOS_LEGALES.md)).

## Tecnología

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · componentes estilo shadcn/ui · Supabase (PostgreSQL, Auth, Storage) con migraciones y **RLS** · Zod en cliente y servidor · pdf-lib + qrcode (PDF y QR en el servidor) · exceljs · Vitest · Playwright.

## Requisitos

- Node.js 20 o superior (probado con 22).
- **Una** de estas opciones para la base de datos local:
  - **Con Docker:** Supabase CLI (`npx supabase start`).
  - **Sin Docker:** PostgreSQL 16 o superior instalado en el sistema (Debian/Ubuntu: `apt-get install postgresql`). El script descarga los binarios oficiales de Supabase Auth y PostgREST desde GitHub.

No hace falta ningún servicio de pago.

## Instalación local (sin Docker, opción probada)

```bash
npm install
```

```bash
npm run stack:keys
```

Genera `.env.local` con secretos aleatorios y las claves `anon` y `service_role` firmadas para el entorno local. Este archivo no se sube al repositorio.

```bash
npm run stack:start
```

Levanta PostgreSQL en el puerto 54322, Supabase Auth, PostgREST, el gateway en http://localhost:54321 y un buzón de correo local en http://localhost:54324.

```bash
npm run db:reset
```

Aplica las migraciones y carga los datos ficticios. **Borra los datos locales.**

```bash
npm run dev
```

La aplicación queda en http://localhost:3000. Para detener los servicios: `npm run stack:stop`. Los datos se conservan en `.local-stack/pgdata`.

### Con Docker (Supabase CLI)

```bash
npx supabase start
```

```bash
npx supabase db reset
```

Copie a `.env.local` la URL y las claves que imprime `npx supabase status`, siguiendo `.env.example`. La configuración (plantillas de correo en español, MFA TOTP, política de contraseñas) está en `supabase/config.jsonc`.

### Correo

**No se envían correos reales.** En local, los correos de verificación, recuperación e invitación llegan al buzón local (http://localhost:54324). Las notificaciones de la aplicación se guardan en la tabla `email_outbox`, preparada para conectar un proveedor SMTP más adelante (ver [docs/GUIA_VERCEL.md](docs/GUIA_VERCEL.md)).

## Cuentas de prueba (datos ficticios)

Contraseña de todas las cuentas: `Demo#Higiasa2026`

| Rol | Correo | Notas |
|---|---|---|
| Superadministrador | superadmin@higiasa-academy.test | Pide configurar MFA (TOTP) en el primer ingreso |
| Admin. Petroandes Servicios S.A. | admin.petroandes@higiasa-academy.test | MFA obligatorio |
| Admin. Metalmecánica del Pichincha Cía. Ltda. | admin.metalmecanica@higiasa-academy.test | MFA obligatorio |
| Participantes 1 a 6 (Petroandes) | participante1 … participante6@higiasa-academy.test | 5 y 6 pendientes; 3 es representante legal y 4 es miembro del directorio |
| Participantes 7 a 10 (Metalmecánica) | participante7 … participante10@higiasa-academy.test | 10 pendiente; 9 es miembro del directorio |

Códigos de registro: `EMP-PETRO-2026` y `EMP-METAL-2026`. El código revocado `EMP-PETRO-REVOC` sirve para probar el rechazo.

Para el MFA use cualquier aplicación TOTP (Google Authenticator, Microsoft Authenticator, Aegis, etc.). Escanee el QR o ingrese la clave que se muestra.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` / `build` / `start` | Desarrollo, build de producción y servidor de producción |
| `npm run lint` / `typecheck` | ESLint y TypeScript |
| `npm test` | Pruebas unitarias (validaciones, exportaciones, archivos, zona horaria) |
| `npm run test:integration` | Integración contra la base local: RLS, calificación, certificados, horas, reglas, persistencia. **Reinicia la base local.** |
| `npm run test:e2e` | E2E con Playwright: registro, aprobación con MFA, celular, certificado, exportaciones. **Reinicia la base local.** |
| `npm run seed:build` / `db:reset` / `db:migrate` | Semilla y base de datos local |
| `npm run content:docs` | Regenera [CONTENIDOS.md](CONTENIDOS.md) a partir de `content/curso/*.json` |

Antes de las pruebas de integración y E2E, el stack local debe estar iniciado. Las E2E usan el build de producción si no hay un servidor en el puerto 3000: ejecute primero `npm run build`.

## Estructura

```
content/            Curso (JSON por módulo), aviso de privacidad, especificación de contenidos
local-stack/        Stack de Supabase sin Docker (PostgreSQL + Auth + PostgREST + gateway + buzón)
public/email-templates/  Plantillas de correo de Supabase Auth (español)
scripts/            Claves locales, base de datos, semilla, CONTENIDOS.md
src/app/(public)    Inicio, registro, ingreso, verificación pública, privacidad, derechos del titular
src/app/mi          Participante: panel, curso, evaluaciones, externas, certificados, perfil
src/app/empresa     Administrador de empresa: registros, externas, sensibilización, certificados, reportes, configuración
src/app/admin       Superadministración: empresas, normativa, políticas, contenidos, certificado, privacidad, auditoría…
src/app/api         Descarga de certificados, reportes y archivos con URL temporal firmada
src/lib             Supabase, autorización, validación (Zod), PDF, reportes, almacenamiento, hora de Ecuador
supabase/           Migraciones, semilla, configuración del CLI
tests/              Unitarias, integración y E2E
```

## Documentación

- [PLAN.md](PLAN.md): arquitectura y fases · [TASKS.md](TASKS.md): estado de las tareas · [CLAUDE.md](CLAUDE.md): guía para continuar el desarrollo.
- [REQUISITOS_LEGALES.md](REQUISITOS_LEGALES.md): matriz normativa, qué es requisito legal y qué es política interna.
- [PENDIENTES_JURIDICOS.md](PENDIENTES_JURIDICOS.md): puntos que debe validar el equipo jurídico.
- [SEGURIDAD.md](SEGURIDAD.md): seguridad, protección de datos (LOPDP) y roles de responsable y encargado.
- [CONTENIDOS.md](CONTENIDOS.md): contenido del curso (BORRADOR).
- [RESULTADOS_PRUEBAS.md](RESULTADOS_PRUEBAS.md): resultados de las pruebas.
- Manuales: [participante](docs/MANUAL_PARTICIPANTE.md) · [administrador de empresa](docs/MANUAL_ADMIN_EMPRESA.md) · [superadministrador](docs/MANUAL_SUPERADMIN.md).
- [docs/GUIA_VERCEL.md](docs/GUIA_VERCEL.md): cómo publicar en Vercel con Supabase en la nube (**no se ha publicado nada**).
