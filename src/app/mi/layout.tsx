import { AppShell } from "@/components/layout/app-shell";
import { getParticipant } from "@/lib/participant";
import { selectMembership } from "./actions";

export default async function ParticipantLayout({ children }: { children: React.ReactNode }) {
  const p = await getParticipant();
  const nav = [
    { href: "/mi", label: "Inicio", exact: true }, { href: "/mi/curso", label: "Mi curso" },
    { href: "/mi/externas", label: "Capacitaciones externas" }, { href: "/mi/certificados", label: "Certificados" }, { href: "/mi/perfil", label: "Mi perfil" },
  ];
  if (p.roles.superadmin) nav.push({ href: "/admin", label: "Superadministración" });
  for (const c of p.roles.company_ids) nav.push({ href: `/empresa/${c}`, label: "Panel de empresa" });
  const switcher = p.memberships.length > 1 && p.active ? (
    <form action={selectMembership} className="hidden items-center gap-1 md:flex">
      <label htmlFor="membership-switch" className="sr-only">Empresa y periodo</label>
      <select id="membership-switch" name="membership_id" defaultValue={p.active.id} className="max-w-56 rounded-lg border border-gray-300 px-2 py-1.5 text-xs">
        {p.memberships.map((m) => <option key={m.id} value={m.id}>{m.period_year} · {m.companies?.legal_name}</option>)}
      </select>
      <button type="submit" className="rounded-lg border border-gray-300 px-2 py-1.5 text-xs hover:bg-gray-50">Cambiar</button>
    </form>
  ) : null;
  return <AppShell nav={nav} title="Participante" user={{ name: `${p.profile.first_names} ${p.profile.last_names}`, email: p.profile.email }} switcher={switcher}>{children}</AppShell>;
}
