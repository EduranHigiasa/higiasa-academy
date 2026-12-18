# TASKS — HIGIASA ACADEMY

Leyenda: [x] hecho y verificado · [ ] pendiente · [~] preparado (arquitectura lista, fuera del alcance actual)

## Fase 1 — Base de datos, multiempresa y RLS
- [x] Migraciones 0001–0006: núcleo, curso, externas/certificados/reportes, funciones RPC, storage, logo de empresa
- [x] RLS en todas las tablas; funciones de autorización (`is_superadmin`, `is_company_admin` con AAL2, `can_view_membership`)
- [x] Reglas normativas por periodo (2025 y 2026 separadas; plazo de reporte separado de la ejecución)
- [x] Auditoría de solo inserción con motivo (`app.audit_reason`)
- [x] Stack local sin Docker (`local-stack/`) y `supabase/config.jsonc` para el modo Docker

## Fase 2 — Página pública, registro y autenticación
- [x] Inicio: qué es, a quién va dirigida, cómo funciona, fundamento normativo (leído de la BD), preguntas frecuentes
- [x] Registro con código o RUC + código; queda PENDIENTE; duplicados; cédula con dígito verificador; contraseña robusta, distinta de la cédula
- [x] Verificación de correo (token_hash), recuperación de contraseña, aceptación del aviso de privacidad versionada
- [x] MFA TOTP obligatorio para administradores (configurable en Políticas internas)
- [x] Formulario de derechos del titular con límite diario

## Fase 3 — Panel de empresa
- [x] Aprobación y rechazo (con motivo) de registros
- [x] Filtros por periodo, área, cargo y condición; contadores; semáforo; alerta del plazo SUT
- [x] Configuración: código revocable y regenerable, canales de denuncia, logo

## Fase 4 — Curso, avance y evaluaciones
- [x] 5 módulos × 120 min, contenido en la BD (BORRADOR hasta aprobación), casos con decisión, consecuencia y retroalimentación
- [x] Lecciones secuenciales, autoguardado, «CONTINUAR MI CAPACITACIÓN», tiempo activo sin sesiones simultáneas ni inactividad
- [x] Evaluaciones: 10 preguntas al azar por módulo, 25 en la final; calificación en el servidor; intentos y recuperación
- [x] Encuesta de satisfacción; correcciones manuales auditadas
- [x] Video opcional (MP4 + VTT) con guion y versión de lectura equivalente

## Fase 5 — Externas y sensibilización
- [x] Capacitaciones externas con evidencia (validación por firma del archivo, ≤ 4 MB), sin duplicados, validación y rechazo con motivo
- [x] Carga por lote desde el administrador; indicador de horas y cobertura a–d
- [x] Sensibilización: registro simple, separado de las horas

## Fase 6 — Certificados y verificación
- [x] Emisión automática solo si se cumplen todas las condiciones; PDF A4 horizontal con QR y leyenda
- [x] Verificación pública con datos mínimos y límite por IP; revocación y reemisión con motivo, autor y fecha

## Fase 7 — Reportes y exportaciones
- [x] Matriz, registro individual, externas y sensibilización en PDF, Excel y CSV (con protección contra fórmulas)
- [x] Mapeo de columnas configurable; registro manual del reporte SUT; no se marca «presentado» sin comprobante

## Fase 8 — Seguridad, pruebas y publicación
- [x] Cabeceras de seguridad, almacenamiento privado con URL temporales, sin secretos en el código (`.env.example`)
- [x] Pruebas unitarias (33), de integración (46) y E2E (23): todas pasan (ver RESULTADOS_PRUEBAS.md)
- [x] Build de producción y lint sin errores
- [x] Documentación: README, manuales, guía de Vercel, REQUISITOS_LEGALES, PENDIENTES_JURIDICOS, SEGURIDAD, CONTENIDOS
- [ ] **Validación jurídica** de los puntos de PENDIENTES_JURIDICOS.md y aprobación de los 5 módulos (superadministración)
- [ ] Contrato de encargo del tratamiento con cada empleador antes de producción
- [x] Publicación en Vercel y Supabase en la nube (autorizada; ver docs/PRODUCCION.md)
- [ ] SMTP corporativo y plantillas de correo en Supabase (pendiente del usuario)
- [ ] Reemplazar el firmante ficticio del certificado y configurar el RUC de HIGIASA S.A.

## Fase 9 — Corrección de protección de datos (LOPDP, aviso v1.1)
- [x] Migración 0007: bases legales separadas, sexo opcional con consentimiento, `privacy_consents` de solo inserción, `privacy_settings`, huella del aviso
- [x] Cuadro accesible en /registro y /privacidad/revisar; revisión obligatoria al publicar nueva versión
- [x] Mi perfil → Privacidad: historial y retiro del dato de sexo; empresa ve solo cifras agregadas
- [x] /derechos: código de empresa, nuevos tipos, confirmación por correo, número y estado, plazo con semáforo, auditoría
- [x] Textos de /verificar y pie «Aviso de protección de datos personales»
- [x] 10 pruebas obligatorias + suites completas + build
- [ ] Completar los campos [POR COMPLETAR] del aviso (Katherine, en Superadministración)
- [ ] Validación jurídica: mecanismo de transferencia internacional y si el SUT exige el sexo por persona
- [ ] Publicar en producción (aplicar migración 0007 y desplegar) — **espera autorización**

## Fuera de alcance (arquitectura preparada)
- [~] Envío real de correos (cola `email_outbox`; plantillas de Auth listas)
- [~] Campañas de sensibilización con flujo propio (tablas `awareness_*`)
- [~] ISO 9001, expediente ZIP, eficacia a 30/60/90 días (auditoría y datos por periodo disponibles)
- [~] Importación masiva de participantes
