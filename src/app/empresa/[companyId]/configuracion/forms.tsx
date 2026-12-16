"use client";
import { ActionForm, Field, Input, SubmitButton, Textarea } from "@/components/form";
import { Hidden } from "@/components/admin-forms";
import { channelAction, logoAction, regenerateCodeAction } from "../actions";

export function ChannelForm({ companyId }: { companyId: string }) {
  return (
    <ActionForm action={channelAction} resetOnSuccess>
      <Hidden values={{ company_id: companyId }} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="name" label="Nombre del canal" required><Input /></Field>
        <Field name="contact" label="Contacto (correo, teléfono o ubicación)"><Input /></Field>
        <Field name="url" label="Enlace (opcional)"><Input type="url" placeholder="https://" /></Field>
        <Field name="position" label="Orden"><Input type="number" min={1} defaultValue={1} /></Field>
      </div>
      <Field name="description" label="Descripción"><Textarea rows={2} /></Field>
      <SubmitButton size="sm">Agregar canal</SubmitButton>
    </ActionForm>
  );
}
export function RegenerateCodeForm({ companyId }: { companyId: string }) {
  return (
    <ActionForm action={regenerateCodeAction} schema="reason" confirm="El código actual quedará revocado y ya no permitirá nuevos registros. ¿Continuar?">
      <Hidden values={{ company_id: companyId }} />
      <Field name="reason" label="Motivo" required><Input placeholder="Ej.: el código se compartió fuera de la empresa" /></Field>
      <SubmitButton size="sm" variant="outline">Revocar y generar nuevo código</SubmitButton>
    </ActionForm>
  );
}
export function LogoForm({ companyId }: { companyId: string }) {
  return (
    <ActionForm action={logoAction}>
      <Hidden values={{ company_id: companyId }} />
      <Field name="logo" label="Logotipo de la empresa" hint="PNG o JPG, máximo 1 MB. Se muestra sin deformar en los certificados." required><Input type="file" accept="image/png,image/jpeg" /></Field>
      <SubmitButton size="sm" variant="secondary">Cargar logotipo</SubmitButton>
    </ActionForm>
  );
}
