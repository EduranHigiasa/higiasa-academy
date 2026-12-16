"use client";
import { ActionForm, Field, Input, Select, SubmitButton, Textarea } from "@/components/form";
import { Hidden } from "@/components/admin-forms";
import { sutReportAction } from "../actions";
type R = { status: string; submitted_on: string | null; responsible_name: string | null; procedure_number: string | null; notes: string | null } | null;
export function SutForm({ companyId, period, current }: { companyId: string; period: number; current: R }) {
  return (
    <ActionForm action={sutReportAction} schema="sutReport">
      <Hidden values={{ company_id: companyId, period_year: period }} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="status" label="Estado"><Select defaultValue={current?.status ?? "borrador"}><option value="borrador">Borrador (no presentado)</option><option value="presentado">Presentado</option><option value="observado">Observado por el Ministerio</option></Select></Field>
        <Field name="submitted_on" label="Fecha de presentación"><Input type="date" defaultValue={current?.submitted_on ?? ""} /></Field>
        <Field name="responsible_name" label="Responsable"><Input defaultValue={current?.responsible_name ?? ""} /></Field>
        <Field name="procedure_number" label="Número de trámite"><Input defaultValue={current?.procedure_number ?? ""} /></Field>
      </div>
      <Field name="receipt" label="Comprobante de presentación" hint="Obligatorio para marcar como presentado. PDF, JPG o PNG (máx. 5 MB)."><Input type="file" accept="application/pdf,image/jpeg,image/png" /></Field>
      <Field name="notes" label="Observaciones"><Textarea rows={2} defaultValue={current?.notes ?? ""} /></Field>
      <SubmitButton>Guardar registro del reporte</SubmitButton>
    </ActionForm>
  );
}
