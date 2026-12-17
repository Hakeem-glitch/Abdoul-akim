import {
  ABOUT_COPY,
  CAREER_ITEMS,
  CareerItem,
  CONTACT_LINKS,
  ContactLinkItem,
  FAQ_ITEMS,
  FAQItem,
  FILTERS,
  FilterOption,
  PROCESS_TRACKS,
  ProcessTrack,
  SKILL_CARDS,
  SkillCardItem,
  STATS,
  TESTIMONIALS,
  TestimonialItem,
} from './portfolioData';

export type Language = 'fr' | 'en';

export interface LocalizedTestimonial extends TestimonialItem {
  toggleToAlternateLabel?: string;
  toggleBackLabel?: string;
  alternateQuote?: string;
}

export interface UICopy {
  docTitleHome: string;
  docTitleContact: string;
  navAriaLabel: string;
  langSwitchAriaLabel: string;
  themeSwitchToLight: string;
  themeSwitchToDark: string;
  navItems: ReadonlyArray<{id: 'home' | 'projects' | 'skills' | 'about' | 'contact'; label: string}>;
  hero: {
    locationLine: string;
    roleLine: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    lead: string;
    ctaPrimary: string;
    proofAriaLabel: string;
    proofItems: ReadonlyArray<{value: string; label: string}>;
    whoLine: string;
  };
  projects: {
    headingPrefix: string;
    headingHighlight: string;
    filterAriaLabel: string;
    nextAriaLabel: string;
    openDossierSingle: string;
    openDossierPlural: (count: number) => string;
    openDossierEmpty: string;
  };
  testimonials: {
    headingPrefix: string;
    headingHighlight: string;
    nextAriaLabel: string;
    readMore: string;
    readLess: string;
  };
  skills: {
    headingHighlight: string;
  };
  why: {
    headingPrefix: string;
    headingHighlight: string;
    processHeadingPrefix: string;
    processHeadingHighlight: string;
    processLead: string;
  };
  about: {
    headingPrefix: string;
    headingHighlight: string;
    cvPdfHref: string;
    cvPdfFilename: string;
    cvDownloadLabel: string;
    printLabel: string;
  };
  faq: {
    headingPrefix: string;
    headingHighlight: string;
    lead: string;
  };
  homeContact: {
    headingPrefix: string;
    headingHighlight: string;
    lead: string;
  };
  footer: string;
  backToTopAriaLabel: string;
  backToTopTitle: string;
  modal: {
    closeDossierAria: string;
    deliverablesTitle: string;
    galleryTitle: (count: number) => string;
    zoomAriaPrefix: string;
    closePreviewAria: string;
  };
  share: {
    shareText: string;
    triggerLabel: string;
    regionAriaLabel: string;
    copyLabel: string;
    copiedLabel: string;
  };
  contactPage: {
    backToHome: string;
    roleTag: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    lead: string;
    successTitle: string;
    successBody: string;
    successSendAnother: string;
    websiteLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    subjectLabel: string;
    subjectOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    fallbackLinkLabel: string;
    submitIdle: string;
    submitLoading: string;
    errName: string;
    errEmail: string;
    errMessage: string;
    errGenericServer: string;
    errNetwork: string;
    asideTitle: string;
    asideBasedLabel: string;
    asideBasedValue: string;
    asideLangsLabel: string;
    asideLangsValue: string;
    asideAreasLabel: string;
    asideAreasValue: string;
    asideDirectChannels: string;
    asidePdfLabel: string;
    asidePdfDownload: string;
    asideQrTitle: string;
    asideQrModeGroupAria: string;
    asideQrModeVCard: string;
    asideQrModeLink: string;
    asideQrHintVCard: string;
    asideQrHintLink: string;
    asideQrAltVCard: string;
    asideQrAltLink: string;
    asideQrDownloadPng: string;
    asideQrDownloadVcf: string;
    asideQrCopyLink: string;
    asideQrCopied: string;
    mailBodyLabels: {
      name: string;
      email: string;
      organization: string;
      unspecifiedOrg: string;
    };
  };
}

