# SEGURIDAD Y PROTECCIÓN DE DATOS — HIGIASA ACADEMY

> Documento técnico y de cumplimiento para revisión por los especialistas en ciberseguridad y protección de datos. Las referencias a la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador son generales; los detalles quedan sujetos a validación jurídica ([PENDIENTES_JURIDICOS.md](PENDIENTES_JURIDICOS.md), sección C).

## 1. Roles en el tratamiento de datos (LOPDP)

| Rol | Quién | Alcance |
|---|---|---|
| **Responsable del tratamiento** | **Cada empleador** (empresa cliente), identificado por su razón social y RUC | Decide la finalidad (cumplir la capacitación obligatoria y reportar en el SUT) y es responsable frente a sus trabajadores, directorio y representante legal |
| **Encargado del tratamiento** | **El operador de la plataforma** (HIGIASA S.A.) | Trata los datos por cuenta y siguiendo instrucciones de cada empleador; no los usa para fines propios |
| Subencargados (al publicar) | Proveedores de infraestructura (p. ej., Supabase, Vercel) | Alojamiento, base de datos y archivos |

**Antes de producción es obligatorio firmar un contrato de encargo del tratamiento** entre cada empleador y el operador. Debe incluir el objeto, la duración, las finalidades, los tipos de datos, las medidas de seguridad, la confidencialidad, los subencargados, las transferencias internacionales, la notificación de incidentes, la devolución o eliminación al terminar y el apoyo para atender los derechos del titular. La plataforma está preparada técnicamente, pero **no reemplaza ese contrato**.

## 2. Datos que se tratan (minimización)

| Dato | Finalidad | Observación |
|---|---|---|
| Nombres, apellidos, tipo y número de identificación | Identificar a la persona en la matriz y el certificado | La cédula se valida con su dígito verificador; en el certificado y la verificación pública se muestra **enmascarada** |
| Correo electrónico | Acceso, verificación y recuperación de la cuenta | |
| Cargo, área y condición | Reportes del empleador y cobertura del directorio y del representante legal | |
| Sexo (**opcional, con consentimiento**) | Estadística agregada de igualdad salarial | Solo con autorización vigente (art. 8 LOPDP), opciones Mujer / Hombre / Prefiero no informar; revocable; la empresa ve solo cifras agregadas; `authenticated` no puede leer la columna |
| Avance, tiempo activo, calificaciones, reflexiones | Acreditar las horas y el aprendizaje | Sin cámara, biometría ni geolocalización |
| Evidencias de capacitaciones externas | Validar horas externas | PDF, JPG o PNG de hasta 4 MB, en almacenamiento privado |
| IP (verificación pública y evidencia de consentimiento) | Límite de consultas y prueba de la autorización | Se guarda solo un **hash con sal**, no la IP; del navegador solo «Navegador · Sistema» |

**No se piden ni se guardan credenciales del SUT.**

## 3. Control de acceso

- **Tres roles:** superadministrador (HIGIASA), administrador de empresa y participante. La autorización se aplica en dos capas:
  1. **Servidor (Next.js):** `requireSuperadmin`, `requireCompanyAdmin` y `requireActiveMembership` en layouts, rutas API y acciones del servidor. La sesión se refresca en el middleware.
  2. **Base de datos (RLS):** todas las tablas tienen Row Level Security. Las funciones `is_superadmin()` e `is_company_admin(company)` **exigen AAL2 (MFA)** cuando `require_admin_mfa` está activo. Sin MFA, un administrador no tiene privilegios de administración, ni siquiera llamando directamente a la API.
- Las escrituras sensibles (aprobaciones, calificación, certificados, externas, correcciones) se hacen con funciones `SECURITY DEFINER` que verifican el permiso explícitamente, con `search_path` fijo y `EXECUTE` revocado a PUBLIC y anon.
- Las funciones que solo deben usarse desde el servidor (registro, verificación pública) exigen la clave `service_role` (`is_service_role()`).
- **Aislamiento:** un administrador solo ve los datos de sus empresas; un participante solo ve los suyos. Probado en `tests/integration/02-aislamiento.test.ts`.
- Nunca se publica un listado de empresas ni de códigos de registro. Los códigos se pueden revocar y regenerar.

## 4. Autenticación

- Supabase Auth (GoTrue): correo y contraseña con **verificación del correo**; recuperación por enlace de un solo uso (`token_hash`).
- Contraseña: mínimo 10 caracteres, con mayúscula, minúscula y número. Se valida en el cliente, en el servidor y en Supabase Auth. **No puede contener el número de identificación.**
- **MFA TOTP obligatorio para administradores** (aplicación autenticadora; sin SMS).
- Límites de intentos de ingreso: los de Supabase Auth. En local se elevaron para las pruebas automatizadas; **en producción use los valores por defecto de Supabase o más estrictos.**

## 5. Evaluaciones y certificados

