import type { Metadata } from "next";
import { SkillIcon } from "../skill-icon";
import { journey, links, me, projects, skills, softSkills } from "@/lib/content";

export const metadata: Metadata = { title: `CV - ${me.name} (${me.alias})` };

const cvProjects = ["lifeinvader", "ponsonbys", "vespucci", "rockford", "flashfa-creatif", "serveur-maison"].map(
  (s) => projects.find((p) => p.slug === s)!,
);

// Une page A4 : Ctrl+P > Enregistrer en PDF (marges : aucune, graphiques d arrière-plan cochés) donne public/cv.pdf.
export default function CV() {
  return (
    <main className="cv mx-auto my-10 overflow-hidden bg-background shadow-2xl print:my-0 print:shadow-none">
      <div className="h-full bg-[linear-gradient(180deg,#ec8f86_0%,#f3cbc4_22%,#f3e7e4_40%)] px-[14mm] py-[12mm]">
        <header className="flex items-center gap-5">
          <img src="/img/pdp.jpg" alt="" className="size-20 rounded-2xl object-cover ring-4 ring-white" />
          <div>
            <h1 className="text-[28pt] leading-none font-semibold tracking-tight">
              {me.name} <span className="font-normal text-foreground/55">({me.alias})</span>
            </h1>
            <p className="mt-2 text-[13pt]">
              <span className="hl !ml-0">{me.role}</span>
            </p>
          </div>
          <ul className="ml-auto space-y-0.5 text-right text-[9pt]">
            <li>{me.age} ans · {me.place}</li>
            <li>{me.email}</li>
            <li>yurri.fr · Discord : {me.discordUser}</li>
            <li>{links.github.replace("https://", "")}</li>
          </ul>
        </header>

        <p className="mt-6 text-[10.5pt] leading-relaxed text-foreground/85">
          Autodidacte depuis 2019 : mapping, modding, puis code sur Broke Protocol. Aujourd'hui je dessine des interfaces sur
          Figma, je les code en React et Node.js, et je les héberge sur mon propre serveur. Membre de l'équipe créative de
          FlashFA.
        </p>

        <div className="mt-6 grid grid-cols-[1fr_62mm] gap-8">
          <div>
            <h2 className="cv-h">Projets</h2>
            <ul className="space-y-3">
              {cvProjects.map((p) => (
                <li key={p.slug}>
                  <p className="text-[10.5pt] font-semibold">
                    {p.name} <span className="font-normal text-foreground/55">· {p.category}</span>
                  </p>
                  <p className="text-[9pt] leading-snug text-foreground/80">{p.intro}</p>
                </li>
              ))}
            </ul>

            <h2 className="cv-h mt-6">Parcours</h2>
            <ul className="space-y-2.5">
              {journey.map((j) => (
                <li key={j.title} className="grid grid-cols-[24mm_1fr] gap-3">
                  <span className="text-[9pt] font-semibold text-primary">{j.when}</span>
                  <div>
                    <p className="text-[10pt] font-semibold">{j.title}</p>
                    <p className="text-[9pt] leading-snug text-foreground/75">{j.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside>
            <h2 className="cv-h">Compétences</h2>
            <ul className="space-y-2">
              {skills.map((s) => (
                <li key={s.name} className="flex items-center gap-2.5">
                  <SkillIcon icon={s.icon} className="size-5" />
                  <div>
                    <p className="text-[9.5pt] font-semibold">{s.name}</p>
                    <p className="text-[8pt] leading-tight text-foreground/65">{s.line}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="cv-h mt-6">Soft-skills</h2>
            <ul className="space-y-2">
              {softSkills.map((s) => (
                <li key={s.title} className="rounded-lg bg-white/60 p-2.5">
                  <p className="text-[9.5pt] font-semibold">{s.title}</p>
                  <p className="text-[8pt] leading-snug text-foreground/70">{s.text}</p>
                </li>
              ))}
            </ul>

            <h2 className="cv-h mt-6">À côté</h2>
            <p className="text-[9pt] text-foreground/80">Montage (CapCut), streams Twitch, mods Steam Workshop.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
