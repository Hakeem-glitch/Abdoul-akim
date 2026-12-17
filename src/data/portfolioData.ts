import acma3AgriVisual from '../assets/images/optimized/acma3_agri_visual.webp';
import acma3AgriVisualThumb from '../assets/images/optimized/acma3_agri_visual_thumb.webp';
import damienAkinochoAvatar from '../assets/images/avatars/damien_akinocho.webp';
import gloriaWorouAvatar from '../assets/images/avatars/gloria_worou.webp';
import kirillStepanenkoAvatar from '../assets/images/avatars/kirill_stepanenko.webp';
import thomasNollAvatar from '../assets/images/avatars/thomas_noll.webp';
import volodymyrKlapaAvatar from '../assets/images/avatars/volodymyr_klapa.webp';
import zoulkifirouBariziAvatar from '../assets/images/avatars/zoulkifirou_barizi.webp';
import cqScienceWireframe from '../assets/images/optimized/cq_science_wireframe.webp';
import cqScienceWireframeThumb from '../assets/images/optimized/cq_science_wireframe_thumb.webp';
import cqWebsiteRedesign from '../assets/images/optimized/cq_website_redesign.webp';
import cqWebsiteRedesignThumb from '../assets/images/optimized/cq_website_redesign_thumb.webp';
import emnFormationsCohortes from '../assets/images/optimized/emn_formations_cohortes.webp';
import emnFormationsCohortesThumb from '../assets/images/optimized/emn_formations_cohortes_thumb.webp';
import etapesConsultingReels from '../assets/images/optimized/etapes_consulting_reels.webp';
import etapesConsultingReelsThumb from '../assets/images/optimized/etapes_consulting_reels_thumb.webp';
import gdgDevfest2023Lead from '../assets/images/optimized/gdg_devfest_2023_lead.webp';
import gdgDevfest2023LeadThumb from '../assets/images/optimized/gdg_devfest_2023_lead_thumb.webp';
import gdgDevfest2023Team from '../assets/images/optimized/gdg_devfest_2023_team.webp';
import gdgDevfest2023TeamThumb from '../assets/images/optimized/gdg_devfest_2023_team_thumb.webp';
import gdgDevfest2024Stage from '../assets/images/optimized/gdg_devfest_2024_stage.webp';
import gdgDevfest2024StageThumb from '../assets/images/optimized/gdg_devfest_2024_stage_thumb.webp';
import hotel2FevrierSite from '../assets/images/optimized/hotel_2_fevrier_site.webp';
import hotel2FevrierSiteThumb from '../assets/images/optimized/hotel_2_fevrier_site_thumb.webp';
import marvinBeninMoveParakou from '../assets/images/optimized/marvin_benin_move_parakou.webp';
import marvinBeninMoveParakouThumb from '../assets/images/optimized/marvin_benin_move_parakou_thumb.webp';
import marvinBeninMoveSaw from '../assets/images/optimized/marvin_benin_move_saw.webp';
import marvinBeninMoveSawThumb from '../assets/images/optimized/marvin_benin_move_saw_thumb.webp';
import plaquettePage2 from '../assets/images/optimized/marvin_plaquette_2.webp';
import plaquettePage2Thumb from '../assets/images/optimized/marvin_plaquette_2_thumb.webp';
import plaquettePage3 from '../assets/images/optimized/marvin_plaquette_3.webp';
import plaquettePage3Thumb from '../assets/images/optimized/marvin_plaquette_3_thumb.webp';
import mexcBlogCapture from '../assets/images/optimized/mexc_blog_capture.webp';
import mexcBlogCaptureThumb from '../assets/images/optimized/mexc_blog_capture_thumb.webp';
import orangeTravelSite from '../assets/images/optimized/orange_travel_site.webp';
import orangeTravelSiteThumb from '../assets/images/optimized/orange_travel_site_thumb.webp';
import trainingWorkshopVisual from '../assets/images/optimized/ariziki_workshop.webp';
import trainingWorkshopVisualThumb from '../assets/images/optimized/ariziki_workshop_thumb.webp';
import waxangariCampaignsGrid from '../assets/images/optimized/waxangari_campaigns_grid.webp';
import waxangariCampaignsGridThumb from '../assets/images/optimized/waxangari_campaigns_grid_thumb.webp';
import {
  ARIZIKI_LOGO,
  CHIQUET_LOGO,
  EMN_LOGO,
  ETAPES_CONSULTING_LOGO,
  GDG_PARAKOU_LOGO,
  HOTEL_2_FEVRIER_LOGO,
  MARVIN_LOGO,
  MEXC_LOGO,
  ORANGE_TRAVEL_LOGO,
  WAXANGARI_LOGO,
} from './images';

export type ProjectCategory = 'f' | 'c';
export type FilterOption = '*' | ProjectCategory;

