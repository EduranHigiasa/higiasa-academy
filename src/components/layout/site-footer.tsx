import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50/60">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-ink-600 sm:grid-cols-3">
        <div>
          <p className="font-display font-bold text-ink-900">HIGIASA ACADEMY</p>
          <p className="mt-1">Plataforma de HIGIASA S.A. · Quito, Ecuador.</p>
          <p className="mt-2 text-xs">Los certificados acreditan la participación en una capacitación del empleador. No constituyen certificación del Ministerio de Trabajo y Desarrollo Humano.</p>
        </div>
        <nav aria-label="Enlaces legales" className="flex flex-col gap-1.5">
          <Link className="hover:text-brand-600" href="/privacidad">Aviso de protección de datos personales</Link>
          <Link className="hover:text-brand-600" href="/derechos">Derechos del titular de datos</Link>
          <Link className="hover:text-brand-600" href="/verificar">Verificar un certificado</Link>
        </nav>
        <p className="text-xs">Hora oficial: Ecuador (America/Guayaquil). Contenido normativo sujeto a validación jurídica.</p>
      </div>
    </footer>
  );
}
