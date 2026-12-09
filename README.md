# Portfolio Lucas SONG — version React

Portage en React (Vite) du portfolio HTML / CSS / JS.

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Structure

```
src/
├── main.jsx            point d'entrée
├── App.jsx             assemble les sections + visionneuse PDF
├── index.css           styles globaux (couleurs, polices, boutons)
├── components/         une section = un composant + son fichier CSS
│   ├── Section.jsx     gabarit commun (label + titre + apparition au scroll)
│   ├── Modal.jsx       fenêtre <dialog> pilotée par React
│   └── reactbits/      petits effets inspirés de React Bits (reactbits.dev)
│       ├── FadeContent  apparition en fondu au scroll
│       ├── ShinyText    reflet animé sur un texte
│       ├── SpotlightCard halo qui suit la souris sur les cartes
│       └── CountUp      compteur animé (chiffres du stage)
├── data/               contenu (projets, stage, tableau BTS, veilles)
├── hooks/              useTheme (clair/sombre), useParallax (fond), useInView (élément visible ?)
└── assets/img/         images importées par Vite
public/assets/          PDF (CV, tableau E5)
```

## Nommage des classes CSS

Chaque classe commence par le nom du fichier, puis `__` et le nom de l'élément :
`hero__title`, `projects__card`, `veilles__stats`…
Les boutons communs sont dans `index.css` : `btn`, `btn__primary`, `btn__small`.

Pour modifier le contenu (ajouter un projet, une réalisation au tableau BTS…),
il suffit généralement d'éditer les fichiers de `src/data/`.
