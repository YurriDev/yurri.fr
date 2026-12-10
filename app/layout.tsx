import type { Metadata } from "next";
import { IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import { links, me } from "@/lib/content";
import { Nav } from "./nav";
import "./globals.css";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif-it" });

export const metadata: Metadata = {
  metadataBase: new URL("https://yurri.fr"),
  title: `${me.name} (${me.alias}) - Portfolio`,
  description: `Portfolio de ${me.name} (${me.alias}), ${me.role}. Applications FiveM, Rockford, visuels FlashFA.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${plex.variable} ${serif.variable}`}>
      <body className="font-sans">
        <div className="gradient-bg" />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-3xl px-5 pt-24 pb-12 print:hidden">
      <p className="text-2xl font-semibold">
        Un projet, une app, un visuel ? <span className="hl">Parlons-en.</span>
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <a className="btn btn-primary" href={`mailto:${me.email}`}>M'écrire</a>
        <a className="btn btn-ghost" href="/cv.pdf" download="CV Mathias (Yurri).pdf">Télécharger mon CV</a>
        <a className="btn btn-ghost" href={links.discord}>Discord · {me.discordUser}</a>
        <a className="btn btn-ghost" href={links.github}>GitHub</a>
        <a className="btn btn-ghost" href={links.twitch}>Twitch</a>
        <a className="btn btn-ghost" href={links.youtube}>YouTube</a>
      </div>
      <div className="mt-12 space-y-1 border-t border-foreground/10 pt-6 text-sm text-foreground/60">
        <p>© {new Date().getFullYear()} {me.name} ({me.alias}) · Hébergé chez moi, sur mon propre serveur.</p>
        <p>
          Design inspiré du portfolio de{" "}
          <a className="link" href="https://vincelinise.com">Vince Linise</a> (
          <a className="link" href="https://github.com/ecnivtwelve/vincelinise.com">code source</a>). Polices IBM Plex Sans et Instrument Serif, icônes{" "}
          <a className="link" href="https://simpleicons.org">Simple Icons</a>.
        </p>
      </div>
    </footer>
  );
}
