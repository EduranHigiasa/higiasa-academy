"use client";
import * as React from "react";
import { ActionForm, Field, Input, Select, SubmitButton } from "@/components/form";
import { joinCompanyAction, sexConsentAction, updateNamesAction } from "../actions";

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

const SEX_OPTIONS = <><option value="">Seleccione…</option><option value="mujer">Mujer</option><option value="hombre">Hombre</option><option value="prefiero_no_informar">Prefiero no informar</option></>;

export function JoinCompanyForm({ version, hash }: { version: string; hash: string }) {
  const [sexConsent, setSexConsent] = React.useState(false);
  return (
    <ActionForm action={joinCompanyAction} schema="joinCompany" resetOnSuccess onSuccess={() => setSexConsent(false)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="registration_code" label="Código de registro de la empresa" required><Input className="uppercase" autoComplete="off" /></Field>
        <Field name="ruc" label="RUC (opcional)"><Input inputMode="numeric" maxLength={13} /></Field>
        <Field name="position" label="Cargo" required><Input /></Field>
        <Field name="department" label="Área o departamento" required><Input /></Field>
        <Field name="condition" label="Condición" required>
          <Select defaultValue=""><option value="" disabled>Seleccione…</option><option value="trabajador">Trabajador/a</option><option value="directorio">Miembro del directorio</option><option value="representante_legal">Representante legal</option><option value="otro">Otro participante</option></Select>
        </Field>
      </div>
      <input type="hidden" name="privacy_version" value={version} />
      <input type="hidden" name="notice_hash" value={hash} />
      <Field name="privacy_accepted" required label={<span className="font-normal">Declaro que he leído y comprendo el <a href="/privacidad" target="_blank" rel="noopener" className="font-semibold text-brand-700 underline">Aviso de Protección de Datos Personales</a>, versión {version}, y que mis datos serán tratados por la nueva empresa, como responsable, y por HIGIASA S.A., como encargado.</span>}>
        <input type="checkbox" className="size-5 accent-brand-600" />
      </Field>
      <Field name="sex_consent" label={<span className="font-normal">(Opcional) Autorizo el tratamiento de mi dato de sexo con la finalidad exclusiva de elaborar estadísticas de igualdad salarial y de género de esa empresa. Puedo no autorizarlo sin ninguna consecuencia y revocarlo cuando quiera.</span>}>
        <input type="checkbox" className="size-5 accent-brand-600" checked={sexConsent} onChange={(e) => setSexConsent(e.target.checked)} />
      </Field>
      <Field name="sex" label="Sexo (opcional)" hint={sexConsent ? undefined : "Deshabilitado: no autorizó el tratamiento de este dato."}>
        <Select defaultValue="" disabled={!sexConsent} key={sexConsent ? "on" : "off"}>{SEX_OPTIONS}</Select>
      </Field>
      <SubmitButton>Enviar registro</SubmitButton>
    </ActionForm>
  );
}

/** Autorizar (con casilla desmarcada por defecto) o revocar el dato de sexo para una empresa */
export function SexConsentForm({ companyId, companyName, authorized }: { companyId: string; companyName: string; authorized: boolean }) {
  if (authorized) {
    return (
      <ActionForm action={sexConsentAction} confirm={`¿Revocar la autorización del dato de sexo para ${companyName}? El dato se eliminará de su perfil.`}>
        <input type="hidden" name="company_id" value={companyId} /><input type="hidden" name="grant" value="0" />
        <SubmitButton size="sm" variant="outline">Revocar mi autorización</SubmitButton>
      </ActionForm>
    );
  }
  return (
    <ActionForm action={sexConsentAction}>
      <input type="hidden" name="company_id" value={companyId} /><input type="hidden" name="grant" value="1" />
      <Field name="sex_consent" label={<span className="font-normal">Autorizo el tratamiento de mi dato de sexo con la finalidad exclusiva de elaborar estadísticas de igualdad salarial y de género de {companyName}. Puedo revocarlo en cualquier momento.</span>}>
        <input type="checkbox" className="size-5 accent-brand-600" />
      </Field>
      <Field name="sex" label="Sexo"><Select defaultValue="">{SEX_OPTIONS}</Select></Field>
      <SubmitButton size="sm" variant="secondary">Autorizar</SubmitButton>
    </ActionForm>
  );
}