export const UI_COPY: Record<Language, UICopy> = {
  fr: {
    docTitleHome: 'Portfolio · Abdoul Akim MAMA',
    docTitleContact: 'Je consulte · Abdoul Akim MAMA',
    navAriaLabel: 'Navigation principale',
    langSwitchAriaLabel: 'Changer de langue',
    themeSwitchToLight: 'Passer en mode clair',
    themeSwitchToDark: 'Passer en mode sombre',
    navItems: [
      {id: 'home', label: 'Accueil'},
      {id: 'projects', label: 'Parcours'},
      {id: 'skills', label: 'Compétences'},
      {id: 'about', label: 'À propos'},
      {id: 'contact', label: 'Je consulte'},
    ],
    hero: {
      locationLine: 'Cotonou, Bénin · FR / EN',
      roleLine: 'Responsable de communication 360° · Formateur · Plaidoyer',
      titlePrefix: 'Com ',
      titleHighlight: '360°',
      titleSuffix: ', Formation & Plaidoyer.',
      lead: 'Je bâtis la visibilité et l’influence des entreprises, écoles et organisations, entre stratégie 360°, campagnes de plaidoyer qui mobilisent et formation de vos équipes.',
      ctaPrimary: 'Voir mon parcours →',
      proofAriaLabel: 'Repères clés',
      proofItems: [
        {value: '8 ans', label: 'sur le terrain'},
        {value: '+20 %', label: 'd’engagement'},
        {value: '11+', label: 'structures accompagnées'},
      ],
      whoLine: 'COTONOU, BÉNIN',
    },
    projects: {
      headingPrefix: 'Mon ',
      headingHighlight: 'parcours',
      filterAriaLabel: 'Filtrer le parcours',
      nextAriaLabel: 'Suivant',
      openDossierSingle: 'Voir le dossier · 1 visuel ↗',
      openDossierPlural: (count) => `Voir le dossier · ${count} visuels ↗`,
      openDossierEmpty: 'Voir le dossier ↗',
    },
    testimonials: {
      headingPrefix: 'Témoignages ',
      headingHighlight: 'clients',
      nextAriaLabel: 'Témoignage suivant',
      readMore: 'Lire la suite',
      readLess: 'Réduire',
    },
    skills: {
      headingHighlight: 'Compétences',
    },
    why: {
      headingPrefix: 'Pourquoi ',
      headingHighlight: 'moi',
      processHeadingPrefix: 'Comment nous travaillons ',
      processHeadingHighlight: 'ensemble',
      processLead:
        'Deux approches directes : piloter votre communication ou faire monter vos équipes en autonomie.',
    },
    about: {
      headingPrefix: 'À ',
      headingHighlight: 'propos',
      cvPdfHref: `${import.meta.env.BASE_URL}CV-Plaquette-Abdoul-Akim-Mama-FR.pdf`,
      cvPdfFilename: 'CV-Plaquette-Abdoul-Akim-Mama-FR.pdf',
      cvDownloadLabel: 'Plaquette & CV (PDF)',
      printLabel: 'Version imprimable',
    },
    faq: {
      headingPrefix: 'Foire aux ',
      headingHighlight: 'questions',
      lead: 'Les réponses aux questions les plus fréquentes sur ma façon de travailler, les formats d’intervention et la tarification.',
    },
    homeContact: {
      headingPrefix: 'Me ',
      headingHighlight: 'contacter',
      lead: 'Une stratégie 360° à bâtir, une campagne de plaidoyer à lancer ou une équipe à former ? Échangeons directement.',
    },
    footer: '© 2026 Abdoul Akim MAMA',
    backToTopAriaLabel: 'Retour en haut de la page',
    backToTopTitle: 'Retour en haut',
    modal: {
      closeDossierAria: 'Fermer le dossier',
      deliverablesTitle: 'Livrables & champs d’action',
      galleryTitle: (count) => `Aperçus & réalisations (${count})`,
      zoomAriaPrefix: 'Agrandir',
      closePreviewAria: 'Fermer l’aperçu',
    },
    share: {
      shareText:
        'Découvrez le portfolio d’Abdoul Akim Mama, Communication 360°, Formation digitale et Plaidoyer.',
      triggerLabel: 'Partager ce profil',
      regionAriaLabel: 'Partager le portfolio',
      copyLabel: 'Copier le lien',
      copiedLabel: 'Lien copié ✓',
    },
    contactPage: {
      backToHome: 'Retour à l’accueil',
      roleTag: 'Contact direct · Réponse sous 24 à 48h',
      titlePrefix: 'Parlons de votre ',
      titleHighlight: 'projet',
      titleSuffix: '.',
      lead: 'Décrivez votre besoin en communication 360°, plaidoyer ou formation. Votre message est transmis directement sur ma boîte mail.',
      successTitle: 'Message envoyé',
      successBody:
        'Merci pour votre message. Il a bien été transmis à Abdoul Akim Mama, qui vous répondra dans les plus brefs délais.',
      successSendAnother: 'Envoyer un autre message',
      websiteLabel: 'Site web',
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Ex. Aminata Kora',
      emailLabel: 'Adresse e-mail *',
      emailPlaceholder: 'vous@organisation.org',
      orgLabel: 'Structure / Organisation',
      orgPlaceholder: 'Entreprise, école, ONG, institution…',
      subjectLabel: 'Objet de la demande *',
      subjectOptions: [
        'Stratégie de communication 360°',
        'Campagne de plaidoyer & mobilisation',
        'Formation & coaching d’équipe',
        'Visibilité web & contenus FR / EN',
        'Autre demande',
      ],
      messageLabel: 'Votre message *',
      messagePlaceholder: 'Contexte, objectifs, délais ou format souhaité…',
      fallbackLinkLabel: 'Ouvrir dans ma messagerie →',
      submitIdle: 'Envoyer le message',
      submitLoading: 'Envoi en cours…',
      errName: 'Merci d’indiquer votre nom complet.',
      errEmail: 'Merci de saisir une adresse e-mail valide.',
      errMessage: 'Votre message est trop court (minimum 10 caractères).',
      errGenericServer:
        'L’envoi automatique n’a pas pu aboutir pour le moment.',
      errNetwork:
        'Impossible de joindre le serveur d’envoi. Vous pouvez transmettre votre message directement via votre messagerie.',
      asideTitle: 'Repères',
      asideBasedLabel: 'Basé à',
      asideBasedValue: 'Cotonou, Bénin · Missions locales & internationales',
      asideLangsLabel: 'Langues de travail',
      asideLangsValue: 'Français & Anglais (FR / EN)',
      asideAreasLabel: 'Domaines d’intervention',
      asideAreasValue: 'Communication 360°, Plaidoyer, Formation d’équipes',
      asideDirectChannels: 'Canaux directs',
      asidePdfLabel: 'Documentation',
      asidePdfDownload: 'Télécharger le CV / Plaquette (PDF)',
      asideQrTitle: 'Partage rapide · Code QR',
      asideQrModeGroupAria: 'Type de code QR',
      asideQrModeVCard: 'Carte vCard',
      asideQrModeLink: 'Lien de contact',
      asideQrHintVCard:
        'Scannez pour enregistrer ma fiche contact (.vcf) dans votre téléphone.',
      asideQrHintLink: 'Scannez pour ouvrir ou partager cette page de contact.',
      asideQrAltVCard:
        'Code QR vCard pour enregistrer les coordonnées d’Abdoul Akim Mama',
      asideQrAltLink:
        'Code QR vers la page de contact d’Abdoul Akim Mama',
      asideQrDownloadPng: 'Télécharger QR',
      asideQrDownloadVcf: 'Fiche .vcf',
      asideQrCopyLink: 'Copier le lien',
      asideQrCopied: 'Lien copié ✓',
      mailBodyLabels: {
        name: 'Nom',
        email: 'E-mail',
        organization: 'Organisation',
        unspecifiedOrg: 'Non précisée',
      },
    },
  },
  en: {
    docTitleHome: 'Portfolio · Abdoul Akim MAMA',
    docTitleContact: 'Consult · Abdoul Akim MAMA',
    navAriaLabel: 'Main navigation',
    langSwitchAriaLabel: 'Switch language',
    themeSwitchToLight: 'Switch to light mode',
    themeSwitchToDark: 'Switch to dark mode',
    navItems: [
      {id: 'home', label: 'Home'},
      {id: 'projects', label: 'Track Record'},
      {id: 'skills', label: 'Expertise'},
      {id: 'about', label: 'About'},
      {id: 'contact', label: 'Consult'},
    ],
    hero: {
      locationLine: 'Cotonou, Benin · FR / EN',
      roleLine: '360° Communications Lead · Trainer · Advocacy',
      titlePrefix: '360° ',
      titleHighlight: 'Comms',
      titleSuffix: ', Training & Advocacy.',
      lead: 'I build visibility and influence for companies, schools, and organizations through 360° strategy, civic advocacy campaigns that mobilize, and practical team training.',
      ctaPrimary: 'View track record →',
      proofAriaLabel: 'Key highlights',
      proofItems: [
        {value: '8 yrs', label: 'in the field'},
        {value: '+20%', label: 'engagement lift'},
        {value: '11+', label: 'organizations supported'},
      ],
      whoLine: 'COTONOU, BENIN',
    },
    projects: {
      headingPrefix: 'Track ',
      headingHighlight: 'record',
      filterAriaLabel: 'Filter track record',
      nextAriaLabel: 'Next',
      openDossierSingle: 'Open dossier · 1 visual ↗',
      openDossierPlural: (count) => `Open dossier · ${count} visuals ↗`,
      openDossierEmpty: 'Open dossier ↗',
    },
    testimonials: {
      headingPrefix: 'Client ',
      headingHighlight: 'testimonials',
      nextAriaLabel: 'Next testimonial',
      readMore: 'Read more',
      readLess: 'Show less',
    },
    skills: {
      headingHighlight: 'Expertise',
    },
    why: {
      headingPrefix: 'Why ',
      headingHighlight: 'work with me',
      processHeadingPrefix: 'How we work ',
      processHeadingHighlight: 'together',
      processLead:
        'Two direct tracks: leading your communications end-to-end or training your teams for lasting autonomy.',
    },
    about: {
      headingPrefix: 'About ',
      headingHighlight: 'me',
      cvPdfHref: `${import.meta.env.BASE_URL}CV-Plaquette-Abdoul-Akim-Mama-EN.pdf`,
      cvPdfFilename: 'CV-Plaquette-Abdoul-Akim-Mama-EN.pdf',
      cvDownloadLabel: 'Brochure & CV (PDF)',
      printLabel: 'Printable view',
    },
    faq: {
      headingPrefix: 'Frequently asked ',
      headingHighlight: 'questions',
      lead: 'Clear answers about how we collaborate, engagement formats, and pricing.',
    },
    homeContact: {
      headingPrefix: 'Get in ',
      headingHighlight: 'touch',
      lead: 'Planning a 360° communications strategy, an advocacy campaign, or hands-on team training? Let’s connect directly.',
    },
    footer: '© 2026 Abdoul Akim MAMA',
    backToTopAriaLabel: 'Back to top',
    backToTopTitle: 'Back to top',
    modal: {
      closeDossierAria: 'Close dossier',
      deliverablesTitle: 'Deliverables & scope',
      galleryTitle: (count) => `Work samples & previews (${count})`,
      zoomAriaPrefix: 'Zoom',
      closePreviewAria: 'Close preview',
    },
    share: {
      shareText:
        'Explore Abdoul Akim Mama’s portfolio: 360° Communications, Digital Training & Advocacy.',
      triggerLabel: 'Share this profile',
      regionAriaLabel: 'Share portfolio',
      copyLabel: 'Copy link',
      copiedLabel: 'Link copied ✓',
    },
    contactPage: {
      backToHome: 'Back to portfolio',
      roleTag: 'Direct consultation · Reply within 24 to 48h',
      titlePrefix: 'Let’s discuss your ',
      titleHighlight: 'project',
      titleSuffix: '.',
      lead: 'Share your goals in 360° communications, advocacy, or team training. Your message goes straight to my inbox.',
      successTitle: 'Message sent',
      successBody:
        'Thank you for reaching out. Your message has been delivered to Abdoul Akim Mama, who will reply shortly.',
      successSendAnother: 'Send another message',
      websiteLabel: 'Website',
      nameLabel: 'Full name *',
      namePlaceholder: 'e.g. Aminata Kora',
      emailLabel: 'Email address *',
      emailPlaceholder: 'you@organization.org',
      orgLabel: 'Company / Organization',
      orgPlaceholder: 'Company, school, NGO, institution…',
      subjectLabel: 'Topic *',
      subjectOptions: [
        '360° Communications Strategy',
        'Advocacy & Mobilization Campaign',
        'Team Training & Coaching',
        'Web Visibility & Bilingual Content (FR / EN)',
        'Other inquiry',
      ],
      messageLabel: 'Your message *',
      messagePlaceholder: 'Context, objectives, timeline, or preferred format…',
      fallbackLinkLabel: 'Open in your email app →',
      submitIdle: 'Send message',
      submitLoading: 'Sending…',
      errName: 'Please enter your full name.',
      errEmail: 'Please enter a valid email address.',
      errMessage: 'Your message is too short (at least 10 characters).',
      errGenericServer: 'Automatic email delivery is currently unavailable.',
      errNetwork:
        'Unable to reach the mail server. You can send your message directly using your email app below.',
      asideTitle: 'Quick facts',
      asideBasedLabel: 'Based in',
      asideBasedValue: 'Cotonou, Benin · Local & international assignments',
      asideLangsLabel: 'Working languages',
      asideLangsValue: 'French & English (FR / EN)',
      asideAreasLabel: 'Core areas',
      asideAreasValue: '360° Communications, Advocacy, Team Training',
      asideDirectChannels: 'Direct channels',
      asidePdfLabel: 'Download',
      asidePdfDownload: 'Download CV & Brochure (PDF)',
      asideQrTitle: 'Quick share · QR Code',
      asideQrModeGroupAria: 'QR code mode',
      asideQrModeVCard: 'vCard',
      asideQrModeLink: 'Contact link',
      asideQrHintVCard:
        'Scan to save my contact card (.vcf) directly to your phone.',
      asideQrHintLink: 'Scan to open or share this contact page.',
      asideQrAltVCard:
        'vCard QR code to save Abdoul Akim Mama’s contact details',
      asideQrAltLink: 'QR code linking to Abdoul Akim Mama’s contact page',
      asideQrDownloadPng: 'Download QR',
      asideQrDownloadVcf: 'Save .vcf',
      asideQrCopyLink: 'Copy link',
      asideQrCopied: 'Link copied ✓',
      mailBodyLabels: {
        name: 'Name',
        email: 'Email',
        organization: 'Organization',
        unspecifiedOrg: 'Not specified',
      },
    },
  },
};

