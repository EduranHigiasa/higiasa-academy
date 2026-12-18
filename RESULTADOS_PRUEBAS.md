# RESULTADOS DE PRUEBAS — HIGIASA ACADEMY

Fecha de ejecución: 16/12/2026 · Entorno: stack local sin Docker (PostgreSQL 16, Supabase Auth v2.170.0, PostgREST v12.2.3) · Node 22 · Chromium (Playwright 1.63).

| Suite | Comando | Resultado |
|---|---|---|
| Lint (ESLint) | `npm run lint` | **0 errores, 0 advertencias** |
| Tipos (TypeScript) | `npm run typecheck` | **Sin errores** |
| Build de producción | `npm run build` | **Correcto** (45 rutas) |
| Unitarias (Vitest) | `npm test` | **27/27 correctas** |
| Integración (Vitest + BD local) | `npm run test:integration` | **36/36 correctas** |
| E2E (Playwright, build de producción) | `npm run test:e2e` | **14/14 correctas** |

Las salidas completas están en [`docs/resultados/`](docs/resultados/): `unitarias.txt`, `integracion.txt` y `e2e.txt`.

## Correspondencia con las 12 pruebas solicitadas

| # | Prueba solicitada | Casos automatizados | Resultado |
|---|---|---|---|
| 1 | Registro con código → queda pendiente | INT `01-registro`: «un registro con código válido queda PENDIENTE, con aceptación del aviso versionada» · E2E `01-registro`: «registro con código válido → correo de verificación → queda PENDIENTE» | ✅ |
| 2 | El administrador aprueba | INT `01-registro`: «solo el administrador de la empresa, con MFA, aprueba el registro» (sin MFA y de otra empresa: rechazado; rechazo sin motivo: no permitido) · E2E `02-aprobacion`: «el administrador aprueba el registro pendiente» (MFA TOTP real) | ✅ |
| 3 | Código inválido o revocado rechazado | INT `01-registro`: inexistente, revocado, RUC que no coincide; unirse con código revocado · E2E `01-registro`: «rechaza un código inexistente o revocado» | ✅ |
| 4 | Retomar el curso desde el celular | INT `03-curso`: «se retoma el curso desde otro dispositivo en la misma lección» · E2E `03-curso-movil`: computadora → iPhone 13 con «CONTINUAR MI CAPACITACIÓN» llega a la misma lección, sin desbordamiento horizontal | ✅ |
| 5 | Calificación en el servidor sin exponer respuestas | INT `02-aislamiento`: la tabla `questions` y `case_feedback` no son legibles por participantes · INT `03-curso`: el intento no contiene `correct_index` ni `justification`; la nota la calcula el servidor; las correctas solo se muestran al aprobar o agotar intentos · E2E `03-curso-movil`: ni el HTML ni las respuestas de red contienen las respuestas | ✅ |
| 6 | No duplicar horas | INT `03-curso`: un módulo aprobado no se vuelve a acreditar (índice único); tiempo activo con dos sesiones simultáneas ≤ tiempo real; la inactividad no suma · INT `05-externas`: la misma capacitación externa (nombre normalizado + fecha) no se registra dos veces; solo suman las validadas | ✅ |
| 7 | Certificado solo si se cumple todo | INT `04-certificado`: faltantes reportados (registro aprobado, módulos, final, encuesta, contenido aprobado); emisión al cumplir todo; idempotente; un registro pendiente no se certifica hasta su aprobación · E2E `04-certificado`: sin requisitos no hay certificado | ✅ |
| 8 | QR verifica con datos mínimos | UNIT `certificado`: el QR decodifica la URL `/verificar/<código>`; PDF A4 horizontal · INT `04-certificado`: la verificación devuelve solo nombre, curso, horas, fechas, estado y código; límite por IP; revocación visible · E2E `04-certificado`: página pública sin cédula, RUC ni correo; un tercero no descarga el PDF | ✅ |
| 9 | Aislamiento entre empresas y personas | INT `02-aislamiento` (7 casos): participante ↔ participante, administrador ↔ otra empresa, anónimos, códigos y empresas no listados · E2E `02-aprobacion`: un administrador de otra empresa no entra al panel ni exporta (403) | ✅ |
| 10 | Exportaciones correctas | UNIT `reports`: mapeo de columnas, CSV con BOM y protección contra fórmulas, Excel legible, PDF válido · INT `06-reportes`: la matriz contiene solo la empresa y el periodo, horas y certificado correctos · E2E `05-exportaciones`: descargas CSV, XLSX y PDF reales con los datos correctos, sin datos de otra empresa; auditoría de la exportación; un participante no exporta | ✅ |
| 11 | Reglas normativas editables | INT `05-externas-reglas`: el superadministrador edita y otros roles no; 2025 y 2026 separadas; las horas planificadas se validan contra la regla vigente del periodo; políticas internas solo por el superadministrador · E2E `05-exportaciones`: edición desde la interfaz | ✅ |
| 12 | Persistencia tras reiniciar | INT `07-persistencia`: detiene y vuelve a iniciar PostgreSQL, Auth y PostgREST; certificados, auditoría e inicio de sesión se conservan | ✅ |

