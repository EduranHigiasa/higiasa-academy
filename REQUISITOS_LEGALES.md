# REQUISITOS LEGALES — Matriz normativa de HIGIASA ACADEMY

> **Estado: BORRADOR para revisión jurídica.** Este documento no es asesoría legal. Distingue entre **requisitos legales** (provienen de la norma), **políticas internas** (decisiones de HIGIASA, configurables) y puntos **PENDIENTES DE VALIDACIÓN JURÍDICA**. No se inventaron artículos, multas, plazos ni requisitos: lo que no pudo confirmarse en el texto oficial está marcado como pendiente.
>
> Fecha de corte de la información: 16/12/2026. Las fuentes de los datos de partida son las indicadas por HIGIASA en el encargo y fuentes secundarias (boletines). **No se cotejó el texto íntegro del Registro Oficial.**

## 1. Normativa de referencia

| Norma | Contenido relevante | Estado |
|---|---|---|
| Acuerdo Ministerial MDT-2025-006 | Reglamento que operativiza la capacitación en igualdad salarial; art. 3 con los literales a) a d) | Datos de partida confirmados por HIGIASA; texto íntegro **PENDIENTE DE COTEJO** |
| Acuerdo Ministerial MTDH-2026-049 | Reforma del MDT-2025-006; suscrito el 30/11/2026; publicado en el Registro Oficial n.º 429; deroga el MDT-2025-185 | Fecha exacta del RO 429 y texto de los artículos reformados: **PENDIENTE DE VALIDACIÓN JURÍDICA** |
| Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres | Ley que el acuerdo operativiza | Se cita de forma general; sin artículos específicos |
| Código del Trabajo | Régimen sancionatorio (la falta de capacitación es infracción **grave**) | Numeral exacto y montos de multas: **PENDIENTE**. **La plataforma no muestra montos.** |
| Ley Orgánica de Protección de Datos Personales (LOPDP) y su reglamento | Tratamiento de datos de participantes | Ver [SEGURIDAD.md](SEGURIDAD.md) |

## 2. Reglas configuradas por periodo (tabla `normative_rules`)

Las reglas se guardan **por año**. El periodo de ejecución está separado del plazo de reporte, y **las reglas de 2026 no se aplican automáticamente a 2025**. Se editan en *Superadministración → Reglas normativas*; cada cambio queda auditado.

| Campo | Periodo 2025 | Periodo 2026 |
|---|---|---|
| Horas mínimas | 40 (texto original) | 10 |
| Horas máximas | Sin máximo | 40 |
| Temas obligatorios | a), b), c), d) | a), b), c), d) |
| Ejecución | 01/01/2025 – 31/12/2025 | 01/01/2026 – 31/12/2026 |
| Plazo de reporte en el SUT | 31/01/2027 | 28/02/2027 |
| Fundamento | AM MDT-2025-006 (texto original) | AM MDT-2025-006 reformado por el AM MTDH-2026-049 (art. 3, literales a–d) |
| Vigencia | — | 30/11/2026 (fecha de suscripción) |
| Estado | **PENDIENTE DE VALIDACIÓN JURÍDICA** | Verificado (datos de partida); cotejo del RO 429 pendiente |

**Periodo 2025.** No se aplicó la reforma (10–40 h). Se configuró la regla anterior (mínimo 40 h) y se marcó como pendiente: el equipo jurídico debe confirmar qué regla rige para 2025 y si el plazo del 31/01/2027 es correcto.

**Validaciones automáticas.** Las horas planificadas por empresa (10–40 h) se validan contra la regla del periodo con un disparador de la base de datos (`check_company_plan`). Si la regla cambia, el nuevo valor manda.

## 3. Requisitos legales y cómo los cubre la plataforma

| # | Requisito (datos de partida) | Implementación | Tipo |
|---|---|---|---|
| L1 | Capacitación anual de **10 a 40 horas** (2026) | Curso de 10 h (5 × 120 min) + capacitaciones externas validadas; horas planificadas por empresa entre 10 y 40 | Legal |
| L2 | Destinatarios: **trabajadores, miembros del directorio y representante legal** | Campo «condición»; el panel muestra la cobertura del directorio y del representante legal | Legal |
| L3 | Temas obligatorios: **literales a) a d) del art. 3** | Módulos 1–4 = literales a)–d); indicador de cobertura por persona | Legal |
| L4 | **Trabajo de igual valor** | Módulo 5 (tema complementario) | Complementario (definido por HIGIASA en el encargo) |
| L5 | Se reconocen horas de **otras capacitaciones obligatorias** si cubren a)–d) | Capacitaciones externas con evidencia, literales y validación del administrador; solo cuentan las validadas | Legal |
| L6 | Reporte en el **SUT** (2025: 31/01/2027; 2026: 28/02/2027) | Matriz exportable como **insumo**; registro manual del reporte con comprobante; alerta del plazo | Legal (formato oficial **PENDIENTE**) |
| L7 | La falta de capacitación es **infracción grave** | Se informa sin montos ni numeral | Legal (detalle **PENDIENTE**) |
| L8 | Tratamiento lícito de datos personales (LOPDP) | Aviso versionado, aceptación con fecha/hora/versión, derechos del titular, conservación, auditoría | Legal |

## 4. Políticas internas (configurables, no son requisitos legales)

Se muestran en la interfaz con la etiqueta **«Política interna»** y se editan en *Superadministración → Políticas internas*.