- La tabla `questions` (respuestas correctas) **solo la lee el superadministrador**. Los participantes reciben las preguntas, sin respuestas, desde `start_attempt`, y las opciones se barajan por intento.
- La calificación ocurre **solo en el servidor** (`submit_attempt`). La retroalimentación con las respuestas correctas se muestra solo al aprobar o al agotar los intentos.
- La retroalimentación de los casos (`lessons.case_feedback`) está excluida mediante permisos por columna.
- Certificados con código aleatorio (`HA-AAAA-XXXXXXXXXX`). La verificación pública muestra **solo** nombre, curso, horas, fecha y estado, con un límite de 30 consultas cada 10 minutos por IP (hash). La revocación y la reemisión registran motivo, autor y fecha.

## 6. Archivos

- Almacenamiento **privado** (buckets `evidencias`, `logos`, `comprobantes`, `videos`).
- El tipo de archivo se valida por su **firma binaria** (no por la extensión) y por tamaño.
- Las descargas usan **URL temporales firmadas**: 5 minutos, HMAC-SHA256 en el driver local o URL firmadas de Supabase Storage.
- Rutas por empresa y persona; nombres aleatorios en el disco.

## 7. Auditoría

- `audit_log` es de **solo inserción**: no hay políticas de UPDATE ni DELETE y los disparadores registran las diferencias.
- Se registran aprobaciones, rechazos, correcciones manuales (con motivo obligatorio de al menos 10 caracteres), validaciones de externas, certificados, cambios de reglas y políticas, exportaciones y descargas.
- El superadministrador consulta el registro en *Auditoría*.

## 8. Protección de la aplicación

- Validación con Zod en el cliente **y** en el servidor. Consultas parametrizadas (PostgREST y RPC); no se arma SQL con cadenas.
- Cabeceras: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` (cámara, micrófono y geolocalización desactivados) y `Strict-Transport-Security`.
- Exportaciones CSV protegidas contra la inyección de fórmulas (`=`, `+`, `-`, `@`).
- Server Actions de Next.js con protección de origen integrada.
- No se usa `localStorage` como base de datos; el estado vive en PostgreSQL.

## 9. Secretos y configuración

- **No hay claves ni credenciales en el código.** Todas las variables están documentadas en `.env.example`. `.env.local` está excluido por `.gitignore`.
- `SUPABASE_SERVICE_ROLE_KEY` solo se usa en el servidor (`src/lib/supabase/admin.ts`, con `server-only`).
- En Vercel, cargue los secretos como variables de entorno cifradas (ver [docs/GUIA_VERCEL.md](docs/GUIA_VERCEL.md)).
- Rote `FILE_URL_SIGNING_SECRET` y `RATE_LIMIT_SALT` por entorno.

## 10. Privacidad y derechos del titular

- **Aviso de protección de datos personales versionado (v1.1)**, con responsable (la empresa) y encargado (HIGIASA S.A.). El texto se arma con los datos de `privacy_settings`; lo que falta se muestra como «[POR COMPLETAR: …]». Cada texto mostrado tiene su huella SHA-256 y una copia en `privacy_notice_renders`.
- **Cuadro accesible** al registrarse y al revisar una nueva versión: foco atrapado, Escape bloqueado, resto de la página inerte, casillas desmarcadas por defecto. Verificado con axe (WCAG 2.1 AA) y en 390 px.
- **Evidencia de solo inserción** (`privacy_consents`): triggers que bloquean modificar, borrar y vaciar (incluso para postgres); service_role solo puede leer e insertar. Las funciones de consentimiento solo las llama el servidor, que toma el usuario de la sesión validada.
- **Formulario de derechos** en `/derechos`: sin sesión pide el código de la empresa y confirmación por correo (enlace válido 48 h; hasta confirmar, la empresa no la ve); con sesión se vincula a la cuenta. Número SOL-AAAA-000000, consulta de estado, plazo con semáforo, respuesta solo mediante función auditada (sin UPDATE directo). Límite de 5 solicitudes por correo y día.
- **Limitación actual:** sin SMTP, los correos de confirmación y avisos quedan en la cola `email_outbox` y no se envían. En producción, las solicitudes sin sesión no podrán confirmarse hasta configurar SMTP y un proceso de envío.
- **Política de conservación** configurable por tipo de dato. La eliminación automática está **desactivada** hasta la validación jurídica de los plazos.
- Los datos de cada empresa y periodo se guardan por separado (`memberships` persona × empresa × periodo), así el historial no se mezcla.

## 11. Datos de prueba

**Todos los datos de prueba son ficticios**: empresas, RUC, personas, cédulas (generadas con dígito verificador válido, sin correspondencia con personas reales), correos `@higiasa-academy.test` y canales de denuncia.

## 12. Recomendaciones antes de producción

1. Firmar los contratos de encargo (sección 1) y validar los pendientes de la sección C de PENDIENTES_JURIDICOS.md.
2. Validar jurídicamente el mecanismo habilitante de la transferencia internacional a EE. UU. (Supabase us-west-2, Vercel pdx1).
3. Activar copias de seguridad automáticas (PITR) y probar la restauración.
4. Configurar SMTP propio con SPF, DKIM y DMARC (hoy no se envían correos reales).
5. Revisar los límites de Supabase Auth y la protección CAPTCHA en el registro.
6. Hacer una prueba de penetración externa y un análisis de dependencias (`npm audit`).
7. Definir el procedimiento de gestión de incidentes y notificación de vulneraciones.