const ABOUT_COPY_EN: typeof ABOUT_COPY = {
  lead: 'From early verses scribbled in a notebook to 360° campaigns, the thread hasn’t changed: striking the right note and the rhythm that holds attention.',
  introParagraphs: [
    'From that early love of words and rhythm, I kept what matters most: knowing how to hold attention and make every message resonate. Naturally sociable and curious, I enjoy sharing a hearty plate of pounded yam as much as connecting with entrepreneurs, students, and public decision-makers. Those conversations continually sharpen my perspective and often spark lasting partnerships.',
    'For me, communication is also a tool for advancing public-interest causes and supporting people in need. In advocacy, I work alongside civic and institutional initiatives to move proposals forward, including supporting the passage of meaningful laws. On the ground, I also coordinate community solidarity drives for orphanages and vulnerable families:',
  ],
  solidarityItems: [
    'Everyday tools and equipment',
    'Clothing and school uniforms',
    'Food supplies and staples',
    'Family donations distributed directly',
  ],
  closingParagraphs: [
    'Today, from Cotonou to international teams, I help companies, schools, NGOs, and institutions build clear, credible 360° communications covering brand strategy, visuals, social media, press relations, advocacy campaigns, and hands-on team training.',
  ],
};

const SKILL_CARDS_EN: SkillCardItem[] = [
  {
    id: 'com-360',
    icon: 'compass',
    title: '360° Communications',
    description:
      'Brand positioning, annual communications roadmaps, and coordinated digital, field, and bilingual FR/EN web visibility.',
    tags: 'Strategy · Brand · Omnichannel',
  },
  {
    id: 'social-supports-presse',
    icon: 'pentool',
    title: 'Campaigns, Media & Assets',
    description:
      'Social media management, video reels, visual direction, brochures, email marketing, paid ads, and press relations.',
    tags: 'Social · Design · PR · Ads',
  },
  {
    id: 'plaidoyer',
    icon: 'globe',
    title: 'Advocacy Communications',
    description:
      'Public awareness campaigns, youth mobilization, and visibility for NGOs, civic coalitions, and development programs.',
    tags: 'Advocacy · Mobilization · NGOs',
  },
  {
    id: 'formation',
    icon: 'graduation',
    title: 'Training & Coaching',
    description:
      '100% hands-on workshops in digital marketing, everyday digital tools, social selling, and personal branding for lasting team autonomy.',
    tags: 'D-CLIC · Companies · Schools',
  },
];

