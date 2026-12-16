"use client";
import * as React from "react";
import { ActionForm, Field, Input, Select, SubmitButton, Textarea } from "./form";
import type { ActionResult } from "@/lib/action";

type Act = (p: ActionResult, fd: FormData) => Promise<ActionResult>;
export function Hidden({ values }: { values: Record<string, string | number> }) {
  return <>{Object.entries(values).map(([k, v]) => <input key={k} type="hidden" name={k} value={String(v)} />)}</>;
}

/** Formulario de decisión con motivo (aprobar / rechazar, validar / rechazar) */
export function DecisionForm({ action, hidden, approve, reject, reasonHint = "Obligatorio para rechazar" }: {
  action: Act; hidden: Record<string, string>; approve: [string, string]; reject: [string, string]; reasonHint?: string;
}) {
  const id = Object.values(hidden).join("-");
  return (
    <ActionForm action={action} className="space-y-2">
      <Hidden values={hidden} />
      <label htmlFor={`reason-${id}`} className="sr-only">Motivo</label>
      <input id={`reason-${id}`} name="reason" placeholder={`Motivo (${reasonHint.toLowerCase()})`} maxLength={1000}
        className="block w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm" />
      <div className="flex gap-2">
        <SubmitButton size="sm" name="decision" value={approve[0]}>{approve[1]}</SubmitButton>
        <SubmitButton size="sm" variant="outline" name="decision" value={reject[0]}>{reject[1]}</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function ReasonForm({ action, hidden, label, button, variant = "default", minHint, confirm }: {
  action: Act; hidden: Record<string, string>; label: string; button: string; variant?: "default" | "destructive" | "outline" | "secondary"; minHint?: string; confirm?: string;
}) {
  return (
    <ActionForm action={action} confirm={confirm}>
      <Hidden values={hidden} />
      <Field name="reason" label={label} hint={minHint} required><Textarea rows={2} maxLength={1000} /></Field>
      <SubmitButton size="sm" variant={variant}>{button}</SubmitButton>
    </ActionForm>
  );
}

export function GrantAttemptForm({ action, hidden, modules }: { action: Act; hidden: Record<string, string>; modules: { id: string; label: string }[] }) {
  return (
    <ActionForm action={action} schema="reason">
      <Hidden values={hidden} />
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
        <Field name="module_id" label="Evaluación"><Select>{modules.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}<option value="final">Evaluación final</option></Select></Field>
        <Field name="extra" label="Intentos adicionales"><Input type="number" min={1} max={5} defaultValue={1} /></Field>
      </div>
      <Field name="reason" label="Motivo" required><Input maxLength={1000} /></Field>
      <SubmitButton size="sm" variant="secondary">Autorizar recuperación</SubmitButton>
    </ActionForm>
  );
}

export function CorrectionForm({ action, hidden, modules }: { action: Act; hidden: Record<string, string>; modules: { id: string; label: string }[] }) {
  return (
    <ActionForm action={action} confirm="Esta corrección manual quedará registrada en la auditoría con su nombre, fecha y motivo. ¿Continuar?">
      <Hidden values={hidden} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Field name="module_id" label="Módulo"><Select>{modules.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</Select></Field>
        <Field name="minutes" label="Minutos reconocidos" hint="0 elimina el reconocimiento"><Input type="number" min={0} max={600} defaultValue={120} /></Field>
        <Field name="score" label="Nota (opcional)"><Input type="number" min={0} max={100} step="0.01" /></Field>
      </div>
      <Field name="reason" label="Motivo de la corrección" required hint="Mínimo 10 caracteres"><Textarea rows={2} /></Field>
      <SubmitButton size="sm" variant="outline">Registrar corrección</SubmitButton>
    </ActionForm>
  );
}
