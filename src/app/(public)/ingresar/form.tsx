"use client";
import { useRouter } from "next/navigation";
import { ActionForm, Field, Input, SubmitButton } from "@/components/form";
import { forgotAction, loginAction, resetAction } from "./actions";

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  return (
    <ActionForm action={loginAction} schema="login" onSuccess={(r) => { router.push(String(r?.data?.redirect ?? "/mi")); router.refresh(); }}>
      {next && <input type="hidden" name="next" value={next} />}
      <Field name="email" label="Correo electrónico" required><Input type="email" autoComplete="email" /></Field>
      <Field name="password" label="Contraseña" required><Input type="password" autoComplete="current-password" /></Field>
      <SubmitButton className="w-full" size="lg">Ingresar</SubmitButton>
    </ActionForm>
  );
}
export function ForgotForm() {
  return (
    <ActionForm action={forgotAction} schema="forgot" resetOnSuccess>
      <Field name="email" label="Correo electrónico" required><Input type="email" autoComplete="email" /></Field>
      <SubmitButton className="w-full">Enviar enlace</SubmitButton>
    </ActionForm>
  );
}
export function ResetForm() {
  const router = useRouter();
  return (
    <ActionForm action={resetAction} schema="reset" onSuccess={() => setTimeout(() => router.push("/mi"), 800)}>
      <Field name="password" label="Nueva contraseña" required hint="Mínimo 10 caracteres, con mayúscula, minúscula y número."><Input type="password" autoComplete="new-password" /></Field>
      <Field name="password_confirm" label="Confirme la contraseña" required><Input type="password" autoComplete="new-password" /></Field>
      <SubmitButton className="w-full">Guardar contraseña</SubmitButton>
    </ActionForm>
  );
}
