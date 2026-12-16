"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { schemas, type SchemaName } from "@/lib/validation/registry";
import { formToObject, zodErrors, type FieldErrors } from "@/lib/validation/schemas";
import type { ActionResult } from "@/lib/action";
import { Alert } from "./ui/misc";
import { Button, type ButtonProps } from "./ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type Ctx = { errors: FieldErrors; pending: boolean };
const FormCtx = React.createContext<Ctx>({ errors: {}, pending: false });

/**
 * Formulario con validación Zod en el cliente (antes de enviar) y en el servidor (acción).
 * No se reinician los campos si hay errores.
 */
export function ActionForm({ action, schema, arrayKeys = [], children, className, onSuccess, resetOnSuccess, successRedirect, confirm }: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  schema?: SchemaName; arrayKeys?: string[]; children: React.ReactNode; className?: string;
  onSuccess?: (r: ActionResult) => void; resetOnSuccess?: boolean; successRedirect?: string; confirm?: string;
}) {
  const router = useRouter();
  const [state, setState] = React.useState<ActionResult>(null);
  const [clientErrors, setClientErrors] = React.useState<FieldErrors>({});
  const [pending, start] = React.useTransition();
  const ref = React.useRef<HTMLFormElement>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (confirm && !window.confirm(confirm)) return;
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const fd = new FormData(e.currentTarget, submitter && (submitter as HTMLButtonElement).name ? submitter : undefined);
    if (schema) {
      const r = schemas[schema].safeParse(formToObject(fd, arrayKeys));
      if (!r.success) {
        const errs = zodErrors(r.error);
        setClientErrors(errs);
        setState({ ok: false, message: "Revise los campos marcados." });
        const first = Object.keys(errs)[0];
        (e.currentTarget.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
        return;
      }
    }
    setClientErrors({});
    start(async () => {
      const r = await action(null, fd);
      setState(r);
      if (r?.ok) {
        if (resetOnSuccess) ref.current?.reset();
        onSuccess?.(r);
        if (successRedirect) router.push(successRedirect);
        else router.refresh();
      }
    });
  }
  const errors = { ...(state?.errors ?? {}), ...clientErrors };
  return (
    <FormCtx.Provider value={{ errors, pending }}>
      <form ref={ref} onSubmit={onSubmit} noValidate className={cn("space-y-4", className)}>
        {state?.message && <Alert tone={state.ok ? "success" : "error"}>{state.message}</Alert>}
        {children}
      </form>
    </FormCtx.Provider>
  );
}

export function useFieldError(name: string) { return React.useContext(FormCtx).errors[name]; }

export function Field({ name, label, hint, children, required, className }: {
  name: string; label: React.ReactNode; hint?: React.ReactNode; children: React.ReactElement<Record<string, unknown>>; required?: boolean; className?: string;
}) {
  const err = useFieldError(name);
  const id = `f-${name}`;
  const describedBy = [hint ? `${id}-hint` : null, err ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="block text-sm font-semibold text-ink-900">
        {label}{required && <span className="text-red-700" aria-hidden> *</span>}
      </label>
      {React.cloneElement(children, { id, name, "aria-invalid": err ? true : undefined, "aria-describedby": describedBy, "aria-required": required || undefined })}
      {hint && <p id={`${id}-hint`} className="text-xs text-ink-600">{hint}</p>}
      {err && <p id={`${id}-err`} className="text-xs font-medium text-red-700">{err}</p>}
    </div>
  );
}

const inputCls = "block w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-ink-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200 aria-[invalid=true]:border-red-600 disabled:bg-gray-50";
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>((p, ref) => <input ref={ref} {...p} className={cn(inputCls, p.className)} />);
Input.displayName = "Input";
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>((p, ref) => <textarea ref={ref} rows={4} {...p} className={cn(inputCls, p.className)} />);
Textarea.displayName = "Textarea";
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>((p, ref) => <select ref={ref} {...p} className={cn(inputCls, "pr-8", p.className)} />);
Select.displayName = "Select";

export function CheckboxGroup({ name, label, options, defaultValues = [], hint }: { name: string; label: string; options: { value: string; label: string }[]; defaultValues?: string[]; hint?: string }) {
  const err = useFieldError(name);
  return (
    <fieldset className="space-y-1.5" aria-describedby={err ? `f-${name}-err` : undefined}>
      <legend className="text-sm font-semibold text-ink-900">{label}</legend>
      {hint && <p className="text-xs text-ink-600">{hint}</p>}
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <label key={o.value} className="flex items-start gap-2 rounded-lg border border-gray-200 p-2.5 text-sm hover:bg-gray-50">
            <input type="checkbox" name={name} value={o.value} defaultChecked={defaultValues.includes(o.value)} className="mt-0.5 size-4 accent-brand-500" />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {err && <p id={`f-${name}-err`} className="text-xs font-medium text-red-700">{err}</p>}
    </fieldset>
  );
}

export function SubmitButton({ children, ...p }: ButtonProps) {
  const { pending } = React.useContext(FormCtx);
  return <Button type="submit" disabled={pending || p.disabled} aria-busy={pending} {...p}>{pending && <Loader2 className="animate-spin" aria-hidden />}{children}</Button>;
}