const STATS_EN = [
  {
    value: '8 yrs',
    label: 'of field experience since 2018, from grassroots NGOs to higher-education networks',
  },
  {
    value: '+20%',
    label: 'average engagement lift across managed communities and digital campaigns',
  },
  {
    value: '360°',
    label: 'an integrated scope: strategy, content, press relations, social media, advocacy, and training',
  },
  {
    value: '11+',
    label: 'companies, schools, and programs supported across Benin, Togo, and international teams',
  },
  {
    value: '+35%',
    label: 'organic reach and search traffic growth achieved across web and editorial projects',
  },
  {
    value: 'FR / EN',
    label: 'speeches, campaigns, and communications assets delivered fluently in both languages',
  },
];

const PROCESS_TRACKS_EN: ProcessTrack[] = [
  {
    id: 'process-com',
    tag: 'Advisory · 360° Communications & Advocacy',
    title: 'Drive your campaigns and brand image',
    subtitle: '4 steps · From candid audit to field impact',
    steps: [
      {
        number: '01',
        title: 'Candid brand & presence audit',
        detail:
          'Honest review of your current channels (social, messaging, collateral, website) and deep listening to your target audiences.',
      },
      {
        number: '02',
        title: 'Direction & action roadmap',
        detail:
          'Clear positioning, key messages, right-sized channels (social, press, advocacy, web), and a realistic delivery calendar.',
      },
      {
        number: '03',
        title: 'Production & activation',
        detail:
          'Creation of visuals, videos, and bilingual copy (FR/EN), digital campaign launch, media outreach, and on-the-ground execution.',
      },
      {
        number: '04',
        title: 'Measurement & iteration',
        detail:
          'Ongoing tracking of reach, engagement, and audience feedback so we double down on what genuinely moves your goals.',
      },
    ],
  },
  {
    id: 'process-training',
    tag: 'Enablement · Training & Coaching',
    title: 'Build your teams’ autonomy',
    subtitle: '4 steps · From real needs to immediate practice',
    steps: [
      {
        number: '01',
        title: 'Baseline & blocker assessment',
        detail:
          'Listening to participants to pinpoint the exact day-to-day bottlenecks slowing down their work.',
      },
      {
        number: '02',
        title: 'Tailored curriculum',
        detail:
          'Focused modules built around your own organization’s real cases, complete with templates teams can reuse the very next day.',
      },
      {
        number: '03',
        title: '100% hands-on workshops',
        detail:
          'Direct execution in session: structuring an offer, launching a social or email campaign, and mastering essential digital tools.',
      },
      {
        number: '04',
        title: 'Follow-up & consolidation',
        detail:
          'Review of deliverables built during training plus a practical roadmap so new habits stick over time.',
      },
    ],
  },
];