| Política | Valor por defecto |
|---|---|
| Nota mínima de aprobación | 80/100 |
| Intentos por evaluación | 3 (recuperación autorizada por el administrador de la empresa) |
| Preguntas por módulo / final | 10 / 25, al azar desde un banco de 20 por módulo |
| Orden aleatorio de preguntas y opciones | Activado |
| Secuencia obligatoria (lecciones y módulos) | Activada (fija en esta versión) |
| Horas reconocidas | 2 h por módulo aprobado (no por tiempo de pantalla) |
| Tiempo activo | Solo con la pestaña visible y actividad reciente; inactividad > 10 min no cuenta; sin sesiones simultáneas |
| MFA para administradores | Obligatorio |
| Avance con registro pendiente | Permitido; **el certificado exige la aprobación de la empresa** |
| Requisitos del certificado | Registro aprobado + 5 módulos + evaluación final + encuesta + contenido aprobado jurídicamente |

## 5. Textos jurídicos en BORRADOR

- Los 5 módulos se cargan con estado **BORRADOR** (`modules.legal_status`). Cualquier edición posterior los devuelve a BORRADOR.
- **No se emiten certificados** mientras algún módulo esté en BORRADOR (requisito `contenido_aprobado`).
- El aviso de protección de datos personales (v1.1) y las políticas de conservación también deben ser revisados (ver [PENDIENTES_JURIDICOS.md](PENDIENTES_JURIDICOS.md) y la sección 8).

## 6. Lo que la plataforma no hace (por diseño)

- No emite certificaciones del Ministerio. Leyenda obligatoria en cada certificado: *«Este certificado acredita la participación en una capacitación del empleador. No constituye certificación del Ministerio de Trabajo y Desarrollo Humano.»*
- No declara compatibilidad con el SUT, no pide ni guarda credenciales del SUT y no presenta reportes por la empresa.
- No marca un reporte como «presentado» sin comprobante, fecha, responsable y número de trámite.
- No muestra montos de multas ni numerales no confirmados.
- No simula firmas: el PDF deja un espacio para firma electrónica.
- No usa cámara, biometría ni temporizadores artificiales.

## 7. Pendientes jurídicos

La lista completa, con responsables sugeridos, está en [PENDIENTES_JURIDICOS.md](PENDIENTES_JURIDICOS.md). En resumen:

1. Fecha exacta del Registro Oficial n.º 429 y texto íntegro de los artículos reformados.
2. Numeral del Código del Trabajo aplicable y montos de multas (no se muestran).
3. Campos y formato oficial del SUT para el reporte de capacitación.
4. Requisitos formales de los certificados (firma electrónica, datos obligatorios).
5. Regla aplicable al periodo 2025 (40 h frente a 10–40 h) y plazo de reporte.

## 8. Protección de datos personales (LOPDP) — corrección v1.1 (18/12/2026)

| Tema | Cómo queda en la plataforma | Estado |
|---|---|---|
| Bases legales separadas | Datos necesarios para la capacitación: **información** (art. 7 LOPDP: obligación legal del empleador y relación laboral). No se pide «consentimiento» para ellos. Dato de sexo: **consentimiento** (art. 8 LOPDP), opcional y separado | Implementado |
| Dato de sexo | Opcional, sin asterisco; opciones Mujer, Hombre, Prefiero no informar. Solo se guarda con autorización vigente (lo impide la base de datos). Se puede retirar en *Mi perfil → Privacidad*; al retirarlo se borra el dato | Implementado |
| Uso del dato de sexo | La empresa ve **solo cifras agregadas** (reportes). Se quitó de la matriz SUT, del registro individual y de las exportaciones | **PENDIENTE DE VALIDACIÓN JURÍDICA:** confirmar si el SUT exige el sexo por persona. Si lo exige, habrá que volver a incluirlo con base legal explícita |
| Transferencia internacional | El aviso informa que los datos se alojan en Estados Unidos de América (Supabase us-west-2, Oregón; Vercel pdx1, Portland, y red global) | **PENDIENTE DE VALIDACIÓN JURÍDICA: mecanismo habilitante de la transferencia** (campo «mecanismo» en [POR COMPLETAR]) |
| Evidencia | Tabla `privacy_consents` de **solo inserción**: versión y huella (SHA-256) del texto mostrado, fecha, alcance, origen, IP con hash y navegador resumido. Exportable por la superadministración | Implementado |
| Nueva versión del aviso | Al publicarla, cada persona debe revisarla al iniciar sesión; su avance se conserva | Implementado |
| Derechos del titular | Acceso, rectificación, actualización, eliminación, oposición, suspensión, portabilidad, no ser objeto de decisiones automatizadas, revocar el dato de sexo. Número SOL-AAAA-000000, estado consultable, confirmación por correo sin sesión, envío a la empresa responsable, plazo configurable con semáforo | Implementado. El plazo de respuesta queda en [POR COMPLETAR] (no se inventa) |
| Artículos citados | Solo arts. 7 y 8 LOPDP y las normas ya listadas. No se citan otros artículos | — |

**Datos que faltan ([POR COMPLETAR], editables en *Superadministración → Aviso de protección de datos*):** fecha de vigencia del aviso; RUC, dirección y correo de HIGIASA S.A.; delegado de protección de datos; años de conservación; mecanismo de la transferencia internacional; días de respuesta a solicitudes. Cada empresa completa su dirección y correo de privacidad en *Configuración*.
