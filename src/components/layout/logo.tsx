import Link from "next/link";
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 rounded-lg" aria-label="HIGIASA ACADEMY, inicio">
      <span className="grid size-9 place-items-center rounded-xl bg-brand-500 text-white" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0L7 7Zm10 0-3 7a3 3 0 0 0 6 0l-3-7ZM8 21h8" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[15px] font-bold tracking-wide text-ink-900">HIGIASA ACADEMY</span>
        <span className="block text-[11px] font-medium text-ink-500">Capacitación en Igualdad Salarial</span>
      </span>
    </Link>
  );
}