### Pruebas adicionales

- Validación de cédula (módulo 10), RUC, pasaporte y enmascarado; contraseña robusta y distinta de la cédula; cálculos en hora de Ecuador (UTC−5).
- Evidencias: se detecta el tipo por firma binaria (un ejecutable renombrado como `.pdf` se rechaza) y se rechazan archivos de más de 4 MB.
- Intentos agotados → recuperación solo por el administrador; revocación y reemisión con motivo, autor y fecha.
- No se puede marcar el reporte SUT como presentado sin comprobante; formulario de derechos del titular con límite diario; correcciones manuales auditadas con motivo.
- TOTP de las pruebas validado con los vectores oficiales del RFC 6238.

## Problemas encontrados y corregidos durante las pruebas

| Problema | Corrección |
|---|---|
| `certificate_requirements` fallaba en plpgsql (`array || texto` → «malformed array literal») y la interfaz mostraba los requisitos como cumplidos | Se cambió a `array_append`, y la interfaz trata como pendiente un requisito sin dato |
| La inscripción MFA se ejecutaba dos veces en desarrollo (React Strict Mode) y anulaba el factor | Protección con `useRef` en `mfa-client.tsx` |
| Los errores cruzados (cédula, contraseñas) no aparecían mientras otro campo tuviera errores | Refinamientos Zod con `when`: se muestran todos los errores a la vez |
| `stop.sh` no detenía los procesos sin archivo PID | Detención adicional por patrón de proceso |
| El mensaje «no existe» de la verificación pública no tenía identificador accesible para pruebas | `data-testid` en los tres estados del resultado |

## Cómo reproducir

```bash
npm run stack:start
```

```bash
npm test
```

```bash
npm run test:integration
```

```bash
npm run build && npm run test:e2e
```

Las suites de integración y E2E **reinician la base de datos local** con los datos ficticios.

## Corrección de protección de datos (LOPDP, 18/12/2026)

| Suite | Resultado |
|---|---|
| Lint y tipos | Sin errores |
| Build de producción | Correcto |
| Unitarias | **33/33** (`docs/resultados/lopdp-unitarias.txt`) |
| Integración | **46/46** (`docs/resultados/lopdp-integracion.txt`) |
| E2E | **23/23** (`docs/resultados/lopdp-e2e.txt`) |

| # | Prueba obligatoria | Dónde | Resultado |
|---|---|---|---|
| 1 | Sin la casilla obligatoria no se crea la cuenta | INT 08 [1] · E2E 06 (1) | ✅ |
| 2 | Ninguna casilla marcada por defecto; botones deshabilitados | E2E 06 (2) | ✅ |
| 3 | Sin la casilla opcional el sexo no se guarda (la BD lo impide) | INT 08 [3] · E2E 06 (3, 3b) | ✅ |
| 4 | Cada aceptación guarda versión y hash SHA-256 del texto mostrado | INT 08 [4] · E2E 06 (3 y 4) | ✅ |
| 5 | Nueva versión: revisión obligatoria y avance conservado | INT 08 [5] · E2E 06 (5) | ✅ |
| 6 | Retirar la autorización crea registro nuevo y borra el sexo | INT 08 [6] · E2E 06 (Mi perfil) | ✅ |
| 7 | La empresa no ve consentimientos ni sexo individual, solo agregados | INT 08 [7] | ✅ |
| 8 | Solicitud sin sesión no se tramita hasta confirmar el correo | INT 08 [8] | ✅ |
| 9 | Teclado, foco y WCAG 2.1 AA (axe) | E2E 06 (9) | ✅ |
| 10 | Celular de 390 px | E2E 06 (10) | ✅ |
| — | Evidencia inmutable; exportación auditada; solicitud con sesión; /verificar y pie | INT 08 · E2E 06 | ✅ |

Capturas: `docs/capturas/lopdp-cuadro-escritorio.png` y `docs/capturas/lopdp-cuadro-celular.png`.
