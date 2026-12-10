// Maquettes codées des écrans de mes apps, reprises de leurs couleurs, polices et composants.
// Les données sont fictives : ce sont des aperçus, pas les apps en direct (sauf Vespucci, en captures).
import { Archivo, Inter } from "next/font/google";
import {
  BadgeCheck, CalendarClock, ChevronRight, Handshake, Home, Megaphone, Menu, Palette, Plus, ShoppingBag, User,
} from "lucide-react";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export type ScreenName = "lifeinvader" | "lifeinvader-auth" | "ponsonbys" | "vespucci" | "vespucci-tarifs";

/** Cadre de téléphone : l'écran est dessiné à 390 × 844 puis réduit avec `zoom`. */
export function Phone({ screen, width = 260, className = "" }: { screen: ScreenName; width?: number; className?: string }) {
  const Screen = screens[screen];
  return (
    <div className={`shrink-0 ${className}`} style={{ zoom: width / 414 }} aria-hidden>
      <div className="relative w-[414px] rounded-[64px] bg-[#111] p-[12px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.55),inset_0_0_0_2px_#2c2c2c]">
        <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[52px]">
          <Screen />
          <div className="absolute top-[11px] left-1/2 z-20 h-[34px] w-[122px] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex h-[54px] items-center justify-between px-[34px] pt-1 text-[16px] font-semibold ${dark ? "text-white" : "text-[#111]"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <span className="flex items-end gap-[2px]">{[5, 7, 9, 11].map((h) => <span key={h} className="w-[3px] rounded-sm bg-current" style={{ height: h }} />)}</span>
        <span className="ml-1 h-[12px] w-[24px] rounded-[4px] border-2 border-current p-[1px]"><span className="block h-full w-3/4 rounded-[1px] bg-current" /></span>
      </span>
    </div>
  );
}

/* ── LifeInvader : l'app des demandes du média de FlashFA (thème sombre, dégradé rouge) ── */
const tones = {
  green: "linear-gradient(135deg,#45c95e,#219a3a)",
  amber: "linear-gradient(135deg,#f7d34a,#c99310)",
  blue: "linear-gradient(135deg,#55b6f7,#1f7fd4)",
  magenta: "linear-gradient(135deg,#ef79e2,#b93bad)",
  slate: "linear-gradient(135deg,#79828e,#454c56)",
};
const demands = [
  { icon: Handshake, tone: tones.green, type: "Partenariat", title: "Partenariat avec Ponsonbys", status: "En cours", sc: "#f2c230", step: 2 },
  { icon: Megaphone, tone: tones.amber, type: "Passage au JT", title: "Ouverture du salon Vespucci", status: "À toi de répondre", sc: "#ff4d5e", step: 2 },
  { icon: Palette, tone: tones.magenta, type: "Design", title: "Affiche pour la soirée du 14", status: "Nouvelle", sc: "#3fa5f0", step: 1 },
  { icon: BadgeCheck, tone: tones.blue, type: "Recrutement", title: "Candidature journaliste", status: "Résolue", sc: "#33ba4d", step: 3 },
  { icon: CalendarClock, tone: tones.slate, type: "Rendez-vous", title: "Interview du maire", status: "En cours", sc: "#f2c230", step: 2 },
];

function LifeInvaderScreen() {
  return (
    <div className={`${inter.className} flex h-full flex-col bg-[#08090a] text-[#eef0f2]`}>
      <div className="bg-[linear-gradient(165deg,#ff5b69,#e8232f_55%,#b0121d)] pb-6">
        <StatusBar dark />
        <div className="flex items-center justify-between px-5 pt-2">
          <span className="text-[22px] tracking-tight text-white"><b className="font-extrabold">Life</b>Invader</span>
          <span className="grid size-10 place-items-center rounded-full bg-black/25 text-[15px] font-bold text-white">TM</span>
        </div>
        <p className="mt-6 px-5 text-[15px] text-white/80">Salut Tony,</p>
        <p className="px-5 text-[30px] leading-[1.1] font-extrabold tracking-tight text-white">Tes demandes au Life Invader</p>
      </div>
      <div className="-mt-4 flex-1 space-y-2.5 rounded-t-[22px] bg-[#08090a] px-4 pt-4">
        <div className="flex items-center justify-between px-1 pb-1">
          <span className="text-[13px] font-semibold tracking-wider text-[#7c848c] uppercase">En cours · 4</span>
          <span className="text-[13px] font-semibold text-[#ff4d5e]">Tout voir</span>
        </div>
        {demands.map((d) => (
          <div key={d.title} className="rounded-2xl border border-[#23262a] bg-[#0e1012] p-3.5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: d.tone }}><d.icon size={20} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] text-[#7c848c]">{d.type}</p>
                <p className="truncate text-[15px] font-semibold">{d.title}</p>
              </div>
              <ChevronRight size={18} className="text-[#383d43]" />
            </div>
            <div className="mt-3 flex items-center gap-2">
              {[1, 2, 3].map((s) => <span key={s} className="h-1 flex-1 rounded-full" style={{ background: s <= d.step ? d.sc : "#23262a" }} />)}
              <span className="ml-1 rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ color: d.sc, background: `${d.sc}22` }}>{d.status}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-[#23262a] bg-[#0e1012]/95 pt-2.5 pb-7 text-[11px] text-[#7c848c]">
        <span className="flex flex-col items-center gap-1 text-[#ff4d5e]"><Home size={22} />Demandes</span>
        <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ff4d5e,#d4202f)] text-white shadow-lg"><Plus size={26} /></span>
        <span className="flex flex-col items-center gap-1"><User size={22} />Profil</span>
      </div>
    </div>
  );
}

function LifeInvaderAuthScreen() {
  return (
    <div className={`${inter.className} flex h-full flex-col bg-[linear-gradient(165deg,#ff5b69,#e8232f_42%,#b0121d)] text-white`}>
      <StatusBar dark />
      <div className="px-6 pt-6 text-[24px] tracking-tight"><b className="font-extrabold">Life</b>Invader</div>
      <div className="mt-auto px-6 pb-12">
        <p className="text-[40px] leading-[1.02] font-extrabold tracking-[-0.04em]">Une annonce, un partenariat, un passage au JT ?</p>
        <p className="mt-4 text-[16px] leading-snug text-white/85">Toutes tes demandes au Life Invader, au même endroit. L'équipe te répond ici.</p>
        <div className="mt-7 flex h-[52px] items-center justify-center gap-1.5 rounded-2xl bg-white text-[16px] font-bold text-[#d4202f]">Se connecter <ChevronRight size={18} /></div>
        <div className="mt-3 flex h-[52px] items-center justify-center rounded-2xl bg-white/20 text-[16px] font-bold">Créer un compte</div>
      </div>
    </div>
  );
}

/* ── Ponsonbys : maison de mode (papier, encre, Archivo en capitales espacées) ── */
const pieces = [
  { name: "Manteau Alder", price: "4 800 $", bg: "linear-gradient(160deg,#c9bfb3,#6e6358)" },
  { name: "Costume Ravel", price: "6 200 $", bg: "linear-gradient(160deg,#4b4a52,#16151a)" },
  { name: "Chemise Linden", price: "950 $", bg: "linear-gradient(160deg,#ece7df,#b9b0a4)" },
  { name: "Mocassins Oxley", price: "1 300 $", bg: "linear-gradient(160deg,#8a5a3c,#3b2416)" },
];

function PonsonbysScreen() {
  return (
    <div className={`${inter.className} flex h-full flex-col bg-[#f7f5f2] text-[#111]`}>
      <StatusBar />
      <div className="flex items-center justify-between border-b border-[#111]/10 px-5 pb-3">
        <Menu size={22} />
        <img src="/img/apps/ponsonbys-wordmark.png" alt="" className="h-[34px]" />
        <ShoppingBag size={21} />
      </div>
      <div className="relative mx-4 mt-4 h-[300px] overflow-hidden bg-[linear-gradient(170deg,#d8d0c5,#7a6f64_70%,#2e2925)]">
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className={`${archivo.className} text-[11px] tracking-[0.28em] uppercase`}>Collection</p>
          <p className={`${archivo.className} mt-1 text-[34px] leading-none font-medium tracking-tight`}>Hiver à Rockford Hills</p>
          <p className="mt-3 inline-block border-b border-white pb-0.5 text-[11px] tracking-[0.2em] uppercase">Découvrir</p>
        </div>
        <div className="absolute top-4 right-4 flex gap-1.5">{[1, 0, 0].map((a, i) => <span key={i} className={`h-[2px] w-5 ${a ? "bg-white" : "bg-white/40"}`} />)}</div>
      </div>
      <p className={`${archivo.className} mt-6 px-5 text-[11px] tracking-[0.28em] text-[#111]/55 uppercase`}>Pièces de la saison</p>
      <div className="mt-3 grid grid-cols-2 gap-3 px-4">
        {pieces.map((p) => (
          <div key={p.name}>
            <div className="h-[150px]" style={{ background: p.bg }} />
            <p className={`${archivo.className} mt-2 text-[13px] font-medium`}>{p.name}</p>
            <p className="text-[12px] text-[#111]/55">{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Vespucci : les seuls vrais écrans, capturés sur vespucci.yurri.fr ── */
const shot = (src: string) =>
  function Shot() {
    return (
      <div className="relative h-full bg-[#04131f]">
        <img src={src} alt="" className="h-full w-full object-cover object-top" />
        <div className="absolute inset-x-0 top-0"><StatusBar dark /></div>
      </div>
    );
  };

const screens: Record<ScreenName, () => React.JSX.Element> = {
  lifeinvader: LifeInvaderScreen,
  "lifeinvader-auth": LifeInvaderAuthScreen,
  ponsonbys: PonsonbysScreen,
  vespucci: shot("/img/apps/vespucci-home.png"),
  "vespucci-tarifs": shot("/img/apps/vespucci-tarifs.png"),
};
