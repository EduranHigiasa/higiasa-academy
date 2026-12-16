"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Alert, Badge } from "@/components/ui/misc";
import { startAttempt, submitAttempt, type AttemptPayload, type AttemptResult } from "./actions";
import { Loader2 } from "lucide-react";

export function Quiz({ moduleId, attemptsLeft, passed }: { moduleId: string | null; attemptsLeft: number; passed: boolean }) {
  const router = useRouter();
  const [attempt, setAttempt] = React.useState<AttemptPayload | null>(null);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [result, setResult] = React.useState<AttemptResult | null>(null);
  const [err, setErr] = React.useState<string | null>(null);
  const [busy, start] = React.useTransition();

  if (passed && !result) return <Alert tone="success" title="Evaluación aprobada">Ya aprobó esta evaluación. <Link className="underline" href="/mi/continuar">Continuar</Link></Alert>;

  if (result) {
    return (
      <div className="space-y-4" aria-live="polite">
        <Alert tone={result.passed ? "success" : "warning"} title={result.passed ? "¡Aprobado!" : "No alcanzó la nota mínima"}>
          Calificación: <strong data-testid="quiz-score">{result.score}/100</strong> ({result.correct} de {result.total} correctas). Nota mínima (política interna): {result.passing_score}.
          {!result.passed && <> Intentos restantes: <strong>{result.attempts.left}</strong>.</>}
        </Alert>
        {result.certificate?.issued && <Alert tone="success" title="Certificado emitido">Código {result.certificate.code}. <Link href="/mi/certificados" className="underline">Descargar</Link></Alert>}
        {!result.passed && result.topics_to_review && result.topics_to_review.length > 0 && !result.review && (
          <div className="rounded-xl border border-gray-200 p-4 text-sm"><p className="font-semibold">Temas para repasar:</p><ul className="mt-1 list-disc pl-5">{result.topics_to_review.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="mt-2 text-xs text-ink-600">Las respuestas correctas se muestran al aprobar o al agotar los intentos.</p></div>
        )}
        {result.review && (
          <ol className="space-y-3">{result.review.map((r, i) => (
            <li key={r.question_id} className={`rounded-xl border p-4 text-sm ${r.is_correct ? "border-green-200" : "border-red-200"}`}>
              <p className="font-semibold">{i + 1}. {r.statement}</p>
              <p className="mt-1">Su respuesta: {r.selected ?? "Sin responder"} {r.is_correct ? <Badge tone="green">Correcta</Badge> : <Badge tone="red">Incorrecta</Badge>}</p>
              {!r.is_correct && <p className="mt-1">Respuesta correcta: <strong>{r.correct}</strong></p>}
              <p className="mt-1 text-ink-600">{r.justification}</p>
            </li>))}</ol>
        )}
        <div className="flex gap-2">
          {result.passed ? <Button onClick={() => { router.push("/mi/continuar"); router.refresh(); }}>Continuar</Button>
            : result.attempts.left > 0 ? <Button onClick={() => { setResult(null); setAttempt(null); setAnswers({}); }}>Intentar nuevamente</Button>
              : <Alert tone="info">No le quedan intentos. Solicite una recuperación al administrador de su empresa.</Alert>}
        </div>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="space-y-3">
        {err && <Alert tone="error">{err}</Alert>}
        <p className="text-sm">Intentos disponibles: <strong>{attemptsLeft}</strong></p>
        <Button size="lg" disabled={busy || attemptsLeft <= 0} onClick={() => start(async () => {
          const r = await startAttempt(moduleId);
          if (!r.ok) setErr(r.error); else { setErr(null); setAttempt(r.data); }
        })}>{busy && <Loader2 className="animate-spin" aria-hidden />}Comenzar evaluación</Button>
      </div>
    );
  }

  const answered = Object.keys(answers).length;
  return (
    <form className="space-y-5" onSubmit={(e) => {
      e.preventDefault();
      if (answered < attempt.total && !window.confirm(`Respondió ${answered} de ${attempt.total} preguntas. ¿Entregar de todas formas?`)) return;
      start(async () => {
        const r = await submitAttempt(attempt.attempt_id, answers);
        if (!r.ok) setErr(r.error); else { setErr(null); setResult(r.data); window.scrollTo({ top: 0 }); }
      });
    }}>
      <p className="text-sm text-ink-600">Intento {attempt.attempt_number} · {attempt.total} preguntas. Si sale de la página, el intento queda abierto y puede retomarlo.</p>
      {attempt.questions.map((q, i) => (
        <fieldset key={q.id} className="rounded-2xl border border-gray-200 bg-white p-4" data-testid="quiz-question">
          <legend className="sr-only">Pregunta {i + 1}</legend>
          <p className="font-semibold">{i + 1}. {q.statement}</p>
          <div className="mt-3 space-y-2">
            {q.options.map((o, j) => (
              <label key={j} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm ${answers[q.id] === j ? "border-brand-500 bg-brand-50" : "border-gray-200 hover:bg-gray-50"}`}>
                <input type="radio" name={q.id} value={j} checked={answers[q.id] === j} onChange={() => setAnswers((a) => ({ ...a, [q.id]: j }))} className="mt-0.5 size-4 accent-brand-500" />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {err && <Alert tone="error">{err}</Alert>}
      <div className="sticky bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/95 p-3 shadow-sm">
        <span className="text-sm">{answered} de {attempt.total} respondidas</span>
        <Button type="submit" disabled={busy}>{busy && <Loader2 className="animate-spin" aria-hidden />}Entregar evaluación</Button>
      </div>
    </form>
  );
}
