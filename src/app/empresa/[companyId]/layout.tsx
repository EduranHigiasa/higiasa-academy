import { AppShell } from "@/components/layout/app-shell";
import { requireCompanyAdmin } from "@/lib/auth";

export default async function CompanyLayout({ children, params }: { children: React.ReactNode; params: Promise<{ companyId: string }> }) {
  const { companyId } = await params;
  const ctx = await requireCompanyAdmin(companyId);
  const { data: company } = await ctx.supabase.from("companies").select("legal_name").eq("id", companyId).maybeSingle();
  const base = `/empresa/${companyId}`;
  const nav = [
    { href: base, label: "Resumen", exact: true }, { href: `${base}/registros`, label: "Aprobación de registros" },
    { href: `${base}/externas`, label: "Capacitaciones externas" }, { href: `${base}/sensibilizacion`, label: "Sensibilización" },
    { href: `${base}/certificados`, label: "Certificados" }, { href: `${base}/reportes`, label: "Reportes y SUT" }, { href: `${base}/solicitudes`, label: "Solicitudes de datos" },
    { href: `${base}/configuracion`, label: "Configuración" },
    { href: "/mi", label: "Mi capacitación" },
  ];
  // Administradores de varias empresas: acceso directo a cada una (los datos siguen aislados por empresa)
  const others = ctx.roles.company_ids.filter((id) => id !== companyId);
  if (others.length > 0) {
    const { data: cs } = await ctx.supabase.from("companies").select("id,legal_name").in("id", others).order("legal_name");
    for (const c of cs ?? []) nav.push({ href: `/empresa/${c.id}`, label: `Cambiar a: ${c.legal_name}`, exact: true });
  }
  if (ctx.roles.superadmin) nav.push({ href: "/admin", label: "Superadministración" });
  return <AppShell nav={nav} title={company?.legal_name ?? "Empresa"} user={{ name: `${ctx.profile.first_names} ${ctx.profile.last_names}`, email: ctx.profile.email }}>{children}</AppShell>;
}