const FILTERS_EN: {value: FilterOption; label: string}[] = [
  {value: '*', label: 'All'},
  {value: 'c', label: 'Communications & campaigns'},
  {value: 'f', label: 'Training & consulting'},
];

interface CareerTranslation {
  period: string;
  organization?: string;
  role: string;
  description: string;
  anecdote: string;
  deliverables: string[];
  linkLabel?: string;
  visuals: Record<string, {caption: string; kind: string}>;
}

const CAREER_TRANSLATIONS_EN: Record<string, CareerTranslation> = {
  'marvins-group': {
    period: 'June 2026 – Present',
    role: 'Head of Communications',
    description:
      'Omnichannel strategy, press relations, and brand positioning for a partner network of higher-education schools.',
    anecdote:
      'Leading communications for multiple schools under one group comes with a trap: making every campus sound identical. My daily focus is keeping a unified strategic direction while giving each school its own authentic voice with students, families, and the press.',
    deliverables: [
      'Editorial guidelines and visual identity tailored to each campus',
      'Press relations, media kits, and institutional speaking engagements',
      'Digital brand awareness and student enrollment campaigns',
    ],
    linkLabel: 'Full Brochure (PDF) ↗',
    visuals: {
      'marvin-benin-move-saw': {
        caption:
          'MARVIN’S Benin Move campaign in Parakou, art direction rooted in local cultural identity',
        kind: 'Campaign visual',
      },
      'marvin-benin-move-parakou': {
        caption:
          'MARVIN’S Benin Move event poster, studying abroad pathways & QR registration',
        kind: 'Event poster',
      },
      'marvin-plaquette-vision': {
        caption:
          'Institutional brochure, positioning, international student mobility & Confort Urbain',
        kind: 'Presentation brochure',
      },
      'marvin-plaquette-partenaires': {
        caption:
          'Institutional brochure, partner school ecosystem (OMNES, Galileo, FIGS, AD, EM Strasbourg)',
        kind: 'Presentation brochure',
      },
    },
  },
  'etapes-consulting': {
    period: 'Feb 2026 – June 2026',
    role: 'Digital Transformation Trainer & Consultant',
    description:
      'Online presence audits, visibility strategy, educational video reels, and executive personal branding.',
    anecdote:
      'Before launching any campaign, I show leadership what a prospect sees of their business in three clicks. That single realization is usually enough to align the whole team around real priorities.',
    deliverables: [
      'Online presence audits and prioritized action roadmaps',
      'Executive personal branding workshops for founders and consultants',
      'Internal team upskilling on essential digital tools',
    ],
    visuals: {
      'etapes-consulting-reels': {
        caption:
          'Production of educational video reels for Étapes Consulting (AI, funding, quality standards, and client stories)',
        kind: 'Strategy & video reels',
      },
    },
  },
  'orange-travel': {
    period: 'Jan 2026 – Mar 2026',
    role: 'FR/EN Content Writer (Freelance)',
    description:
      'Bilingual SEO copywriting and acquisition-focused web pages built for international travel audiences.',
    anecdote:
      'To convince international travelers to activate an eSIM before takeoff, each page has to answer practical questions in seconds while ranking for high-intent search queries in both French and English.',
    deliverables: [
      'Bilingual FR/EN SEO content tailored to high-intent search queries',
      'Creation and structuring of acquisition-oriented eSIM landing pages',
      'Editorial localization for international travel markets',
    ],
    visuals: {
      'orange-travel-site': {
        caption:
          'Orange Travel, bilingual FR/EN SEO content and eSIM acquisition web pages for international travelers',
        kind: 'SEO content & web pages',
      },
    },
  },
  emn: {
    period: 'Jan 2026 – Mar 2026',
    organization: 'École des Métiers du Numérique',
    role: 'Digital Marketing Instructor',
    description:
      'Hands-on training in digital strategy, email marketing, and paid online advertising (OIF D-CLIC program).',
    anecdote:
      'At D-CLIC, reciting textbook definitions is never the goal. Within weeks, every learner builds a real campaign, writes an email that drives action, and defends their numbers before a demanding jury.',
    deliverables: [
      'Practical courses in digital strategy, email marketing, and online ads',
      'Weekly real-world case studies and live pitch simulations',
      'Cohort mentoring toward career readiness and autonomy',
    ],
    visuals: {
      'emn-formations-cohortes': {
        caption:
          'École des Métiers du Numérique, training campaigns, field workshops, and D-CLIC / FORCE-N cohorts',
        kind: 'Training & mentoring',
      },
    },
  },
  'waxangari-labs': {
    period: 'Oct 2023 – Nov 2025',
    role: 'Communications Officer',
    description:
      'Digital awareness campaigns, youth mobilization, and social-impact storytelling from the field.',
    anecdote:
      'To engage young people around innovation or civic participation, stiff institutional language shuts every door. We focused on short formats, relatable local faces, and campaigns that spark real conversations online and in neighborhoods.',
    deliverables: [
      'Digital awareness campaigns and active community management',
      'Visual campaign design and grassroots storytelling',
      'Program visibility coordination for youth initiatives',
    ],
    visuals: {
      'waxangari-social-grid': {
        caption:
          'Showcase of Waxangari Labs digital campaigns (Vendredi de l’Entrepreneur, Vacances+ Métier, open calls, and highlights)',
        kind: 'Campaigns & visual direction',
      },
    },
  },
  'gdg-parakou': {
    period: 'Aug 2023 – Dec 2024',
    role: 'Google Community Events Communications',
    description:
      'Communications plans, press relations, and community mobilization for Google I/O Extended and DevFest.',
    anecdote:
      'Filling a venue with developers, students, and ecosystem leaders in Parakou never happens overnight. It is a marathon combining speaker spotlights, media follow-ups, partner decks, and live event coverage.',
    deliverables: [
      'End-to-end communications plan for Google I/O Extended and DevFest Parakou',
      'Local press relations, live coverage, and sponsorship decks',
      'Tech community mobilization before, during, and after each edition',
    ],
    visuals: {
      'gdg-devfest-2024-stage': {
        caption:
          'DevFest Parakou 2024, stage hosting and community engagement',
        kind: 'DevFest Parakou 2024',
      },
      'gdg-devfest-2023-team': {
        caption:
          'DevFest Parakou 2023, organizing team and mobilized volunteers',
        kind: 'DevFest Parakou 2023',
      },
      'gdg-devfest-2023-lead': {
        caption:
          'GDG Parakou, coordination and communications for the DevFest 2023 edition',
        kind: 'GDG Parakou Team',
      },
    },
  },
  'hotel-2-fevrier': {
    period: 'Dec 2025 – Feb 2026',
    organization: 'Hôtel 2 Février, Lomé',
    role: 'SEO & Editorial Consultant',
    description:
      'Editorial audit and search visibility optimization for Lomé’s flagship 5-star hotel.',
    anecdote:
      'Hôtel 2 Février is a landmark known by everyone in Lomé, yet its offline prestige was not yet fully reflected in search results. My mission aligned copy quality and site structure with what international business travelers actually search for.',
    deliverables: [
      'Comprehensive technical and semantic SEO website audit',
      'SEO rewriting and restructuring for accommodation and conference pages',
      'Internal linking roadmap and bilingual FR/EN editorial priorities',
    ],
    linkLabel: 'Official Website ↗',
    visuals: {
      'hotel-2-fevrier-site': {
        caption:
          'Official website of Hôtel 2 Février, Lomé, SEO optimization and bilingual FR/EN editorial structure',
        kind: 'SEO audit & content',
      },
    },
  },
  mexc: {
    period: 'Sep 2025 – Jan 2026',
    role: 'SEO Copywriter',
    description:
      'Accessible, strategic French copywriting on blockchain, trading, and digital asset markets.',
    anecdote:
      'In digital finance, it is easy to bury readers in acronyms. My role was to make technical mechanisms clear and trustworthy on first read while ranking competitively on high-intent keywords.',
    deliverables: [
      'Educational guides and SEO pillar pages on blockchain and crypto trading',
      'Search-intent copywriting focused on reader retention and clarity',
      'Accurate localization aligned with global platform editorial standards',
    ],
    linkLabel: 'MEXC Blog ↗',
    visuals: {
      'mexc-blog-editorial': {
        caption:
          'MEXC Blog, SEO copywriting, educational guides, and blockchain market insights',
        kind: 'SEO copywriting & content',
      },
    },
  },
  'cq-corporate-fashion': {
    period: 'Sep 2023 – Feb 2024',
    role: 'Content & Website Manager',
    description:
      'Full website overhaul, management of a three-person team, and editorial positioning.',
    anecdote:
      'Rebuilding a corporate website from top to bottom while leading a three-person team forces quick discipline: clear information architecture, structured service pages, and weekly traffic reviews to refine conversion fast.',
    deliverables: [
      'Complete website architecture and copy overhaul',
      'Editorial coordination for a three-person content team',
      'SEO tracking dashboard and strategic page optimization',
    ],
    linkLabel: 'SEO Wireframe (PDF) ↗',
    visuals: {
      'cq-website-redesign': {
        caption:
          'Chiquet / CQ Corporate Fashion website redesign, homepage and brand positioning',
        kind: 'Website redesign',
      },
      'cq-science-wireframe': {
        caption:
          'Science page, English editorial copy, H1/H2 hierarchy, banners, and conversion CTAs',
        kind: 'SEO editorial wireframe',
      },
    },
  },
  ariziki: {
    period: '2023 – 2024',
    role: 'Digital Marketing Trainer',
    description:
      'Coaching entrepreneurs to clarify their commercial offer and turn online visibility into sales.',
    anecdote:
      'When coaching founders who run every part of their business themselves, abstract theory gets dropped immediately. Each participant left with a plain-spoken offer, clean visuals, and a repeatable method to convert conversations into revenue.',
    deliverables: [
      'Practical workshops on positioning, social content, and digital sales',
      'Rewriting commercial offers tailored to local buying channels',
      'One-on-one coaching for small business founders and project leads',
    ],
    visuals: {
      'ariziki-workshop-1': {
        caption:
          'Hands-on digital marketing and commercial offer workshop with entrepreneurs',
        kind: 'Training session',
      },
    },
  },
  'acma-3': {
    period: '2023 – 2024',
    role: 'Digital Tools Field Trainer',
    description:
      'Practical field training for young agri-entrepreneurs on digital tools and direct commercialization.',
    anecdote:
      'Out in the field with ACMA 3, learning happens through immediate utility: photographing harvests cleanly on a smartphone, stating volumes clearly, and using messaging tools to negotiate directly with new buyers.',
    deliverables: [
      'Practical onboarding to digital tools for cooperatives and young producers',
      'Smartphone product photography and clear commercial sheet workshops',
      'Simple digital prospecting and customer follow-up routines',
    ],
    visuals: {
      'acma3-field-1': {
        caption:
          'Field workshop on digital tools and market access for young agri-entrepreneurs',
        kind: 'ACMA 3 field workshop',
      },
    },
  },
};

