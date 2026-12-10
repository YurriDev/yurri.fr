import Link from "next/link";
import {
  Clapperboard, Code2, FileText, Gamepad2, LayoutGrid, Map, MonitorSmartphone, Palette, PenTool, Server, Smartphone, Wrench,
} from "lucide-react";
import { featured, journey, links, me, projects, skills, softSkills } from "@/lib/content";
import { Phone, type ScreenName } from "./mockups";
import { ProjectCard } from "./project-card";
import { SkillIcon } from "./skill-icon";

// Pictos pâles semés derrière le hero : [icône, gauche %, haut px, taille, rotation]
const deco = [
  [Code2, 4, 40, 54, -12], [Palette, 14, 150, 44, 10], [Gamepad2, 3, 260, 60, 8], [Clapperboard, 16, 330, 40, -6],
  [Server, 84, 30, 50, 12], [Smartphone, 92, 150, 46, -10], [PenTool, 80, 250, 56, 6], [Map, 94, 330, 40, -14],
  [Wrench, 27, 20, 34, 20], [MonitorSmartphone, 70, 10, 36, -8],
] as const;

const gallery: { screen: ScreenName; bg: string; h: string; alt: string }[] = [
  { screen: "lifeinvader", bg: "radial-gradient(90% 70% at 50% 100%,#ff4d5e,#5a0c14 60%,#08090a)", h: "h-[460px]", alt: "LifeInvader, le suivi des demandes" },
  { screen: "vespucci", bg: "linear-gradient(170deg,#1fb0cf,#0b63b0 50%,#04131f)", h: "h-[360px]", alt: "Vespucci, le catalogue des coupes" },
  { screen: "ponsonbys", bg: "linear-gradient(170deg,#efe9e1,#c9bfb3)", h: "h-[360px]", alt: "Ponsonbys, l'accueil de la maison" },
  { screen: "lifeinvader-auth", bg: "linear-gradient(170deg,#ffd6d9,#ff8a94)", h: "h-[460px]", alt: "LifeInvader, l'écran d'accueil" },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative mx-auto max-w-5xl px-5 pt-14 pb-10 text-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] text-foreground/[.06]" aria-hidden>
          {deco.map(([Icon, left, top, size, rot], i) => (
            <Icon key={i} size={size} strokeWidth={2.4} className="absolute" style={{ left: `${left}%`, top, transform: `rotate(${rot}deg)` }} />
          ))}
        </div>

        <div className="relative mx-auto w-fit">
          <img src="/img/pdp.jpg" alt="Ma photo de profil : Spider-Man endormi dans le métro" className="size-[200px] rounded-full object-cover shadow-[0_20px_50px_-20px_rgba(214,21,29,.6)] ring-[6px] ring-white" />
          <p className="polaroid absolute top-6 left-[calc(100%-10px)] w-[170px] rotate-6 !p-2.5 text-left text-[13px] leading-snug max-sm:hidden">
            <span className="font-serif text-lg text-primary italic">Psst,</span> ce n'est pas moi. Je ne suis pas du genre à me montrer : c'est juste ma photo de profil.
          </p>
        </div>

        <h1 className="relative mt-10 text-[34px] leading-[1.35] font-normal tracking-tight md:text-[46px]">
          Enchanté, moi c'est <span className="hl">{me.name} ({me.alias})</span>,
          <br />
          <span className="hl-light">designer</span> d'interfaces & développeur
        </h1>
        <p className="relative mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-foreground/75">
          J'ai {me.age} ans, je vis dans {me.place} et j'ai tout appris seul. Je dessine des interfaces sur{" "}
          <b className="text-primary">Figma</b> et je les code en <b className="text-primary">React</b> et{" "}
          <b className="text-primary">Node.js</b>, surtout pour des serveurs GTA RP sur FiveM. Je fais partie de{" "}
          <b className="text-primary">l'équipe créative de FlashFA</b>, et à côté je fais des petits boulots.
        </p>
        <div className="relative mt-7 flex flex-wrap justify-center gap-2.5">
          <Link href="/projects/" className="btn rounded-full ring-1 ring-foreground/25 hover:ring-foreground/50"><LayoutGrid size={18} />Projets</Link>
          <a href="/cv.pdf" target="_blank" className="btn btn-primary rounded-full"><FileText size={18} />Voir mon CV</a>
          <a href={links.github} className="btn rounded-full ring-1 ring-foreground/25 hover:ring-foreground/50">
            <img src="https://cdn.simpleicons.org/github/1c1a4a" alt="" className="size-[18px]" />GitHub
          </a>
        </div>

        <p className="mt-14 text-foreground/55">Je crée actuellement pour</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-55 grayscale [&_img]:brightness-0">
          <img src="/img/apps/flashfa.png" alt="FlashFA" className="h-14" />
          <span className="text-[24px] tracking-tight"><b className="font-extrabold">Life</b>Invader</span>
          <img src="/img/apps/ponsonbys-wordmark.png" alt="Ponsonbys" className="h-11" />
          <img src="/img/apps/vespucci-logo.svg" alt="Vespucci" className="h-10" />
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5">
        {/* Projets mis en avant */}
        <section className="space-y-3 pt-10">
          {featured.map((slug) => (
            <ProjectCard key={slug} p={projects.find((p) => p.slug === slug)!} />
          ))}
          <Link href="/projects/" className="link inline-block pt-1">Voir tous les projets →</Link>
        </section>

        {/* Compétences */}
        <section className="pt-24">
          <h2 className="text-[34px] font-normal tracking-tight">Compétences techniques</h2>
          <ul className="mt-6 space-y-2.5">
            {skills.map((s) => (
              <li key={s.name} className="flex items-center gap-4 rounded-2xl border border-foreground/10 bg-white p-4">
                <SkillIcon icon={s.icon} className="size-11 p-1" />
                <div>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-foreground/60">{s.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Focus apps */}
        <section className="prose-yurri pt-24 text-lg leading-relaxed text-foreground/80">
          <h2 className="mb-5 text-[34px] font-normal tracking-tight text-foreground">
            Des <span className="hl">applications</span> pour le RP
          </h2>
          <p>
            Sur FlashFA, les joueurs ont un téléphone en jeu. J'y ai construit de vraies applications : celle du Life Invader,
            le média du serveur, le site d'une maison de mode et celui d'un salon de coiffure et de tatouage.
          </p>
          <p>
            Chaque app a son dashboard pour que les entreprises du serveur gèrent leur contenu, leurs employés et leurs
            clients sans moi. Le tout tourne sur <Link className="link" href="/projects/serveur-maison/">mon serveur maison</Link>.
          </p>
        </section>
      </div>

      {/* Galerie des apps, en maquettes codées */}
      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-5 pt-12 sm:grid-cols-2">
        {[0, 1].map((col) => (
          <div key={col} className="space-y-4">
            {gallery.filter((_, i) => i % 2 === col).map((g) => (
              <Link
                key={g.screen}
                href={`/projects/${g.screen.split("-")[0]}/`}
                title={g.alt}
                className={`flex justify-center overflow-hidden rounded-3xl ${g.h} transition-transform hover:-translate-y-1`}
                style={{ background: g.bg }}
              >
                <Phone screen={g.screen} width={270} className="mt-12" />
              </Link>
            ))}
          </div>
        ))}
      </section>

      <div className="mx-auto max-w-5xl px-5">
        {/* À propos */}
        <section className="grid items-center gap-12 pt-28 md:grid-cols-2">
          <div className="prose-yurri text-lg leading-relaxed text-foreground/80">
            <h2 className="mb-6 text-[38px] font-semibold tracking-tight text-foreground"><span className="hl !ml-0">À propos</span> de moi</h2>
            <p>
              Je m'appelle {me.name}, on m'appelle {me.alias}, et j'ai {me.age} ans. Tout a commencé vers 2018 sur <b>Minecraft</b> : je créais
              mes propres serveurs, RP et PvP faction, et je gérais des équipes de modération sur plusieurs communautés. En 2019,
              je passe à <b>Broke Protocol</b>, un jeu bac à sable développé par un dev indé : d'abord le mapping, puis le modding
              sous Unity, puis le code.
            </p>
            <p>
              J'ai arrêté l'école tôt : tout ce que je sais, je l'ai appris en construisant. Je vibe code, mais avec de vraies
              bases : je lis et comprends le code, je traque les bugs moi-même et je garde la main sur ce que je construis.
            </p>
          </div>
          <figure className="polaroid mx-auto w-full max-w-sm rotate-3">
            <img src="/img/pdp.jpg" alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />
            <figcaption className="mt-3 text-[15px] text-foreground/70">
              C'est moi, ça ! Bon, non. Mais c'est ma photo de profil partout, alors autant qu'elle serve ici aussi.
            </figcaption>
          </figure>
        </section>

        <section className="grid items-center gap-12 pt-28 md:grid-cols-2">
          <figure className="polaroid mx-auto w-full max-w-sm -rotate-3 max-md:order-last">
            <div className="flex h-[280px] justify-center overflow-hidden rounded-xl bg-[linear-gradient(170deg,#ff5b69,#b0121d)]">
              <Phone screen="lifeinvader" width={230} className="mt-8" />
            </div>
            <figcaption className="mt-3 text-[15px] text-foreground/70">
              LifeInvader : l'app que les joueurs de FlashFA ouvrent pour passer au JT ou proposer un partenariat.
            </figcaption>
          </figure>
          <div className="prose-yurri text-lg leading-relaxed text-foreground/80">
            <h2 className="mb-6 text-[38px] font-semibold tracking-tight text-foreground"><span className="hl !ml-0">Mes projets</span> et travaux</h2>
            <p>
              J'ai fondé <Link className="link" href="/projects/rockford/">Rockford</Link>, un serveur RP sur Broke Protocol que j'ai tenu pendant
              cinq ans, jusqu'à début 2025. C'est là que j'ai appris le C#, puis Node.js.
            </p>
            <p>
              Aujourd'hui je suis dans l'équipe créative de FlashFA : je fais énormément de visuels, les trailers du serveur, et
              des applications pour le téléphone en jeu. Tout est hébergé chez moi, sur un serveur que j'ai configuré de A à Z.
            </p>
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-3xl px-5">
        {/* Parcours */}
        <section className="pt-28">
          <h2 className="text-[34px] font-normal tracking-tight">Mon parcours</h2>
          <p className="mt-1 text-foreground/60">Pas de diplôme, que du terrain.</p>
          <ol className="mt-8 space-y-8 border-l-2 border-primary/25 pl-6">
            {journey.map((j) => (
              <li key={j.title} className="relative">
                <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-primary ring-4 ring-background" />
                <p className="text-sm font-semibold text-primary">{j.when}</p>
                <h3 className="mt-1 text-lg font-semibold">{j.title}</h3>
                <p className="text-sm text-foreground/60">{j.place}</p>
                <p className="mt-2 text-foreground/80">{j.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Soft skills */}
        <section className="pt-24">
          <h2 className="text-[34px] font-normal tracking-tight">Soft-skills</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {softSkills.map((s) => (
              <div key={s.title} className="rounded-2xl border border-foreground/10 bg-white p-5">
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-foreground/70">{s.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
