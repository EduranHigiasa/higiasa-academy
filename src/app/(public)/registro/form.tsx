"use client";
import * as React from "react";
import Link from "next/link";
import { ActionForm, Field, Input, Select, SubmitButton } from "@/components/form";
import { Alert } from "@/components/ui/misc";
import { registerAction } from "./actions";

export function RegistrationForm({ privacyVersion }: { privacyVersion: string }) {
  const [sent, setSent] = React.useState<string | null>(null);
  const [idType, setIdType] = React.useState("cedula");
  if (sent) {
    return (
      <Alert tone="success" title="¡Registro recibido!">
        <p>Enviamos un enlace de confirmación a <strong>{sent}</strong>. Confirme su correo para poder ingresar.</p>
        <p className="mt-1">Su registro queda <strong>pendiente</strong> hasta que el administrador de su empresa lo apruebe.</p>
        <p className="mt-2"><Link href="/ingresar" className="font-semibold underline">Ir a ingresar</Link></p>
      </Alert>
    );
  }
  return (
    <ActionForm action={registerAction} schema="registration" onSuccess={(r) => setSent(String(r?.data?.email ?? ""))}>
      <fieldset className="space-y-4 rounded-2xl border border-gray-200 p-5">
        <legend className="px-1 text-sm font-bold text-brand-700">1. Su empresa</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="registration_code" label="Código de registro de su empresa" required hint="Se lo entrega su empresa (Talento Humano).">
            <Input autoComplete="off" placeholder="EMP-XXXX-XXXXXX" className="uppercase" />
          </Field>
          <Field name="ruc" label="RUC de la empresa (opcional)" hint="13 dígitos. Ayuda a confirmar la empresa.">
            <Input inputMode="numeric" maxLength={13} />
          </Field>
        </div>
      </fieldset>
      <fieldset className="space-y-4 rounded-2xl border border-gray-200 p-5">
        <legend className="px-1 text-sm font-bold text-brand-700">2. Sus datos</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="first_names" label="Nombres" required><Input autoComplete="given-name" /></Field>
          <Field name="last_names" label="Apellidos" required><Input autoComplete="family-name" /></Field>
          <Field name="id_type" label="Tipo de identificación" required>
            <Select defaultValue="cedula" onChange={(e) => setIdType(e.target.value)}>
              <option value="cedula">Cédula ecuatoriana</option><option value="pasaporte">Pasaporte</option>
            </Select>
          </Field>
          <Field name="id_number" label="Número de identificación" required hint={idType === "cedula" ? "10 dígitos; se valida el dígito verificador." : "5 a 20 letras o números."}>
            <Input inputMode={idType === "cedula" ? "numeric" : "text"} maxLength={20} autoComplete="off" />
          </Field>
          <Field name="email" label="Correo electrónico" required><Input type="email" autoComplete="email" /></Field>
          <Field name="position" label="Cargo" required><Input autoComplete="organization-title" /></Field>
          <Field name="department" label="Área o departamento" required><Input /></Field>
          <Field name="condition" label="Condición" required>
            <Select defaultValue="">
              <option value="" disabled>Seleccione…</option>
              <option value="trabajador">Trabajador/a</option><option value="directorio">Miembro del directorio</option>
              <option value="representante_legal">Representante legal</option><option value="otro">Otro participante</option>
            </Select>
          </Field>
          <Field name="sex" label="Sexo (opcional)" className="sm:col-span-2"
            hint="Opcional. Se usa solo con fines estadísticos de igualdad (cobertura de la capacitación entre mujeres y hombres). No afecta su participación ni su certificado.">
            <Select defaultValue="">
              <option value="">No informar</option><option value="mujer">Mujer</option><option value="hombre">Hombre</option>
              <option value="otro">Otro</option><option value="prefiero_no_decir">Prefiero no decir</option>
            </Select>
          </Field>
        </div>
      </fieldset>
      <fieldset className="space-y-4 rounded-2xl border border-gray-200 p-5">
        <legend className="px-1 text-sm font-bold text-brand-700">3. Su contraseña</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="password" label="Contraseña" required hint="Mínimo 10 caracteres, con mayúscula, minúscula y número. No use su cédula.">
            <Input type="password" autoComplete="new-password" />
          </Field>
          <Field name="password_confirm" label="Confirme la contraseña" required><Input type="password" autoComplete="new-password" /></Field>
        </div>
      </fieldset>
      <input type="hidden" name="privacy_version" value={privacyVersion} />
      <PrivacyCheck version={privacyVersion} />
      <SubmitButton size="lg" className="w-full sm:w-auto">Crear mi cuenta</SubmitButton>
    </ActionForm>
  );
}

function PrivacyCheck({ version }: { version: string }) {
  return (
    <Field name="privacy_accepted" label={<span className="font-normal">He leído y acepto el <Link href="/privacidad" target="_blank" className="font-semibold text-brand-600 underline">aviso de privacidad</Link> (versión {version}).</span>} required>
      <input type="checkbox" className="size-5 accent-brand-500" />
    </Field>
  );
}
