import { AppShell } from "@/components/layout/app-shell";
import { requireSuperadmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const ctx = await requireSuperadmin();
  const nav = [
    { href: "/admin", label: "Resumen", exact: true }, { href: "/admin/empresas", label: "Empresas" }, { href: "/admin/normativa", label: "Reglas normativas" },
    { href: "/admin/politicas", label: "Políticas internas" }, { href: "/admin/contenidos", label: "Contenidos del curso" }, { href: "/admin/certificado", label: "Plantilla de certificado" },
    { href: "/admin/mapeo", label: "Mapeo de columnas" }, { href: "/admin/privacidad", label: "Aviso de protección de datos" }, { href: "/admin/solicitudes", label: "Derechos del titular" },
    { href: "/admin/conservacion", label: "Conservación de datos" }, { href: "/admin/auditoria", label: "Auditoría" },
  ];
  return <AppShell nav={nav} title="Superadministración HIGIASA" user={{ name: `${ctx.profile.first_names} ${ctx.profile.last_names}`, email: ctx.profile.email }}>{children}</AppShell>;
}
