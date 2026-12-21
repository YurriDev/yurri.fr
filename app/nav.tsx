"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, House, LayoutGrid } from "lucide-react";
import { links } from "@/lib/content";

const items = [
  { href: "/", label: "Accueil", icon: House },
  { href: "/projects/", label: "Projets", icon: LayoutGrid },
  { href: "/cv/", label: "CV", icon: FileText },
];

// Barre en pilule flottante, centrée, avec l'onglet actif sur fond gris.
export function Nav() {
  const path = usePathname();
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.slice(0, -1)));
  return (
    <header className="sticky top-3 z-30 flex justify-center px-3 print:hidden">
      <nav className="flex items-center gap-1 rounded-full bg-white/90 p-1.5 shadow-[0_6px_24px_-8px_rgba(18,48,42,.25)] ring-1 ring-foreground/5 backdrop-blur-md">
        <Link href="/" aria-label="Accueil" className="mr-1">
          <img src="/img/photo-profil.jpg" alt="" className="size-9 rounded-full object-cover" />
        </Link>
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 rounded-full px-3 py-2 text-[15px] font-medium transition-colors ${active(href) ? "bg-foreground/[.07] text-foreground" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Icon size={18} strokeWidth={2.2} className={active(href) ? "fill-foreground/90 text-foreground" : ""} />
            <span className="hidden sm:inline">{label}</span>
          </Link>
        ))}
        <a href={links.github} aria-label="GitHub" className="grid size-9 place-items-center rounded-full opacity-60 hover:opacity-100">
          <img src="https://cdn.simpleicons.org/github/12302a" alt="" className="size-5" />
        </a>
        <a href={links.discord} aria-label="Discord" className="grid size-9 place-items-center rounded-full opacity-60 hover:opacity-100">
          <img src="https://cdn.simpleicons.org/discord/12302a" alt="" className="size-5" />
        </a>
      </nav>
    </header>
  );
}
