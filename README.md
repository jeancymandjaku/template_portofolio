# Portfolio personnel

Portfolio personnel construit avec Next.js et React. Le site présente un profil, les services proposés, une sélection de projets et un formulaire de contact, le tout dans une interface responsive avec thème clair/sombre et animations d'apparition.

## Aperçu

L'application est une page unique composée des sections suivantes :

- **Accueil** : introduction, présentation et appels à l'action.
- **À propos** : informations personnelles, formation et expérience projet.
- **Services** : web design, application mobile, UI/UX et design graphique.
- **Travaux** : grille de projets alimentée par des données locales.
- **Contact** : formulaire d'envoi via Web3Forms.
- **Navigation** : ancres vers les sections, menu mobile et bouton de changement de thème.

Les animations sont déclenchées au défilement grâce à Motion. Le choix du thème est conservé dans `localStorage` et respecte le thème système lors de la première visite.

## Technologies

- [Next.js 16](https://nextjs.org/) avec App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) pour la configuration et le layout
- JavaScript/JSX pour les composants de présentation
- [Tailwind CSS](https://tailwindcss.com/) pour les styles utilitaires
- [Motion](https://motion.dev/) pour les animations
- `next/font` avec les polices Outfit et Ovo
- [Web3Forms](https://web3forms.com/) pour le formulaire de contact

## Prérequis

- Node.js 20.9 ou une version plus récente
- npm 10 ou une version compatible
- Un navigateur récent

Vérifier les versions installées :

```bash
node --version
npm --version
```

## Installation

Depuis le dossier du projet :

```bash
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000). Les modifications des fichiers sont rechargées automatiquement.

## Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance Next.js en mode développement. |
| `npm run build` | Génère la version de production et vérifie la compilation. |
| `npm run start` | Démarre le serveur Next.js après un build. |
| `npm run lint` | Exécute ESLint sur le projet. |

Avant une mise en ligne, exécuter au minimum :

```bash
npm run lint
npm run build
```

## Structure du projet

```text
.
├── app/
│   ├── components/       # Sections et éléments réutilisables de la page
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Navbar.jsx
│   │   ├── Services.jsx
│   │   └── Work.jsx
│   ├── globals.css        # Directives Tailwind et styles globaux
│   ├── layout.tsx         # Layout racine, polices et métadonnées
│   └── page.tsx           # Composition de la page d'accueil
├── assets/
│   ├── assets.js          # Imports d'images et données du portfolio
│   └── public/            # Ressources importées depuis les composants
├── public/                # Images accessibles avec une URL absolue
├── next.config.ts         # Configuration Next.js
├── tailwind.config.js     # Configuration des couleurs et utilitaires Tailwind
├── postcss.config.mjs     # Intégration PostCSS/Tailwind
└── package.json           # Dépendances et scripts npm
```

## Personnalisation

### Textes et informations

Les textes visibles sont directement définis dans les composants de `app/components/`. Modifier notamment `Header.jsx`, `About.jsx`, `Services.jsx` et `Footer.jsx` pour adapter le profil, les descriptions et les coordonnées.

### Projets et services

Les cartes du portfolio sont centralisées dans `assets/assets.js` :

- `workData` contient le titre, la description et l'image de chaque projet ;
- `serviceData` contient l'icône, le titre, la description et le lien de chaque service ;
- `infoList` contient les informations de présentation ;
- `toolsData` contient les logos des outils utilisés.

Pour ajouter un projet, ajouter un objet à `workData` et placer l'image correspondante dans `public/`. Les chemins comme `/work-1.png` sont résolus depuis le dossier `public/`.

### Images et logos

Les images importées avec `import` sont déclarées dans `assets/assets.js`, puis utilisées via l'objet `assets`. Les images référencées par un chemin commençant par `/` doivent être placées dans `public/`.

Pour remplacer le logo, le portrait ou une icône :

1. Ajouter le nouveau fichier dans le dossier d'assets approprié.
2. L'importer dans `assets/assets.js`.
3. L'ajouter à l'objet `assets` si elle est utilisée par plusieurs composants.
4. Mettre à jour le composant concerné.

Les composants utilisent `next/image` ; les nouvelles images doivent donc posséder un `alt` pertinent lorsqu'elles transmettent une information.

### Couleurs et thème sombre

Les couleurs et utilitaires personnalisés sont définis dans `tailwind.config.js`. Le thème sombre est appliqué avec la classe `dark` sur l'élément `<html>`. La logique de bascule se trouve dans `app/page.tsx`, tandis que les variantes visuelles sont présentes dans les composants avec des classes `dark:`.

### Métadonnées et langue

Le titre et la description SEO se trouvent dans `app/layout.tsx`, dans l'objet `metadata`. Le même fichier définit également la langue du document avec l'attribut `lang`.

## Formulaire de contact

`app/components/Contact.jsx` envoie les champs `name`, `email` et `message` à l'API Web3Forms. Le formulaire nécessite une clé d'accès Web3Forms valide. La clé actuellement utilisée dans le composant correspond à la configuration existante du projet ; pour une utilisation personnelle ou publique, créer sa propre clé depuis le tableau de bord Web3Forms et la remplacer.

Le formulaire dépend d'un accès réseau vers `https://api.web3forms.com/submit`. Tester l'envoi sur un environnement de développement avant le déploiement et vérifier le message de résultat affiché après la soumission.

## Déploiement

### Vercel

Le déploiement le plus simple consiste à importer le dépôt dans [Vercel](https://vercel.com/), puis à conserver les valeurs suivantes :

- **Build command** : `npm run build`
- **Install command** : `npm install`
- **Start command** : gérée automatiquement par Next.js

Vercel détecte automatiquement Next.js et crée une URL de prévisualisation pour chaque modification selon la configuration du dépôt.

### Autre hébergeur Node.js

Construire puis démarrer l'application :

```bash
npm install
npm run build
npm run start
```

Le serveur écoute par défaut sur le port `3000`. Le port peut être changé avec la variable d'environnement `PORT` selon les possibilités de l'hébergeur.

## Bonnes pratiques de contribution

1. Créer une branche dédiée à la modification.
2. Conserver les données de contenu dans `assets/assets.js` lorsque c'est possible.
3. Vérifier l'affichage sur mobile et desktop.
4. Exécuter `npm run lint` et `npm run build` avant de proposer la modification.
5. Vérifier les liens d'ancrage, les images et le formulaire de contact.

## Ressources utiles

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation Motion](https://motion.dev/docs)
- [Documentation Web3Forms](https://docs.web3forms.com/)
