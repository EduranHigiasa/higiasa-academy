import Link from "next/link";
import { getContext, homeFor } from "@/lib/auth";
import { Logo } from "./logo";
import { Button } from "../ui/button";
import { signOut } from "@/app/actions-auth";
import { LogOut } from "lucide-react";

export async function SiteHeader() {
  const { user, roles, profile } = await getContext();
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav aria-label="Principal" className="flex items-center gap-1 text-sm">
          <Link href="/#como-funciona" className="hidden rounded-lg px-3 py-2 text-ink-700 hover:bg-gray-100 md:inline">Cómo funciona</Link>
          <Link href="/#normativa" className="hidden rounded-lg px-3 py-2 text-ink-700 hover:bg-gray-100 md:inline">Normativa</Link>
          <Link href="/verificar" className="hidden rounded-lg px-3 py-2 text-ink-700 hover:bg-gray-100 sm:inline">Verificar certificado</Link>
          {user && profile ? (
            <>
              <Button asChild size="sm"><Link href={homeFor(roles)}>Mi panel</Link></Button>
              <form action={signOut}><Button type="submit" variant="ghost" size="sm" aria-label="Cerrar sesión"><LogOut aria-hidden /></Button></form>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link href="/ingresar">Ingresar</Link></Button>
              <Button asChild size="sm"><Link href="/registro">Registrarme</Link></Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
