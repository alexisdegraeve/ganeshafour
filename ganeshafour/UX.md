# UX / Design — Ganesha Four

## Intention
Ganesha Four est une version web moderne du Puissance 4 dans l'univers Ganesha. L'expérience doit être **claire, rapide et agréable** : on comprend le jeu en un coup d'œil, on joue en un clic, et la fin de partie est explicite et sympathique.

Le design conserve l'identité d'origine (réalisée par l'auteur du projet) : fond rouge/noir, logo Ganesha, jetons bleu/rouge, accent doré. Il est modernisé avec une présentation plus "pro" (carte glass, ombres, typographie Outfit, animations douces).

## Principes UX
- **Simplicité** : un seul écran, règles implicites, actions principales évidentes.
- **Lisibilité** : plateau contrasté, jetons brillants, indicateur de tour, timer visible.
- **Feedback immédiat** : animation de chute, surbrillance du dernier coup et de la ligne gagnante, état "ordinateur réfléchit".
- **Bilingue** : bascule FR/EN accessible en haut de l'interface.
- **Ton ludique / bienveillant** : message sympa en cas de victoire, message encourageant + illustration SVG en cas de défaite.
- **Responsive** : jouable sur mobile et desktop.
- **Accessibilité de base** : gros boutons, contraste élevé, labels, zones cliquables larges (colonne entière), respect de `prefers-reduced-motion`.

## Identité visuelle

### Palette
| Rôle | Valeur | Usage |
|---|---|---|
| Fond global | dégradé `#3a0505 → #b31217 → #160202` + halos | Arrière-plan de page |
| Surface carte | `rgba(20, 12, 12, 0.35)` + blur | Conteneur principal du jeu |
| Plateau | dégradé `#33435c → #24324a` | Plateau de jeu |
| Case vide | dégradé blanc/gris clair | Emplacement disponible |
| Jeton joueur | bleu radial (`#9dd4ff → #2d8cff`) | Jetons du joueur |
| Jeton ordinateur | rouge radial (`#ffb3ba → #ff4d5a`) | Jetons de l'ordinateur |
| Accent principal | `#FFC107` / doré | Bouton Jouer, timer, victoire, éléments actifs |
| Texte | blanc / blanc atténué | Libellés, statuts |

### Typographie
- **Police** : `Outfit` (Google Fonts), fallback système.
- **Style** : arrondi moderne, lisible, bon rendu en gros titres (résultats) comme en UI.

### Éléments graphiques
- **Logo** : `public/img/logo.svg` en haut de page.
- **Icônes** : Bootstrap Icons (play/stop/rejouer, horloge, trophée, CPU, main).
- **Illustrations SVG inline** :
  - victoire : trophée doré + confettis (célébration)
  - défaite : petit robot sympathique qui gagne (SVG original, ton léger)
  - match nul : jetons bleu/rouge avec symbole d'égalité

## Mise en page
- Page verticale centrée, largeur max contenue.
- Ordre : logo + tagline → carte de jeu (langue/timer, scoreboard, statut, résultat/plateau, actions) → footer.
- Plateau affiché en colonnes cliquables (clic sur toute la colonne).
- Mobile : cases et paddings réduits, boutons pleine largeur, topbar empilée.

## États et écrans

### 1. Accueil
- Carte visible, scoreboard, timer à 00:00.
- Message "Aligne 4 jetons pour gagner" / équivalent EN.
- Bouton **Jouer / Play**.

### 2. Partie en cours
- Plateau 6x7 visible.
- Indicateur de tour : "À toi de jouer" / "Your turn" ou "L'ordinateur réfléchit…" / "Computer is thinking…".
- Timer en cours.
- Dernier jeton animé (chute).
- Bouton **Arrêter / Stop**.

### 3. Victoire joueur
- Plateau reste visible avec les 4 jetons gagnants mis en évidence.
- Panneau résultat : badge Victoire, message sympa, SVG trophée/confettis.
- Bouton **Rejouer / Play again**.

### 4. Victoire ordinateur
- Plateau reste visible avec les 4 jetons gagnants mis en évidence.
- Panneau résultat : badge Défaite, message encourageant, SVG robot sympathique.
- Bouton **Rejouer / Play again**.

### 5. Match nul
- Plateau plein visible.
- Panneau résultat : badge Égalité, message de match nul, SVG d'égalité.
- Bouton **Rejouer / Play again**.

## Interactions & micro-comportements
- **Clic colonne** : dépose le jeton du joueur dans la case disponible la plus basse.
- **Verrouillage tour** : les clics sont ignorés pendant le tour de l'ordinateur et en fin de partie.
- **IA ordinateur** : coup gagnant immédiat > blocage immédiat > préférence centre/proches > hasard.
- **Délai ordinateur** : ~450 ms pour rendre le coup perceptible.
- **Timer** : incrément chaque seconde pendant la partie, pause à la fin.
- **Langue** : FR/EN modifie tous les textes de l'interface immédiatement.
- **Rejouer** : réinitialise plateau, timer, état de partie.
- **Arrêter** : retour à l'écran initial.
- **Réduction de mouvement** : animations/transitions minimisées si `prefers-reduced-motion: reduce`.

## Règles Puissance 4 (référence produit)
- Deux joueurs (humain vs ordinateur), jetons bleu et rouge.
- Grille 6x7, tours alternés.
- Le jeton tombe sur la position la plus basse disponible de la colonne.
- Le premier qui aligne 4 jetons identiques (ligne, colonne, diagonale) gagne.
- Grille pleine sans alignement = match nul.
