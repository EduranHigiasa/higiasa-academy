"use client";
import { ActionForm, Field, Input, Select, SubmitButton, Textarea } from "@/components/form";
import { DSR_TYPES } from "@/lib/labels";
import { confirmDsrAction, dataRequestAction, dsrStatusAction } from "./actions";

export function DataRequestForm({ name, email, companies }: { name?: string; email?: string; companies: { id: string; name: string }[] }) {
  return (
    <ActionForm action={dataRequestAction} schema="dataRequest" resetOnSuccess>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="full_name" label="Nombre completo" required><Input defaultValue={name} autoComplete="name" /></Field>
        <Field name="email" label="Correo electrónico registrado" required hint={companies.length ? undefined : "Le enviaremos un enlace para confirmar su identidad."}><Input type="email" defaultValue={email} autoComplete="email" /></Field>
      </div>
      {companies.length > 0 ? (
        <Field name="company_id" label="Empresa responsable" required>
          <Select defaultValue={companies[0].id}>{companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select>
        </Field>
      ) : (
        <Field name="company_code" label="Código de su empresa" required hint="El mismo código de registro que le entregó su empresa (Talento Humano).">
          <Input className="uppercase" autoComplete="off" placeholder="EMP-XXXX-XXXXXX" />
        </Field>
      )}
      <Field name="request_type" label="Derecho que desea ejercer" required>
        <Select defaultValue=""><option value="" disabled>Seleccione…</option>
          {Object.entries(DSR_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
      </Field>
      <Field name="details" label="Detalle de su solicitud" required hint="No incluya datos sensibles innecesarios."><Textarea rows={5} maxLength={4000} /></Field>
      <SubmitButton>Enviar solicitud</SubmitButton>
    </ActionForm>
  );
}

export function DsrStatusForm() {
  return (
    <ActionForm action={dsrStatusAction} schema="dsrLookup">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="request_number" label="Número de solicitud" required><Input className="uppercase" placeholder="SOL-2026-000001" autoComplete="off" /></Field>
        <Field name="email" label="Correo electrónico" required><Input type="email" autoComplete="email" /></Field>
      </div>
      <SubmitButton variant="secondary">Consultar estado</SubmitButton>
    </ActionForm>
  );
}

export function ConfirmDsrForm({ token }: { token: string }) {
  return (
    <ActionForm action={confirmDsrAction}>
      <input type="hidden" name="token" value={token} />
      <SubmitButton>Confirmar mi solicitud</SubmitButton>
    </ActionForm>
  );
}
