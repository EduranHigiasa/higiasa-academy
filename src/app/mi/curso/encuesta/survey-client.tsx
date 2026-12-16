"use client";
import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/misc";
import { submitSurvey } from "../actions";

const QUESTIONS: [string, string][] = [
  ["claridad", "Claridad de los contenidos"], ["utilidad", "Utilidad para mi trabajo"], ["casos", "Pertinencia de los casos prácticos"],
  ["plataforma", "Facilidad de uso de la página"], ["general", "Valoración general del curso"],
];
export function SurveyForm() {
  const [ratings, setRatings] = React.useState<Record<string, number>>({});
  const [comments, setComments] = React.useState("");
  const [res, setRes] = React.useState<{ ok: boolean; text: string; code?: string } | null>(null);
  const [busy, start] = React.useTransition();
  if (res?.ok) return <Alert tone="success" title="¡Gracias por su opinión!">{res.text} {res.code && <Link href="/mi/certificados" className="font-semibold underline">Ver mi certificado</Link>}</Alert>;
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); start(async () => {
      const r = await submitSurvey(ratings, comments);
      if (!r.ok) setRes({ ok: false, text: r.error });
      else setRes({ ok: true, text: r.data.issued ? `Su certificado fue emitido (código ${r.data.code}).` : "Encuesta registrada. Su certificado se emitirá cuando se cumplan todas las condiciones.", code: r.data.code });
    }); }}>
      {QUESTIONS.map(([k, label]) => (
        <fieldset key={k} className="rounded-xl border border-gray-200 p-3">
          <legend className="px-1 text-sm font-semibold">{label}</legend>
          <div className="mt-1 flex flex-wrap gap-2">{[1, 2, 3, 4, 5].map((v) => (
            <label key={v} className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm ${ratings[k] === v ? "border-brand-500 bg-brand-50" : "border-gray-200"}`}>
              <input type="radio" name={k} value={v} checked={ratings[k] === v} onChange={() => setRatings((r) => ({ ...r, [k]: v }))} className="accent-brand-500" />{v}
            </label>))}<span className="self-center text-xs text-ink-600">1 = muy bajo · 5 = excelente</span></div>
        </fieldset>
      ))}
      <label htmlFor="comments" className="block text-sm font-semibold">Comentarios (opcional)</label>
      <textarea id="comments" value={comments} onChange={(e) => setComments(e.target.value)} maxLength={2000} rows={4} className="block w-full rounded-xl border border-gray-300 p-3 text-sm" />
      {res && !res.ok && <Alert tone="error">{res.text}</Alert>}
      <Button type="submit" disabled={busy || Object.keys(ratings).length < QUESTIONS.length}>Enviar encuesta</Button>
    </form>
  );
}
