# Portfolio — Guillaume Chiron

**Développeur Python · Django** — je conçois des applications web et des API REST robustes,
avec une attention particulière à l'architecture logicielle et à la qualité du code.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![Django REST Framework](https://img.shields.io/badge/Django_REST_Framework-A30000?style=flat-square&logo=django&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Pytest](https://img.shields.io/badge/Pytest-0A9EDC?style=flat-square&logo=pytest&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

<!-- TODO après le déploiement Vercel : remplacer par le lien du site -->

**Site en ligne :** _bientôt disponible_ · [LinkedIn](https://www.linkedin.com/in/guillaume-chiron-a308a7256/) · [GitHub](https://github.com/GuillaumeChiron)

![Aperçu du portfolio](public/images/og-image.png)

---

## À propos de ce dépôt

Ce dépôt contient le code source de mon portfolio : une application monopage qui présente
mon profil, ma stack technique, mes réalisations client et mes projets personnels.

Ce portfolio est réalisé avec :

![Vue.js](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

## Points techniques

### Architecture

- **Contenu séparé de l'affichage** : tous les textes, projets et liens sont centralisés dans
  `src/data/portfolio.ts`. Les composants ne contiennent que de la présentation.
- **Typage strict** : chaque donnée est décrite par une interface TypeScript
  (`noUncheckedIndexedAccess` activé). Un champ manquant est signalé dès la compilation.
- **Composants réutilisables** : une section = un composant, et les éléments communs
  (boutons, tags, titres, icônes) sont regroupés dans `components/ui/`.
- **Design tokens** : couleurs, polices et conteneur de page définis une seule fois dans le
  thème Tailwind (`@theme`, `@utility`).

### Accessibilité

- Structure HTML sémantique et hiérarchie de titres cohérente.
- Menu mobile accessible : état annoncé (`aria-expanded`), fermeture avec Échap, retour du focus.
- Navigation complète au clavier, avec un focus visible.
- Indications pour les lecteurs d'écran (liens ouvrant un nouvel onglet, confirmation de copie,
  éléments décoratifs masqués).
- Zones cliquables d'au moins 44 px et respect de la préférence « mouvement réduit ».

### Performance

- **Images optimisées** : captures converties en WebP et servies à la bonne taille selon
  l'écran (`srcset`). Leur poids passe de 350 Ko à 50–80 Ko.
- **Polices auto-hébergées** (Fontsource) : aucune requête vers un service tiers, ce qui
  accélère l'affichage et évite de transmettre l'IP des visiteurs (RGPD).
- Dimensions d'images déclarées pour éviter les décalages de mise en page, et chargement
  différé des images.

### SEO et partage

- Balises Open Graph et Twitter Card avec une image d'aperçu dédiée.
- Données structurées JSON-LD (`Person`) pour les moteurs de recherche.

### Qualité du code

- **oxlint** et **ESLint** pour l'analyse statique, **Prettier** pour le formatage.
- Vérification des types avec `vue-tsc` à chaque build.

## Structure du projet

```
├── images-source/            Originaux des captures d'écran (non publiés)
├── public/                   Fichiers servis tels quels (CV, images, icônes)
├── scripts/
│   └── optimize-images.mjs   Génération des images WebP
├── src/
│   ├── assets/main.css       Thème Tailwind (couleurs, polices, conteneur)
│   ├── components/           Une section du site = un composant
│   │   └── ui/               Composants réutilisables (boutons, tags, icônes)
│   ├── data/portfolio.ts     Tout le contenu du site
│   ├── types/portfolio.ts    Interfaces TypeScript du contenu
│   ├── App.vue               Assemblage des sections
│   └── main.ts               Point d'entrée
└── index.html                Métadonnées SEO et partage
```

## Lancer le projet en local

**Prérequis :** Node.js 22.18+ (ou 24.12+) et [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Le site est alors accessible sur http://localhost:5173.

| Commande       | Rôle                                                    |
| -------------- | ------------------------------------------------------- |
| `pnpm dev`     | Serveur de développement avec rechargement automatique  |
| `pnpm build`   | Vérification des types et build de production (`dist/`) |
| `pnpm preview` | Prévisualisation du build de production                 |
| `pnpm lint`    | Analyse et correction du code (oxlint + ESLint)         |
| `pnpm format`  | Formatage du code avec Prettier                         |
| `pnpm images`  | Génération des images WebP à partir de `images-source/` |

## Déploiement

Le site est déployé sur **Vercel**, qui détecte Vite automatiquement.
Chaque push sur la branche `main` déclenche un nouveau déploiement.

## Contact

Je suis disponible pour un **CDI** ou des **missions freelance**, sur site à Paris ou à distance.

- LinkedIn : [Guillaume Chiron](https://www.linkedin.com/in/guillaume-chiron-a308a7256/)
- GitHub : [@GuillaumeChiron](https://github.com/GuillaumeChiron)

## Droits

Le code de ce dépôt est consultable librement. Le contenu personnel (textes, CV, images)
reste ma propriété et n'est pas réutilisable.
