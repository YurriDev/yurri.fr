import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { me, projects } from "@/lib/content";
import { Cover } from "../../project-card";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: `${p?.name} - Portfolio de ${me.name} (${me.alias})`, description: p?.intro };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <main className="mx-auto max-w-3xl px-5 pt-10">
      <Link href="/projects/" className="link text-sm">← Tous les projets</Link>
      <Cover p={p} className="mt-4 aspect-[2/1] rounded-3xl shadow-xl ring-1 ring-foreground/10" />
      <h1 className="mt-8 text-4xl font-semibold tracking-tight md:text-5xl">{p.name}</h1>
      <p className="mt-2 font-serif text-2xl text-primary italic">{p.tagline}</p>
      <p className="mt-4 text-sm text-foreground/65">
        {p.when} · {p.category} · {p.disciplines.join(", ")}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tools.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>
      <article className="prose-yurri mt-10 text-lg leading-relaxed text-foreground/85">
        <p className="text-xl text-foreground">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.title} className="prose-yurri">
            <h2 className="title mt-12 mb-4 text-foreground">{s.title}</h2>
            {s.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
            {s.images?.map((img) => (
              <figure key={img.src} className="mt-6">
                <img src={img.src} alt={img.caption} className="rounded-2xl ring-1 ring-foreground/10" />
                <figcaption className="mt-2 text-sm text-foreground/60">{img.caption}</figcaption>
              </figure>
            ))}
            {s.videos?.map((v) => (
              <figure key={v.src} className="mt-6">
                <video src={v.src} poster={v.poster} controls preload="none" playsInline className="w-full rounded-2xl bg-black ring-1 ring-foreground/10" />
                <figcaption className="mt-2 text-sm text-foreground/60">{v.caption}</figcaption>
              </figure>
            ))}
          </section>
        ))}
      </article>
      {p.url && (
        <a href={p.url} className="btn btn-primary mt-10">
          {p.url.includes("steam") ? "Voir sur le Workshop" : "Voir le site"} ↗
        </a>
      )}
    </main>
  );
}
