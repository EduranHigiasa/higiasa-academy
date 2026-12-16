// Genera CONTENIDOS.md a partir de content/curso/*.json (fuente de la semilla de la base de datos).
// No incluye las respuestas correctas del banco de preguntas (se revisan en el panel del superadministrador).
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const files = readdirSync("content/curso").filter((f) => /^modulo-\d\.json$/.test(f)).sort();
const mods = files.map((f) => JSON.parse(readFileSync(`content/curso/${f}`, "utf8")));
const TOPIC = { a: "Literal a)", b: "Literal b)", c: "Literal c)", d: "Literal d)", complementario: "Tema complementario (trabajo de igual valor)" };
const STATUS = { verificado: "Verificada", pendiente_validacion: "PENDIENTE DE VALIDACIÓN JURÍDICA" };
const out = [];
const p = (s = "") => out.push(s);

p("# CONTENIDOS — HIGIASA ACADEMY: Capacitación en Igualdad Salarial");
p();
p("> Documento generado automáticamente con `npm run content:docs` a partir de `content/curso/*.json`.");
p("> **Estado: BORRADOR.** Todo el contenido debe ser revisado y aprobado por la superadministración (panel *Contenidos del curso*) antes de emitir certificados.");
p("> Casos y personas son **ficticios**. Las respuestas correctas del banco de preguntas no se incluyen aquí.");
p();
p("## Resumen del curso");
p();
p("| Módulo | Tema | Minutos | Lecciones | Casos | Preguntas |");
p("|---|---|---|---|---|---|");
for (const m of mods) {
  const mins = Object.values(m.minutes_plan).reduce((a, b) => a + b, 0);
  p(`| ${m.position}. ${m.title} | ${TOPIC[m.topic_code]} | ${mins} | ${m.lessons.length} | ${m.cases.length} | ${m.questions.length} |`);
}
const total = mods.reduce((a, m) => a + Object.values(m.minutes_plan).reduce((x, y) => x + y, 0), 0);
p(`| **Total** | | **${total} min (${total / 60} h)** | | | |`);
p();
p("Modalidad: asincrónica, sin temporizadores artificiales. Horas reconocidas: 2 h por módulo aprobado (configurable). Evaluación final: 25 preguntas aleatorias del banco de los cinco módulos.");
p();

for (const m of mods) {
  p(`---`);
  p();
  p(`## Módulo ${m.position}. ${m.title}`);
  p();
  p(`**Tema:** ${TOPIC[m.topic_code]}  `);
  p(`**Descripción:** ${m.description}`);
  p();
  p("### Objetivos de aprendizaje");
  for (const o of m.objectives) p(`- ${o}`);
  p();
  p("### Distribución de los 120 minutos");
  p();
  p("| Componente | Minutos |"); p("|---|---|");
  const LBL = { lectura: "Lecturas", casos: "Casos prácticos", actividades: "Reflexión y actividades", evaluacion: "Evaluación" };
  for (const [k, v] of Object.entries(m.minutes_plan)) p(`| ${LBL[k] ?? k} | ${v} |`);
  p();
  if (m.instructional_rationale) { p(`*Justificación instruccional:* ${m.instructional_rationale}`); p(); }
  p("### Lecciones");
  p();
  for (const l of m.lessons) {
    p(`#### ${l.title} (${l.estimated_minutes} min)`);
    p();
    p(l.content_md.replace(/^## /gm, "##### ").replace(/^### /gm, "###### "));
    p();
  }
  p("### Casos prácticos (ficticios, sector industrial y petrolero)");
  p();
  for (const c of m.cases) {
    p(`#### ${c.title} (${c.estimated_minutes} min)`);
    p();
    p(c.context);
    p();
    p(`**Decisión:** ${c.decision_prompt}`);
    p();
    c.options.forEach((o, i) => {
      p(`${i + 1}. ${o.text}${o.is_best ? " **(mejor decisión)**" : ""}`);
      p(`   - *Consecuencia:* ${o.consequence}`);
      p(`   - *Retroalimentación:* ${o.feedback}`);
    });
    p();
  }
  p(`### ${m.reflection.title} (${m.reflection.estimated_minutes} min)`);
  p();
  p(m.reflection.prompt);
  p();
  p(`*Orientación:* ${m.reflection.guidance}`);
  p();
  p(m.summary_md.replace(/^## /gm, "### "));
  p();
  p("### Glosario");
  for (const g of m.glossary) p(`- **${g.term}:** ${g.definition}`);
  p();
  p("### Referencias");
  for (const r of m.references) p(`- ${r.citation} — *${STATUS[r.status] ?? r.status}*${r.note ? `. ${r.note}` : ""}`);
  p();
  p("### Guion del video (versión de lectura equivalente disponible en la plataforma)");
  p();
  p("```text"); p(m.video_script); p("```");
  p();
  p(`### Banco de preguntas (${m.questions.length})`);
  p();
  p("| # | Enunciado | Tema | Dificultad | Fuente |"); p("|---|---|---|---|---|");
  m.questions.forEach((q, i) => p(`| ${i + 1} | ${q.statement.replace(/\|/g, "\\|")} | ${q.topic ?? ""} | ${q.difficulty} | ${(q.legal_source ?? "").replace(/\|/g, "\\|")} |`));
  p();
}
writeFileSync("CONTENIDOS.md", out.join("\n"));
console.log(`CONTENIDOS.md generado (${mods.length} módulos, ${out.length} líneas).`);
