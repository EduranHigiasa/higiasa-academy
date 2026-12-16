"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/misc";

export function MfaClient({ next }: { next: string }) {
  const router = useRouter();
  const supabase = React.useMemo(() => createClient(), []);
  const [factorId, setFactorId] = React.useState<string | null>(null);
  const [qr, setQr] = React.useState<string | null>(null);
  const [secret, setSecret] = React.useState<string | null>(null);
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const started = React.useRef(false);

  React.useEffect(() => {
    // Evita una doble inscripción (React ejecuta los efectos dos veces en desarrollo)
    if (started.current) return;
    started.current = true;
    (async () => {
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (error) { setError("No se pudo consultar la configuración MFA."); return; }
      const verified = data.totp.find((f) => f.status === "verified");
      if (verified) { setFactorId(verified.id); return; }
      for (const f of data.all.filter((f) => f.status !== "verified")) await supabase.auth.mfa.unenroll({ factorId: f.id });
      const { data: en, error: enErr } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `HIGIASA ${Date.now()}` });
      if (enErr || !en) { setError("No se pudo iniciar el registro del autenticador."); return; }
      setFactorId(en.id); setQr(en.totp.qr_code); setSecret(en.totp.secret);
    })();
  }, [supabase]);

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    if (!factorId || !/^\d{6}$/.test(code)) { setError("Ingrese el código de 6 dígitos."); return; }
    setBusy(true); setError(null);
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
    setBusy(false);
    if (error) { setError("Código incorrecto o expirado."); return; }
    router.replace(next); router.refresh();
  }

  return (
    <div className="space-y-4">
      {error && <Alert tone="error">{error}</Alert>}
      {qr && (
        <div className="space-y-2">
          <p className="text-sm">1. Escanee este código con una aplicación autenticadora (TOTP).</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qr} alt="Código QR para configurar el autenticador" className="mx-auto size-48 rounded-lg border bg-white p-2" />
          <p className="text-xs text-ink-600">O ingrese manualmente la clave: <code className="break-all font-mono" data-testid="mfa-secret">{secret}</code></p>
        </div>
      )}
      <form onSubmit={verify} className="space-y-3">
        <label htmlFor="mfa-code" className="block text-sm font-semibold">{qr ? "2. " : ""}Código de 6 dígitos</label>
        <input id="mfa-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          className="block w-full rounded-xl border border-gray-300 px-3 py-2.5 text-center font-mono text-xl tracking-[0.4em] focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200" />
        <Button type="submit" className="w-full" disabled={busy || !factorId}>Verificar</Button>
      </form>
    </div>
  );
}
