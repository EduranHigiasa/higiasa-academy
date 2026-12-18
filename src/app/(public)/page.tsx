import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge, RequirementBadge } from "@/components/ui/misc";
import { fmtDate } from "@/lib/time";
import { TOPIC_LABELS } from "@/lib/labels";
import { Award, BookOpenCheck, Building2, ClipboardCheck, FileUp, ShieldCheck, UserPlus, Users } from "lucide-react";

export const dynamic = "force-dynamic";

const faqs: [string, React.ReactNode][] = [
  ["¿Quiénes deben capacitarse?", "En el sector privado: todas las personas trabajadoras, los miembros del directorio y el representante legal, según el Acuerdo Ministerial MDT-2025-006 reformado."],
  ["¿Cuántas horas debo completar?", "La norma reformada establece entre 10 y 40 horas anuales según la planificación de su empleador. El curso en línea acredita 10 horas; si su empresa planificó más, puede completar el resto con capacitaciones externas validadas."],
  ["¿Necesito el código de mi empresa?", "Sí. Su empresa le entrega un código de registro. Por seguridad no publicamos un listado de empresas. Si el código no funciona, consulte con el área de Talento Humano."],
  ["¿Puedo pausar y continuar después?", "Sí. Su avance se guarda automáticamente; al volver use el botón «Continuar mi capacitación» desde cualquier dispositivo."],
  ["¿Cómo se cuentan las horas?", "Las horas se reconocen por módulo aprobado (2 horas cada uno), no por el tiempo de conexión. El tiempo activo se registra solo como referencia."],
  ["¿Puedo registrar capacitaciones que hice fuera de la página?", "Sí, con evidencia (PDF o imagen). Solo cuentan cuando el administrador de su empresa las valida; una misma actividad no se cuenta dos veces."],
  ["¿El certificado es del Ministerio?", "No. Acredita la participación en una capacitación del empleador. No constituye certificación del Ministerio de Trabajo y Desarrollo Humano."],
  ["¿La nota mínima de 80 es obligatoria por ley?", <>No. La nota mínima, el número de intentos y el orden aleatorio son <strong>políticas internas</strong> configurables, no requisitos legales.</>],
];

