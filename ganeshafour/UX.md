# UX / Design — Ganesha Four

## Intention
Ganesha Four est une version web du Puissance 4 (Connect 4) dans l'univers visuel Ganesha. L'expérience doit rester **simple, directe et lisible** : on comprend le jeu immédiatement, on lance une partie en un clic, et le résultat est explicite.

Le design est réalisé par l'auteur du projet (identité Ganesha, palette rouge/noir intense, plateau sombre, accents jaunes) et décliné en interface responsive.

## Principes UX
- **Simplicité** : un seul écran de jeu, pas de navigation complexe, pas de configuration.
- **Lisibilité** : plateau central contrasté, jetons de couleurs franches, statut de fin de partie très visible.
- **Feedback immédiat** : le jeton posé apparaît sur la grille avec une animation de chute ; le dernier coup est animé ; le résultat (victoire/défaite) s'affiche clairement.
- **Ton ludique** : message "YOU WIN!" / "YOU LOSE!", icônes (trophée, emoji), bouton START/STOP bien visible.
- **Accessibilité de base** : grandes zones cliquables (cases rondes), contraste fort, boutons explicites avec icône + texte.

## Identité visuelle

### Palette
| Rôle | Valeur | Usage |
|---|---|---|
| Fond (dégradé) | `linear-gradient(180deg, #A20806 0%, #F7261F 50%, #1A0202 100%)` | Arrière-plan global de la page |
| Fond de base | `black` / `#1A0202` | Fond html/body, profondeur du dégradé |
| Plateau | `#495771` | Fond du plateau de jeu |
| Jeton joueur (P1) | `blue` | Jetons du joueur humain |
| Jeton ordinateur (P2) | `red` | Jetons de l'ordinateur |
| Case vide | `#FFFFFF` | Emplacement vide dans la grille |
| Accent / action | `#FFC107` (jaune) | Texte/bordure du bouton START, mot "WIN" |
| Texte principal | `#FFFFFF` | Texte de résultat, libellés sur fond sombre |
| Bouton principal | fond sombre (`btn-dark`) + bordure jaune `#FFC107` | Bouton START |
| Bouton stop | fond sombre + bordure blanche | Bouton STOP (icône rouge) |

### Typographie
- **Texte UI / résultat** : `Roboto` (utilisée pour le message de victoire/défaite et les boutons).
- **Hiérarchie** : logo en haut, puis plateau/résultat au centre, puis bouton d'action en bas.
- **Résultat** : `YOU WIN!` / `YOU LOSE!` en très grande taille (64px), gras, blanc avec accent coloré (`WIN` en jaune, `LOSE` en rouge avec contour blanc).

### Éléments graphiques
- **Logo** : `public/img/logo.svg`, affiché en haut de l'écran (18rem × 8rem), centré.
- **Icônes** : Bootstrap Icons (`bi-play-fill`, `bi-stop-fill`, `bi-trophy-fill`, `bi-emoji-tear-fill`).
- **Plateau** : conteneur arrondi (0.5rem), fond bleu-gris sombre (`#495771`), ombre portée (`rgba(0,0,0,0.24)`), padding interne.
- **Cases / jetons** : cercles (bordure blanche, ombre interne), taille fixe responsive (4rem desktop, 3rem mobile), aspect-ratio 1:1.
- **Boutons** : pill arrondi (border-radius 25px), uppercase, icône + libellé, bordure visible.

## Mise en page
- Layout vertical centré sur la page (body en flex centré, fond dégradé plein écran).
- Ordre : logo → zone de jeu (résultat ou plateau) → bouton START/STOP.
- Plateau 6×7 centré, largeur fixe adaptée (28rem desktop, 21rem mobile).
- Responsive mobile (<= 768px) : cases réduites (3rem), plateau réduit (21rem), espacement ajusté.

## États et écrans

### 1. Accueil (avant de démarrer)
- Logo visible.
- Aucun plateau affiché.
- Bouton **START** (icône play + texte) visible.

### 2. Partie en cours
- Plateau 6×7 visible.
- Cases vides blanches ; jetons posés en bleu (joueur) ou rouge (ordinateur).
- Le joueur clique une colonne/case : le jeton tombe sur la première case vide en partant du bas.
- Le dernier jeton posé reçoit une animation de chute (`drop`, translation verticale + fondu, 0.4s).
- L'ordinateur joue automatiquement après ~500 ms.
- Bouton **STOP** disponible pour interrompre la partie.

### 3. Fin de partie — Victoire
- Le plateau est masqué.
- Affichage : `YOU WIN!` ("WIN" en jaune) + icône trophée jaune.
- Bouton **START** pour rejouer.

### 4. Fin de partie — Défaite
- Le plateau est masqué.
- Affichage : `YOU LOSE!` ("LOSE" en rouge avec contour blanc) + icône emoji.
- Bouton **START** pour rejouer.

## Interactions & micro-comportements
- **Clic sur une case/colonne** : place un jeton joueur dans la colonne cliquée (à la position disponible la plus basse).
- **Gravité** : les jetons s'empilent depuis le bas de la colonne (`giveFirstEmpty`).
- **Animation de chute** : classe `.drop` appliquée au dernier coup (`lastMove`) avec keyframes `drop`.
- **Tour ordinateur** : déclenché après le coup du joueur avec un délai de 500 ms.
- **IA ordinateur** : priorité attaque > blocage > coup aléatoire.
- **Démarrage / redémarrage** : `START` réinitialise la grille, l'état de victoire et le dernier coup.
- **Arrêt** : `STOP` masque le plateau et remet l'état de départ (sans résultat).

## Règles Puissance 4 (référence produit)
- Deux joueurs (ici : humain vs ordinateur), jetons bleu et rouge.
- Grille 6 lignes × 7 colonnes, tours alternés.
- À chaque tour, un jeton est déposé dans une colonne et occupe la position la plus basse disponible.
- Le premier qui aligne 4 jetons identiques horizontalement, verticalement ou en diagonale gagne.
- Si la grille est pleine sans alignement gagnant, la partie est nulle (cas de partie complète).
