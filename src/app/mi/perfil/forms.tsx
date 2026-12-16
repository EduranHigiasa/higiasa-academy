"use client";
import { ActionForm, Field, Input, Select, SubmitButton } from "@/components/form";
import { joinCompanyAction, updateNamesAction } from "../actions";

export function NamesForm({ first, last }: { first: string; last: string }) {
  return (
    <ActionForm action={updateNamesAction}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="first_names" label="Nombres" required><Input defaultValue={first} /></Field>
        <Field name="last_names" label="Apellidos" required><Input defaultValue={last} /></Field>
      </div>
      <SubmitButton variant="secondary">Guardar</SubmitButton>
    </ActionForm>
  );
}
export function JoinCompanyForm() {
  return (
    <ActionForm action={joinCompanyAction} schema="joinCompany" resetOnSuccess>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="registration_code" label="Código de registro de la empresa" required><Input className="uppercase" autoComplete="off" /></Field>
        <Field name="ruc" label="RUC (opcional)"><Input inputMode="numeric" maxLength={13} /></Field>
        <Field name="position" label="Cargo" required><Input /></Field>
        <Field name="department" label="Área o departamento" required><Input /></Field>
        <Field name="condition" label="Condición" required>
          <Select defaultValue=""><option value="" disabled>Seleccione…</option><option value="trabajador">Trabajador/a</option><option value="directorio">Miembro del directorio</option><option value="representante_legal">Representante legal</option><option value="otro">Otro participante</option></Select>
        </Field>
        <Field name="sex" label="Sexo (opcional, fines estadísticos)">
          <Select defaultValue=""><option value="">No informar</option><option value="mujer">Mujer</option><option value="hombre">Hombre</option><option value="otro">Otro</option><option value="prefiero_no_decir">Prefiero no decir</option></Select>
        </Field>
      </div>
      <SubmitButton>Enviar registro</SubmitButton>
    </ActionForm>
  );
}