export interface ProjectVisual {
  id: string;
  src: string;
  thumbSrc?: string;
  caption: string;
  kind: string;
}

export interface CareerItem {
  id: string;
  category: ProjectCategory;
  period: string;
  organization: string;
  role: string;
  description: string;
  anecdote: string;
  deliverables: string[];
  visuals: ProjectVisual[];
  logo?: {
    src: string;
    alt: string;
    whiteBackground?: boolean;
  };
  initials?: string;
  link?: {
    href: string;
    label: string;
  };
}

export interface TestimonialItem {
  id: string;
  source: string;
  dateAndContext: string;
  quote: string;
  quoteFr?: string;
  author: string;
  role: string;
  avatar: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export interface ProcessTrack {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  steps: ProcessStep[];
}

export type SkillIconKey =
  | 'compass'
  | 'search'
  | 'languages'
  | 'graduation'
  | 'newspaper'
  | 'megaphone'
  | 'pentool'
  | 'barchart'
  | 'globe';

export interface SkillCardItem {
  id: string;
  icon: SkillIconKey;
  title: string;
  description: string;
  tags: string;
}

export const NAV_ITEMS = [
  {id: 'home', label: 'Accueil'},
  {id: 'projects', label: 'Parcours'},
  {id: 'skills', label: 'Compétences'},
  {id: 'about', label: 'À propos'},
  {id: 'contact', label: 'Je consulte'},
] as const;

export const ABOUT_COPY = {
  lead: 'Des premiers couplets griffonnés dans un cahier aux campagnes 360°, le fil rouge n’a pas bougé : trouver la note juste et le rythme qui retient l’attention.',
  introParagraphs: [
    'De cette passion pour les mots et le rythme, j’ai gardé l’essentiel : savoir capter l’attention et donner du sens à chaque message. Sociable et curieux par nature, j’aime autant partager un bon plat d’igname pilé que dialoguer avec de nouvelles personnes, des entrepreneurs aux décideurs publics. Ces rencontres nourrissent mon regard et donnent souvent naissance à de solides collaborations.',
    'Pour moi, communiquer sert aussi à faire avancer des causes utiles et à soutenir ceux qui en ont besoin. En plaidoyer, j’accompagne des initiatives citoyennes et institutionnelles pour porter des propositions jusqu’au vote de lois et fédérer autour de l’intérêt général. Sur le terrain, je pilote également des collectes solidaires au profit des orphelinats et des familles vulnérables :',
  ],
  solidarityItems: [
    'Outils et matériel du quotidien',
    'Tenues et vêtements',
    'Vivres et denrées alimentaires',
    'Dons familiaux redistribués directement',
  ],
  closingParagraphs: [
    'Aujourd’hui, j’aide les entreprises, écoles, ONG et institutions, de Cotonou à l’international, à bâtir une communication 360° claire et crédible : stratégie, visuels, réseaux sociaux, relations presse, campagnes de plaidoyer et formation de vos équipes pour qu’elles gagnent en autonomie.',
  ],
};

export const SKILLS = [
  'Communication 360°',
  'Campagnes, médias & supports',
  'Communication de plaidoyer',
  'Formation & coaching',
];

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'com-360',
    icon: 'compass',
    title: 'Communication 360°',
    description:
      'Positionnement de marque, plans d’action annuels et campagnes coordonnées entre présence digitale, terrain et visibilité web FR/EN.',
    tags: 'Stratégie · Marque · Multicanal',
  },
  {
    id: 'social-supports-presse',
    icon: 'pentool',
    title: 'Campagnes, médias & supports',
    description:
      'Réseaux sociaux, capsules vidéo, direction visuelle, plaquettes, emailing, publicité en ligne et relations presse.',
    tags: 'Social · Design · RP · Ads',
  },
  {
    id: 'plaidoyer',
    icon: 'globe',
    title: 'Communication de plaidoyer',
    description:
      'Campagnes de sensibilisation, mobilisation des communautés jeunes et valorisation de programmes d’ONG et d’institutions.',
    tags: 'Plaidoyer · Mobilisation · ONG',
  },
  {
    id: 'formation',
    icon: 'graduation',
    title: 'Formation & coaching',
    description:
      'Ateliers 100 % pratiques en marketing digital, outils numériques, vente en ligne et personal branding pour rendre vos équipes autonomes.',
    tags: 'D-CLIC · Entreprises · Écoles',
  },
];

export const STATS = [
  {
    value: '8 ans',
    label: 'de pratique terrain depuis 2018, des ONG aux groupes d’enseignement supérieur',
  },
  {
    value: '+20 %',
    label: 'd’engagement moyen sur les communautés et campagnes digitales pilotées',
  },
  {
    value: '360°',
    label: 'une vision complète : stratégie, contenus, presse, social media, plaidoyer et formation',
  },
  {
    value: '11+',
    label: 'entreprises, écoles et programmes accompagnés au Bénin, au Togo et à l’international',
  },
  {
    value: '+35 %',
    label: 'de portée et de trafic organique générés sur les projets web et éditoriaux',
  },
  {
    value: 'FR / EN',
    label: 'prises de parole, campagnes et supports de communication déployés dans les deux langues',
  },
];

