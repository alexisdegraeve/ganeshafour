# AGENTS.md — Ganesha Four

## Aperçu du projet
- **Nom** : Ganesha Four (`ganeshafour`)
- **Type** : jeu web front-end (Puissance 4 / Connect 4).
- **Règle de base** : jeu Puissance 4 classique sur une grille de 6 lignes × 7 colonnes.
- **Concept** : le joueur humain affronte l'ordinateur.
  - **Joueur (1)** = jetons bleus
  - **Ordinateur (2)** = jetons rouges
- **Design** : design réalisé par l'auteur du projet (identité visuelle Ganesha, fond dégradé rouge/noir, plateau sombre, logo Ganesha).

## Stack technique
- **Framework** : Angular 19 (composants standalone).
- **Langage** : TypeScript, HTML, SCSS.
- **UI** : Bootstrap 5 + Bootstrap Icons (importés globalement via `angular.json`).
- **Build / dev** : Angular CLI (`@angular-devkit/build-angular`).
- **Tests** : Karma + Jasmine (configuration Angular par défaut).
- **Pas de backend** : application 100% front-end.

## Structure du projet
```
ganeshafour/
├── public/
│   ├── img/
│   │   └── logo.svg              # Logo du jeu affiché en haut de l'écran
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── index.html                # Template HTML (titre: "Ganesha Four")
│   ├── main.ts                   # Point d'entrée Angular (bootstrapApplication)
│   ├── styles.scss               # Styles globaux (fond dégradé, layout body)
│   └── app/
│       ├── app.component.*       # Composant racine (RouterOutlet)
│       ├── app.config.ts         # Configuration Angular (router, zone change detection)
│       ├── app.routes.ts         # Routes : /game (défaut) + fallback 404
│       ├── game/
│       │   └── game.component.*  # Écran de jeu : logo + plateau
│       ├── board/
│       │   └── board.component.* # Plateau 6x7, logique de jeu, IA, rendu des jetons
│       └── error404/
│           └── error404.component.* # Page 404
├── angular.json                  # Configuration Angular CLI (styles/scripts Bootstrap)
├── package.json
└── tsconfig*.json
```

## Commandes
Exécuter depuis le dossier `ganeshafour/` :
- `npm install` — installe les dépendances.
- `npm start` (ou `ng serve`) — lance le serveur de développement sur `http://localhost:4200/`.
- `npm run build` — build de production dans `dist/ganeshafour/`.
- `npm test` — lance les tests unitaires (Karma/Jasmine).
- `npm run watch` — build en mode watch (configuration development).

## Règles du jeu (Puissance 4)
- Grille de **6 lignes × 7 colonnes** (42 emplacements).
- Le joueur joue les jetons **bleus** (`1`), l'ordinateur joue les jetons **rouges** (`2`).
- Le joueur commence.
- Tour par tour : le joueur clique une case/colonne, le jeton tombe sur la **case vide la plus basse** de la colonne. Puis l'ordinateur joue automatiquement après un court délai (~500 ms).
- **IA de l'ordinateur** (simple) :
  1. Attaque : si l'ordinateur peut aligner/compléter un groupe avantageux (détection >= 3), il joue le coup.
  2. Blocage : sinon, si le joueur a un alignement menaçant (>= 3), il tente de bloquer.
  3. Sinon : joue un coup aléatoire dans une colonne disponible.
- **Victoire** : 4 jetons identiques alignés (horizontalement, verticalement ou en diagonale).
  - 4 jetons du joueur alignés → "YOU WIN!"
  - 4 jetons de l'ordinateur alignés → "YOU LOSE!"
- **Fin de partie** : le plateau est masqué et l'écran de résultat s'affiche avec un bouton pour relancer.

## Comportement UI actuel
- **Écran initial** : logo Ganesha Four + bouton **START** (jaune, style sombre).
- **Partie en cours** : plateau 6x7 affiché ; clic sur une colonne/case pour jouer ; le dernier jeton posé a une animation de chute (`drop`). Bouton **STOP** pour arrêter la partie.
- **Fin de partie** : message de résultat (YOU WIN / YOU LOSE) avec icône (trophée / emoji) et bouton **START** pour rejouer.
- **Responsive** : plateau et cases réduits sur mobile (<= 768px).

## Conventions et notes pour les agents
- Garder le projet simple (pas de backend, pas de state manager externe).
- Conserver la logique de jeu dans `src/app/board/board.component.ts` et le rendu dans le template/scss du board.
- Préserver l'identité visuelle existante (dégradé rouge/noir, plateau sombre, jetons bleu/rouge, accent jaune, logo) sauf demande explicite.
- Bootstrap et Bootstrap Icons sont importés globalement dans `angular.json` ; les icônes sont utilisées dans les templates (`bi-play-fill`, `bi-stop-fill`, `bi-trophy-fill`, etc.).
- Les assets publics sont servis depuis `public/` et référencés par un chemin absolu (ex. `/img/logo.svg`).
- Le routage est minimal : `/game` est la route par défaut, `**` redirige vers la page 404.
- Projet Angular standalone (pas de NgModule).