const TESTIMONIAL_EN_OVERRIDES: Record<
  string,
  {
    source: string;
    dateAndContext: string;
    role: string;
    englishQuote: string;
  }
> = {
  'linkedin-thomas-noll': {
    source: 'LinkedIn Recommendation',
    dateAndContext: 'March 2026 · Client (Hôtel 2 Février)',
    role: 'Founder TN Hotels · Hospitality Executive & Leadership Advisor',
    englishQuote:
      'I had the pleasure of working with Abdoul Akim on a series of SEO improvements for the Hotel 2 Février website, and his contribution has been exceptional. He brings a rare combination of technical expertise, strategic thinking, and the ability to deliver fast, measurable results.',
  },
  'linkedin-gloria-worou': {
    source: 'LinkedIn Recommendation',
    dateAndContext: 'Dec 2025 · Client (Communications & LinkedIn)',
    role: 'Consultant, Nutritionist & Agri-Food Technologist',
    englishQuote:
      'I recommend Abdoul Akim for his expertise in digital communications, especially LinkedIn profile optimization. His guidance helped me clarify my positioning, grow my visibility, and make my profile far more cohesive and impactful. Professional, attentive, and results-driven, Akim is a genuine asset for anyone looking to unlock the full value of LinkedIn.',
  },
  'linkedin-zoulkifirou-barizi': {
    source: 'LinkedIn Recommendation',
    dateAndContext: 'March 2026 · D-CLIC Project Lead (EMN)',
    role: 'Digital Services Administrator · D-CLIC Project Lead (École des Métiers du Numérique)',
    englishQuote:
      'During the rollout of the D-CLIC program at École des Métiers du Numérique, Abdoul Akim stood out for his instructional rigor and practical command of digital marketing. He makes digital strategy, email marketing, and online advertising truly accessible while keeping learners grounded in real-world fieldwork. A reliable, dedicated, results-oriented trainer any project team can count on.',
  },
  'linkedin-kirill-stepanenko': {
    source: 'LinkedIn Recommendation',
    dateAndContext: 'Oct 2025 · Client (MEXC)',
    role: 'Marketing Manager · MEXC',
    englishQuote:
      'I had the pleasure of working with Abdoul as a French freelance copywriter for MEXC, and I can confidently say they’ve been an invaluable part of our content and localization efforts. Abdoul consistently delivered high-quality, SEO-optimized French content that captured the tone, clarity, and professionalism we needed for our audience. Their ability to adapt complex crypto and financial topics into engaging, natural French copy truly elevated our brand’s local presence. What impressed me most was their responsiveness, reliability, and eye for detail, they not only met deadlines but often improved our source material with thoughtful suggestions. I highly recommend Abdoul for any team looking for a skilled, reliable, and insightful French copywriter who understands both marketing and the crypto ecosystem.',
  },
  'linkedin-damien-akinocho': {
    source: 'LinkedIn Recommendation',
    dateAndContext: 'June 2025 · SEO Mentor',
    role: 'Product & Software SEO Copywriter · SEO Strategy & Editorial Architecture',
    englishQuote:
      'Akim’s talent and professionalism throughout every project I supervised were what impressed me most. He is an outstanding editorial advisor who knows his craft thoroughly and understands how to create tangible value and real organic growth for tourism organizations.',
  },
  'linkedin-volodymyr-klapa': {
    source: 'LinkedIn Recommendation',
    dateAndContext: 'Sep 2025 · Direct Manager',
    role: 'Editor & Editorial Manager',
    englishQuote:
      'Mr. Akim is the person that boasts meticulous attention to detail. His proactive attitude and eagerness to undertake responsibility nourished us fruitful and healthy cooperation. Mr. Akim left no task undone, and no editorial request unsatisfied. Therefore, I could wholeheartedly recommend Mr. Akim as an adaptive specialist. With this person, projects are definitely going to be finished in a well-round shape.',
  },
};

