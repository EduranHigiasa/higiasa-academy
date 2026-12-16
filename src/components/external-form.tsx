"use client";
import { ActionForm, CheckboxGroup, Field, Input, Select, SubmitButton } from "./form";
import type { ActionResult } from "@/lib/action";
import { TOPIC_LABELS } from "@/lib/labels";

export function ExternalForm({ action, maxDate, minDate, people }: {
  action: (p: ActionResult, fd: FormData) => Promise<ActionResult>; maxDate: string; minDate: string; people?: { id: string; label: string }[];
}) {
  return (
    <ActionForm action={action} schema="externalTraining" arrayKeys={["topics"]} resetOnSuccess>
      {people && (
        <CheckboxGroup name="membership_ids" label="Personas que participaron" options={people.map((p) => ({ value: p.id, label: p.label }))} hint="Se registra una entrada por persona con la misma evidencia." />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Nombre de la capacitación" required><Input /></Field>
        <Field name="provider" label="Entidad o instructor" required><Input /></Field>
        <Field name="execution_date" label="Fecha real de ejecución" required hint="Debe pertenecer al periodo y no ser futura."><Input type="date" min={minDate} max={maxDate} /></Field>
        <Field name="duration_hours" label="Duración (horas)" required><Input type="number" step="0.5" min="0.5" max="40" /></Field>
        <Field name="modality" label="Modalidad" required>
          <Select defaultValue=""><option value="" disabled>Seleccione…</option><option value="presencial">Presencial</option><option value="virtual">Virtual</option><option value="hibrida">Híbrida</option></Select>
        </Field>
        <Field name="source_type" label="Origen" required>
          <Select defaultValue=""><option value="" disabled>Seleccione…</option>
            <option value="plataforma_mdt">Plataforma gratuita del Ministerio</option><option value="plan_igualdad">Plan de Igualdad</option>
            <option value="protocolo_acoso">Protocolo de prevención de discriminación, violencia y acoso</option>
            <option value="presencial_empresa">Capacitación presencial de la empresa</option><option value="otra">Otra</option></Select>
        </Field>
      </div>
      <CheckboxGroup name="topics" label="Literales del art. 3 que cubre" options={Object.entries(TOPIC_LABELS).map(([value, label]) => ({ value, label }))} />
      <Field name="evidence" label="Evidencia (certificado, registro de asistencia…)" required hint="PDF, JPG o PNG. Máximo 5 MB.">
        <Input type="file" accept="application/pdf,image/jpeg,image/png" className="file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-brand-700" />
      </Field>
      <SubmitButton>Registrar capacitación</SubmitButton>
    </ActionForm>
  );
}