export const PROCESS_TRACKS: ProcessTrack[] = [
  {
    id: 'process-com',
    tag: 'Accompagnement · Communication 360° & Plaidoyer',
    title: 'Piloter vos campagnes et votre image',
    subtitle: '4 étapes · Du diagnostic aux résultats sur le terrain',
    steps: [
      {
        number: '01',
        title: 'État des lieux sans filtre',
        detail:
          'Lecture critique de votre image actuelle (réseaux, prise de parole, supports, site) et écoute de vos publics cibles.',
      },
      {
        number: '02',
        title: 'Cap & plan d’action',
        detail:
          'Messages clés, positionnement clair, choix des bons canaux (social, presse, plaidoyer, web) et calendrier réaliste.',
      },
      {
        number: '03',
        title: 'Création & mise en mouvement',
        detail:
          'Production des visuels, vidéos et textes (FR/EN), lancement des campagnes digitales, relations médias et activation terrain.',
      },
      {
        number: '04',
        title: 'Mesure & ajustement',
        detail:
          'Suivi concret de la portée, de l’engagement et des retours pour amplifier ce qui sert réellement vos objectifs.',
      },
    ],
  },
  {
    id: 'process-training',
    tag: 'Transmission · Formation & Coaching',
    title: 'Rendre vos équipes autonomes',
    subtitle: '4 étapes · Du besoin réel à la pratique immédiate',
    steps: [
      {
        number: '01',
        title: 'Diagnostic du niveau',
        detail:
          'Écoute des participants et repérage des blocages concrets rencontrés au quotidien dans leur métier.',
      },
      {
        number: '02',
        title: 'Parcours sur mesure',
        detail:
          'Modules ciblés construits autour de vos propres cas d’entreprise, avec des supports réutilisables dès le lendemain.',
      },
      {
        number: '03',
        title: 'Ateliers 100 % pratiques',
        detail:
          'Passage direct à l’action : structurer une offre, lancer une campagne social media ou emailing et maîtriser les outils clés.',
      },
      {
        number: '04',
        title: 'Suivi & consolidation',
        detail:
          'Relecture des productions réalisées pendant la session et feuille de route pour ancrer les bons réflexes dans la durée.',
      },
    ],
  },
];

export const FILTERS: {value: FilterOption; label: string}[] = [
  {value: '*', label: 'Tout'},
  {value: 'c', label: 'Communication et campagnes'},
  {value: 'f', label: 'Formation et conseil'},
];

