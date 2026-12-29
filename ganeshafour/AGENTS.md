# AGENTS.md — Ganesha Four

## Aperçu du projet
- **Nom** : Ganesha Four (`ganeshafour`)
- **Type** : jeu web front-end (Puissance 4 / Connect 4).
- **Règle de base** : Puissance 4 classique sur une grille de **6 lignes × 7 colonnes**.
- **Concept** : le joueur humain affronte l'ordinateur.
  - **Joueur (1)** = jetons bleus
  - **Ordinateur (2)** = jetons rouges
- **Design** : design réalisé par l'auteur du projet (identité visuelle Ganesha, fond dégradé rouge/noir, plateau sombre, accents dorés) puis peaufiné en UI moderne/pro (glassmorphism léger, animations, responsive).
- **Langues** : interface bilingue **français / anglais** (bascule FR/EN dans l'UI).

## Stack technique
- **Framework** : Angular 19 (composants standalone).
- **Langage** : TypeScript, HTML, SCSS.
- **UI** : Bootstrap 5 (CSS/JS) + Bootstrap Icons, police Google Fonts `Outfit`.
- **Build / dev** : Angular CLI (`@angular-devkit/build-angular`).
- **Tests** : Karma + Jasmine (configuration Angular par défaut).
- **Pas de backend** : application 100% front-end.

## Structure du projet
```
ganeshafour/
├── public/
│   ├── img/
│   │   └── logo.svg              # Logo du jeu
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── index.html                # Template HTML (fonts, titre "Ganesha Four")
│   ├── main.ts                   # Point d'entrée Angular
│   ├── styles.scss               # Styles globaux (fond, variables, typographie)
│   └── app/
│       ├── app.component.*       # Composant racine (RouterOutlet)
│       ├── app.config.ts         # Configuration Angular
│       ├── app.routes.ts         # Routes : /game (défaut) + fallback 404
│       ├── game/
│       │   └── game.component.*  # Shell de page : logo, tagline, footer, board
│       ├── board/
│       │   └── board.component.* # Logique + UI du jeu (plateau, IA, timer, i18n, résultats)
│       └── error404/
│           └── error404.component.* # Page 404
├── angular.json
├── package.json
└── tsconfig*.json
```

## Commandes
Exécuter depuis le dossier `ganeshafour/` :
- `npm install` — installe les dépendances.
- `npm start` (ou `ng serve`) — serveur de développement sur `http://localhost:4200/`.
- `npm run build` — build de production dans `dist/ganeshafour/`.
- `npm test` — tests unitaires (Karma/Jasmine).
- `npm run watch` — build en mode watch (development).

## Règles du jeu (Puissance 4)
- Grille de **6 lignes × 7 colonnes** (42 emplacements).
- Le joueur joue les jetons **bleus** (`1`), l'ordinateur joue les jetons **rouges** (`2`).
- Le joueur commence.
- À chaque tour, un jeton est déposé dans une colonne et occupe la **case vide la plus basse**.
- L'ordinateur joue automatiquement après un court délai (~450 ms).
- **IA de l'ordinateur** (simple/modérée) :
  1. Joue un coup gagnant immédiat si possible (simulation).
  2. Bloque un coup gagnant immédiat du joueur si nécessaire (simulation).
  3. Sinon privilégie le centre puis les colonnes proches, avec un peu de hasard.
- **Victoire** : 4 jetons identiques alignés (horizontal, vertical, diagonale).
  - Joueur → message de victoire sympathique.
  - Ordinateur → message de défaite + illustration SVG.
- **Match nul** : grille pleine sans alignement de 4.

## Fonctionnalités UI
- Bascule de langue **FR / EN**.
- **Timer** du temps écoulé (mm:ss), démarre au lancement, s'arrête en fin de partie.
- Indicateur de tour (joueur / ordinateur en réflexion).
- Animation de chute du dernier jeton.
- Mise en évidence des 4 jetons gagnants.
- Écran de résultat (victoire / défaite / match nul) avec message adapté.
- Boutons **Jouer / Arrêter / Rejouer**.
- Design responsive (desktop/mobile).

## Conventions et notes pour les agents
- Garder le projet simple (pas de backend, pas de state manager externe).
- La logique de jeu est centralisée dans `src/app/board/board.component.ts`.
- Préserver l'identité visuelle Ganesha (dégradé rouge/noir, logo, palette chaude) sauf demande explicite.
- Les textes UI passent par le dictionnaire `i18n` dans `BoardComponent` (FR/EN).
- Les assets publics sont servis depuis `public/` (ex. `/img/logo.svg`).
- Routing minimal : `/game` par défaut, `**` → 404.
- Projet Angular standalone (pas de NgModule).
