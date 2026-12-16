# PENDIENTES JURÍDICOS

> Puntos que el equipo jurídico (abogado laboralista y especialista en protección de datos) debe validar **antes de publicar en producción**. Mientras no se validen, la plataforma los muestra como **PENDIENTE DE VALIDACIÓN JURÍDICA** o no los muestra.

## A. Normativa laboral

| # | Pendiente | Dónde se refleja | Acción sugerida |
|---|---|---|---|
| A1 | **Fecha exacta del Registro Oficial n.º 429** y texto íntegro de los artículos reformados del AM MDT-2025-006 por el AM MTDH-2026-049 | `normative_rules` 2026 (campo *fuente*), página de inicio, Módulo 1 | Cotejar con el RO oficial y actualizar la regla 2026 desde *Reglas normativas* |
| A2 | **Numeral del Código del Trabajo** que tipifica la infracción grave y **montos de multas** | Preguntas frecuentes (sin montos) | Confirmar; la decisión de mostrar montos es de HIGIASA |
| A3 | **Campos oficiales del SUT** para el reporte de capacitación | *Mapeo de columnas* (18 columnas de referencia) | Obtener el formato oficial y ajustar el mapeo; mantener la advertencia de «insumo» |
| A4 | **Requisitos formales de los certificados** (firma electrónica, datos mínimos, conservación) | Plantilla del certificado | Confirmar si se requiere firma electrónica calificada (Ley de Comercio Electrónico); el PDF deja el espacio |
| A5 | **Regla aplicable al periodo 2025**: mínimo de 40 h (texto original) o 10–40 h (reforma), y plazo de reporte del 31/01/2027 | `normative_rules` 2025 (estado pendiente) | Confirmar y cambiar el estado a «Verificado» |
| A6 | Alcance de «otras capacitaciones obligatorias» que pueden reconocerse (p. ej., protocolos de acoso) | Capacitaciones externas: tipos de origen | Confirmar los tipos y criterios de equivalencia |
| A7 | Si el representante legal y el directorio deben cumplir las mismas horas que los trabajadores | Panel de empresa (cobertura) | Confirmar |

## B. Contenido del curso (en BORRADOR)

| # | Pendiente | Ubicación |
|---|---|---|
| B1 | Revisión integral de los 5 módulos y aprobación en *Contenidos del curso* (sin esto no se emiten certificados) | Todos los módulos |
| B2 | Lección 1.4: el espacio de lactancia se presenta como «en algunos casos una exigencia normativa que debe verificarse»; confirmar la obligación y sus condiciones | Módulo 1 |
| B3 | Referencias al **COIP** (delitos contra la integridad sexual) y a las vías externas de denuncia, marcadas «referencia pendiente de validación jurídica» | Módulo 3 |
| B4 | Referencias a la **Ley Orgánica de Discapacidades** y a licencias de maternidad, paternidad, lactancia y cuidado (sin duraciones específicas) | Módulo 4 |
| B5 | Recomendaciones de la OIT 165 y 206 y guías de valoración de puestos: confirmar su uso como referencias | Módulos 3, 4 y 5 |
| B6 | Ley Orgánica para la Igualdad Salarial: citada de forma general, sin artículos | Todos |
| B7 | Grabar los videos y subtítulos con los guiones y cargarlos (opcional; existe una versión de lectura equivalente) | *Contenidos del curso* |

El listado completo de referencias con su estado está en [CONTENIDOS.md](CONTENIDOS.md) (sección *Referencias* de cada módulo).

## C. Protección de datos personales (LOPDP)

| # | Pendiente | Ubicación |
|---|---|---|
| C1 | **Contrato de encargo del tratamiento** entre cada empleador (responsable) y el operador de la plataforma (encargado) **antes de producción** | Fuera de la plataforma (ver SEGURIDAD.md) |
| C2 | Revisar el aviso de privacidad v1.0: finalidades, base de legitimación, datos tratados, transferencias (proveedores en la nube y su ubicación), plazos y derechos | *Aviso de privacidad* |
| C3 | Plazos de conservación por tipo de dato (sugeridos: 84 meses para participación, certificados y externas; 60 meses para auditoría y solicitudes) | *Conservación de datos* |
| C4 | Plazo legal de respuesta a las solicitudes de derechos del titular y procedimiento con el empleador | *Derechos del titular* |
| C5 | Base de legitimación para el dato opcional de **sexo** (finalidad estadística de igualdad salarial) | Formulario de registro |
| C6 | Evaluación de impacto o análisis de riesgos, si corresponde, y registro de actividades de tratamiento | Documentación del empleador |
| C7 | Transferencia internacional de datos si Supabase o Vercel alojan fuera de Ecuador | Guía de Vercel |

## D. Datos de configuración pendientes (no jurídicos)

- Firmante real del certificado (hoy: «Ana Lucía Paredes Romo (dato ficticio de prueba)») y RUC de HIGIASA S.A.
- Logotipo oficial de HIGIASA y de cada empresa.
- Canales de denuncia reales de cada empresa (los de Petroandes son ficticios).
