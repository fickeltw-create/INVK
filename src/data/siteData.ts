import {
  CaseStudy,
  InsightArticle,
  Lang,
  NavLabels,
  ServiceDetailContent,
  ServiceSlug,
  TeamMember,
} from '../types';

/**
 * Generated visual assets (exact paths returned by generate_image).
 */
const BASE_URL = import.meta.env.BASE_URL;

export const IMAGES = {
  moduraHouse: `${BASE_URL}src/assets/images/modura_modular_house_1797769983986.jpg`,
  transportHub: `${BASE_URL}src/assets/images/transport_logistics_advisory_1797769983806.jpg`,
  itWorkspace: `${BASE_URL}src/assets/images/it_strategy_workspace_1797769982962.jpg`,
  brusselsOffice: `${BASE_URL}src/assets/images/brussels_advisory_office_1797769985580.jpg`,
  teamPortrait: `${BASE_URL}src/assets/images/team_consultant_portrait_1797769985116.jpg`,
} as const;

/**
 * VERIFIED REAL COMPANY DATA (DO NOT ALTER WITHOUT CLIENT CONFIRMATION)
 * - Name: Innovatek SRL (client occasionally writes "Innovatech" — confirm exact commercial spelling)
 * - HQ: Avenue des Croix du Feu 221C, 1020 Bruxelles, Belgique
 * - Enterprise / VAT: BE 1011.350.803
 * - Founded: 09-07-2024
 * - Registered activity: intermédiaire du commerce de gros non spécialisé
 * - Construction branch: Modura (https://modura.be) — modular steel-frame houses
 *
 * NOTE ON PLACEHOLDERS:
 * - Phone and email below are illustrative Belgian placeholders to be replaced with the client's final coordinates.
 * - Specific service offers, case study illustrations, team slots, and insight articles are examples marked for client validation.
 */
export const COMPANY = {
  legalName: 'Innovatek SRL',
  altSpellingNote: 'Innovatech',
  street: 'Avenue des Croix du Feu 221C',
  postalCity: '1020 Bruxelles',
  country: {
    fr: 'Belgique',
    nl: 'België',
    en: 'Belgium',
  },
  fullAddress: 'Avenue des Croix du Feu 221C, 1020 Bruxelles, Belgique',
  vat: 'BE 1011.350.803',
  foundedDate: '09-07-2024',
  registeredActivity: {
    fr: 'Intermédiaire du commerce de gros non spécialisé',
    nl: 'Handelsbemiddelaar in niet-gespecialiseerde groothandel',
    en: 'Non-specialized wholesale trade intermediary',
  },
  // Placeholders to confirm with the client
  emailPlaceholder: 'contact@innovatek.be',
  phonePlaceholder: '+32 2 000 00 00',
  moduraUrl: 'https://modura.be',
} as const;

export interface SiteLocaleContent {
  lang: Lang;
  nav: NavLabels;
  hero: {
    line1: string;
    line2: string;
    subtitle: string;
    emailPlaceholder: string;
    cta: string;
    emailSuccess: string;
    emailError: string;
    metaNote: string;
  };
  problems: {
    kicker: string;
    title: string;
    items: { number: string; sector: string; title: string; description: string }[];
  };
  servicesSection: {
    titleMuted: string;
    titleAccent: string;
    subtitle: string;
    bandTitle: string;
    bandSubtitle: string;
    bandCta: string;
    exploreLabel: string;
  };
  approach: {
    titleLine1: string;
    titleLine2: string;
    body: string;
    steps: { number: string; title: string; detail: string }[];
    cta: string;
  };
  referencesSection: {
    titleOutline: string;
    titleSolid: string;
    subtitle: string;
    seeAll: string;
    quotes: {
      quote: string;
      author: string;
      role: string;
      sector: string;
    }[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: { id: string; question: string; answer: string }[];
  };
  contactSection: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      serviceLabel: string;
      serviceOptions: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      consent: string;
      submit: string;
      successTitle: string;
      successBody: string;
      reset: string;
      errorRequired: string;
      errorEmail: string;
    };
    details: {
      addressLabel: string;
      phoneLabel: string;
      emailLabel: string;
      vatLabel: string;
      hoursLabel: string;
      hoursValue: string;
      moduraLabel: string;
      moduraValue: string;
    };
  };
  moduraBanner: {
    kicker: string;
    title: string;
    description: string;
    cta: string;
    features: string[];
  };
  services: ServiceDetailContent[];
  servicesOverview: {
    title: string;
    subtitle: string;
    offersNote: string;
    exampleOfferTag: string;
    deliverableLabel: string;
    backToAll: string;
    benefitsHeading: string;
    offersHeading: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyParagraphs: string[];
    facts: { label: string; value: string }[];
    missionTitle: string;
    missionText: string;
    values: { number: string; title: string; description: string }[];
    teamTitle: string;
    teamSubtitle: string;
    teamNote: string;
    team: TeamMember[];
    methodTitle: string;
    methodSubtitle: string;
    methodSteps: { number: string; title: string; description: string; output: string }[];
  };
  casesPage: {
    title: string;
    subtitle: string;
    note: string;
    filterAll: string;
    challengeLabel: string;
    solutionLabel: string;
    resultLabel: string;
    items: CaseStudy[];
  };
  insightsPage: {
    title: string;
    subtitle: string;
    readMore: string;
    close: string;
    items: InsightArticle[];
  };
  contactPage: {
    title: string;
    subtitle: string;
    mapTitle: string;
    mapDirections: string;
    legalSummaryTitle: string;
    legalLink: string;
  };
  legalPages: {
    legalTitle: string;
    privacyTitle: string;
    cookiesTitle: string;
    updatedLabel: string;
    tabs: { legal: string; privacy: string; cookies: string };
    legalBlocks: { heading: string; content: string[] }[];
    privacyBlocks: { heading: string; content: string[] }[];
    cookieIntro: string;
    cookieEssentialTitle: string;
    cookieEssentialDesc: string;
    cookieAlwaysOn: string;
    cookiePrefTitle: string;
    cookiePrefDesc: string;
    cookieAnalyticsTitle: string;
    cookieAnalyticsDesc: string;
    cookieSave: string;
    cookieSaved: string;
  };
  scene3d: {
    all: string;
    transport: string;
    it: string;
    realEstate: string;
    ship: string;
    truck: string;
    plane: string;
    cycleHint: string;
  };
  footer: {
    tagline: string;
    servicesHeading: string;
    companyHeading: string;
    legalHeading: string;
    contactHeading: string;
    legalLink: string;
    privacyLink: string;
    cookiesLink: string;
    moduraLink: string;
    rights: string;
    languageLabel: string;
  };
}