export default async function Home() {
  const supabase = await createClient();
  const { data: rules } = await supabase.from("normative_rules").select("*").order("period_year", { ascending: false });

  return (
    <>
      {/* Héroe */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <Badge tone="brand">Acuerdo Ministerial MDT-2025-006 · reformado por MTDH-2026-049</Badge>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-ink-900 md:text-5xl">
              Capacitación en <span className="text-brand-500">Igualdad Salarial</span> para su equipo
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink-600">
              Curso virtual de 10 horas, registro de capacitaciones externas y certificado verificable con código QR. Cada persona avanza a su ritmo; cada empresa ve solo a su personal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/registro"><UserPlus aria-hidden />Registrarme con el código de mi empresa</Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/ingresar">Ya tengo cuenta</Link></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3" aria-hidden>
            {[[BookOpenCheck, "5 módulos", "120 minutos cada uno"], [ClipboardCheck, "Evaluaciones", "calificadas en el servidor"], [FileUp, "Externas", "con evidencia y validación"], [Award, "Certificado", "con código único y QR"]].map(([Icon, t, d], i) => {
              const I = Icon as typeof Award;
              return (
                <div key={i} className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm">
                  <I className="size-6 text-brand-500" />
                  <p className="mt-3 font-display font-bold text-ink-900">{t as string}</p>
                  <p className="text-sm text-ink-600">{d as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Qué es y a quién va dirigida */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="que-es">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="que-es" className="text-2xl font-bold">¿Qué es HIGIASA ACADEMY?</h2>
            <p className="mt-3 text-ink-600">
              Es la página de HIGIASA S.A. para gestionar la capacitación anual, continua y obligatoria en igualdad salarial. Permite registrarse identificando a su empresa, realizar el curso en línea, registrar capacitaciones realizadas fuera de la página y obtener el certificado cuando se cumplen los requisitos.
            </p>
            <p className="mt-3 text-ink-600">
              Las empresas obtienen la matriz de participantes por periodo en Excel, CSV y PDF como insumo para el reporte que cada empleador presenta en el Sistema Único de Trabajo (SUT).
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">¿A quién va dirigida?</h2>
            <ul className="mt-3 space-y-3">
              {[[Users, "Personas trabajadoras", "de todas las áreas y niveles."], [Building2, "Miembros del directorio", "como destinatarios expresos de la capacitación."], [ShieldCheck, "Representante legal", "también obligado a capacitarse."]].map(([Icon, t, d], i) => {
                const I = Icon as typeof Users;
                return (
                  <li key={i} className="flex gap-3 rounded-xl border border-gray-200 p-4">
                    <I className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden />
                    <span><strong>{t as string}</strong> <span className="text-ink-600">{d as string}</span></span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="bg-gray-50/70 py-14" aria-labelledby="como-funciona-t">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="como-funciona-t" className="text-2xl font-bold">Cómo funciona</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ["Regístrese", "Use el código de registro que le entregó su empresa. Su registro queda pendiente hasta que la empresa lo apruebe."],
              ["Capacítese", "Avance por los 5 módulos con lecturas, casos del sector industrial y petrolero, reflexión y evaluación."],
              ["Registre otras horas", "Cargue capacitaciones externas con evidencia (Plan de Igualdad, Protocolo de acoso, plataforma del Ministerio, etc.)."],
              ["Obtenga su certificado", "Al aprobar los módulos, la evaluación final y completar la encuesta, se emite su certificado con código QR."],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <span className="grid size-8 place-items-center rounded-full bg-brand-500 text-sm font-bold text-white" aria-hidden>{i + 1}</span>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-ink-600">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fundamento normativo */}
      <section id="normativa" className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="normativa-t">
        <h2 id="normativa-t" className="text-2xl font-bold">Fundamento normativo</h2>
        <p className="mt-2 max-w-3xl text-ink-600">
          Acuerdo Ministerial MDT-2025-006 (Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres), reformado por el Acuerdo Ministerial MTDH-2026-049 (suscrito el 30 de noviembre de 2026, publicado en el Registro Oficial No. 429). La información proviene de fuentes secundarias y está pendiente de cotejo con el texto oficial.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 p-5">
            <h3 className="font-bold">Temas obligatorios (art. 3, literales a) a d), reformado)</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {["a", "b", "c", "d"].map((t) => <li key={t} className="flex gap-2"><span className="text-brand-500" aria-hidden>●</span>{TOPIC_LABELS[t]}</li>)}
              <li className="flex gap-2 text-ink-600"><span aria-hidden>○</span>Además: otros temas sobre trabajo de igual valor según las necesidades del empleador.</li>
            </ul>
            <p className="mt-4 text-sm text-ink-600">Se reconocen las horas de otras capacitaciones obligatorias (Plan de Igualdad, Protocolo de prevención de discriminación, violencia y acoso laboral) si cubren los literales a) a d).</p>
            <p className="mt-2 text-sm text-ink-600">La falta de capacitación se califica como infracción grave. <RequirementBadge kind="pendiente" /> Las sanciones aplicables se mostrarán cuando sean validadas.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="bg-gray-50 px-4 py-3 text-left font-bold">Reglas por periodo (configurables)</caption>
              <thead><tr className="text-left text-xs uppercase text-ink-600"><th className="px-4 py-2">Periodo</th><th className="px-4 py-2">Horas</th><th className="px-4 py-2">Reporte SUT hasta</th><th className="px-4 py-2">Estado</th></tr></thead>
              <tbody>
                {(rules ?? []).map((r) => (
                  <tr key={r.id} className="border-t border-gray-100">
                    <td className="px-4 py-2.5 font-semibold">{r.period_year}</td>
                    <td className="px-4 py-2.5">{r.max_hours ? `${Number(r.min_hours)} a ${Number(r.max_hours)} h` : `Mínimo ${Number(r.min_hours)} h`}</td>
                    <td className="px-4 py-2.5">{fmtDate(r.report_deadline)}</td>
                    <td className="px-4 py-2.5">{r.verification_status === "verificado" ? <Badge tone="green">Verificado (fuente secundaria)</Badge> : <RequirementBadge kind="pendiente" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="px-4 py-3 text-xs text-ink-600">El periodo de ejecución es el año calendario de la capacitación; el plazo de reporte es posterior y distinto.</p>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="bg-gray-50/70 py-14" aria-labelledby="faq-t">
        <div className="mx-auto max-w-3xl px-4">
          <h2 id="faq-t" className="text-2xl font-bold">Preguntas frecuentes</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-xl border border-gray-200 bg-white p-4 open:shadow-sm">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="flex items-center justify-between gap-4">{q}<span className="text-brand-500 transition group-open:rotate-45" aria-hidden>+</span></span>
                </summary>
                <p className="mt-2 text-sm text-ink-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Privacidad */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="priv-t">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="priv-t" className="text-xl font-bold">Sus datos, protegidos</h2>
            <p className="mt-1 text-sm text-ink-600">Solicitamos solo los datos necesarios. Cada empresa ve únicamente a su personal. Sin cámara, biometría ni geolocalización.</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline"><Link href="/privacidad">Leer el aviso de protección de datos personales</Link></Button>
            <Button asChild variant="secondary"><Link href="/derechos">Ejercer mis derechos</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
