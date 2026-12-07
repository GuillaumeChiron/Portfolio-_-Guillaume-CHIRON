import type {
  ClientProject,
  CodeField,
  Fact,
  Link,
  PersonalProject,
  SmallProject,
  StackGroup,
} from '@/types/portfolio'

/**
 * Contenu du site
 */

export const profile = {
  name: 'Guillaume Chiron',
  title: 'Développeur logiciel · Python · Django · Vue.js',
  pitch:
    'Je conçois des applications web et des API REST robustes. Backend, architecture logicielle et qualité du code.',
  availability: 'Disponible — CDI & missions freelance',
  email: 'guillaumechiron4@gmail.com',
  cv: '/cv/Guillaume-Chiron-CV.pdf',
  sourceCode: 'https://github.com/GuillaumeChiron/Portfolio-_-Guillaume-CHIRON',
}

/** Fenêtre de code du hero (classe Python) */
export const codeWindow = {
  filename: 'developpeur.py',
  className: 'Developpeur',
  fields: [
    { key: 'nom', value: profile.name },
    { key: 'role', value: 'Développeur logiciel' },
    { key: 'backend', value: ['Python', 'Django', 'DRF'] },
    { key: 'frontend', value: ['Vue.js', 'TypeScript'] },
    { key: 'tests', value: 'Pytest' },
    { key: 'dispo', value: ['CDI', 'Freelance'] },
  ] satisfies CodeField[],
  comment: '>>> Developpeur().contacter()',
}

export const socials: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/guillaume-chiron-a308a7256/' },
  { label: 'GitHub', href: 'https://github.com/GuillaumeChiron' },
]

export const navLinks: Link[] = [
  { label: '01. stack', href: '#stack' },
  { label: '02. réalisations', href: '#clients' },
  { label: '03. projets', href: '#projets' },
  { label: '04. à propos', href: '#apropos' },
  { label: '05. contact', href: '#contact' },
]

export const stack: StackGroup[] = [
  { name: 'backend', items: ['Python', 'Django', 'Django REST', 'Flask'] },
  { name: 'frontend', items: ['Vue.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind'] },
  { name: 'données', items: ['PostgreSQL', 'MySQL', 'SQLite', 'SQLAlchemy'] },
  { name: 'outils', items: ['Git', 'GitHub', 'Docker', 'Pytest', 'VS Code'] },
]

export const clientProjects: ClientProject[] = [
  {
    name: 'Carrosserie Cap Océan',
    kind: 'Mission freelance · Site vitrine',
    description:
      'Un site vitrine pour une carrosserie automobile : présenter les prestations, rassurer avec les avis clients et transformer les visites en demandes de rendez-vous.',
    features: ['Responsive', 'formulaire de RDV', 'avis Google', 'SEO'],
    tags: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
    url: 'https://www.carrosserie-capocean.fr',
    displayUrl: 'carrosserie-capocean.fr',
    screenshots: {
      desktop: {
        src: '/images/capocean-desktop-1600.webp',
        srcset: '/images/capocean-desktop-800.webp 800w, /images/capocean-desktop-1600.webp 1600w',
        alt: "Page d'accueil du site Carrosserie Cap Océan sur ordinateur",
      },
      mobile: {
        src: '/images/capocean-mobile-400.webp',
        alt: 'Le site Carrosserie Cap Océan sur mobile',
      },
    },
  },
]

export const personalProjects: PersonalProject[] = [
  {
    name: 'SoftDesk',
    kind: 'API REST sécurisée',
    description:
      "Une API pour gérer des projets collaboratifs, leurs issues et commentaires. Chaque ressource est protégée par des permissions sur mesure : seul l'auteur modifie, seuls les contributeurs consultent.",
    highlights: ['JWT', 'permissions personnalisées', 'pagination', 'validation des données'],
    tags: ['Python', 'Django REST Framework', 'JWT'],
    repo: 'https://github.com/GuillaumeChiron/SoftDesk',
  },
  {
    name: 'CRM Epic Events',
    kind: 'Gestion commerciale',
    description:
      'Un CRM pour une entreprise événementielle : clients, contrats et événements centralisés, avec des droits différents selon le rôle de chaque collaborateur.',
    highlights: ['Modélisation relationnelle', 'ORM', 'migrations', 'architecture en couches'],
    tags: ['Python', 'MySQL', 'SQLAlchemy', 'Alembic'],
    repo: 'https://github.com/GuillaumeChiron/CRM-Epic-Events',
  },
]

export const otherProjects: SmallProject[] = [
  {
    name: 'OC Lettings',
    description: "Maintenance, tests et déploiement d'une app Django.",
    stack: ['Django', 'Docker'],
    repo: 'https://github.com/GuillaumeChiron/Python-OC-Lettings-FR',
  },
  {
    name: 'LITRevu',
    description: 'App Django de critiques de livres entre utilisateurs.',
    stack: ['Django'],
    repo: 'https://github.com/GuillaumeChiron/Django-LITRevu',
  },
  {
    name: 'GUDLFT',
    description: 'Correction de bugs et tests automatisés sur une app Flask.',
    stack: ['Flask', 'Pytest'],
    repo: 'https://github.com/GuillaumeChiron/GUDLFT',
  },
  {
    name: 'JustStreamIt',
    description: 'Catalogue de films alimenté par une API REST.',
    stack: ['JavaScript', 'API REST'],
    repo: 'https://github.com/GuillaumeChiron/JustStreamIt',
  },
]

export const about = {
  title: 'Du code propre, testé, qui tient la route.',
  text: "Passé par la gestion d'entreprise et la logistique avant de me former au développement logiciel, je garde toujours en tête les besoins concrets des utilisateurs. J'aime surtout le backend, l'architecture logicielle et le code bien testé. En freelance, j'aide aussi des entreprises locales à soigner leur présence en ligne.",
  facts: [
    { label: 'basé à', value: 'Paris' },
    { label: 'disponible pour', value: 'CDI · Freelance' },
    { label: 'mode de travail', value: 'Sur site ou à distance' },
  ] satisfies Fact[],
}
