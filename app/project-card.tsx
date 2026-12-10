import Link from "next/link";
import type { Project } from "@/lib/content";
import { Phone } from "./mockups";

const fallback = "linear-gradient(135deg,#d6151d,#7a0d24 55%,#1f3a93)";

// Visuel d'un projet : la maquette codée de l'app sur la couleur de la marque, sinon le nom sur un dégradé.
export function Cover({ p, className = "", phone = 220 }: { p: Project; className?: string; phone?: number }) {
  return (
    <div className={`relative flex justify-center overflow-hidden ${className}`} style={{ background: p.brand ?? fallback }}>
      {p.screen ? (
        <Phone screen={p.screen} width={phone} className="mt-[8%]" />
      ) : p.logo ? (
        <img src={p.logo} alt={p.name} className="h-[55%] self-center object-contain" />
      ) : (
        <span className="self-center font-serif text-4xl text-white/95 italic">{p.name}</span>
      )}
    </div>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      href={`/projects/${p.slug}/`}
      className="group grid overflow-hidden rounded-2xl border border-foreground/10 bg-white transition-shadow hover:shadow-[0_8px_30px_-12px_rgba(28,26,74,.25)] sm:grid-cols-[230px_1fr]"
    >
      <Cover p={p} phone={150} className="h-[150px]" />
      <div className="flex flex-col justify-center gap-1 p-4 sm:px-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-semibold">{p.name}</p>
          <p className="text-sm text-foreground/55">{p.category}</p>
        </div>
        <p className="text-lg leading-snug font-semibold group-hover:text-primary">{p.tagline}</p>
        <p className="text-foreground/55">{new Intl.ListFormat("fr").format(p.disciplines)}</p>
      </div>
    </Link>
  );
}