const FAQ_ITEMS_EN: FAQItem[] = [
  {
    id: 'faq-tarifs',
    question: 'How do your pricing and engagement models work?',
    answer:
      'Every collaboration starts with a tailored quote following an initial scoping call. I offer three clear formats: single-scope assignments (audit, strategy, campaign, or visual kit), monthly retainers for ongoing 360° communications management, and training engagements priced per day or per cohort.',
  },
  {
    id: 'faq-methode',
    question: 'How does a typical project kick off?',
    answer:
      'We begin with a diagnostic call to align on your goals, audiences, and priorities. Within 48 to 72 hours, I send a clear proposal outlining the methodology, deliverables, timeline, and budget. Once approved, we execute in structured milestones with regular check-ins.',
  },
  {
    id: 'faq-zone',
    question: 'Do you work only in Cotonou or also internationally?',
    answer:
      'Based in Cotonou, Benin, I support businesses, schools, NGOs, and development programs both on-site across Benin and West Africa and remotely with teams in Europe and worldwide, in both French and English.',
  },
  {
    id: 'faq-plaidoyer',
    question: 'How do you approach an advocacy campaign?',
    answer:
      'I always start from field realities and the concrete change we want to achieve, whether raising public awareness, uniting partner coalitions, or backing public-interest legislation. Together we build the case, human stories, visual assets, and targeted outreach plan.',
  },
  {
    id: 'faq-formation',
    question: 'Are your training sessions adapted to our team’s current skill level?',
    answer:
      'Yes. Before any workshop or program, I assess participants’ existing skills and the tools your organization already uses. Sessions focus on hands-on practice with your own real projects so every participant leaves with methods they can apply the very next day.',
  },
  {
    id: 'faq-delais',
    question: 'What are your typical response times and availability?',
    answer:
      'I reply to all inquiries within 24 to 48 business hours via the Consult page form. Depending on current workload and project scope, an assignment can usually start within a few days of proposal sign-off.',
  },
];

