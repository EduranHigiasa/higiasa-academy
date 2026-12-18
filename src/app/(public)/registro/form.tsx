"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ActionForm, Field, Input, Select, SubmitButton } from "@/components/form";
import { Alert } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { PrivacyConsentModal, type ConsentChoice } from "@/components/privacy-consent-modal";
import { registerAction } from "./actions";

export function RegistrationForm({ privacyVersion, noticeHash, summary }: { privacyVersion: string; noticeHash: string; summary: string[] }) {
  const router = useRouter();
  const [sent, setSent] = React.useState<{ email: string; confirm: boolean } | null>(null);
  const [idType, setIdType] = React.useState("cedula");
  // El cuadro de información aparece antes de habilitar "Crear mi cuenta"
  const [modalOpen, setModalOpen] = React.useState(true);
  const [consent, setConsent] = React.useState<ConsentChoice | null>(null);
  if (sent) {
    return (
      <Alert tone="success" title="¡Registro recibido!">
        {sent.confirm
          ? <p>Enviamos un enlace de confirmación a <strong>{sent.email}</strong>. Confirme su correo para poder ingresar.</p>
          : <p>Ya puede ingresar con su correo <strong>{sent.email}</strong> y su contraseña.</p>}
        <p className="mt-1">Su registro queda <strong>pendiente</strong> hasta que el administrador de su empresa lo apruebe.</p>
        <p className="mt-2"><Link href="/ingresar" className="font-semibold underline">Ir a ingresar</Link></p>
      </Alert>
    );
  }
  return (
    <>
    <PrivacyConsentModal open={modalOpen} version={privacyVersion} summary={summary}
      onAccept={(c) => { setConsent(c); setModalOpen(false); }}
      onCancel={() => router.push("/")} />
    <ActionForm action={registerAction} schema="registration" onSuccess={(r) => setSent({ email: String(r?.data?.email ?? ""), confirm: Boolean(r?.data?.confirm) })}>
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
            hint={consent?.sexConsent
              ? "Solo con fines estadísticos de igualdad, según su autorización. No afecta su participación ni su certificado."
              : "Deshabilitado: no autorizó el tratamiento de este dato. Puede autorizarlo en la información de protección de datos o después en «Mi perfil»."}>
            <Select defaultValue="" disabled={!consent?.sexConsent} key={consent?.sexConsent ? "on" : "off"}>
              <option value="">Seleccione…</option><option value="mujer">Mujer</option><option value="hombre">Hombre</option>
              <option value="prefiero_no_informar">Prefiero no informar</option>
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
      <input type="hidden" name="notice_hash" value={noticeHash} />
      <input type="hidden" name="privacy_accepted" value={consent ? "on" : ""} />
      <input type="hidden" name="sex_consent" value={consent?.sexConsent ? "on" : ""} />
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm" aria-live="polite">
        {consent
          ? <p>Declaró haber leído el Aviso de Protección de Datos Personales (versión {privacyVersion}). Dato de sexo: <strong>{consent.sexConsent ? "autorizado" : "no autorizado"}</strong>.</p>
          : <p>Para crear su cuenta, revise primero la información de protección de datos personales.</p>}
        <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => setModalOpen(true)}>Revisar la información de protección de datos</Button>
      </div>
      <SubmitButton size="lg" className="w-full sm:w-auto" disabled={!consent}>Crear mi cuenta</SubmitButton>
    </ActionForm>
    </>
  );
}
