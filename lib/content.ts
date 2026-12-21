import type { ScreenName } from "@/app/mockups";
// Tout le texte du site vit ici : modifier ce fichier suffit pour mettre le contenu à jour.

export const me = {
  name: "Mathias",
  alias: "Yurri",
  age: 19,
  place: "l'Aisne",
  role: "designer d'interfaces & développeur",
  email: "mathiastl70278@gmail.com",
  discordUser: "yurri",
};

export const links = {
  github: "https://github.com/YurriDev",
  discord: "https://discord.gg/wZvhexbRjS",
  twitch: "https://www.twitch.tv/yurri078",
  youtube: "https://www.youtube.com/@yurrirf",
  workshop: "https://steamcommunity.com/profiles/76561199101496475/myworkshopfiles/",
};

export type Section = {
  title: string;
  body: string[];
  images?: { src: string; caption: string }[];
  videos?: { src: string; poster: string; caption: string }[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  when: string;
  disciplines: string[];
  tools: string[];
  url?: string;
  screen?: ScreenName;
  brand?: string;
  logo?: string;
  intro: string;
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "lifeinvader",
    name: "LifeInvader",
    tagline: "L'app du média de FlashFA, dans le téléphone en jeu",
    category: "Application · FlashFA",
    when: "Serveur FiveM FlashFA",
    disciplines: ["Design UI", "Développement web", "Temps réel"],
    tools: ["Figma", "React", "TypeScript", "Node.js", "Express", "WebSocket"],
    url: "https://lifeinvader.yurri.fr/",
    screen: "lifeinvader",
    brand: "linear-gradient(160deg,#ff5b69,#b0121d)",
    intro:
      "L'application du Life Invader, le média de FlashFA (un serveur GTA RP sur FiveM), dans le téléphone des joueurs : demandes d'annonce, de partenariat ou de passage au JT suivies en temps réel, réseau social, messagerie et mini-jeux. Derrière, un vrai dashboard pour le staff.",
    sections: [
      {
        title: "Un réseau social dans le jeu",
        body: [
          "Côté joueur, LifeInvader se comporte comme une vraie application : un fil d'actualité, une messagerie et des mini-jeux, le tout en temps réel grâce aux WebSockets.",
        ],
      },
      {
        title: "Le dashboard staff",
        body: [
          "Derrière l'app, un dashboard gère tout ce qui fait tourner l'entreprise en jeu : RH, comptabilité, recrutement, modération et permissions.",
        ],
      },
      {
        title: "Du design au code",
        body: [
          "J'ai dessiné les écrans sur Figma avant de les coder en React et TypeScript. Le back tourne sur Node.js et Express, hébergé sur mon propre serveur.",
        ],
      },
    ],
  },
  {
    slug: "ponsonbys",
    name: "Ponsonbys",
    tagline: "Le site et l'app d'une maison de mode",
    category: "Application · FlashFA",
    when: "Serveur FiveM FlashFA",
    disciplines: ["Design UI", "Développement web"],
    tools: ["Figma", "React", "Tailwind", "Node.js", "Express"],
    url: "https://ponsonbys.yurri.fr/",
    screen: "ponsonbys",
    brand: "linear-gradient(160deg,#efe9e1,#c9bfb3)",
    intro:
      "Le site et l'application de la maison de mode Ponsonbys sur FlashFA : collections, rendez-vous avec les stylistes, avis clients et contrats.",
    sections: [
      {
        title: "Une vitrine et un outil",
        body: [
          "Les joueurs parcourent les collections et prennent rendez-vous avec un styliste. Après leur passage, ils laissent un avis.",
          "Côté entreprise, un dashboard gère les rendez-vous, les avis et les contrats.",
        ],
      },
    ],
  },
  {
    slug: "vespucci",
    name: "Vespucci",
    tagline: "Salon de coiffure et de tatouage",
    category: "Application · FlashFA",
    when: "Serveur FiveM FlashFA",
    disciplines: ["Design UI", "Développement web"],
    tools: ["Figma", "React", "React Query", "Node.js", "Express"],
    url: "https://vespucci.yurri.fr/",
    screen: "vespucci",
    brand: "linear-gradient(160deg,#1fb0cf,#0b63b0 55%,#04131f)",
    intro:
      "Le site du salon de coiffure et de tatouage Vespucci : catalogues hommes et femmes, catégories et tarifs, et un bouton qui ouvre la carte du téléphone en jeu pour guider le joueur jusqu'au salon.",
    sections: [
      {
        title: "Un catalogue géré par le salon",
        body: [
          "Tout le contenu, des coupes aux tatouages en passant par les tarifs, se gère depuis un dashboard : le salon met son catalogue à jour sans moi.",
        ],
      },
    ],
  },
  {
    slug: "rockford",
    name: "Rockford",
    tagline: "Mon serveur RP sur Broke Protocol",
    category: "Projet perso · Fondateur",
    when: "2019 – début 2025",
    logo: "/img/rockford-logo.png",
    brand: "linear-gradient(135deg,#0f7a43,#08331f)",
    disciplines: ["Mapping", "Modding", "Design d'interfaces", "Développement", "Communauté"],
    tools: ["Unity", "C#", "Node.js"],
    intro:
      "Rockford, c'est le serveur RP que j'ai fondé et tenu pendant cinq ans, jusqu'à début 2025, sur Broke Protocol, un jeu bac à sable développé par un dev indé. C'est là que tout a commencé pour moi.",
    sections: [
      {
        title: "Mapping, modding, puis code",
        body: [
          "J'ai commencé par le mapping en 2019. Vers 2020-2021, je suis passé au modding sous Unity, puis au code.",
          "C'est sur Rockford que j'ai appris le C#, mon tout premier langage, puis Node.js. C'est ce serveur qui m'a orienté vers le développement.",
        ],
      },
      {
        title: "Les interfaces du serveur",
        body: [
          "J'ai dessiné toute l'identité de Rockford, du logo au launcher, puis chaque écran que les joueurs voient en jeu : connexion, menus, banque, GPS, outils de modération.",
        ],
        images: [
          { src: "/img/rockford/launcher.jpg", caption: "Le launcher Rockford : menu principal, notes de mise à jour et réseaux." },
          { src: "/img/rockford/connexion.jpg", caption: "La connexion et la création de personnage en jeu." },
          { src: "/img/rockford/menu.jpg", caption: "Le menu pause : carte, paramètres, touches et boutique." },
          { src: "/img/rockford/banque.jpg", caption: "La Rockford Banque en jeu : carte, retrait et dépôt." },
          { src: "/img/rockford/banque-app.jpg", caption: "L'espace bancaire : transactions et virements." },
          { src: "/img/rockford/gps.jpg", caption: "Le GPS de la ville et ses points d'intérêt." },
          { src: "/img/rockford/staff.jpg", caption: "Le menu staff pour la modération." },
          { src: "/img/rockford/coma.jpg", caption: "L'écran de coma, avant la réapparition." },
        ],
      },
      {
        title: "Faire vivre une communauté",
        body: [
          "Tenir un serveur pendant cinq ans, ce n'est pas que du code : il faut animer, modérer, et sortir des mises à jour qui donnent envie de revenir. J'en ai aussi monté les trailers.",
        ],
      },
    ],
  },
  {
    slug: "workshop",
    name: "Mods Workshop",
    tagline: "Mes créations pour Broke Protocol",
    category: "Projet perso · Steam Workshop",
    when: "Depuis 2020",
    disciplines: ["Modding", "Mapping"],
    tools: ["Unity", "C#"],
    url: links.workshop,
    intro:
      "Les mods et maps que j'ai publiés sur le Steam Workshop de Broke Protocol, en parallèle de Rockford.",
    sections: [
      {
        title: "Partager ce que je crée",
        body: [
          "Publier sur le Workshop, c'est accepter que n'importe quel joueur télécharge et juge ton travail. C'est une bonne école pour soigner les détails.",
        ],
      },
    ],
  },
  {
    slug: "flashfa-creatif",
    name: "Visuels FlashFA",
    tagline: "Apps, visuels et trailers pour FlashFA",
    category: "Équipe créative",
    when: "Aujourd'hui",
    logo: "/img/apps/flashfa.png",
    brand: "linear-gradient(135deg,#d6151d,#4a0710)",
    disciplines: ["Design d'interfaces", "Graphisme", "Montage vidéo"],
    tools: ["Figma", "CapCut"],
    intro:
      "Je fais partie de l'équipe créative de FlashFA, un serveur GTA RP sur FiveM. Je dessine des applications pour le téléphone en jeu, je produis énormément de visuels et je monte les trailers du serveur.",
    sections: [
      {
        title: "WUT, la messagerie des entreprises",
        body: [
          "WUT est une application que j'ai conçue sur Figma pour le téléphone en jeu : chaque entreprise du serveur y retrouve ses membres, ses groupes et ses channels, au lieu d'un simple groupe de discussion.",
          "On y passe des appels rapides, on lance des sondages, on envoie des Needs avec sa position, et la direction gère les rôles, les grades et les permissions de chacun.",
        ],
        images: [
          { src: "/img/flashfa/affiche-wut.jpg", caption: "L'affiche de lancement de WUT." },
          { src: "/img/flashfa/wut-annonce.jpg", caption: "L'annonce du passage des employés du Life Invader sur WUT." },
          { src: "/img/flashfa/wut-groupes.jpg", caption: "Groupes et channels, avec la création d'un channel par rôle." },
          { src: "/img/flashfa/wut-conversation.jpg", caption: "Conversation : sondages, pièces jointes et Needs avec position." },
          { src: "/img/flashfa/wut-membres.jpg", caption: "Membres, rôles, permissions, Needs et couleurs des grades." },
        ],
      },
      {
        title: "Affiches",
        body: ["Pour chaque événement ou nouveauté, je crée l'affiche qui l'annonce sur les réseaux du serveur."],
        images: [
          { src: "/img/flashfa/affiche-calendrier.jpg", caption: "Le calendrier de l'Avent de FlashFA." },
          { src: "/img/flashfa/affiche-pere-noel.jpg", caption: "Le Marché de Noël : écrire au Père Noël." },
          { src: "/img/flashfa/affiche-sites.jpg", caption: "La présentation des sites du S.A.S.P, du gouvernement et du SAMC." },
        ],
      },
      {
        title: "Trailers",
        body: ["Je monte les trailers des mises à jour du serveur, de la capture en jeu jusqu'au montage final."],
        videos: [
          { src: "/video/flashfa-september.mp4", poster: "/video/flashfa-september.jpg", caption: "Trailer de la September Update." },
          { src: "/video/flashfa-vip.mp4", poster: "/video/flashfa-vip.jpg", caption: "Trailer du VIP+." },
        ],
      },
    ],
  },
  {
    slug: "serveur-maison",
    name: "Serveur maison",
    tagline: "Tous mes sites tournent chez moi",
    category: "Infra · Projet perso",
    when: "Aujourd'hui",
    disciplines: ["Auto-hébergement", "Réseau"],
    tools: ["Node.js"],
    intro:
      "Ce site, LifeInvader, Ponsonbys et Vespucci : tout est hébergé sur un serveur que j'ai chez moi et que j'ai appris à configurer moi-même, de A à Z.",
    sections: [
      {
        title: "De A à Z",
        body: [
          "Installer la machine, exposer les sites, gérer les sous-domaines de yurri.fr : j'ai tout appris en le faisant. Garder la main sur l'hébergement, c'est garder la main sur ce que je construis.",
        ],
      },
    ],
  },
];

