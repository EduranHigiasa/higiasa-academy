import Link from "next/link";
import { Logo } from "./logo";
import { signOut } from "@/app/actions-auth";
import { NavLinks, type NavItem } from "./nav-links";
import { LogOut } from "lucide-react";

export function AppShell({ nav, title, user, children, switcher }: {
  nav: NavItem[]; title: string; user: { name: string; email: string }; children: React.ReactNode; switcher?: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-gray-50/60">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-4"><Logo href="/" /><span className="hidden rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 md:inline">{title}</span></div>
          <div className="flex items-center gap-3">
            {switcher}
            <div className="hidden text-right text-xs leading-tight sm:block"><p className="font-semibold text-ink-900">{user.name}</p><p className="text-ink-600">{user.email}</p></div>
            <form action={signOut}><button type="submit" className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-gray-100"><LogOut className="size-4" aria-hidden /><span className="hidden sm:inline">Salir</span></button></form>
          </div>
        </div>
        <div className="border-t border-gray-100 lg:hidden"><nav aria-label="Secciones" className="mx-auto max-w-7xl overflow-x-auto px-2"><NavLinks items={nav} orientation="horizontal" /></nav></div>
      </header>
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="hidden w-60 shrink-0 lg:block"><nav aria-label="Secciones" className="sticky top-24"><NavLinks items={nav} orientation="vertical" /></nav></aside>
        <main id="contenido" className="min-w-0 flex-1">{children}</main>
      </div>
      <footer className="mx-auto max-w-7xl px-4 pb-8 text-xs text-ink-600">
        <Link href="/privacidad" className="hover:underline">Aviso de protección de datos personales</Link> · <Link href="/derechos" className="hover:underline">Derechos del titular</Link> · Hora de Ecuador (America/Guayaquil)
      </footer>
    </div>
  );
}