export const CAREER_ITEMS: CareerItem[] = [
  {
    id: 'marvins-group',
    category: 'c',
    period: 'Juin 2026 – Présent',
    organization: 'MARVIN’S GROUP',
    role: 'Responsable de communication',
    description:
      'Stratégie multicanale, relations presse et image de marque pour un réseau d’écoles partenaires.',
    anecdote:
      'Piloter la communication de plusieurs écoles sous une même bannière comporte un piège : tout uniformiser. Mon travail au quotidien consiste à tenir un cap commun tout en laissant à chaque campus sa propre voix auprès des étudiants, des familles et des médias.',
    deliverables: [
      'Ligne éditoriale et charte visuelle déclinées par établissement',
      'Relations presse, dossiers médias et prise de parole institutionnelle',
      'Campagnes digitales de notoriété et d’inscription',
    ],
    visuals: [
      {
        id: 'marvin-benin-move-saw',
        src: marvinBeninMoveSaw,
        thumbSrc: marvinBeninMoveSawThumb,
        caption:
          'Campagne MARVIN’S Bénin Move à Parakou — Direction artistique ancrée dans l’identité locale',
        kind: 'Visuel de campagne',
      },
      {
        id: 'marvin-benin-move-parakou',
        src: marvinBeninMoveParakou,
        thumbSrc: marvinBeninMoveParakouThumb,
        caption:
          'Affiche événementielle MARVIN’S Bénin Move — Études supérieures à l’étranger & QR inscription',
        kind: 'Affiche événementielle',
      },
      {
        id: 'marvin-plaquette-vision',
        src: plaquettePage2,
        thumbSrc: plaquettePage2Thumb,
        caption:
          'Plaquette institutionnelle — Positionnement, mobilité internationale & Confort Urbain',
        kind: 'Plaquette de présentation',
      },
      {
        id: 'marvin-plaquette-partenaires',
        src: plaquettePage3,
        thumbSrc: plaquettePage3Thumb,
        caption:
          'Plaquette institutionnelle — Écosystème des groupes partenaires (OMNES, Galileo, FIGS, AD, EM Strasbourg)',
        kind: 'Plaquette de présentation',
      },
    ],
    link: {
      href: `${import.meta.env.BASE_URL}assets/aistudio/Fin_des_fins_Plaquette_d594496b.pdf`,
      label: 'Plaquette complète (PDF) ↗',
    },
    logo: {
      src: MARVIN_LOGO,
      alt: 'MARVIN’S GROUP',
      whiteBackground: true,
    },
  },
  {
    id: 'etapes-consulting',
    category: 'f',
    period: 'Fév. 2026 – Juin 2026',
    organization: 'Etapes Consulting',
    role: 'Formateur et consultant en transformation digitale',
    description:
      'Audit de présence en ligne, stratégie de visibilité, capsules vidéo et personal branding de dirigeants.',
    anecdote:
      'Avant de lancer la moindre campagne, je montre toujours au dirigeant ce qu’un client découvre de son entreprise en trois clics. Ce simple déclic suffit généralement à aligner toute l’équipe sur les vraies priorités.',
    deliverables: [
      'Audits de présence en ligne et plans d’action priorisés',
      'Ateliers de personal branding pour dirigeants et consultants',
      'Montée en compétences des équipes internes sur les outils digitaux',
    ],
    visuals: [
      {
        id: 'etapes-consulting-reels',
        src: etapesConsultingReels,
        thumbSrc: etapesConsultingReelsThumb,
        caption:
          'Production de capsules vidéo et Reels pédagogiques pour Étapes Consulting (IA, financement, qualité et témoignages clients)',
        kind: 'Stratégie & capsules vidéo',
      },
    ],
    logo: {
      src: ETAPES_CONSULTING_LOGO,
      alt: 'Étapes Consulting',
      whiteBackground: true,
    },
  },
  {
    id: 'orange-travel',
    category: 'c',
    period: 'Janv. 2026 – Mars 2026',
    organization: 'Orange Travel',
    role: 'Rédacteur de contenu FR/EN (freelance)',
    description:
      'Rédaction de contenus SEO bilingues et création de pages web orientées acquisition pour des cibles internationales.',
    anecdote:
      'Pour convaincre des voyageurs internationaux d’activer une eSIM avant le décollage, chaque page doit répondre en quelques secondes à leurs questions pratiques tout en captant les requêtes stratégiques en français et en anglais.',
    deliverables: [
      'Rédaction de contenus SEO bilingues FR/EN optimisés pour l’intention de recherche',
      'Création et structuration de pages web orientées acquisition et conversion eSIM',
      'Adaptation éditoriale aux audiences et marchés internationaux',
    ],
    visuals: [
      {
        id: 'orange-travel-site',
        src: orangeTravelSite,
        thumbSrc: orangeTravelSiteThumb,
        caption:
          'Orange Travel — Contenus SEO bilingues FR/EN et pages d’acquisition eSIM pour voyageurs internationaux',
        kind: 'Contenus SEO & pages web',
      },
    ],
    logo: {
      src: ORANGE_TRAVEL_LOGO,
      alt: 'Orange Travel',
      whiteBackground: false,
    },
  },
  {
    id: 'emn',
    category: 'f',
    period: 'Janv. 2026 – Mars 2026',
    organization: 'École des Métiers du Numérique',
    role: 'Enseignant en marketing digital',
    description:
      'Formation pratique en stratégie digitale, email marketing et publicité en ligne (programme D-CLIC de l’OIF).',
    anecdote:
      'Chez D-CLIC, pas question de réciter des définitions. En quelques semaines, chaque apprenant apprend à monter une vraie campagne, rédiger un mail qui fait agir et défendre ses chiffres devant un jury exigeant.',
    deliverables: [
      'Cours pratiques de stratégie digitale, emailing et publicité en ligne',
      'Études de cas réels et mises en situation hebdomadaires',
      'Accompagnement de la cohorte vers l’autonomie professionnelle',
    ],
    visuals: [
      {
        id: 'emn-formations-cohortes',
        src: emnFormationsCohortes,
        thumbSrc: emnFormationsCohortesThumb,
        caption:
          'École des Métiers du Numérique — Campagnes de formation, interventions de terrain et cohortes D-CLIC / FORCE-N',
        kind: 'Formation & accompagnement',
      },
    ],
    logo: {
      src: EMN_LOGO,
      alt: 'L’École des Métiers du Numérique',
      whiteBackground: true,
    },
  },
  {
    id: 'waxangari-labs',
    category: 'c',
    period: 'Oct. 2023 – Nov. 2025',
    organization: 'Waxangari Labs',
    role: 'Chargé de communication',
    description:
      'Campagnes digitales de sensibilisation, mobilisation jeunesse et récits de terrain à fort impact social.',
    anecdote:
      'Pour toucher les jeunes sur l’innovation ou la citoyenneté, le ton institutionnel ferme toutes les portes. Nous avons misé sur des formats courts, des visages locaux et des campagnes qui déclenchent de vraies discussions en ligne et dans les quartiers.',
    deliverables: [
      'Campagnes digitales de sensibilisation et animation de communauté',
      'Conception de supports visuels et récits de terrain',
      'Coordination de la visibilité des programmes jeunesse',
    ],
    visuals: [
      {
        id: 'waxangari-social-grid',
        src: waxangariCampaignsGrid,
        thumbSrc: waxangariCampaignsGridThumb,
        caption:
          'Mosaïque des campagnes digitales Waxangari Labs (Vendredi de l’Entrepreneur, Vacances+ Métier, appels à candidatures et temps forts)',
        kind: 'Campagnes & direction visuelle',
      },
    ],
    logo: {
      src: WAXANGARI_LOGO,
      alt: 'Waxangari Labs',
      whiteBackground: true,
    },
  },
  {
    id: 'gdg-parakou',
    category: 'c',
    period: 'Août 2023 – Déc. 2024',
    organization: 'GDG Parakou',
    role: 'Communication des événements Google',
    description:
      'Plans de communication, relations presse et mobilisation communautaire pour Google I/O Extended et DevFest.',
    anecdote:
      'Remplir une salle de développeurs, d’étudiants et de décideurs à Parakou ne s’improvise pas la veille : c’est un marathon mêlant portraits d’intervenants, relances médias, dossiers partenaires et animation en direct le jour J.',
    deliverables: [
      'Plan de communication complet pour Google I/O Extended et DevFest Parakou',
      'Relations presse locales, couverture en direct et dossiers partenaires',
      'Mobilisation des communautés tech avant, pendant et après chaque édition',
    ],
    visuals: [
      {
        id: 'gdg-devfest-2024-stage',
        src: gdgDevfest2024Stage,
        thumbSrc: gdgDevfest2024StageThumb,
        caption:
          'DevFest Parakou 2024 — Prise de parole et animation devant la communauté',
        kind: 'DevFest Parakou 2024',
      },
      {
        id: 'gdg-devfest-2023-team',
        src: gdgDevfest2023Team,
        thumbSrc: gdgDevfest2023TeamThumb,
        caption:
          'DevFest Parakou 2023 — L’équipe d’organisation et les volontaires mobilisés',
        kind: 'DevFest Parakou 2023',
      },
      {
        id: 'gdg-devfest-2023-lead',
        src: gdgDevfest2023Lead,
        thumbSrc: gdgDevfest2023LeadThumb,
        caption:
          'GDG Parakou — Coordination et communication de l’édition DevFest 2023',
        kind: 'Équipe GDG Parakou',
      },
    ],
    logo: {
      src: GDG_PARAKOU_LOGO,
      alt: 'GDG Parakou',
      whiteBackground: true,
    },
  },
  {
    id: 'hotel-2-fevrier',
    category: 'f',
    period: 'Déc. 2025 – Fév. 2026',
    organization: 'Hôtel 2 Février, Lomé',
    role: 'Consultant SEO et éditorial',
    description:
      'Audit éditorial et optimisation de la visibilité web pour l’un des fleurons hôteliers de Lomé.',
    anecdote:
      'L’Hôtel 2 Février est une adresse que tout le monde connaît à Lomé, mais sa réputation sur le terrain ne se traduisait pas encore pleinement dans les résultats de recherche. Tout le travail a consisté à aligner la qualité des textes et la structure du site sur ce que recherchent réellement les voyageurs d’affaires.',
    deliverables: [
      'Audit technique et sémantique complet du site',
      'Réécriture et structuration SEO des pages d’hébergement et de séminaires',
      'Plan de maillage interne et priorités éditoriales FR/EN',
    ],
    visuals: [
      {
        id: 'hotel-2-fevrier-site',
        src: hotel2FevrierSite,
        thumbSrc: hotel2FevrierSiteThumb,
        caption:
          'Site officiel de l’Hôtel 2 Février, Lomé — Optimisation SEO et structuration éditoriale FR/EN',
        kind: 'Audit & contenu SEO',
      },
    ],
    logo: {
      src: HOTEL_2_FEVRIER_LOGO,
      alt: 'Hôtel 2 Février',
      whiteBackground: true,
    },
    link: {
      href: 'https://2fevrier.com/fr/',
      label: 'Site officiel ↗',
    },
  },
  {
    id: 'mexc',
    category: 'c',
    period: 'Sept. 2025 – Janv. 2026',
    organization: 'MEXC',
    role: 'Copywriter SEO',
    description:
      'Vulgarisation et rédaction stratégique FR sur la blockchain, le trading et les marchés numériques.',
    anecdote:
      'Dans la finance numérique, on a vite fait de noyer le lecteur sous les acronymes. Mon rôle était justement de rendre des mécanismes techniques clairs et fiables dès la première lecture, tout en allant chercher des positions solides sur des requêtes très concurrentielles.',
    deliverables: [
      'Guides pédagogiques et pages piliers SEO sur la blockchain et le trading',
      'Rédaction orientée intention de recherche et taux de lecture',
      'Vulgarisation précise et conforme aux exigences éditoriales de la plateforme',
    ],
    visuals: [
      {
        id: 'mexc-blog-editorial',
        src: mexcBlogCapture,
        thumbSrc: mexcBlogCaptureThumb,
        caption:
          'MEXC Blog — Rédaction SEO, guides pédagogiques et actualités blockchain & marchés crypto',
        kind: 'Copywriting SEO & contenu',
      },
    ],
    link: {
      href: 'https://blog.mexc.com/',
      label: 'Blog MEXC ↗',
    },
    logo: {
      src: MEXC_LOGO,
      alt: 'MEXC Global',
      whiteBackground: true,
    },
  },
  {
    id: 'cq-corporate-fashion',
    category: 'f',
    period: 'Sept. 2023 – Fév. 2024',
    organization: 'CQ Corporate Fashion',
    role: 'Manager de contenu et du site web',
    description:
      'Refonte complète du site vitrine, management d’une équipe de trois personnes et ligne éditoriale.',
    anecdote:
      'Reprendre un site vitrine de A à Z tout en encadrant une équipe de trois personnes oblige à mettre de l’ordre très vite : nouvelle arborescence, fiches claires et suivi hebdomadaire des chiffres de trafic pour ajuster le tir sans attendre.',
    deliverables: [
      'Refonte complète de l’architecture et des contenus du site',
      'Coordination éditoriale d’une équipe de trois professionnels',
      'Tableau de suivi SEO et optimisation des pages stratégiques',
    ],
    visuals: [
      {
        id: 'cq-website-redesign',
        src: cqWebsiteRedesign,
        thumbSrc: cqWebsiteRedesignThumb,
        caption:
          'Refonte du site Chiquet / CQ Corporate Fashion — Page d’accueil et positionnement éditorial',
        kind: 'Refonte site web',
      },
      {
        id: 'cq-science-wireframe',
        src: cqScienceWireframe,
        thumbSrc: cqScienceWireframeThumb,
        caption:
          'Page Science — Rédaction éditoriale EN, hiérarchie H1/H2, bannières et CTA',
        kind: 'Wireframe éditorial SEO',
      },
    ],
    link: {
      href: `${import.meta.env.BASE_URL}assets/aistudio/Page___Science_842b184f.pdf`,
      label: 'Wireframe SEO (PDF) ↗',
    },
    logo: {
      src: CHIQUET_LOGO,
      alt: 'Chiquet',
      whiteBackground: false,
    },
  },
  {
    id: 'ariziki',
    category: 'f',
    period: '2023 – 2024',
    organization: 'Ariziki',
    role: 'Formateur en marketing digital',
    description:
      'Accompagnement d’entrepreneurs pour clarifier leur offre et transformer leur présence en ligne en ventes.',
    anecdote:
      'Face à des fondateurs qui portent leur boîte à bout de bras, on laisse vite les grands schémas de côté. Chaque participant repartait avec une offre reformulée simplement, des visuels propres et une méthode concrète pour convertir ses échanges en ventes.',
    deliverables: [
      'Ateliers pratiques de positionnement, contenu social et vente digitale',
      'Réécriture d’offres commerciales adaptées aux canaux locaux',
      'Suivi individualisé de dirigeants de TPE et porteurs de projets',
    ],
    visuals: [
      {
        id: 'ariziki-workshop-1',
        src: trainingWorkshopVisual,
        thumbSrc: trainingWorkshopVisualThumb,
        caption:
          'Atelier pratique de marketing digital et structuration d’offre avec des entrepreneurs',
        kind: 'Session de formation',
      },
    ],
    logo: {
      src: ARIZIKI_LOGO,
      alt: 'Ariziki',
      whiteBackground: true,
    },
  },
  {
    id: 'acma-3',
    category: 'f',
    period: '2023 – 2024',
    organization: 'ACMA 3',
    role: 'Formateur en outils digitaux',
    description:
      'Formation terrain de jeunes agri-entrepreneurs aux outils numériques et à la commercialisation.',
    anecdote:
      'Sur le terrain avec ACMA 3, la pédagogie passe par le concret : apprendre à photographier une récolte proprement au smartphone, présenter ses volumes sans ambiguïté et utiliser les outils numériques pour négocier directement avec de nouveaux acheteurs.',
    deliverables: [
      'Prise en main pragmatique des outils digitaux pour coopératives et jeunes producteurs',
      'Ateliers photo produit au smartphone et rédaction de fiches commerciales',
      'Méthodes simples de prospection et de suivi client',
    ],
    visuals: [
      {
        id: 'acma3-field-1',
        src: acma3AgriVisual,
        thumbSrc: acma3AgriVisualThumb,
        caption:
          'Formation terrain aux outils digitaux pour les jeunes agri-entrepreneurs',
        kind: 'Atelier terrain ACMA 3',
      },
    ],
    initials: 'ACMA',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'linkedin-thomas-noll',
    source: 'Recommandation LinkedIn',
    dateAndContext: 'Mars 2026 · Client (Hôtel 2 Février)',
    quote:
      'I had the pleasure of working with Abdoul Akim on a series of SEO improvements for the Hotel 2 Février website, and his contribution has been exceptional. He brings a rare combination of technical expertise, strategic thinking, and the ability to deliver fast, measurable results.',
    quoteFr:
      'J’ai eu le plaisir de collaborer avec Abdoul Akim sur une série d’optimisations SEO pour le site de l’Hôtel 2 Février, et sa contribution a été exceptionnelle. Il allie expertise technique, vision stratégique et capacité à livrer des résultats rapides et mesurables.',
    author: 'Thomas Noll',
    role: 'Founder TN Hotels · Hospitality Executive & Leadership Advisor',
    avatar: thomasNollAvatar,
  },
  {
    id: 'linkedin-gloria-worou',
    source: 'Recommandation LinkedIn',
    dateAndContext: 'Déc. 2025 · Cliente (Communication & LinkedIn)',
    quote:
      'Je recommande Abdoul Akim pour son expertise en communication digitale, notamment dans l’optimisation de profil LinkedIn. Son accompagnement m’a permis de clarifier mon positionnement, améliorer ma visibilité et rendre mon profil plus cohérent et impactant. Professionnel, à l’écoute et orienté résultats, Akim est un véritable atout pour toute personne souhaitant tirer pleinement parti de LinkedIn.',
    author: 'Gloria WOROU',
    role: 'Consultante, Nutritionniste & Technologue-Agroalimentaire',
    avatar: gloriaWorouAvatar,
  },
  {
    id: 'linkedin-zoulkifirou-barizi',
    source: 'Recommandation LinkedIn',
    dateAndContext: 'Mars 2026 · Chef de projet D-CLIC (EMN)',
    quote:
      'Dans le cadre du déploiement du projet D-CLIC à l’École des Métiers du Numérique, Abdoul Akim s’est distingué par sa rigueur pédagogique et sa maîtrise concrète du marketing digital. Il sait rendre accessibles la stratégie digitale, l’email marketing et la publicité en ligne tout en gardant les apprenants centrés sur les réalités du terrain. Un formateur fiable, investi et orienté résultats, sur qui une équipe projet peut compter.',
    author: 'Zoulkifirou BARIZI',
    role: 'Administrateur des Services Numériques · Chef de projet D-CLIC (École des Métiers du Numérique)',
    avatar: zoulkifirouBariziAvatar,
  },
  {
    id: 'linkedin-kirill-stepanenko',
    source: 'Recommandation LinkedIn',
    dateAndContext: 'Oct. 2025 · Client (MEXC)',
    quote:
      'I had the pleasure of working with Abdoul as a French freelance copywriter for MEXC, and I can confidently say they’ve been an invaluable part of our content and localization efforts. Abdoul consistently delivered high-quality, SEO-optimized French content that captured the tone, clarity, and professionalism we needed for our audience. Their ability to adapt complex crypto and financial topics into engaging, natural French copy truly elevated our brand’s local presence. What impressed me most was their responsiveness, reliability, and eye for detail — they not only met deadlines but often improved our source material with thoughtful suggestions. I highly recommend Abdoul for any team looking for a skilled, reliable, and insightful French copywriter who understands both marketing and the crypto ecosystem.',
    quoteFr:
      'J’ai eu le plaisir de collaborer avec Abdoul en tant que copywriter francophone pour MEXC, où il a joué un rôle précieux dans nos efforts de contenu et de localisation. Il a livré avec constance des textes en français optimisés SEO, alliant ton juste, clarté et professionnalisme, tout en rendant naturels des sujets crypto et financiers complexes. Sa réactivité, sa fiabilité et son sens du détail, enrichissant souvent nos briefs initiaux par des suggestions pertinentes, ont fait toute la différence.',
    author: 'Kirill Stepanenko',
    role: 'Marketing Manager · MEXC',
    avatar: kirillStepanenkoAvatar,
  },
  {
    id: 'linkedin-damien-akinocho',
    source: 'Recommandation LinkedIn',
    dateAndContext: 'Juin 2025 · Mentor SEO',
    quote:
      'Le talent d’Akim et son sérieux pendant le déroulement des projets sur lesquels j’ai eu à le suivre a été ce qui m’a le plus marqué. C’est un excellent conseiller éditorial et surtout il connaît parfaitement son domaine et sait comment apporter de la valeur et générer une croissance réelle pour les acteurs du tourisme.',
    author: 'Damien M. Akinocho',
    role: 'Product & Software SEO Copywriter · SEO Strategy & Editorial Architecture',
    avatar: damienAkinochoAvatar,
  },
  {
    id: 'linkedin-volodymyr-klapa',
    source: 'Recommandation LinkedIn',
    dateAndContext: 'Sept. 2025 · Manager direct',
    quote:
      'Mr. Akim is the person that boasts meticulous attention to detail. His proactive attitude and eagerness to undertake responsibility nourished us fruitful and healthy cooperation. Mr. Akim left no task undone, and no editorial request unsatisfied. Therefore, I could wholeheartedly recommend Mr. Akim as an adaptive specialist. With this person, projects are definitely going to be finished in a well-round shape.',
    quoteFr:
      'Abdoul Akim se distingue par une attention méticuleuse aux détails. Son attitude proactive et sa prise de responsabilités ont nourri une collaboration saine et fructueuse : aucune tâche laissée inachevée, aucune exigence éditoriale sans réponse. Je le recommande sans réserve pour mener des projets à terme avec rigueur.',
    author: 'Volodymyr Klapa',
    role: 'Éditeur & Manager éditorial',
    avatar: volodymyrKlapaAvatar,
  },
];