export const featured = ["lifeinvader", "ponsonbys", "vespucci"];

export const skills = [
  { name: "Figma", icon: "figma", line: "Design d'interfaces, depuis 3-4 ans" },
  { name: "React & TypeScript", icon: "react", line: "Front-end de mes applications" },
  { name: "Node.js & Express", icon: "nodedotjs", line: "Back-end et API" },
  { name: "C#", icon: "unity", line: "Mon premier langage, sur Unity" },
  { name: "CapCut", icon: "capcut", line: "Montage : pas le logiciel de l'année, mais il fait le job" },
];

export const journey = [
  { when: "Aujourd'hui", title: "Équipe créative de FlashFA", place: "Serveur GTA RP · FiveM", text: "Visuels, trailers, et les applications LifeInvader, Ponsonbys et Vespucci. À côté, je fais des petits boulots pour financer mes projets." },
  { when: "React, Node.js", title: "Passage au web", place: "Autodidacte", text: "Je passe à React pour développer des applications pour les serveurs FiveM, et j'héberge tout moi-même." },
  { when: "2020 – 2021", title: "Modding et code", place: "Broke Protocol · Unity", text: "Je passe du mapping au modding sous Unity, puis au code : C#, mon premier langage, puis Node.js." },
  { when: "2019", title: "Fondateur de Rockford", place: "Broke Protocol", text: "Je commence par le mapping et je fonde Rockford, un serveur RP que je tiendrai pendant cinq ans, jusqu'à début 2025." },
  { when: "2018 – 2020", title: "Créateur de serveurs Minecraft", place: "Minecraft", text: "Après des années en joueur, je crée mes propres serveurs : RP, PvP faction. Je gère aussi des équipes de modération sur plusieurs serveurs et communautés. C'est là que naît mon envie de créer." },
];

export const softSkills = [
  { title: "Autodidacte", text: "Pas de diplôme : j'ai arrêté l'école tôt et tout appris en construisant divers projets, du mapping au code." },
  { title: "De A à Z", text: "Je dessine l'interface, je code le front et le back, et je l'héberge sur mon propre serveur." },
  { title: "Faire vivre une communauté", text: "De la modération sur Minecraft à cinq ans à tenir Rockford : j'ai appris à animer, modérer et livrer pour de vrais joueurs." },
  { title: "Le sens du visuel", text: "Entre Figma et l'équipe créative de FlashFA, je soigne ce qu'on voit autant que ce qui tourne." },
];
