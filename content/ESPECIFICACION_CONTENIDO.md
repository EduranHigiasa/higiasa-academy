# Especificación del contenido del curso (formato JSON por módulo)

Curso: IGUALDAD SALARIAL, EQUIDAD DE GÉNERO Y PREVENCIÓN DE LA DISCRIMINACIÓN EN EL ENTORNO LABORAL
Entidad: HIGIASA S.A. (Quito, Ecuador) — HIGIASA ACADEMY. Modalidad virtual asincrónica, 5 módulos de 120 minutos.
Público: trabajadores, miembros del directorio y representantes legales de empresas del sector privado ecuatoriano
(industria y sector petrolero principalmente). Español de Ecuador, registro profesional, claro y respetuoso, lenguaje inclusivo sin abusar de desdoblamientos.

Archivo: `content/curso/modulo-N.json` (UTF-8, JSON válido, sin comentarios).

```json
{
  "code": "M1",
  "position": 1,
  "title": "Derechos y obligaciones laborales de mujeres y hombres",
  "topic_code": "a",                      // "a" | "b" | "c" | "d" | "complementario"
  "description": "2-3 frases",
  "objectives": ["Al finalizar, la persona participante podrá ...", "... (4 a 6 objetivos medibles, verbos de Bloom)"],
  "minutes_plan": { "lectura": 55, "casos": 30, "actividades": 15, "evaluacion": 20 },   // suma EXACTA 120
  "instructional_rationale": "Párrafo que justifica la distribución de los 120 minutos (velocidad de lectura ~150-180 palabras/min para texto técnico, tiempo de análisis de casos, reflexión y evaluación de 10 preguntas).",
  "lessons": [
    { "title": "1.1 ...", "estimated_minutes": 14, "content_md": "Markdown: ## subtítulos, párrafos, listas, **negritas**, > citas, tablas GFM si ayudan. 700-1100 palabras por lección." }
  ],
  "cases": [
    {
      "title": "Caso 1: ...",
      "estimated_minutes": 10,
      "context": "Situación ficticia (150-250 palabras) en una planta industrial, campo petrolero, taller de mantenimiento, bodega, oficina de operaciones, etc. Empresas y personas FICTICIAS.",
      "decision_prompt": "¿Qué debería hacer ...?",
      "options": [
        { "text": "Opción A", "consequence": "Qué ocurre si se elige", "feedback": "Retroalimentación formativa", "is_best": true },
        { "text": "Opción B", "consequence": "...", "feedback": "...", "is_best": false },
        { "text": "Opción C", "consequence": "...", "feedback": "...", "is_best": false }
      ]
    }
  ],
  "reflection": { "title": "Actividad de reflexión", "estimated_minutes": 15, "prompt": "Consigna abierta aplicada al puesto de la persona", "guidance": "Pautas para una buena respuesta (no se califica con nota; se registra la entrega)" },
  "summary_md": "Resumen del módulo en Markdown (250-400 palabras)",
  "glossary": [ { "term": "...", "definition": "..." } ],          // 8 a 12 términos
  "references": [ { "citation": "...", "status": "verificado", "note": "..." } ],
  "video_script": "Guion para un video de 5-7 minutos (narración + indicaciones de pantalla). La versión de lectura equivalente son las lecciones.",
  "questions": [
    {
      "statement": "Enunciado",
      "options": ["A", "B", "C", "D"],       // exactamente 4, plausibles, de longitud similar, sin "todas las anteriores"
      "correct_index": 2,                    // 0..3, VARÍE la posición correcta de forma equilibrada
      "justification": "Por qué la respuesta es correcta y las otras no",
      "topic": "subtema breve",
      "difficulty": "baja",                 // "baja" | "media" | "alta"  (aprox. 6 baja, 9 media, 5 alta)
      "legal_source": "Fuente normativa o null"
    }
  ]
}
```