export type ContactIconKey = 'mail' | 'phone' | 'linkedin' | 'mappin';

export interface ContactLinkItem {
  href: string;
  label: string;
  value: string;
  icon: ContactIconKey;
  external?: boolean;
}

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    href: 'mailto:bdlkmmama@gmail.com',
    label: 'E-mail',
    value: 'bdlkmmama@gmail.com',
    icon: 'mail',
  },
  {
    href: 'tel:+2290167808787',
    label: 'Téléphone',
    value: '(+229) 01 67 80 87 87',
    icon: 'phone',
  },
  {
    href: 'https://linkedin.com/in/akimmama',
    label: 'LinkedIn',
    value: 'linkedin.com/in/akimmama',
    icon: 'linkedin',
    external: true,
  },
  {
    href: '#home',
    label: 'Localisation',
    value: 'Cotonou, Setovi (Bénin)',
    icon: 'mappin',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-tarifs',
    question: 'Comment fonctionnent vos tarifs et formules d’accompagnement ?',
    answer:
      'Chaque collaboration fait l’objet d’un devis sur mesure après un premier échange de cadrage. Je propose trois formats adaptés à vos besoins : la mission ponctuelle (audit, stratégie, campagne ou kit visuel), l’accompagnement mensuel pour piloter votre communication 360° dans la durée, et l’intervention en formation calculée à la journée ou par cohorte.',
  },
  {
    id: 'faq-methode',
    question: 'Comment se déroule le démarrage d’une mission ?',
    answer:
      'Nous commençons par un échange de diagnostic pour cerner vos objectifs, vos publics et vos priorités. Sous 48 à 72 heures, je vous transmets une proposition claire précisant la méthode, les livrables, le calendrier et le budget. Une fois validée, nous avançons par étapes avec des points de suivi réguliers.',
  },
  {
    id: 'faq-zone',
    question: 'Travaillez-vous uniquement à Cotonou ou aussi à l’international ?',
    answer:
      'Basé à Cotonou au Bénin, j’accompagne des entreprises, écoles, ONG et programmes aussi bien sur le terrain au Bénin et en Afrique de l’Ouest qu’à distance pour des équipes en Europe et à l’international, en français comme en anglais.',
  },
  {
    id: 'faq-plaidoyer',
    question: 'Comment abordez-vous une campagne de plaidoyer ?',
    answer:
      'Je pars toujours du terrain et de l’objectif concret à atteindre, qu’il s’agisse de sensibiliser le grand public, fédérer des partenaires ou soutenir l’adoption d’une loi utile. Nous structurons l’argumentaire, les récits humains, les visuels et le plan de diffusion auprès des bons relais.',
  },
  {
    id: 'faq-formation',
    question: 'Vos formations sont-elles adaptées au niveau de nos équipes ?',
    answer:
      'Oui. Avant chaque atelier ou parcours, j’évalue les acquis et les outils déjà utilisés par vos collaborateurs. Les séances privilégient la pratique sur vos propres projets afin que chaque participant reparte avec des méthodes concrètes et applicables dès le lendemain.',
  },
  {
    id: 'faq-delais',
    question: 'Quels sont vos délais de réponse et de disponibilité ?',
    answer:
      'Je réponds aux demandes sous 24 à 48 heures ouvrées via le formulaire de la page Je consulte. Selon la charge en cours et l’ampleur du projet, un accompagnement peut démarrer sous quelques jours après validation de la proposition.',
  },
];

