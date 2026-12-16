"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
export type NavItem = { href: string; label: string; exact?: boolean };
export function NavLinks({ items, orientation }: { items: NavItem[]; orientation: "horizontal" | "vertical" }) {
  const path = usePathname();
  return (
    <ul className={cn(orientation === "horizontal" ? "flex gap-1 py-1.5" : "flex flex-col gap-0.5")}>
      {items.map((i) => {
        const active = i.exact ? path === i.href : path === i.href || path.startsWith(i.href + "/");
        return (
          <li key={i.href}>
            <Link href={i.href} aria-current={active ? "page" : undefined}
              className={cn("block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-brand-500 text-white" : "text-ink-700 hover:bg-white hover:text-brand-700")}>{i.label}</Link>
          </li>
        );
      })}
    </ul>
  );
}
