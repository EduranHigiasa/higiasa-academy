"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/misc";
import { answerCase, completeLesson, heartbeat, submitReflection } from "./actions";
import { CheckCircle2, Loader2 } from "lucide-react";

/**
 * Registro de tiempo activo: envía un latido cada 30 s solo si la pestaña está visible y hubo interacción
 * en los últimos 2 minutos. El servidor descarta la inactividad prolongada y no duplica sesiones simultáneas.
 */
export function ActivityTracker({ lessonId }: { lessonId: string | null }) {
  React.useEffect(() => {
    let last = Date.now();
    const mark = () => { last = Date.now(); };
    const evs = ["mousemove", "keydown", "scroll", "touchstart", "click"] as const;
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    heartbeat(lessonId).catch(() => {});
    const t = setInterval(() => {
      if (document.visibilityState === "visible" && Date.now() - last < 120_000) heartbeat(lessonId).catch(() => {});
    }, 30_000);
    return () => { clearInterval(t); evs.forEach((e) => window.removeEventListener(e, mark)); };
  }, [lessonId]);
  return null;
}

export function CompleteButton({ lessonId, completed, nextHref }: { lessonId: string; completed: boolean; nextHref: string }) {
  const router = useRouter();
  const [busy, start] = React.useTransition();
  const [err, setErr] = React.useState<string | null>(null);
  if (completed) return <Button onClick={() => router.push(nextHref)}>Continuar</Button>;
  return (
    <div className="space-y-2">
      {err && <Alert tone="error">{err}</Alert>}
      <Button disabled={busy} onClick={() => start(async () => {
        const r = await completeLesson(lessonId);
        if (!r.ok) setErr(r.error); else router.push(nextHref);
      })}>{busy && <Loader2 className="animate-spin" aria-hidden />}Marcar como leída y continuar</Button>
    </div>
  );
}

type CaseFb = { option_index: number; consequence: string; feedback: string; is_best: boolean; best_index?: number } | null;
export function CaseActivity({ lessonId, prompt, options, initial, nextHref }: { lessonId: string; prompt: string; options: string[]; initial: CaseFb; nextHref: string }) {
  const router = useRouter();
  const [choice, setChoice] = React.useState<number | null>(initial?.option_index ?? null);
  const [fb, setFb] = React.useState<CaseFb>(initial);
  const [err, setErr] = React.useState<string | null>(null);
  const [busy, start] = React.useTransition();
  return (
    <div className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="mb-2 font-semibold">{prompt}</legend>
        {options.map((o, i) => (
          <label key={i} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm ${choice === i ? "border-brand-500 bg-brand-50" : "border-gray-200 hover:bg-gray-50"}`}>
            <input type="radio" name="case-option" className="mt-0.5 size-4 accent-brand-500" checked={choice === i} onChange={() => setChoice(i)} />
            <span><strong className="mr-1">{String.fromCharCode(65 + i)}.</strong>{o}</span>
          </label>
        ))}
      </fieldset>
      {err && <Alert tone="error">{err}</Alert>}
      <Button disabled={choice === null || busy} onClick={() => start(async () => {
        const r = await answerCase(lessonId, choice!);
        if (!r.ok) setErr(r.error); else { setErr(null); setFb(r.data); }
      })}>{busy && <Loader2 className="animate-spin" aria-hidden />}{fb ? "Cambiar mi decisión" : "Confirmar decisión"}</Button>
      {fb && (
        <div aria-live="polite" className={`rounded-xl border p-4 text-sm ${fb.is_best ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50"}`}>
          <p className="font-bold">{fb.is_best ? "Decisión recomendada" : "Hay una mejor alternativa"}</p>
          <p className="mt-2"><strong>Consecuencia:</strong> {fb.consequence}</p>
          <p className="mt-2"><strong>Retroalimentación:</strong> {fb.feedback}</p>
          {!fb.is_best && fb.best_index !== undefined && <p className="mt-2"><strong>Opción recomendada:</strong> {String.fromCharCode(65 + fb.best_index)}. {options[fb.best_index]}</p>}
          <Button className="mt-3" onClick={() => router.push(nextHref)}>Continuar</Button>
        </div>
      )}
    </div>
  );
}

export function ReflectionActivity({ lessonId, initial, minChars, nextHref }: { lessonId: string; initial: string | null; minChars: number; nextHref: string }) {
  const router = useRouter();
  const [text, setText] = React.useState(initial ?? "");
  const [msg, setMsg] = React.useState<{ ok: boolean; text: string } | null>(initial ? { ok: true, text: "Reflexión entregada." } : null);
  const [busy, start] = React.useTransition();
  return (
    <div className="space-y-3">
      <label htmlFor="reflection" className="block font-semibold">Su reflexión</label>
      <textarea id="reflection" value={text} onChange={(e) => setText(e.target.value)} rows={8} maxLength={5000} aria-describedby="reflection-help"
        className="block w-full rounded-xl border border-gray-300 p-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200" />
      <p id="reflection-help" className="text-xs text-ink-600">{text.trim().length} caracteres (mínimo {minChars}). No incluya datos personales de terceros. La reflexión no se califica con nota; se registra su entrega.</p>
      {msg && <Alert tone={msg.ok ? "success" : "error"}>{msg.text}</Alert>}
      <div className="flex gap-2">
        <Button disabled={busy || text.trim().length < minChars} onClick={() => start(async () => {
          const r = await submitReflection(lessonId, text);
          setMsg(r.ok ? { ok: true, text: "Reflexión entregada." } : { ok: false, text: r.error });
        })}>{busy ? <Loader2 className="animate-spin" aria-hidden /> : <CheckCircle2 aria-hidden />}Entregar reflexión</Button>
        {msg?.ok && <Button variant="secondary" onClick={() => router.push(nextHref)}>Continuar</Button>}
      </div>
    </div>
  );
}
