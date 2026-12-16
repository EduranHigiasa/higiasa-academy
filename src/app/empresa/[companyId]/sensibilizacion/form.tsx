"use client";
import { ActionForm, CheckboxGroup, Field, Input, SubmitButton, Textarea } from "@/components/form";
import { Hidden } from "@/components/admin-forms";
import { awarenessAction } from "../actions";
export function AwarenessForm({ companyId, people }: { companyId: string; people: { id: string; label: string }[] }) {
  return (
    <ActionForm action={awarenessAction} schema="awareness" resetOnSuccess>
      <Hidden values={{ company_id: companyId }} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Nombre de la acción" required><Input /></Field>
        <Field name="action_date" label="Fecha" required><Input type="date" /></Field>
        <Field name="channel" label="Canal" required hint="Ej.: correo interno, cartelera, charla de 5 minutos"><Input /></Field>
        <Field name="audience" label="Destinatarios" required><Input /></Field>
      </div>
      <Field name="description" label="Descripción"><Textarea rows={2} /></Field>
      <Field name="evidence" label="Evidencia (opcional)" hint="PDF, JPG o PNG; máximo 4 MB"><Input type="file" accept="application/pdf,image/jpeg,image/png" /></Field>
      <CheckboxGroup name="participants" label="Participantes confirmados" options={people.map((p) => ({ value: p.id, label: p.label }))} />
      <SubmitButton>Registrar acción</SubmitButton>
    </ActionForm>
  );
}