Cantidades mínimas por módulo: 4 lecciones (o más), 3 casos (o más) con 3 o 4 opciones cada uno y exactamente una `is_best: true`,
1 reflexión, 20 preguntas (exactamente 20). La suma de `estimated_minutes` de lecciones ≈ `minutes_plan.lectura`, la de casos ≈ `minutes_plan.casos`,
la reflexión ≈ `minutes_plan.actividades`.

## REGLAS JURÍDICAS ESTRICTAS (no negociables)

Datos que SÍ se pueden afirmar (fuente: Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049):
- Norma base: Acuerdo Ministerial MDT-2025-006, Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.
- Reforma: Acuerdo Ministerial MTDH-2026-049 (suscrito el 30 de noviembre de 2026, vigente desde su suscripción; publicado en el Registro Oficial No. 429; deroga el Acuerdo MDT-2025-185).
- La capacitación es anual, continua y obligatoria; carga horaria entre 10 y 40 horas anuales según la planificación del empleador.
- Destinatarios en el sector privado: todos los trabajadores, los miembros del directorio y el representante legal.
- Modalidad presencial, virtual o híbrida; sincrónica o asincrónica.
- Temas obligatorios (art. 3, literales a) a d), reformado): a) Derechos y obligaciones laborales de mujeres y hombres; b) Igualdad de género;
  c) Erradicación de la violencia y no discriminación laboral; d) Igualdad de oportunidades, inclusión y conciliación laboral y familiar.
  Además, otros temas sobre trabajo de igual valor según las necesidades del empleador.
- Se reconocen horas de otras capacitaciones obligatorias (Plan de Igualdad, Protocolo de prevención de discriminación, violencia y acoso laboral) si cubren los literales a) a d).
- La falta de capacitación se califica como infracción grave.
- Principios generales ampliamente conocidos: igualdad y no discriminación (Constitución de la República del Ecuador), igual remuneración por trabajo de igual valor
  (Convenio 100 de la OIT), no discriminación en el empleo y la ocupación (Convenio 111 de la OIT), eliminación de la violencia y el acoso en el mundo del trabajo (Convenio 190 de la OIT),
  trabajadores con responsabilidades familiares (Convenio 156 de la OIT).

PROHIBIDO:
- Inventar números de artículos, montos de multas, plazos, porcentajes legales, nombres de formularios o requisitos que no estén arriba.
- Si se menciona un artículo concreto de la Constitución, del Código del Trabajo, de la Ley Orgánica para la Igualdad Salarial u otra norma (distinto del art. 3 reformado),
  la referencia debe tener `"status": "pendiente_validacion"` y en el texto de la lección añadir "(referencia pendiente de validación jurídica)". Preferible: citar la norma sin número de artículo.
- Mencionar montos de multas (decir solo que es infracción grave y que las sanciones están pendientes de validación jurídica).
- Inventar canales de denuncia, teléfonos, correos o direcciones de empresas o instituciones. En el Módulo 3, cuando corresponda, escribir:
  "Los canales de denuncia de su empresa se muestran al final de esta lección; fueron configurados por su empleador." (la aplicación los inserta dinámicamente).
- Usar nombres de empresas reales. Use nombres ficticios (p. ej., "Petroandes Servicios S.A.", "Metalmecánica del Pichincha Cía. Ltda.", "Planta Norte").
- Contenido de relleno, repeticiones o frases vacías. Cada lección debe enseñar algo concreto y aplicable.

En `references` use `status: "verificado"` SOLO para: Acuerdo Ministerial MDT-2025-006; Acuerdo Ministerial MTDH-2026-049; Convenios 100, 111, 156 y 190 de la OIT (por nombre);
Constitución de la República del Ecuador y Código del Trabajo citados de forma general (sin artículo). Todo lo demás: `"pendiente_validacion"`.

Las estadísticas: no inventar cifras. Si se habla de brechas, hacerlo de forma conceptual o con ejemplos ficticios claramente identificados como tales.
