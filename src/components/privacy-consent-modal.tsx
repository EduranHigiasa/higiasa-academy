"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { Button } from "./ui/button";
import { ShieldCheck } from "lucide-react";

export type ConsentChoice = { sexConsent: boolean; sex: string };

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Cuadro de información y autorización para el tratamiento de datos personales (LOPDP).
 * - role="dialog", aria-modal, foco atrapado y contenido de fondo inerte.
 * - Es obligatorio: Escape no lo cierra; "Cancelar" devuelve al inicio sin crear la cuenta.
 * - Casillas desmarcadas por defecto; "Aceptar y continuar" solo con la casilla obligatoria.
 */
export function PrivacyConsentModal({ open, version, summary, onAccept, onCancel, askSexValue = false, sexAlreadyAuthorized = false, showSexOption = true, pending = false, error }: {
  open: boolean; version: string; summary: string[];
  onAccept: (c: ConsentChoice) => void; onCancel: () => void;
  /** En la revisión de una nueva versión el valor del dato de sexo se elige dentro del cuadro */
  askSexValue?: boolean; sexAlreadyAuthorized?: boolean; showSexOption?: boolean; pending?: boolean; error?: string | null;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const [info, setInfo] = React.useState(false);
  const [sexConsent, setSexConsent] = React.useState(false);
  const [sex, setSex] = React.useState("");
  const sexMissing = askSexValue && sexConsent && !sex;
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!open || !mounted) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const siblings = Array.from(document.body.children).filter((el) => el !== ref.current?.parentElement && el.tagName !== "SCRIPT") as HTMLElement[];
    siblings.forEach((el) => el.setAttribute("inert", ""));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();
    return () => {
      siblings.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, mounted]);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); return; } // obligatorio: no se cierra con Escape
    if (e.key !== "Tab" || !ref.current) return;
    const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (items.length === 0) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  if (!open || !mounted) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-ink-900/60 p-0 sm:items-center sm:p-4">
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title" aria-describedby="privacy-modal-summary"
        onKeyDown={onKeyDown} data-testid="privacy-modal"
        className="flex max-h-[100dvh] w-full max-w-2xl flex-col overflow-hidden bg-white text-ink-900 shadow-2xl sm:max-h-[92dvh] sm:rounded-2xl">
        <div className="flex items-start gap-3 border-b border-gray-200 p-4 sm:p-5">
          <ShieldCheck className="mt-0.5 size-6 shrink-0 text-brand-700" aria-hidden />
          <h2 id="privacy-modal-title" ref={titleRef} tabIndex={-1} className="text-lg font-bold leading-snug outline-none sm:text-xl">
            Información y autorización para el tratamiento de datos personales
          </h2>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <div id="privacy-modal-summary">
            <p className="text-sm text-ink-700">Resumen del Aviso de Protección de Datos Personales, versión {version}:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {summary.slice(0, 8).map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <p className="text-sm">
            <a href="/privacidad" target="_blank" rel="noopener" className="font-semibold text-brand-700 underline underline-offset-2">
              Leer el aviso completo<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
          <fieldset className="space-y-3">
            <legend className="sr-only">Declaración y autorización</legend>
            <label className="flex items-start gap-3 rounded-xl border border-gray-300 p-3 text-sm leading-relaxed">
              <input type="checkbox" name="modal_info" checked={info} onChange={(e) => setInfo(e.target.checked)} className="mt-1 size-5 shrink-0 accent-brand-600" data-testid="consent-info" />
              <span><strong>(Obligatoria)</strong> Declaro que he leído y comprendo el Aviso de Protección de Datos Personales, versión {version}, y que mis datos serán tratados por mi empleador, como responsable, y por HIGIASA S.A., como encargado, para la gestión de la capacitación obligatoria en igualdad salarial, el registro de mi avance, la emisión de mi certificado y el reporte de mi empleador ante el Ministerio de Trabajo y Desarrollo Humano.</span>
            </label>
            {!showSexOption ? null : sexAlreadyAuthorized ? (
              <p className="rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm" data-testid="sex-already">Usted ya autorizó el tratamiento del dato de sexo con fines estadísticos. Puede revocar esa autorización cuando quiera en «Mi perfil → Privacidad».</p>
            ) : (
              <label className="flex items-start gap-3 rounded-xl border border-gray-300 p-3 text-sm leading-relaxed">
                <input type="checkbox" name="modal_sex" checked={sexConsent} onChange={(e) => setSexConsent(e.target.checked)} className="mt-1 size-5 shrink-0 accent-brand-600" data-testid="consent-sex" />
                <span><strong>(Opcional)</strong> Autorizo el tratamiento de mi dato de sexo con la finalidad exclusiva de elaborar estadísticas de igualdad salarial y de género de mi empleador. Sé que puedo no autorizarlo y que ello no afecta mi registro, mi capacitación ni mi certificado, y que puedo revocar esta autorización en cualquier momento desde «Mi perfil».</span>
              </label>
            )}
            {showSexOption && askSexValue && !sexAlreadyAuthorized && sexConsent && (
              <div className="space-y-1.5 pl-1">
                <label htmlFor="modal-sex-value" className="block text-sm font-semibold">Sexo (opcional)</label>
                <select id="modal-sex-value" value={sex} onChange={(e) => setSex(e.target.value)} aria-invalid={sexMissing || undefined}
                  className="block w-full rounded-xl border border-gray-400 bg-white px-3 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200">
                  <option value="">Seleccione…</option><option value="mujer">Mujer</option><option value="hombre">Hombre</option><option value="prefiero_no_informar">Prefiero no informar</option>
                </select>
              </div>
            )}
          </fieldset>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{error}</p>}
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-gray-200 bg-white p-4 sm:flex-row sm:justify-end sm:p-5">
          <Button type="button" variant="outline" onClick={onCancel} disabled={pending}>Cancelar</Button>
          <Button type="button" onClick={() => onAccept({ sexConsent: showSexOption && !sexAlreadyAuthorized && sexConsent, sex })} disabled={!info || sexMissing || pending} aria-busy={pending}>
            Aceptar y continuar
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
