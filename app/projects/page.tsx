import type { Metadata } from "next";
import { me, projects } from "@/lib/content";
import { ProjectCard } from "../project-card";

export const metadata: Metadata = { title: `${me.name} (${me.alias}) - Mes projets` };

export default function Projects() {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-20">
      <h1 className="text-5xl font-semibold tracking-tight">
        <span className="hl">Projets</span>
      </h1>
      <p className="mt-5 text-lg text-foreground/80">
        Mes applications pour FlashFA, Rockford, le serveur que j'ai tenu cinq ans sur Broke Protocol, mes mods, mes visuels, et la machine qui fait tourner tout ça.
      </p>
      <div className="mt-10 grid gap-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </main>
  );
}