export const SITE_CONTENT: Record<Lang, SiteLocaleContent> = {
  fr: {
    lang: 'fr',
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      cases: 'Références',
      insights: 'Actualités',
      modura: 'Modura',
      contact: 'Contact',
    },
    hero: {
      line1: 'Clarté stratégique',
      line2: 'pour trois métiers clés.',
      subtitle:
        'Innovatek SRL conseille les entreprises belges en transport, informatique (IT) et immobilier — de l’analyse initiale au pilotage durable sur le terrain.',
      emailPlaceholder: 'Votre adresse e-mail professionnelle',
      cta: 'Être recontacté',
      emailSuccess:
        'Merci. Votre adresse a bien été transmise au formulaire de contact ci-dessous.',
      emailError: 'Veuillez saisir une adresse e-mail valide.',
      metaNote: 'Bruxelles · BE 1011.350.803 · Conseil & Modura',
    },
    problems: {
      kicker: 'Diagnostic initial',
      title: 'Rencontrez-vous ces difficultés ?',
      items: [
        {
          number: '01',
          sector: 'Transport & Logistique',
          title: 'Coûts de flotte et tournées difficiles à maîtriser',
          description:
            'Trajets à vide, hausse des coûts d’exploitation et exigences réglementaires belges et européennes qui alourdissent la gestion quotidienne.',
        },
        {
          number: '02',
          sector: 'Informatique (IT)',
          title: 'Outils dispersés et risques opérationnels',
          description:
            'Logiciels mal intégrés, processus encore manuels, incertitudes face au choix de prestataires et vigilance accrue en cybersécurité.',
        },
        {
          number: '03',
          sector: 'Immobilier',
          title: 'Projets complexes sans vision consolidée',
          description:
            'Décisions d’investissement, évaluation de biens et coordination de chantiers qui demandent un cadrage rigoureux des délais et des budgets.',
        },
      ],
    },
    servicesSection: {
      titleMuted: 'CE QUE NOUS POUVONS ',
      titleAccent: 'FAIRE POUR VOUS',
      subtitle:
        'Trois pôles de conseil complémentaires à Bruxelles, appuyés par notre branche construction modulaire Modura.',
      bandTitle: 'Besoin d’un projet de construction modulaire ?',
      bandSubtitle:
        'Découvrez Modura, la branche construction d’Innovatek dédiée aux maisons modulaires à ossature acier en Belgique.',
      bandCta: 'Visiter modura.be',
      exploreLabel: 'Découvrir le pôle',
    },
    approach: {
      titleLine1: 'NOTRE',
      titleLine2: 'APPROCHE',
      body:
        'Chaque mission débute par une analyse factuelle de votre situation, suivie de recommandations actionnables, de la mise en œuvre opérationnelle et d’un suivi mesuré dans la durée. Une interlocution directe, ancrée dans la réalité économique belge.',
      steps: [
        {
          number: '01',
          title: 'Première analyse',
          detail: 'État des lieux chiffré et identification des priorités immédiates.',
        },
        {
          number: '02',
          title: 'Feuille de route',
          detail: 'Scénarios concrets, budget estimatif et calendrier réaliste.',
        },
        {
          number: '03',
          title: 'Mise en œuvre',
          detail: 'Coordination des équipes, fournisseurs et prestataires techniques.',
        },
        {
          number: '04',
          title: 'Suivi continu',
          detail: 'Indicateurs simples, revues régulières et ajustements pragmatiques.',
        },
      ],
      cta: 'Découvrir notre méthode',
    },
    referencesSection: {
      titleOutline: 'NOS ',
      titleSolid: 'RÉFÉRENCES',
      subtitle:
        'Exemples illustratifs d’accompagnements types dans le transport, l’IT et l’immobilier — retours clients définitifs à intégrer avec Innovatek SRL.',
      seeAll: 'Toutes les études de cas',
      quotes: [
        {
          quote:
            'Une lecture claire de nos flux logistiques et des recommandations immédiatement applicables sans perturber nos livraisons quotidiennes.',
          author: 'Direction Logistique',
          role: 'Transporteur régional · Brabant (exemple)',
          sector: 'Transport',
        },
        {
          quote:
            'L’audit informatique a permis d’écarter des renouvellements superflus et de sécuriser notre choix de logiciel métier en quelques semaines.',
          author: 'Direction Générale',
          role: 'PME de services · Bruxelles (exemple)',
          sector: 'IT',
        },
        {
          quote:
            'Un cadrage financier et technique rigoureux avant acquisition, complété par une excellente maîtrise des alternatives modulaires avec Modura.',
          author: 'Investisseur privé',
          role: 'Portefeuille immobilier · Belgique (exemple)',
          sector: 'Immobilier',
        },
        {
          quote:
            'Un interlocuteur pragmatique capable de relier nos contraintes terrain, nos enjeux IT et le pilotage global de notre site.',
          author: 'Responsable Opérations',
          role: 'Distribution B2B · Wallonie (exemple)',
          sector: 'Transport & IT',
        },
      ],
    },
    faq: {
      title: 'Questions fréquentes',
      subtitle: 'Les réponses essentielles avant d’initier un premier échange avec Innovatek SRL.',
      items: [
        {
          id: 'faq-1',
          question: 'Dans quels secteurs Innovatek SRL intervient-elle ?',
          answer:
            'Nous structurons notre activité de conseil autour de trois pôles : transport et logistique, informatique (IT) et immobilier. Pour les projets de construction modulaire à ossature acier, nous orientons nos clients vers notre branche dédiée Modura (modura.be).',
        },
        {
          id: 'faq-2',
          question: 'Où êtes-vous situés et quelle est votre zone d’intervention ?',
          answer:
            'Notre siège social est situé Avenue des Croix du Feu 221C, 1020 Bruxelles, Belgique. Nous accompagnons principalement les entreprises et porteurs de projets en Région bruxelloise, en Wallonie et en Flandre.',
        },
        {
          id: 'faq-3',
          question: 'Quel est le lien entre Innovatek SRL et Modura ?',
          answer:
            'Modura est la branche construction d’Innovatek spécialisée dans les maisons modulaires à ossature acier. Elle dispose de son propre site dédié : https://modura.be, où vous retrouverez les réalisations et spécifications techniques.',
        },
        {
          id: 'faq-4',
          question: 'Comment démarre une mission de conseil ?',
          answer:
            'Tout commence par un premier entretien exploratoire pour qualifier votre besoin (transport, IT ou immobilier). Nous établissons ensuite un périmètre d’intervention clair, un calendrier et une proposition transparente avant tout engagement.',
        },
        {
          id: 'faq-5',
          question: 'En quelles langues travaillez-vous ?',
          answer:
            'Nous échangeons couramment en français, en néerlandais et en anglais afin de fluidifier les échanges avec vos équipes et vos partenaires en Belgique et à l’international.',
        },
      ],
    },
    contactSection: {
      titleLine1: 'PARLONS DE',
      titleLine2: 'VOTRE PROJET',
      subtitle:
        'Décrivez votre besoin en quelques lignes. Notre équipe vous répond sous 48 heures ouvrables.',
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'nom@entreprise.be',
        companyLabel: 'Entreprise',
        companyPlaceholder: 'Nom de votre société (optionnel)',
        phoneLabel: 'Téléphone',
        phonePlaceholder: '+32 ...',
        serviceLabel: 'Service souhaité',
        serviceOptions: [
          { value: 'transport', label: 'Conseil en transport' },
          { value: 'it', label: 'Conseil IT' },
          { value: 'real-estate', label: 'Conseil immobilier' },
          { value: 'modura', label: 'Modura — Construction modulaire' },
          { value: 'other', label: 'Autre demande' },
        ],
        messageLabel: 'Votre message',
        messagePlaceholder: 'Précisez le contexte, vos objectifs et l’échéance souhaitée…',
        consent:
          'J’accepte que les informations saisies soient utilisées pour répondre à ma demande conformément à la politique de confidentialité.',
        submit: 'Envoyer la demande',
        successTitle: 'Demande enregistrée',
        successBody:
          'Merci pour votre message. Cette démonstration front-end confirme la validité de votre formulaire ; dès la mise en ligne finale, votre demande sera acheminée directement vers la boîte e-mail d’Innovatek SRL.',
        reset: 'Envoyer un autre message',
        errorRequired: 'Veuillez renseigner votre nom, votre message et cocher le consentement.',
        errorEmail: 'Veuillez saisir une adresse e-mail valide.',
      },
      details: {
        addressLabel: 'Siège social',
        phoneLabel: 'Téléphone (à confirmer)',
        emailLabel: 'E-mail (à confirmer)',
        vatLabel: 'N° d’entreprise / TVA',
        hoursLabel: 'Horaires',
        hoursValue: 'Lun – Ven · 09:00 – 18:00',
        moduraLabel: 'Branche construction',
        moduraValue: 'modura.be',
      },
    },
    moduraBanner: {
      kicker: 'Branche construction d’Innovatek',
      title: 'Modura : maisons modulaires à ossature acier',
      description:
        'En complément de notre activité de conseil immobilier, notre branche Modura conçoit et réalise des habitations modulaires à ossature acier pensées pour la précision, la rapidité de mise en œuvre et la durabilité en Belgique.',
      cta: 'Découvrir modura.be',
      features: [
        'Structure modulaire en acier',
        'Délais de réalisation maîtrisés',
        'Performance énergétique et finitions sur mesure',
      ],
    },
    servicesOverview: {
      title: 'Nos domaines de conseil',
      subtitle:
        'Une expertise structurée autour de trois piliers opérationnels : transport, informatique (IT) et immobilier.',
      offersNote:
        'Exemples de prestations ci-dessous à confirmer définitivement avec Innovatek SRL.',
      exampleOfferTag: 'Offre indicative',
      deliverableLabel: 'Livrable type',
      backToAll: 'Tous les services',
      benefitsHeading: 'Repères d’accompagnement',
      offersHeading: 'Prestations envisagées (à confirmer)',
    },
    services: [
      {
        slug: 'transport',
        path: '/services/transport',
        number: '01',
        title: 'Conseil en transport',
        shortTitle: 'Transport',
        subtitle: 'Optimisation logistique, gestion de flotte et conformité opérationnelle.',
        heroSummary:
          'Nous aidons les acteurs du transport et de la distribution à réduire leurs coûts kilométriques, sécuriser leur conformité réglementaire et structurer leurs opérations de livraison.',
        overviewDescription:
          'Optimisation logistique, gestion de flotte, aide réglementaire et planification d’itinéraires pour des opérations plus rentables.',
        image: IMAGES.transportHub,
        imageAlt: 'Plateforme logistique européenne et flotte organisée',
        ctaLabel: 'Discuter d’un projet transport',
        benefits: [
          { value: '4 axes', label: 'Couverture opérationnelle' },
          { value: 'BE / EU', label: 'Veille réglementaire' },
          { value: 'Sur mesure', label: 'Plan de déploiement' },
        ],
        offers: [
          {
            title: 'Optimisation logistique',
            description:
              'Analyse des flux entrants/sortants, taux de remplissage et points de friction entre entrepôt et livraison.',
            deliverable: 'Cartographie des flux & plan d’économies',
          },
          {
            title: 'Gestion de flotte',
            description:
              'Suivi des coûts totaux de possession (TCO), renouvellement des véhicules et comparaison des contrats de leasing ou d’achat.',
            deliverable: 'Tableau de bord TCO & scénarios flotte',
          },
          {
            title: 'Aide réglementaire',
            description:
              'Accompagnement documentaire sur les obligations belges et européennes liées au transport routier et à l’accès urbain.',
            deliverable: 'Checklist de conformité opérationnelle',
          },
          {
            title: 'Planification d’itinéraires',
            description:
              'Structuration des tournées pour limiter les kilomètres à vide et améliorer la ponctualité des créneaux clients.',
            deliverable: 'Schéma directeur de tournées',
          },
        ],
        faqIds: ['faq-1', 'faq-4'],
      },
      {
        slug: 'it',
        path: '/services/it',
        number: '02',
        title: 'Conseil IT',
        shortTitle: 'Informatique (IT)',
        subtitle: 'Audit, transformation numérique, choix de logiciels et cybersécurité.',
        heroSummary:
          'Un accompagnement indépendant et lisible pour aligner votre infrastructure informatique, vos logiciels métier et votre sécurité sur vos objectifs d’entreprise.',
        overviewDescription:
          'Audit informatique, transformation numérique, sélection de logiciels, cybersécurité et support opérationnel.',
        image: IMAGES.itWorkspace,
        imageAlt: 'Espace de conseil informatique et architecture vitrée moderne',
        ctaLabel: 'Planifier un diagnostic IT',
        benefits: [
          { value: 'Neutre', label: 'Conseil indépendant éditeurs' },
          { value: 'PME & ETI', label: 'Formats adaptés' },
          { value: 'Continu', label: 'Suivi post-déploiement' },
        ],
        offers: [
          {
            title: 'Audit informatique',
            description:
              'Évaluation objective de votre parc, vos licences, vos dépendances prestataires et vos risques de continuité d’activité.',
            deliverable: 'Rapport d’audit & matrice de priorités',
          },
          {
            title: 'Transformation numérique',
            description:
              'Définition d’une feuille de route progressive pour automatiser les tâches répétitives et fiabiliser la donnée.',
            deliverable: 'Feuille de route SI par phases',
          },
          {
            title: 'Choix de logiciels',
            description:
              'Rédaction de cahier des charges, présélection de solutions (ERP, CRM, TMS, gestion) et assistance au dépouillement.',
            deliverable: 'Grille comparative & recommandation',
          },
          {
            title: 'Cybersécurité et support',
            description:
              'Recommandations pragmatiques d’hygiène numérique (sauvegardes, accès, sensibilisation) et organisation du support utilisateur.',
            deliverable: 'Plan de renforcement & gouvernance',
          },
        ],
        faqIds: ['faq-4', 'faq-5'],
      },
      {
        slug: 'real-estate',
        path: '/services/real-estate',
        number: '03',
        title: 'Conseil immobilier',
        shortTitle: 'Immobilier',
        subtitle: 'Investissement, gestion de projet, évaluation et développement.',
        heroSummary:
          'Nous accompagnons vos décisions immobilières en Belgique, de l’analyse d’opportunité jusqu’au suivi de projet — avec un accès direct à notre branche modulaire Modura.',
        overviewDescription:
          'Conseil en investissement, gestion de projet, évaluation de biens et aide au développement immobilier, en lien avec Modura.',
        image: IMAGES.moduraHouse,
        imageAlt: 'Maison modulaire contemporaine à ossature acier en Belgique',
        ctaLabel: 'Parler d’un projet immobilier',
        benefits: [
          { value: '360°', label: 'De l’étude au suivi' },
          { value: 'Modura', label: 'Branche ossature acier' },
          { value: 'Bruxelles', label: 'Ancrage local belge' },
        ],
        offers: [
          {
            title: 'Conseil en investissement',
            description:
              'Étude de faisabilité financière, lecture des risques locatifs et structuration des critères d’acquisition.',
            deliverable: 'Note d’analyse d’investissement',
          },
          {
            title: 'Gestion de projet',
            description:
              'Coordination entre maître d’ouvrage, architectes, bureaux d’études et entreprises pour tenir le budget et le planning.',
            deliverable: 'Planning directeur & comptes rendus',
          },
          {
            title: 'Évaluation de biens',
            description:
              'Regard structuré sur le potentiel d’un actif, son état technique apparent et les scénarios de valorisation possibles.',
            deliverable: 'Dossier d’appréciation de valeur',
          },
          {
            title: 'Aide au développement',
            description:
              'Accompagnement des phases amont de développement et orientation vers des solutions constructives modulaires via Modura.',
            deliverable: 'Étude de scénarios de développement',
          },
        ],
        faqIds: ['faq-3', 'faq-2'],
      },
    ],
    aboutPage: {
      title: 'À propos d’Innovatek SRL',
      subtitle:
        'Une société bruxelloise créée le 09-07-2024, bâtie autour d’une approche pragmatique du conseil multi-sectoriel et de la construction modulaire.',
      storyTitle: 'Notre histoire',
      storyParagraphs: [
        'Constituée le 09-07-2024 à Bruxelles (Avenue des Croix du Feu 221C, 1020 Bruxelles), Innovatek SRL est enregistrée sous le numéro d’entreprise BE 1011.350.803 avec pour activité officielle l’intermédiaire du commerce de gros non spécialisé.',
        'Au fil des demandes de ses partenaires et clients, l’entreprise structure son accompagnement autour de trois domaines complémentaires à fort impact opérationnel : le transport, l’informatique (IT) et l’immobilier.',
        'Parallèlement, sa branche construction Modura (modura.be) développe une offre dédiée aux maisons modulaires à ossature acier en Belgique, créant une passerelle concrète entre conseil immobilier et réalisation constructive.',
      ],
      facts: [
        { label: 'Dénomination', value: 'Innovatek SRL' },
        { label: 'Siège social', value: 'Av. des Croix du Feu 221C, 1020 Bruxelles' },
        { label: 'N° TVA / BCE', value: 'BE 1011.350.803' },
        { label: 'Création', value: '09-07-2024' },
      ],
      missionTitle: 'Notre mission',
      missionText:
        'Rendre lisibles les décisions complexes en transport, IT et immobilier grâce à un conseil clair, indépendant des effets de mode et directement exploitable par les dirigeants et leurs équipes.',
      values: [
        {
          number: '01',
          title: 'Pragmatisme terrain',
          description:
            'Chaque recommandation tient compte de vos budgets réels, de vos ressources internes et des contraintes réglementaires belges.',
        },
        {
          number: '02',
          title: 'Clarté des engagements',
          description:
            'Un périmètre défini dès le départ, des livrables compréhensibles et un suivi transparent à chaque étape.',
        },
        {
          number: '03',
          title: 'Vision transversale',
          description:
            'Croiser les regards transport, IT et immobilier permet d’identifier des synergies invisibles dans une approche en silo.',
        },
      ],
      teamTitle: 'Équipe & gouvernance',
      teamSubtitle: 'Des profils complémentaires dédiés au conseil et à la coordination de projets.',
      teamNote: 'Fiches équipe indicatives — noms et photos définitifs à confirmer avec le client.',
      team: [
        {
          name: 'Direction & Conseil',
          role: 'Fondateur / Managing Partner',
          bio: 'Pilotage stratégique des missions Innovatek SRL, relations partenaires en Belgique et coordination avec la branche Modura.',
          focus: 'Stratégie & Immobilier',
          image: IMAGES.teamPortrait,
          initials: 'DC',
        },
        {
          name: 'Pôle Transport & Logistique',
          role: 'Conseiller Senior Transport',
          bio: 'Optimisation de tournées, analyse des coûts de flotte et accompagnement réglementaire auprès des opérateurs routiers.',
          focus: 'Transport',
          initials: 'PT',
        },
        {
          name: 'Pôle Informatique (IT)',
          role: 'Architecte Conseil IT',
          bio: 'Audit des systèmes existants, choix de logiciels métier, gouvernance cyber et pilotage de la transformation numérique.',
          focus: 'IT & Digital',
          initials: 'PI',
        },
        {
          name: 'Pôle Immobilier & Modura',
          role: 'Coordinateur Projets',
          bio: 'Évaluation de biens, cadrage d’investissements et interface technique avec les équipes modulaires de modura.be.',
          focus: 'Immobilier & Modura',
          initials: 'PM',
        },
      ],
      methodTitle: 'Notre méthode',
      methodSubtitle: 'De la première analyse jusqu’au suivi opérationnel.',
      methodSteps: [
        {
          number: '01',
          title: 'Première analyse',
          description:
            'Entretien de cadrage, revue des documents clés et visite terrain si nécessaire pour objectiver le contexte.',
          output: 'Diagnostic synthétique',
        },
        {
          number: '02',
          title: 'Structuration de la solution',
          description:
            'Élaboration de scénarios comparés intégrant coûts, délais, risques et impact opérationnel.',
          output: 'Plan d’action chiffré',
        },
        {
          number: '03',
          title: 'Déploiement accompagné',
          description:
            'Suivi des prestataires, aide à la décision lors des arbitrages et coordination avec vos équipes internes.',
          output: 'Jalons validés',
        },
        {
          number: '04',
          title: 'Suivi & ajustements',
          description:
            'Point de contrôle régulier après mise en place pour mesurer les résultats et pérenniser les acquis.',
          output: 'Bilan de performance',
        },
      ],
    },
    casesPage: {
      title: 'Références & études de cas',
      subtitle:
        'Découvrez comment une approche structurée répond aux enjeux concrets du transport, de l’IT et de l’immobilier.',
      note: 'Études de cas illustratives présentées comme trame — à remplacer par les références clients validées d’Innovatek SRL.',
      filterAll: 'Tous les secteurs',
      challengeLabel: 'Défi',
      solutionLabel: 'Solution',
      resultLabel: 'Résultat',
      items: [
        {
          id: 'case-transport-1',
          sector: 'transport',
          sectorLabel: 'Transport',
          year: '2025',
          location: 'Brabant & Bruxelles',
          title: 'Réorganisation des tournées et suivi des coûts de flotte',
          challenge:
            'Une entreprise de distribution régionale subissait une hausse continue de ses frais de carburant et un taux élevé de retours à vide sur l’axe Bruxelles–Anvers.',
          solution:
            'Audit complet des feuilles de route, regroupement des créneaux de livraison par zone et mise en place d’un suivi TCO mensuel véhicule par véhicule.',
          result:
            'Réduction sensible des kilomètres à vide, meilleure lisibilité de la rentabilité par tournée et décision documentée pour le renouvellement de la flotte.',
          metric: '−14 %',
          metricLabel: 'kilomètres à vide (scénario type)',
          image: IMAGES.transportHub,
          imageAlt: 'Flotte logistique européenne alignée',
        },
        {
          id: 'case-it-1',
          sector: 'it',
          sectorLabel: 'IT',
          year: '2025',
          location: 'Bruxelles',
          title: 'Audit IT et sélection d’un logiciel de gestion intégré',
          challenge:
            'Multiplication d’outils bureautiques et d’abonnements non coordonnés créant des ressaisies manuelles et un manque de visibilité sur les sauvegardes.',
          solution:
            'Cartographie des outils existants, cahier des charges simplifié, comparaison neutre de trois solutions et plan de sécurisation des accès.',
          result:
            'Unification progressive du pilotage quotidien, réduction des licences redondantes et politique de sauvegarde claire testée avec les équipes.',
          metric: '3 → 1',
          metricLabel: 'outils cœur consolidés (scénario type)',
          image: IMAGES.itWorkspace,
          imageAlt: 'Espace de travail informatique moderne',
        },
        {
          id: 'case-re-1',
          sector: 'real-estate',
          sectorLabel: 'Immobilier',
          year: '2025',
          location: 'Belgique',
          title: 'Cadrage d’un projet résidentiel modulaire à ossature acier',
          challenge:
            'Un porteur de projet souhaitait comparer une construction traditionnelle à une approche modulaire afin de sécuriser le budget et le calendrier.',
          solution:
            'Analyse comparative coûts/délais, validation des étapes administratives et mise en relation technique avec la branche Modura (modura.be).',
          result:
            'Visibilité budgétaire anticipée dès la phase amont et calendrier de chantier raccourci grâce à la préfabrication en ossature acier.',
          metric: 'Modura',
          metricLabel: 'passerelle directe construction',
          image: IMAGES.moduraHouse,
          imageAlt: 'Maison modulaire à ossature acier',
        },
      ],
    },
    insightsPage: {
      title: 'Actualités & Insights',
      subtitle:
        'Notes de lecture et repères pratiques sur le transport, la transformation IT et la construction modulaire en Belgique.',
      readMore: 'Lire l’article',
      close: 'Fermer',
      items: [
        {
          id: 'insight-transport',
          sector: 'transport',
          sectorLabel: 'Transport',
          date: 'Mars 2026',
          readTime: '4 min',
          title: 'Maîtriser le coût total de possession (TCO) de sa flotte en Belgique',
          excerpt:
            'Au-delà du prix d’acquisition ou du loyer de leasing, quels postes pèsent réellement sur la rentabilité kilométrique ?',
          paragraphs: [
            'Pour une PME de transport ou de distribution active en Belgique, piloter une flotte uniquement par la mensualité de leasing masque une part importante des dépenses réelles.',
            'Une approche TCO complète regroupe l’énergie ou le carburant, l’entretien préventif, la sinistralité, la fiscalité régionale, les péages et surtout le taux d’immobilisation des véhicules.',
            'Mettre en place un tableau de bord mensuel simple permet d’identifier rapidement les véhicules les moins performants et d’arbitrer sereinement entre prolongation, réparation ou remplacement.',
          ],
          image: IMAGES.transportHub,
          imageAlt: 'Vue aérienne d’un hub de transport européen',
        },
        {
          id: 'insight-it',
          sector: 'it',
          sectorLabel: 'IT',
          date: 'Février 2026',
          readTime: '5 min',
          title: 'Choisir un logiciel métier sans surpayer la complexité',
          excerpt:
            'Comment structurer un cahier des charges clair avant de consulter des éditeurs ou des intégrateurs.',
          paragraphs: [
            'Beaucoup de projets logiciels échouent non pas à cause de la technique, mais parce que les besoins opérationnels n’ont pas été hiérarchisés avant les démonstrations commerciales.',
            'Nous recommandons de distinguer systématiquement les fonctionnalités indispensables dès le premier jour, celles souhaitables à six mois, et les gadgets rarement utilisés par les équipes terrain.',
            'Un audit indépendant en amont raccourcit le cycle de décision et sécurise la migration des données comme l’adoption utilisateur.',
          ],
          image: IMAGES.itWorkspace,
          imageAlt: 'Couloir vitré d’un cabinet de conseil IT',
        },
        {
          id: 'insight-re',
          sector: 'real-estate',
          sectorLabel: 'Immobilier',
          date: 'Janvier 2026',
          readTime: '4 min',
          title: 'Construction modulaire à ossature acier : les atouts de l’approche Modura',
          excerpt:
            'Pourquoi la préfabrication maîtrisée séduit de plus en plus de porteurs de projets immobiliers en Belgique.',
          paragraphs: [
            'Face à l’allongement des délais de chantier et à l’incertitude des coûts traditionnels, la construction modulaire à ossature acier offre une alternative structurée et rigoureuse.',
            'La fabrication contrôlée limite les aléas météorologiques et garantit une précision géométrique élevée tout en offrant une grande liberté architecturale.',
            'Pour découvrir des réalisations concrètes et les spécifications techniques de notre branche construction, rendez-vous sur modura.be.',
          ],
          image: IMAGES.moduraHouse,
          imageAlt: 'Architecture modulaire en acier signée Modura',
        },
      ],
    },
    contactPage: {
      title: 'Contactez-nous',
      subtitle:
        'Un besoin en conseil transport, IT, immobilier ou une question sur Modura ? Notre bureau de Bruxelles est à votre écoute.',
      mapTitle: 'Localisation du siège social — Bruxelles',
      mapDirections: 'Ouvrir dans OpenStreetMap',
      legalSummaryTitle: 'Informations légales',
      legalLink: 'Consulter les mentions légales complètes',
    },
    legalPages: {
      legalTitle: 'Mentions légales',
      privacyTitle: 'Politique de confidentialité',
      cookiesTitle: 'Gestion des cookies',
      updatedLabel: 'Dernière mise à jour : 2026',
      tabs: {
        legal: 'Mentions légales',
        privacy: 'Confidentialité',
        cookies: 'Cookies',
      },
      legalBlocks: [
        {
          heading: 'Éditeur du site',
          content: [
            'Dénomination sociale : Innovatek SRL (orthographe commerciale à confirmer avec le client : Innovatek / Innovatech).',
            'Siège social : Avenue des Croix du Feu 221C, 1020 Bruxelles, Belgique.',
            'Numéro d’entreprise / TVA : BE 1011.350.803.',
            'Date de création : 09-07-2024.',
            'Activité enregistrée : Intermédiaire du commerce de gros non spécialisé.',
          ],
        },
        {
          heading: 'Contact',
          content: [
            'E-mail : contact@innovatek.be (adresse de démonstration à confirmer).',
            'Téléphone : +32 2 000 00 00 (numéro de démonstration à confirmer).',
            'Branche construction modulaire : Modura — https://modura.be.',
          ],
        },
        {
          heading: 'Propriété intellectuelle & contenu',
          content: [
            'Les textes, visuels, mises en page et éléments graphiques présents sur ce site sont la propriété d’Innovatek SRL ou utilisés avec autorisation.',
            'Certaines offres de conseil, études de cas et coordonnées de contact sont présentées à titre d’exemple préparatoire et doivent être validées avant la publication finale.',
          ],
        },
        {
          heading: 'Crédits modèles 3D',
          content: [
            'Avion Airbus A350 (plane.glb) : amvlab / aircraft-models — licence Creative Commons Attribution 4.0 International (CC BY 4.0).',
            'Cargo, utilitaire de livraison et tour commerciale : Kenney (Watercraft Kit, Car Kit, City Kit Commercial) — CC0 Domaine public.',
            'Maison modulaire et poste informatique : Quaternius (Buildings Pack 2, Modular Sci-Fi) — CC0 Domaine public.',
          ],
        },
      ],
      privacyBlocks: [
        {
          heading: 'Collecte et finalité des données',
          content: [
            'Les informations transmises via le formulaire de contact (nom, e-mail, téléphone, société, service souhaité, message) sont utilisées uniquement pour répondre à votre demande commerciale ou d’information.',
            'Aucune donnée personnelle n’est vendue ni cédée à des tiers à des fins publicitaires.',
          ],
        },
        {
          heading: 'Conservation et sécurité',
          content: [
            'Vos données sont conservées uniquement pendant la durée nécessaire au traitement de votre demande et, le cas échéant, au suivi de la relation contractuelle conformément au RGPD.',
          ],
        },
        {
          heading: 'Vos droits (RGPD)',
          content: [
            'Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation et d’opposition concernant vos données personnelles en nous écrivant à l’adresse du siège social ou par e-mail.',
            'En Belgique, vous pouvez également contacter l’Autorité de protection des données (APD).',
          ],
        },
      ],
      cookieIntro:
        'Ce site limite strictement l’usage des cookies et du stockage local. Vous pouvez ajuster vos préférences ci-dessous ; elles sont mémorisées sur votre navigateur.',
      cookieEssentialTitle: 'Cookies strictement nécessaires',
      cookieEssentialDesc:
        'Assurent le bon fonctionnement technique de l’interface et la navigation entre les pages.',
      cookieAlwaysOn: 'Toujours actifs',
      cookiePrefTitle: 'Préférences de langue',
      cookiePrefDesc:
        'Mémorise votre choix de langue (FR, NL ou EN) dans le stockage local de votre navigateur.',
      cookieAnalyticsTitle: 'Mesure d’audience anonymisée',
      cookieAnalyticsDesc:
        'Permettrait de comprendre les pages les plus consultées afin d’améliorer le site (désactivé par défaut).',
      cookieSave: 'Enregistrer mes préférences',
      cookieSaved: 'Vos préférences ont été enregistrées.',
    },
    scene3d: {
      all: 'Vue globale',
      transport: 'Transport',
      it: 'IT',
      realEstate: 'Immobilier',
      ship: 'Maritime',
      truck: 'Routier',
      plane: 'Aérien',
      cycleHint: 'Cycle automatique · cliquez pour explorer un mode',
    },
    footer: {
      tagline:
        'Conseil en transport, informatique (IT) et immobilier à Bruxelles. Branche construction modulaire : Modura.',
      servicesHeading: 'Services',
      companyHeading: 'Entreprise',
      legalHeading: 'Informations',
      contactHeading: 'Contact',
      legalLink: 'Mentions légales',
      privacyLink: 'Confidentialité',
      cookiesLink: 'Cookies',
      moduraLink: 'Modura (modura.be)',
      rights: 'Tous droits réservés.',
      languageLabel: 'Langue',
    },
  },

  nl: {
    lang: 'nl',
    nav: {
      home: 'Home',
      about: 'Over ons',
      services: 'Diensten',
      cases: 'Referenties',
      insights: 'Actueel',
      modura: 'Modura',
      contact: 'Contact',
    },
    hero: {
      line1: 'Strategische helderheid',
      line2: 'voor drie kernsectoren.',
      subtitle:
        'Innovatek SRL adviseert Belgische ondernemingen in transport, IT en vastgoed — van de eerste analyse tot duurzame opvolging op het terrein.',
      emailPlaceholder: 'Uw professioneel e-mailadres',
      cta: 'Neem contact op',
      emailSuccess:
        'Bedankt. Uw e-mailadres werd overgenomen in het contactformulier hieronder.',
      emailError: 'Gelieve een geldig e-mailadres in te voeren.',
      metaNote: 'Brussel · BE 1011.350.803 · Advies & Modura',
    },
    problems: {
      kicker: 'Eerste diagnose',
      title: 'Herken je deze uitdagingen?',
      items: [
        {
          number: '01',
          sector: 'Transport & Logistiek',
          title: 'Vlootkosten en routes moeilijk onder controle',
          description:
            'Lege kilometers, stijgende exploitatiekosten en Belgische of Europese regelgeving die de dagelijkse planning verzwaren.',
        },
        {
          number: '02',
          sector: 'Informatietechnologie (IT)',
          title: 'Versnipperde tools en operationele risico’s',
          description:
            'Softwarepakketten die niet goed samenwerken, manuele processen, keuzestress bij leveranciers en toenemende cyberdreigingen.',
        },
        {
          number: '03',
          sector: 'Vastgoed',
          title: 'Complexe projecten zonder totaaloverzicht',
          description:
            'Investeringsbeslissingen, waarderingen en projectcoördinatie die een strakke beheersing van timing en budget vragen.',
        },
      ],
    },
    servicesSection: {
      titleMuted: 'WAT WIJ VOOR U ',
      titleAccent: 'KUNNEN DOEN',
      subtitle:
        'Drie complementaire adviespijlers vanuit Brussel, ondersteund door onze bouwafdeling voor modulair bouwen Modura.',
      bandTitle: 'Op zoek naar een modulair bouwproject?',
      bandSubtitle:
        'Ontdek Modura, de bouwafdeling van Innovatek voor modulaire woningen met stalen skelet in België.',
      bandCta: 'Bezoek modura.be',
      exploreLabel: 'Bekijk deze pijler',
    },
    approach: {
      titleLine1: 'ONZE',
      titleLine2: 'AANPAK',
      body:
        'Elke opdracht start met een feitelijke analyse van uw situatie, gevolgd door concrete aanbevelingen, gerichte uitvoering en meetbare opvolging op lange termijn. Direct advies, verankerd in de Belgische realiteit.',
      steps: [
        {
          number: '01',
          title: 'Eerste analyse',
          detail: 'Cijfermatige doorlichting en vaststellen van de prioriteiten.',
        },
        {
          number: '02',
          title: 'Routekaart',
          detail: 'Concrete scenario’s, budgetraming en realistische planning.',
        },
        {
          number: '03',
          title: 'Uitvoering',
          detail: 'Coördinatie van teams, leveranciers en technische partners.',
        },
        {
          number: '04',
          title: 'Opvolging',
          detail: 'Duidelijke indicatoren, regelmatige evaluaties en bijsturing.',
        },
      ],
      cta: 'Ontdek onze methode',
    },
    referencesSection: {
      titleOutline: 'ONZE ',
      titleSolid: 'REFERENTIES',
      subtitle:
        'Illustratieve voorbeelden in transport, IT en vastgoed — definitieve klantgetuigenissen te valideren met Innovatek SRL.',
      seeAll: 'Alle casestudies',
      quotes: [
        {
          quote:
            'Een heldere analyse van onze logistieke stromen en direct toepasbare aanbevelingen zonder de dagelijkse leveringen te verstoren.',
          author: 'Logistieke Directie',
          role: 'Regionaal transporteur · Brabant (voorbeeld)',
          sector: 'Transport',
        },
        {
          quote:
            'De IT-audit vermeed onnodige verlengingen en gaf ons in enkele weken zekerheid bij de keuze van onze bedrijfssoftware.',
          author: 'Algemene Directie',
          role: 'KMO in diensten · Brussel (voorbeeld)',
          sector: 'IT',
        },
        {
          quote:
            'Een grondige financiële en technische voorstudie, aangevuld met sterke inzichten in modulaire alternatieven via Modura.',
          author: 'Privé-investeerder',
          role: 'Vastgoedportefeuille · België (voorbeeld)',
          sector: 'Vastgoed',
        },
        {
          quote:
            'Een pragmatische gesprekspartner die terreinrealiteit, IT-keuzes en projectsturing naadloos met elkaar verbindt.',
          author: 'Operationeel Verantwoordelijke',
          role: 'B2B-distributie · Wallonië (voorbeeld)',
          sector: 'Transport & IT',
        },
      ],
    },
    faq: {
      title: 'Veelgestelde vragen',
      subtitle: 'De belangrijkste antwoorden vóór een eerste kennismakingsgesprek met Innovatek SRL.',
      items: [
        {
          id: 'faq-1',
          question: 'In welke domeinen is Innovatek SRL actief?',
          answer:
            'Ons advies is opgebouwd rond drie pijlers: transport en logistiek, informatietechnologie (IT) en vastgoed. Voor modulaire woningbouw met stalen structuur verwijzen we naar onze gespecialiseerde tak Modura (modura.be).',
        },
        {
          id: 'faq-2',
          question: 'Waar is het kantoor gevestigd?',
          answer:
            'Onze maatschappelijke zetel bevindt zich aan de Vuurkruisenlaan 221C (Avenue des Croix du Feu 221C), 1020 Brussel, België. We begeleiden projecten in Brussel, Vlaanderen en Wallonië.',
        },
        {
          id: 'faq-3',
          question: 'Wat is het verband tussen Innovatek SRL en Modura?',
          answer:
            'Modura is de bouwafdeling van Innovatek voor modulaire woningen met stalen skelet. Modura heeft een eigen website: https://modura.be.',
        },
        {
          id: 'faq-4',
          question: 'Hoe start een adviestraject?',
          answer:
            'We starten met een verkennend gesprek om uw vraag (transport, IT of vastgoed) scherp te stellen, gevolgd door een duidelijk voorstel met scope en planning.',
        },
        {
          id: 'faq-5',
          question: 'In welke talen werkt u?',
          answer:
            'Wij communiceren vlot in het Nederlands, Frans en Engels om samenwerking met teams en partners in België en daarbuiten te vergemakkelijken.',
        },
      ],
    },
    contactSection: {
      titleLine1: 'BESPREEK',
      titleLine2: 'UW PROJECT',
      subtitle:
        'Beschrijf uw vraag in enkele regels. Ons team reageert binnen 48 werkuren.',
      form: {
        nameLabel: 'Volledige naam',
        namePlaceholder: 'Uw naam',
        emailLabel: 'E-mailadres',
        emailPlaceholder: 'naam@bedrijf.be',
        companyLabel: 'Onderneming',
        companyPlaceholder: 'Bedrijfsnaam (optioneel)',
        phoneLabel: 'Telefoon',
        phonePlaceholder: '+32 ...',
        serviceLabel: 'Gewenste dienst',
        serviceOptions: [
          { value: 'transport', label: 'Transportadvies' },
          { value: 'it', label: 'IT-advies' },
          { value: 'real-estate', label: 'Vastgoedadvies' },
          { value: 'modura', label: 'Modura — Modulair bouwen' },
          { value: 'other', label: 'Andere vraag' },
        ],
        messageLabel: 'Uw bericht',
        messagePlaceholder: 'Licht uw context, doelen en timing kort toe…',
        consent:
          'Ik ga akkoord dat mijn gegevens worden gebruikt om deze aanvraag te beantwoorden conform het privacybeleid.',
        submit: 'Aanvraag versturen',
        successTitle: 'Aanvraag geregistreerd',
        successBody:
          'Bedankt voor uw bericht. Deze front-end demo bevestigt de validatie van het formulier; bij livegang wordt uw aanvraag rechtstreeks naar Innovatek SRL verstuurd.',
        reset: 'Nieuw bericht sturen',
        errorRequired: 'Vul uw naam, bericht en toestemming in.',
        errorEmail: 'Gelieve een geldig e-mailadres in te voeren.',
      },
      details: {
        addressLabel: 'Maatschappelijke zetel',
        phoneLabel: 'Telefoon (te bevestigen)',
        emailLabel: 'E-mail (te bevestigen)',
        vatLabel: 'Ondernemingsnr. / BTW',
        hoursLabel: 'Openingsuren',
        hoursValue: 'Ma – Vr · 09:00 – 18:00',
        moduraLabel: 'Bouwafdeling',
        moduraValue: 'modura.be',
      },
    },
    moduraBanner: {
      kicker: 'Bouwafdeling van Innovatek',
      title: 'Modura: modulaire woningen met stalen skelet',
      description:
        'Als aanvulling op ons vastgoedadvies ontwikkelt Modura modulaire woningen met stalen frame — gericht op precisie, snelle uitvoering en duurzaamheid in België.',
      cta: 'Ontdek modura.be',
      features: [
        'Modulaire staalstructuur',
        'Beheerste uitvoeringstermijnen',
        'Energiezuinig en op maat afgewerkt',
      ],
    },
    servicesOverview: {
      title: 'Onze adviesdomeinen',
      subtitle:
        'Gestructureerde expertise rond drie pijlers: transport, informatietechnologie (IT) en vastgoed.',
      offersNote:
        'Onderstaande voorbeeldvoorstellen dienen definitief bevestigd te worden met Innovatek SRL.',
      exampleOfferTag: 'Indicatief aanbod',
      deliverableLabel: 'Typisch resultaat',
      backToAll: 'Alle diensten',
      benefitsHeading: 'Kernpunten',
      offersHeading: 'Voorgestelde diensten (te bevestigen)',
    },
    services: [
      {
        slug: 'transport',
        path: '/services/transport',
        number: '01',
        title: 'Transportadvies',
        shortTitle: 'Transport',
        subtitle: 'Logistieke optimalisatie, vlootbeheer en regelgeving.',
        heroSummary:
          'Wij helpen transport- en distributiebedrijven kilometerkosten te verlagen, regelgeving te borgen en leveringsoperaties efficiënter te organiseren.',
        overviewDescription:
          'Logistieke optimalisatie, vlootbeheer, regelgevende ondersteuning en routeplanning.',
        image: IMAGES.transportHub,
        imageAlt: 'Europese logistieke hub en georganiseerde vloot',
        ctaLabel: 'Bespreek een transportproject',
        benefits: [
          { value: '4 assen', label: 'Operationele dekking' },
          { value: 'BE / EU', label: 'Regelgeving opgevolgd' },
          { value: 'Op maat', label: 'Implementatieplan' },
        ],
        offers: [
          {
            title: 'Logistieke optimalisatie',
            description:
              'Analyse van ingaande en uitgaande stromen, beladingsgraad en knelpunten tussen magazijn en levering.',
            deliverable: 'Stroomkaart & besparingsplan',
          },
          {
            title: 'Vlootbeheer',
            description:
              'Opvolging van total cost of ownership (TCO), vernieuwingscyclus en vergelijking van leasing- of aankoopformules.',
            deliverable: 'TCO-dashboard & vlootscenario’s',
          },
          {
            title: 'Regelgevende ondersteuning',
            description:
              'Documentaire begeleiding bij Belgische en Europese verplichtingen voor wegvervoer en stedelijke toegang.',
            deliverable: 'Compliance checklist',
          },
          {
            title: 'Routeplanning',
            description:
              'Herstructurering van ritten om lege kilometers te beperken en leverstiptheid te verbeteren.',
            deliverable: 'Richtplan voor ritten',
          },
        ],
        faqIds: ['faq-1', 'faq-4'],
      },
      {
        slug: 'it',
        path: '/services/it',
        number: '02',
        title: 'IT-advies',
        shortTitle: 'IT',
        subtitle: 'Audit, digitale transformatie, softwarekeuze en cybersecurity.',
        heroSummary:
          'Onafhankelijk en helder advies om uw IT-infrastructuur, bedrijfssoftware en beveiliging af te stemmen op uw bedrijfsdoelen.',
        overviewDescription:
          'IT-audit, digitale transformatie, softwareselectie, cybersecurity en support.',
        image: IMAGES.itWorkspace,
        imageAlt: 'Moderne Europese IT-adviesomgeving',
        ctaLabel: 'Plan een IT-diagnose',
        benefits: [
          { value: 'Neutraal', label: 'Onafhankelijk van leveranciers' },
          { value: 'KMO', label: 'Pragmatische schaal' },
          { value: 'Continu', label: 'Begeleiding na uitrol' },
        ],
        offers: [
          {
            title: 'IT-audit',
            description:
              'Objectieve evaluatie van uw infrastructuur, licenties, leveranciersafhankelijkheden en continuïteitsrisico’s.',
            deliverable: 'Auditrapport & prioriteitenmatrix',
          },
          {
            title: 'Digitale transformatie',
            description:
              'Gefaseerde routekaart om repetitieve taken te automatiseren en betrouwbaarheid van gegevens te verhogen.',
            deliverable: 'Gefaseerde IT-routekaart',
          },
          {
            title: 'Softwarekeuze',
            description:
              'Opstellen van lastenboek, voorselectie van ERP/CRM/TMS-oplossingen en ondersteuning bij de keuze.',
            deliverable: 'Vergelijkingstabel & advies',
          },
          {
            title: 'Cybersecurity & support',
            description:
              'Praktische maatregelen voor back-ups, toegangsbeheer, bewustwording en organisatie van gebruikersondersteuning.',
            deliverable: 'Versterkingsplan & governance',
          },
        ],
        faqIds: ['faq-4', 'faq-5'],
      },
      {
        slug: 'real-estate',
        path: '/services/real-estate',
        number: '03',
        title: 'Vastgoedadvies',
        shortTitle: 'Vastgoed',
        subtitle: 'Investering, projectbeheer, waardering en ontwikkeling.',
        heroSummary:
          'Wij begeleiden uw vastgoedbeslissingen in België, van haalbaarheid tot projectopvolging — in rechtstreekse synergie met Modura.',
        overviewDescription:
          'Investeringsadvies, projectbeheer, vastgoedwaardering en ontwikkelingsondersteuning, verbonden met Modura.',
        image: IMAGES.moduraHouse,
        imageAlt: 'Hedendaagse modulaire woning met stalen skelet',
        ctaLabel: 'Bespreek een vastgoedproject',
        benefits: [
          { value: '360°', label: 'Van studie tot opvolging' },
          { value: 'Modura', label: 'Staalframe bouwtak' },
          { value: 'Brussel', label: 'Lokale verankering' },
        ],
        offers: [
          {
            title: 'Investeringsadvies',
            description:
              'Financiële haalbaarheidsanalyse, inschatting van verhuurrisico’s en scherpe aankoopcriteria.',
            deliverable: 'Investeringsanalyse',
          },
          {
            title: 'Projectbeheer',
            description:
              'Afstemming tussen bouwheer, architect, studiebureau en aannemers om budget en planning te bewaken.',
            deliverable: 'Projectplanning & opvolgverslagen',
          },
          {
            title: 'Waardering van panden',
            description:
              'Gestructureerde blik op potentieel, zichtbare technische staat en mogelijke valorisatiescenario’s.',
            deliverable: 'Waarderingsdossier',
          },
          {
            title: 'Ontwikkelingsondersteuning',
            description:
              'Begeleiding van de vroege ontwikkelfase met verkenning van modulaire bouwopties via Modura.',
            deliverable: 'Ontwikkelingsscenario’s',
          },
        ],
        faqIds: ['faq-3', 'faq-2'],
      },
    ],
    aboutPage: {
      title: 'Over Innovatek SRL',
      subtitle:
        'Een Brusselse vennootschap opgericht op 09-07-2024, gebouwd rond pragmatisch advies en modulair bouwen.',
      storyTitle: 'Ons verhaal',
      storyParagraphs: [
        'Innovatek SRL werd opgericht op 09-07-2024 in Brussel (Avenue des Croix du Feu 221C, 1020 Brussel) onder ondernemingsnummer BE 1011.350.803, met als geregistreerde activiteit handelsbemiddelaar in niet-gespecialiseerde groothandel.',
        'Vanuit vragen van klanten en partners bouwt de onderneming haar adviesactiviteiten uit rond drie complementaire pijlers: transport, IT en vastgoed.',
        'Tegelijkertijd ontwikkelt bouwafdeling Modura (modura.be) modulaire woningen met stalen skelet in België.',
      ],
      facts: [
        { label: 'Vennootschap', value: 'Innovatek SRL' },
        { label: 'Zetel', value: 'Av. des Croix du Feu 221C, 1020 Brussel' },
        { label: 'BTW / KBO', value: 'BE 1011.350.803' },
        { label: 'Oprichting', value: '09-07-2024' },
      ],
      missionTitle: 'Onze missie',
      missionText:
        'Complexe beslissingen in transport, IT en vastgoed helder en bestuurbaar maken met nuchter, toepasbaar advies.',
      values: [
        {
          number: '01',
          title: 'Pragmatisme',
          description:
            'Elke aanbeveling houdt rekening met reële budgetten, interne capaciteit en Belgische regelgeving.',
        },
        {
          number: '02',
          title: 'Heldere afspraken',
          description:
            'Een duidelijke scope vanaf de start, verstaanbare rapporten en transparante opvolging.',
        },
        {
          number: '03',
          title: 'Overzicht over sectoren',
          description:
            'Door transport, IT en vastgoed te verbinden ontstaan synergieën die aparte adviseurs missen.',
        },
      ],
      teamTitle: 'Team & leiding',
      teamSubtitle: 'Complementaire profielen voor advies en projectcoördinatie.',
      teamNote: 'Indicatieve teamfiches — definitieve namen en foto’s te bevestigen met de klant.',
      team: [
        {
          name: 'Directie & Advies',
          role: 'Oprichter / Managing Partner',
          bio: 'Strategische aansturing van Innovatek SRL, partnerrelaties in België en afstemming met Modura.',
          focus: 'Strategie & Vastgoed',
          image: IMAGES.teamPortrait,
          initials: 'DA',
        },
        {
          name: 'Pijler Transport',
          role: 'Senior Transportadviseur',
          bio: 'Optimalisatie van ritten, TCO-analyse van wagenparken en regelgevende begeleiding.',
          focus: 'Transport',
          initials: 'PT',
        },
        {
          name: 'Pijler IT',
          role: 'IT-adviesarchitect',
          bio: 'Systeem-audits, softwarekeuze, cyberhygiëne en digitale transformatie.',
          focus: 'IT & Digitaal',
          initials: 'PI',
        },
        {
          name: 'Pijler Vastgoed & Modura',
          role: 'Projectcoördinator',
          bio: 'Vastgoedwaarderingen, investeringskaders en technische brug met modura.be.',
          focus: 'Vastgoed & Modura',
          initials: 'PM',
        },
      ],
      methodTitle: 'Onze methode',
      methodSubtitle: 'Van eerste analyse tot duurzame opvolging.',
      methodSteps: [
        {
          number: '01',
          title: 'Eerste analyse',
          description: 'Intakegesprek, documentreview en plaatsbezoek om het vertrekpunt te objectiveren.',
          output: 'Beknopte diagnose',
        },
        {
          number: '02',
          title: 'Uitwerken van oplossingen',
          description: 'Vergelijkende scenario’s met kosten, doorlooptijd, risico’s en operationele impact.',
          output: 'Onderbouwd actieplan',
        },
        {
          number: '03',
          title: 'Begeleide uitvoering',
          description: 'Opvolging van leveranciers en ondersteuning bij beslissingen tijdens de uitrol.',
          output: 'Gevalideerde mijlpalen',
        },
        {
          number: '04',
          title: 'Opvolging & bijsturing',
          description: 'Regelmatige evaluatie om resultaten te meten en duurzaam te verankeren.',
          output: 'Prestatierapport',
        },
      ],
    },
    casesPage: {
      title: 'Referenties & casestudies',
      subtitle:
        'Hoe een gestructureerde aanpak concrete uitdagingen oplost in transport, IT en vastgoed.',
      note: 'Illustratieve casestudies als sjabloon — te vervangen door gevalideerde referenties van Innovatek SRL.',
      filterAll: 'Alle sectoren',
      challengeLabel: 'Uitdaging',
      solutionLabel: 'Oplossing',
      resultLabel: 'Resultaat',
      items: [
        {
          id: 'case-transport-1',
          sector: 'transport',
          sectorLabel: 'Transport',
          year: '2025',
          location: 'Brabant & Brussel',
          title: 'Herorganisatie van ritten en vlootkosten',
          challenge:
            'Een regionale distributeur zag zijn brandstofkosten stijgen en reed te veel lege kilometers tussen Brussel en Antwerpen.',
          solution:
            'Doorlichting van ritstaten, clustering van levervensters en maandelijkse TCO-opvolging per voertuig.',
          result:
            'Minder lege kilometers, duidelijkere rendabiliteit per route en onderbouwde vlootvernieuwing.',
          metric: '−14 %',
          metricLabel: 'lege kilometers (voorbeeldscenario)',
          image: IMAGES.transportHub,
          imageAlt: 'Europese logistieke vloot',
        },
        {
          id: 'case-it-1',
          sector: 'it',
          sectorLabel: 'IT',
          year: '2025',
          location: 'Brussel',
          title: 'IT-audit en keuze van geïntegreerde software',
          challenge:
            'Een wildgroei aan losse tools en abonnementen zorgde voor dubbele invoer en onduidelijkheid rond back-ups.',
          solution:
            'Inventarisatie van systemen, helder lastenboek, onafhankelijke vergelijking en toegangsbeveiliging.',
          result:
            'Geïntegreerde dagelijkse sturing, lagere licentiekosten en geteste back-uproutines.',
          metric: '3 → 1',
          metricLabel: 'kernpakketten geconsolideerd',
          image: IMAGES.itWorkspace,
          imageAlt: 'Moderne IT-werkruimte',
        },
        {
          id: 'case-re-1',
          sector: 'real-estate',
          sectorLabel: 'Vastgoed',
          year: '2025',
          location: 'België',
          title: 'Kaderstudie voor modulair woonproject in staal',
          challenge:
            'Een projectdrager wilde traditionele bouw vergelijken met modulair bouwen om budget en timing te beheersen.',
          solution:
            'Kosten- en tijdvergelijking, voorbereidende stappen en technische afstemming met Modura (modura.be).',
          result:
            'Vroege budgetzekerheid en kortere bouwtijd dankzij geprefabriceerde staalstructuur.',
          metric: 'Modura',
          metricLabel: 'rechtstreekse bouwbrug',
          image: IMAGES.moduraHouse,
          imageAlt: 'Modulaire woning met stalen skelet',
        },
      ],
    },
    insightsPage: {
      title: 'Actueel & Insights',
      subtitle: 'Praktische inzichten over transport, IT-modernisering en modulair bouwen in België.',
      readMore: 'Lees artikel',
      close: 'Sluiten',
      items: [
        {
          id: 'insight-transport',
          sector: 'transport',
          sectorLabel: 'Transport',
          date: 'Maart 2026',
          readTime: '4 min',
          title: 'De totale eigendomskost (TCO) van uw vloot beheersen',
          excerpt: 'Welke kostenposten bepalen werkelijk de rendabiliteit per kilometer in België?',
          paragraphs: [
            'Alleen kijken naar het leasebedrag verbergt een groot deel van de echte vlootkosten.',
            'Een volledige TCO bundelt energie, onderhoud, schade, fiscaliteit, tol en stilstand.',
            'Met een eenvoudig maandelijks overzicht stuurt u tijdig bij op vervanging of herallocatie.',
          ],
          image: IMAGES.transportHub,
          imageAlt: 'Luchtfoto van logistieke hub',
        },
        {
          id: 'insight-it',
          sector: 'it',
          sectorLabel: 'IT',
          date: 'Februari 2026',
          readTime: '5 min',
          title: 'Bedrijfssoftware kiezen zonder onnodige complexiteit',
          excerpt: 'Hoe stelt u een helder lastenboek op vóór de gesprekken met leveranciers?',
          paragraphs: [
            'Softwareprojecten lopen vaak vast wanneer prioriteiten niet vooraf scherp zijn gezet.',
            'Maak onderscheid tussen onmisbare kernfuncties, gewenste uitbreidingen en overbodige opties.',
            'Een onafhankelijk advies versnelt de beslissing en verhoogt de adoptie binnen uw team.',
          ],
          image: IMAGES.itWorkspace,
          imageAlt: 'Glazen kantoorgang IT-advies',
        },
        {
          id: 'insight-re',
          sector: 'real-estate',
          sectorLabel: 'Vastgoed',
          date: 'Januari 2026',
          readTime: '4 min',
          title: 'Modulair bouwen met staalframe: de aanpak van Modura',
          excerpt: 'Waarom geprefabriceerde precisie steeds vaker gekozen wordt in België.',
          paragraphs: [
            'Modulaire staalframebouw biedt een gestructureerd antwoord op lange werftijden en budgetonzekerheid.',
            'Gecontroleerde productie verhoogt de maatvastheid met behoud van architecturale vrijheid.',
            'Meer realisaties vindt u op de eigen website van onze bouwafdeling: modura.be.',
          ],
          image: IMAGES.moduraHouse,
          imageAlt: 'Modulaire staalframe woning Modura',
        },
      ],
    },
    contactPage: {
      title: 'Neem contact op',
      subtitle:
        'Een vraag over transportadvies, IT, vastgoed of Modura? Ons kantoor in Brussel staat voor u klaar.',
      mapTitle: 'Locatie maatschappelijke zetel — Brussel',
      mapDirections: 'Open in OpenStreetMap',
      legalSummaryTitle: 'Wettelijke gegevens',
      legalLink: 'Bekijk alle wettelijke vermeldingen',
    },
    legalPages: {
      legalTitle: 'Wettelijke vermeldingen',
      privacyTitle: 'Privacybeleid',
      cookiesTitle: 'Cookiebeheer',
      updatedLabel: 'Laatste update: 2026',
      tabs: { legal: 'Wettelijk', privacy: 'Privacy', cookies: 'Cookies' },
      legalBlocks: [
        {
          heading: 'Uitgever',
          content: [
            'Maatschappelijke naam: Innovatek SRL (commerciële schrijfwijze te bevestigen: Innovatek / Innovatech).',
            'Zetel: Avenue des Croix du Feu 221C, 1020 Brussel, België.',
            'Ondernemingsnummer / BTW: BE 1011.350.803.',
            'Oprichtingsdatum: 09-07-2024.',
            'Geregistreerde activiteit: Handelsbemiddelaar in niet-gespecialiseerde groothandel.',
          ],
        },
        {
          heading: 'Contact',
          content: [
            'E-mail: contact@innovatek.be (voorbeeldadres te bevestigen).',
            'Telefoon: +32 2 000 00 00 (voorbeeldnummer te bevestigen).',
            'Bouwafdeling: Modura — https://modura.be.',
          ],
        },
        {
          heading: 'Intellectuele eigendom',
          content: [
            'Alle teksten, beelden en vormgeving zijn eigendom van Innovatek SRL of worden met toestemming gebruikt.',
            'Bepaalde diensten, cases en contactgegevens zijn illustratief en worden vóór definitieve publicatie bevestigd.',
          ],
        },
        {
          heading: 'Credits 3D-modellen',
          content: [
            'Airbus A350-vliegtuig (plane.glb): amvlab / aircraft-models — Creative Commons Attribution 4.0 International (CC BY 4.0).',
            'Vrachtschip, bestelwagen en kantoortoren: Kenney (Watercraft Kit, Car Kit, City Kit Commercial) — CC0 Publiek domein.',
            'Modulaire woning en IT-werkstation: Quaternius (Buildings Pack 2, Modular Sci-Fi) — CC0 Publiek domein.',
          ],
        },
      ],
      privacyBlocks: [
        {
          heading: 'Verwerking van gegevens',
          content: [
            'Formuliergegevens worden uitsluitend gebruikt om uw aanvraag te beantwoorden.',
            'Gegevens worden nooit verkocht aan derden.',
          ],
        },
        {
          heading: 'Uw rechten (GDPR)',
          content: [
            'U beschikt over recht op inzage, verbetering, verwijdering en bezwaar conform de GDPR-wetgeving.',
          ],
        },
      ],
      cookieIntro: 'U kunt uw voorkeuren hieronder beheren; ze worden lokaal opgeslagen.',
      cookieEssentialTitle: 'Noodzakelijke cookies',
      cookieEssentialDesc: 'Vereist voor de basiswerking en navigatie van de website.',
      cookieAlwaysOn: 'Altijd actief',
      cookiePrefTitle: 'Taalvoorkeur',
      cookiePrefDesc: 'Onthoudt uw gekozen taal (FR, NL of EN) in uw browser.',
      cookieAnalyticsTitle: 'Anonieme statistieken',
      cookieAnalyticsDesc: 'Helpt de inhoud te verbeteren (standaard uitgeschakeld).',
      cookieSave: 'Voorkeuren opslaan',
      cookieSaved: 'Uw voorkeuren zijn opgeslagen.',
    },
    scene3d: {
      all: 'Overzicht',
      transport: 'Transport',
      it: 'IT',
      realEstate: 'Vastgoed',
      ship: 'Zeevaart',
      truck: 'Weg',
      plane: 'Lucht',
      cycleHint: 'Automatische cyclus · klik om een modus te bekijken',
    },
    footer: {
      tagline:
        'Advies in transport, IT en vastgoed vanuit Brussel. Bouwafdeling: Modura.',
      servicesHeading: 'Diensten',
      companyHeading: 'Bedrijf',
      legalHeading: 'Informatie',
      contactHeading: 'Contact',
      legalLink: 'Wettelijke vermeldingen',
      privacyLink: 'Privacy',
      cookiesLink: 'Cookies',
      moduraLink: 'Modura (modura.be)',
      rights: 'Alle rechten voorbehouden.',
      languageLabel: 'Taal',
    },
  },

  en: {
    lang: 'en',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      cases: 'Case Studies',
      insights: 'Insights',
      modura: 'Modura',
      contact: 'Contact',
    },
    hero: {
      line1: 'Strategic clarity',
      line2: 'for three core sectors.',
      subtitle:
        'Innovatek SRL advises Belgian businesses across transport, IT, and real estate — from initial assessment to measurable long-term execution.',
      emailPlaceholder: 'Your work email address',
      cta: 'Get in touch',
      emailSuccess:
        'Thank you. Your email address has been carried over to the contact form below.',
      emailError: 'Please enter a valid email address.',
      metaNote: 'Brussels · BE 1011.350.803 · Advisory & Modura',
    },
    problems: {
      kicker: 'Initial diagnostic',
      title: 'Are you facing these challenges?',
      items: [
        {
          number: '01',
          sector: 'Transport & Logistics',
          title: 'Rising fleet costs and complex routing',
          description:
            'Empty return legs, climbing operating expenses, and Belgian or EU compliance requirements straining daily dispatch.',
        },
        {
          number: '02',
          sector: 'Information Technology',
          title: 'Fragmented tools and operational exposure',
          description:
            'Disconnected software, manual workflows, uncertainty when selecting vendors, and heightened cybersecurity risks.',
        },
        {
          number: '03',
          sector: 'Real Estate',
          title: 'Complex projects without a clear roadmap',
          description:
            'Investment decisions, property valuations, and build coordination demanding tight oversight of budget and timelines.',
        },
      ],
    },
    servicesSection: {
      titleMuted: 'WHAT WE CAN ',
      titleAccent: 'DO FOR YOU',
      subtitle:
        'Three complementary consulting practices based in Brussels, backed by our modular construction branch Modura.',
      bandTitle: 'Planning a modular construction project?',
      bandSubtitle:
        'Discover Modura, Innovatek’s construction branch dedicated to steel-frame modular homes in Belgium.',
      bandCta: 'Visit modura.be',
      exploreLabel: 'Explore practice',
    },
    approach: {
      titleLine1: 'OUR',
      titleLine2: 'APPROACH',
      body:
        'Every engagement opens with a factual assessment, followed by actionable recommendations, hands-on implementation support, and ongoing follow-up. Direct advice grounded in Belgium’s business reality.',
      steps: [
        {
          number: '01',
          title: 'Initial analysis',
          detail: 'Fact-based review identifying immediate priorities.',
        },
        {
          number: '02',
          title: 'Action roadmap',
          detail: 'Concrete scenarios, budget guidance, and realistic milestones.',
        },
        {
          number: '03',
          title: 'Guided execution',
          detail: 'Coordinating teams, suppliers, and technical partners.',
        },
        {
          number: '04',
          title: 'Ongoing follow-up',
          detail: 'Clear indicators, periodic reviews, and pragmatic adjustments.',
        },
      ],
      cta: 'Explore our method',
    },
    referencesSection: {
      titleOutline: 'CASE ',
      titleSolid: 'REFERENCES',
      subtitle:
        'Illustrative engagement snapshots across transport, IT, and real estate — final client testimonials to confirm with Innovatek SRL.',
      seeAll: 'All case studies',
      quotes: [
        {
          quote:
            'A clear reading of our logistics flows and immediately actionable improvements without disrupting daily deliveries.',
          author: 'Logistics Management',
          role: 'Regional carrier · Brabant (sample)',
          sector: 'Transport',
        },
        {
          quote:
            'The IT audit prevented unnecessary renewals and gave us full confidence when selecting our core business platform.',
          author: 'Managing Director',
          role: 'Services SME · Brussels (sample)',
          sector: 'IT',
        },
        {
          quote:
            'Rigorous financial and technical framing prior to acquisition, paired with direct insight into modular steel-frame options via Modura.',
          author: 'Private Investor',
          role: 'Property portfolio · Belgium (sample)',
          sector: 'Real Estate',
        },
        {
          quote:
            'A pragmatic partner able to bridge field operations, IT systems, and long-term site planning.',
          author: 'Operations Lead',
          role: 'B2B distribution · Wallonia (sample)',
          sector: 'Transport & IT',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle: 'Key answers before starting an initial conversation with Innovatek SRL.',
      items: [
        {
          id: 'faq-1',
          question: 'Which sectors does Innovatek SRL advise?',
          answer:
            'Our consulting activity covers three pillars: transport & logistics, information technology (IT), and real estate. For steel-frame modular homes, we connect clients with our dedicated branch Modura (modura.be).',
        },
        {
          id: 'faq-2',
          question: 'Where are you located and where do you operate?',
          answer:
            'Our registered office is located at Avenue des Croix du Feu 221C, 1020 Brussels, Belgium. We work with organizations across Brussels, Wallonia, and Flanders.',
        },
        {
          id: 'faq-3',
          question: 'How is Modura connected to Innovatek SRL?',
          answer:
            'Modura is Innovatek’s construction branch specializing in steel-frame modular houses, operating its own website at https://modura.be.',
        },
        {
          id: 'faq-4',
          question: 'How does an advisory engagement begin?',
          answer:
            'We begin with an exploratory call to clarify your objective, followed by a transparent scope, timeline, and proposal before any commitment.',
        },
        {
          id: 'faq-5',
          question: 'Which languages do you work in?',
          answer:
            'We work fluently in French, Dutch, and English to support seamless communication across Belgian and international partners.',
        },
      ],
    },
    contactSection: {
      titleLine1: 'CONTACT US',
      titleLine2: 'TODAY',
      subtitle:
        'Share a brief overview of your project. Our team responds within 48 business hours.',
      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email address',
        emailPlaceholder: 'name@company.be',
        companyLabel: 'Company',
        companyPlaceholder: 'Company name (optional)',
        phoneLabel: 'Phone',
        phonePlaceholder: '+32 ...',
        serviceLabel: 'Service needed',
        serviceOptions: [
          { value: 'transport', label: 'Transport Consulting' },
          { value: 'it', label: 'IT Consulting' },
          { value: 'real-estate', label: 'Real Estate Consulting' },
          { value: 'modura', label: 'Modura — Modular Construction' },
          { value: 'other', label: 'Other inquiry' },
        ],
        messageLabel: 'Your message',
        messagePlaceholder: 'Briefly outline your context, goals, and target timeline…',
        consent:
          'I agree that the information submitted will be used solely to respond to my inquiry in accordance with the privacy policy.',
        submit: 'Send inquiry',
        successTitle: 'Inquiry received',
        successBody:
          'Thank you for reaching out. This front-end preview confirms your form validation; upon final launch, inquiries route directly to Innovatek SRL.',
        reset: 'Send another message',
        errorRequired: 'Please enter your name, message, and accept the consent checkbox.',
        errorEmail: 'Please provide a valid email address.',
      },
      details: {
        addressLabel: 'Registered office',
        phoneLabel: 'Phone (to confirm)',
        emailLabel: 'Email (to confirm)',
        vatLabel: 'Enterprise / VAT No.',
        hoursLabel: 'Business hours',
        hoursValue: 'Mon – Fri · 09:00 – 18:00',
        moduraLabel: 'Construction branch',
        moduraValue: 'modura.be',
      },
    },
    moduraBanner: {
      kicker: 'Innovatek construction branch',
      title: 'Modura: steel-frame modular homes',
      description:
        'Alongside our real estate advisory practice, Modura delivers steel-frame modular homes in Belgium engineered for precision, predictable schedules, and durability.',
      cta: 'Explore modura.be',
      features: [
        'Precision steel-frame structure',
        'Predictable delivery schedule',
        'Energy-efficient tailored finishes',
      ],
    },
    servicesOverview: {
      title: 'Consulting practices',
      subtitle:
        'Structured advisory across three operational pillars: transport, IT, and real estate.',
      offersNote:
        'Sample service lines below are illustrative and pending final confirmation with Innovatek SRL.',
      exampleOfferTag: 'Indicative offer',
      deliverableLabel: 'Typical deliverable',
      backToAll: 'All services',
      benefitsHeading: 'Key markers',
      offersHeading: 'Indicative service scope (to confirm)',
    },
    services: [
      {
        slug: 'transport',
        path: '/services/transport',
        number: '01',
        title: 'Transport Consulting',
        shortTitle: 'Transport',
        subtitle: 'Logistics optimization, fleet management, and regulatory guidance.',
        heroSummary:
          'We support transport and distribution companies in lowering per-kilometer costs, staying compliant, and structuring dependable delivery operations.',
        overviewDescription:
          'Logistics optimization, fleet management, regulatory assistance, and route planning for resilient operations.',
        image: IMAGES.transportHub,
        imageAlt: 'European logistics hub and commercial fleet',
        ctaLabel: 'Discuss a transport project',
        benefits: [
          { value: '4 pillars', label: 'Operational coverage' },
          { value: 'BE / EU', label: 'Regulatory guidance' },
          { value: 'Tailored', label: 'Rollout plan' },
        ],
        offers: [
          {
            title: 'Logistics optimization',
            description:
              'Analysis of inbound/outbound flows, load factors, and bottlenecks between warehouse and final drop.',
            deliverable: 'Flow map & savings plan',
          },
          {
            title: 'Fleet management',
            description:
              'Total cost of ownership (TCO) tracking, vehicle renewal pacing, and leasing vs. purchase comparisons.',
            deliverable: 'TCO dashboard & fleet scenarios',
          },
          {
            title: 'Regulatory support',
            description:
              'Documentation support covering Belgian and European road freight and urban access obligations.',
            deliverable: 'Compliance checklist',
          },
          {
            title: 'Route planning',
            description:
              'Restructuring dispatch schedules to minimize empty mileage and strengthen on-time delivery.',
            deliverable: 'Routing blueprint',
          },
        ],
        faqIds: ['faq-1', 'faq-4'],
      },
      {
        slug: 'it',
        path: '/services/it',
        number: '02',
        title: 'IT Consulting',
        shortTitle: 'IT',
        subtitle: 'Audits, digital transformation, software selection, and cybersecurity.',
        heroSummary:
          'Independent, clear-headed guidance to align your IT stack, business software, and security posture with operational goals.',
        overviewDescription:
          'IT audits, digital transformation, software selection, cybersecurity, and practical support.',
        image: IMAGES.itWorkspace,
        imageAlt: 'Minimalist modern IT consulting corridor',
        ctaLabel: 'Schedule an IT review',
        benefits: [
          { value: 'Vendor-neutral', label: 'Independent advice' },
          { value: 'SMEs', label: 'Right-sized scope' },
          { value: 'Ongoing', label: 'Post-launch follow-up' },
        ],
        offers: [
          {
            title: 'IT audit',
            description:
              'Objective review of infrastructure, software licenses, vendor dependencies, and continuity risks.',
            deliverable: 'Audit report & priority matrix',
          },
          {
            title: 'Digital transformation',
            description:
              'Phased roadmap to automate repetitive workflows and strengthen data reliability.',
            deliverable: 'Phased IT roadmap',
          },
          {
            title: 'Software selection',
            description:
              'Requirements definition, shortlisting ERP/CRM/TMS platforms, and impartial bid evaluation.',
            deliverable: 'Comparison matrix & recommendation',
          },
          {
            title: 'Cybersecurity & support',
            description:
              'Practical security hygiene (backups, access governance, awareness) and structured user support.',
            deliverable: 'Hardening & governance plan',
          },
        ],
        faqIds: ['faq-4', 'faq-5'],
      },
      {
        slug: 'real-estate',
        path: '/services/real-estate',
        number: '03',
        title: 'Real Estate Consulting',
        shortTitle: 'Real Estate',
        subtitle: 'Investment advice, project management, valuation, and development.',
        heroSummary:
          'Guiding real estate decisions in Belgium from feasibility through delivery — directly connected to our modular branch Modura.',
        overviewDescription:
          'Investment advisory, project management, property valuation, and development support linked to Modura.',
        image: IMAGES.moduraHouse,
        imageAlt: 'Contemporary steel-frame modular house in Belgium',
        ctaLabel: 'Discuss a real estate project',
        benefits: [
          { value: '360°', label: 'Study through follow-up' },
          { value: 'Modura', label: 'Steel-frame branch' },
          { value: 'Brussels', label: 'Local market anchor' },
        ],
        offers: [
          {
            title: 'Investment advisory',
            description:
              'Financial feasibility analysis, rental risk reading, and disciplined acquisition criteria.',
            deliverable: 'Investment brief',
          },
          {
            title: 'Project management',
            description:
              'Coordination across owners, architects, engineers, and contractors to safeguard schedule and budget.',
            deliverable: 'Master schedule & status logs',
          },
          {
            title: 'Property valuation',
            description:
              'Structured perspective on asset potential, observable condition, and value-creation paths.',
            deliverable: 'Valuation assessment',
          },
          {
            title: 'Development support',
            description:
              'Early-stage project framing and direct connection to modular steel-frame options via Modura.',
            deliverable: 'Development scenario study',
          },
        ],
        faqIds: ['faq-3', 'faq-2'],
      },
    ],
    aboutPage: {
      title: 'About Innovatek SRL',
      subtitle:
        'A Brussels advisory firm established on 09-07-2024, pairing cross-sector consulting with steel-frame modular construction.',
      storyTitle: 'Our story',
      storyParagraphs: [
        'Incorporated on 09-07-2024 in Brussels (Avenue des Croix du Feu 221C, 1020 Brussels), Innovatek SRL operates under enterprise number BE 1011.350.803 with the registered activity of non-specialized wholesale trade intermediary.',
        'Responding to partner and client needs, the firm structures its consulting work around three practical pillars: transport, IT, and real estate.',
        'Its construction branch, Modura (modura.be), develops steel-frame modular homes across Belgium, linking real estate strategy with concrete delivery.',
      ],
      facts: [
        { label: 'Legal name', value: 'Innovatek SRL' },
        { label: 'Headquarters', value: 'Av. des Croix du Feu 221C, 1020 Brussels' },
        { label: 'VAT / Enterprise', value: 'BE 1011.350.803' },
        { label: 'Founded', value: '09-07-2024' },
      ],
      missionTitle: 'Our mission',
      missionText:
        'Bring clarity to complex transport, IT, and real estate decisions through grounded, vendor-neutral advice that teams can execute immediately.',
      values: [
        {
          number: '01',
          title: 'Pragmatism',
          description:
            'Recommendations aligned with real budgets, internal bandwidth, and Belgian regulatory realities.',
        },
        {
          number: '02',
          title: 'Clear commitments',
          description:
            'Defined scope from day one, plain-language deliverables, and steady follow-up.',
        },
        {
          number: '03',
          title: 'Cross-sector perspective',
          description:
            'Connecting transport, IT, and real estate surfaces practical efficiencies often missed in silos.',
        },
      ],
      teamTitle: 'Team & leadership',
      teamSubtitle: 'Complementary profiles focused on advisory and project delivery.',
      teamNote: 'Indicative team cards — final names and portraits to be confirmed with the client.',
      team: [
        {
          name: 'Management & Advisory',
          role: 'Founder / Managing Partner',
          bio: 'Strategic direction of Innovatek SRL, partner relationships across Belgium, and coordination with Modura.',
          focus: 'Strategy & Real Estate',
          image: IMAGES.teamPortrait,
          initials: 'MA',
        },
        {
          name: 'Transport Practice',
          role: 'Senior Transport Advisor',
          bio: 'Route structuring, fleet TCO review, and compliance guidance for road freight operators.',
          focus: 'Transport',
          initials: 'TP',
        },
        {
          name: 'IT Practice',
          role: 'IT Advisory Architect',
          bio: 'Systems audits, software selection, cybersecurity hygiene, and digital transformation.',
          focus: 'IT & Digital',
          initials: 'IP',
        },
        {
          name: 'Real Estate & Modura',
          role: 'Project Coordinator',
          bio: 'Property assessments, investment framing, and technical liaison with modura.be.',
          focus: 'Real Estate & Modura',
          initials: 'RM',
        },
      ],
      methodTitle: 'Our method',
      methodSubtitle: 'From initial analysis through ongoing follow-up.',
      methodSteps: [
        {
          number: '01',
          title: 'Initial analysis',
          description: 'Scoping interview, document review, and site visit where helpful to establish a clear baseline.',
          output: 'Concise diagnostic',
        },
        {
          number: '02',
          title: 'Solution design',
          description: 'Comparative scenarios balancing cost, schedule, risk, and operational impact.',
          output: 'Action plan',
        },
        {
          number: '03',
          title: 'Guided rollout',
          description: 'Vendor oversight, decision support, and coordination with internal teams.',
          output: 'Validated milestones',
        },
        {
          number: '04',
          title: 'Follow-up & tuning',
          description: 'Periodic check-ins to track progress and anchor results over time.',
          output: 'Performance review',
        },
      ],
    },
    casesPage: {
      title: 'References & case studies',
      subtitle:
        'How structured consulting resolves real operational bottlenecks across transport, IT, and real estate.',
      note: 'Illustrative sample cases provided as a template — to be replaced with validated Innovatek SRL client engagements.',
      filterAll: 'All sectors',
      challengeLabel: 'Challenge',
      solutionLabel: 'Solution',
      resultLabel: 'Result',
      items: [
        {
          id: 'case-transport-1',
          sector: 'transport',
          sectorLabel: 'Transport',
          year: '2025',
          location: 'Brabant & Brussels',
          title: 'Route restructuring and fleet TCO visibility',
          challenge:
            'A regional distributor experienced rising fuel costs and frequent empty return legs between Brussels and Antwerp.',
          solution:
            'Full review of dispatch logs, zoned delivery windows, and monthly per-vehicle TCO tracking.',
          result:
            'Lower empty mileage, clearer per-route margins, and evidence-backed fleet renewal decisions.',
          metric: '−14%',
          metricLabel: 'empty mileage (sample scenario)',
          image: IMAGES.transportHub,
          imageAlt: 'Commercial European logistics fleet',
        },
        {
          id: 'case-it-1',
          sector: 'it',
          sectorLabel: 'IT',
          year: '2025',
          location: 'Brussels',
          title: 'IT audit and integrated software selection',
          challenge:
            'Overlapping spreadsheets and disconnected subscriptions created manual re-entry and unclear backup procedures.',
          solution:
            'Systems inventory, concise RFP, neutral comparison of three tools, and access security hardening.',
          result:
            'Unified daily operations, fewer redundant licenses, and tested backup routines.',
          metric: '3 → 1',
          metricLabel: 'core tools consolidated (sample)',
          image: IMAGES.itWorkspace,
          imageAlt: 'Modern IT consulting office',
        },
        {
          id: 'case-re-1',
          sector: 'real-estate',
          sectorLabel: 'Real Estate',
          year: '2025',
          location: 'Belgium',
          title: 'Feasibility framing for steel-frame modular housing',
          challenge:
            'A developer needed to benchmark conventional masonry against modular construction for budget and timeline predictability.',
          solution:
            'Cost/schedule comparison, permitting checkpoints, and technical coordination with Modura (modura.be).',
          result:
            'Upfront budget clarity and a shortened build calendar enabled by steel-frame prefabrication.',
          metric: 'Modura',
          metricLabel: 'direct construction bridge',
          image: IMAGES.moduraHouse,
          imageAlt: 'Steel-frame modular residence',
        },
      ],
    },
    insightsPage: {
      title: 'News & Insights',
      subtitle:
        'Practical notes on Belgian transport operations, IT modernization, and steel-frame modular construction.',
      readMore: 'Read article',
      close: 'Close',
      items: [
        {
          id: 'insight-transport',
          sector: 'transport',
          sectorLabel: 'Transport',
          date: 'March 2026',
          readTime: '4 min',
          title: 'Managing fleet Total Cost of Ownership (TCO) in Belgium',
          excerpt: 'Beyond monthly lease rates, which lines truly drive cost per kilometer?',
          paragraphs: [
            'Tracking only the monthly lease payment hides a substantial share of real fleet expenses.',
            'A complete TCO view brings together fuel or energy, maintenance, claims, regional taxes, tolls, and downtime.',
            'A concise monthly dashboard highlights underperforming assets early and informs renewal timing.',
          ],
          image: IMAGES.transportHub,
          imageAlt: 'Aerial view of a European freight hub',
        },
        {
          id: 'insight-it',
          sector: 'it',
          sectorLabel: 'IT',
          date: 'February 2026',
          readTime: '5 min',
          title: 'Selecting business software without paying for bloat',
          excerpt: 'How to draft focused requirements before inviting vendor demos.',
          paragraphs: [
            'Software projects rarely stumble on technology alone; they falter when operational priorities remain blurred.',
            'Separate day-one essentials from six-month enhancements and rare edge-case features.',
            'An independent assessment upfront accelerates selection and protects user adoption.',
          ],
          image: IMAGES.itWorkspace,
          imageAlt: 'Glass corridor inside an IT consultancy',
        },
        {
          id: 'insight-re',
          sector: 'real-estate',
          sectorLabel: 'Real Estate',
          date: 'January 2026',
          readTime: '4 min',
          title: 'Steel-frame modular homes: inside the Modura approach',
          excerpt: 'Why controlled prefabrication is gaining traction across Belgian housing projects.',
          paragraphs: [
            'Longer site schedules and cost swings make steel-frame modular construction a compelling, structured alternative.',
            'Factory fabrication reduces weather delays and keeps architectural tolerances crisp.',
            'Explore completed designs and specifications on our construction branch website: modura.be.',
          ],
          image: IMAGES.moduraHouse,
          imageAlt: 'Modura modular steel-frame home',
        },
      ],
    },
    contactPage: {
      title: 'Contact us',
      subtitle:
        'Questions about transport, IT, real estate advisory, or Modura? Our Brussels office is ready to help.',
      mapTitle: 'Registered office location — Brussels',
      mapDirections: 'Open in OpenStreetMap',
      legalSummaryTitle: 'Legal details',
      legalLink: 'View full legal notice',
    },
    legalPages: {
      legalTitle: 'Legal notice',
      privacyTitle: 'Privacy policy',
      cookiesTitle: 'Cookie preferences',
      updatedLabel: 'Last updated: 2026',
      tabs: { legal: 'Legal notice', privacy: 'Privacy', cookies: 'Cookies' },
      legalBlocks: [
        {
          heading: 'Publisher',
          content: [
            'Legal name: Innovatek SRL (commercial spelling to confirm with client: Innovatek / Innovatech).',
            'Registered office: Avenue des Croix du Feu 221C, 1020 Brussels, Belgium.',
            'Enterprise / VAT number: BE 1011.350.803.',
            'Founded: 09-07-2024.',
            'Registered activity: Non-specialized wholesale trade intermediary.',
          ],
        },
        {
          heading: 'Contact',
          content: [
            'Email: contact@innovatek.be (placeholder to confirm).',
            'Phone: +32 2 000 00 00 (placeholder to confirm).',
            'Modular construction branch: Modura — https://modura.be.',
          ],
        },
        {
          heading: 'Intellectual property',
          content: [
            'Text, layouts, and visual elements on this site belong to Innovatek SRL or are used with permission.',
            'Certain advisory packages, illustrative cases, and contact coordinates are placeholders pending final client confirmation.',
          ],
        },
        {
          heading: '3D model credits',
          content: [
            'Airbus A350 aircraft (plane.glb): amvlab / aircraft-models — licensed under Creative Commons Attribution 4.0 International (CC BY 4.0).',
            'Cargo ship, delivery truck, and commercial tower: Kenney (Watercraft Kit, Car Kit, City Kit Commercial) — CC0 Public Domain.',
            'Modular house and IT workstation: Quaternius (Buildings Pack 2, Modular Sci-Fi) — CC0 Public Domain.',
          ],
        },
      ],
      privacyBlocks: [
        {
          heading: 'Data collection & purpose',
          content: [
            'Details submitted through the contact form are used solely to respond to your inquiry.',
            'Personal data is never sold or shared for third-party advertising.',
          ],
        },
        {
          heading: 'Your GDPR rights',
          content: [
            'You retain the right to access, correct, delete, or restrict processing of your personal data under EU GDPR.',
          ],
        },
      ],
      cookieIntro: 'Manage your local browser preferences below.',
      cookieEssentialTitle: 'Strictly necessary cookies',
      cookieEssentialDesc: 'Required for core site navigation and interface stability.',
      cookieAlwaysOn: 'Always active',
      cookiePrefTitle: 'Language preference',
      cookiePrefDesc: 'Stores your selected site language (FR, NL, or EN) in local storage.',
      cookieAnalyticsTitle: 'Anonymous analytics',
      cookieAnalyticsDesc: 'Helps improve content quality (disabled by default).',
      cookieSave: 'Save preferences',
      cookieSaved: 'Your preferences have been saved.',
    },
    scene3d: {
      all: 'Overview',
      transport: 'Transport',
      it: 'IT',
      realEstate: 'Real Estate',
      ship: 'Sea',
      truck: 'Road',
      plane: 'Air',
      cycleHint: 'Auto-cycling · select any mode to inspect',
    },
    footer: {
      tagline:
        'Transport, IT, and real estate advisory based in Brussels. Construction branch: Modura.',
      servicesHeading: 'Services',
      companyHeading: 'Company',
      legalHeading: 'Legal',
      contactHeading: 'Contact',
      legalLink: 'Legal notice',
      privacyLink: 'Privacy',
      cookiesLink: 'Cookies',
      moduraLink: 'Modura (modura.be)',
      rights: 'All rights reserved.',
      languageLabel: 'Language',
    },
  },
};

export function getServiceBySlug(lang: Lang, slug: ServiceSlug): ServiceDetailContent {
  return (
    SITE_CONTENT[lang].services.find((s) => s.slug === slug) ??
    SITE_CONTENT[lang].services[0]
  );
}