export function getLocalizedAbout(lang: Language) {
  return lang === 'en' ? ABOUT_COPY_EN : ABOUT_COPY;
}

export function getLocalizedSkillCards(lang: Language): SkillCardItem[] {
  return lang === 'en' ? SKILL_CARDS_EN : SKILL_CARDS;
}

export function getLocalizedStats(lang: Language) {
  return lang === 'en' ? STATS_EN : STATS;
}

export function getLocalizedProcessTracks(lang: Language): ProcessTrack[] {
  return lang === 'en' ? PROCESS_TRACKS_EN : PROCESS_TRACKS;
}

export function getLocalizedFilters(lang: Language) {
  return lang === 'en' ? FILTERS_EN : FILTERS;
}

export function getLocalizedFaqItems(lang: Language): FAQItem[] {
  return lang === 'en' ? FAQ_ITEMS_EN : FAQ_ITEMS;
}

export function getLocalizedContactLinks(lang: Language): ContactLinkItem[] {
  if (lang === 'fr') return CONTACT_LINKS;
  const labelMap: Record<string, {label: string; value?: string}> = {
    'E-mail': {label: 'Email'},
    'Téléphone': {label: 'Phone'},
    LinkedIn: {label: 'LinkedIn'},
    Localisation: {label: 'Location', value: 'Cotonou, Setovi (Benin)'},
  };
  return CONTACT_LINKS.map((item) => {
    const mapped = labelMap[item.label];
    return mapped
      ? {
          ...item,
          label: mapped.label,
          value: mapped.value ?? item.value,
        }
      : item;
  });
}

export function getLocalizedCareerItems(lang: Language): CareerItem[] {
  if (lang === 'fr') return CAREER_ITEMS;
  return CAREER_ITEMS.map((item) => {
    const tr = CAREER_TRANSLATIONS_EN[item.id];
    if (!tr) return item;
    return {
      ...item,
      period: tr.period,
      organization: tr.organization ?? item.organization,
      role: tr.role,
      description: tr.description,
      anecdote: tr.anecdote,
      deliverables: tr.deliverables,
      link: item.link
        ? {
            ...item.link,
            label: tr.linkLabel ?? item.link.label,
          }
        : undefined,
      visuals: item.visuals.map((v) => {
        const vTr = tr.visuals[v.id];
        return vTr ? {...v, caption: vTr.caption, kind: vTr.kind} : v;
      }),
    };
  });
}

export function getLocalizedTestimonials(
  lang: Language,
): LocalizedTestimonial[] {
  if (lang === 'fr') {
    return TESTIMONIALS.map((item) => ({
      ...item,
      alternateQuote: item.quoteFr,
      toggleToAlternateLabel: item.quoteFr ? 'Traduire en français' : undefined,
      toggleBackLabel: item.quoteFr ? 'Original (EN)' : undefined,
    }));
  }

  return TESTIMONIALS.map((item) => {
    const tr = TESTIMONIAL_EN_OVERRIDES[item.id];
    if (!tr) return item;
    const isOriginallyEnglish = Boolean(item.quoteFr);
    if (isOriginallyEnglish) {
      return {
        ...item,
        source: tr.source,
        dateAndContext: tr.dateAndContext,
        role: tr.role,
      };
    }
    return {
      ...item,
      source: tr.source,
      dateAndContext: tr.dateAndContext,
      role: tr.role,
      quote: tr.englishQuote,
      alternateQuote: item.quote,
      toggleToAlternateLabel: 'Original (FR)',
      toggleBackLabel: 'English translation',
    };
  });
}
