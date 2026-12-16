"use client";
import { ActionForm, Field, Input, Select, SubmitButton, Textarea } from "@/components/form";
import { dataRequestAction } from "./actions";
export function DataRequestForm({ name, email }: { name?: string; email?: string }) {
  return (
    <ActionForm action={dataRequestAction} schema="dataRequest" resetOnSuccess>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="full_name" label="Nombre completo" required><Input defaultValue={name} /></Field>
        <Field name="email" label="Correo electrónico de contacto" required><Input type="email" defaultValue={email} /></Field>
      </div>
      <Field name="request_type" label="Derecho que desea ejercer" required>
        <Select defaultValue=""><option value="" disabled>Seleccione…</option>
          <option value="acceso">Acceso</option><option value="rectificacion">Rectificación</option><option value="eliminacion">Eliminación</option>
          <option value="oposicion">Oposición</option><option value="portabilidad">Portabilidad</option></Select>
      </Field>
      <Field name="details" label="Detalle de su solicitud" required hint="No incluya datos sensibles innecesarios."><Textarea rows={5} maxLength={4000} /></Field>
      <SubmitButton>Enviar solicitud</SubmitButton>
    </ActionForm>
  );
}
