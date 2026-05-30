# ChocolateMan

MVP d'un jeu de plateforme 2D pixel art en JavaScript vanilla + Canvas.

## Lancer le jeu

1. Ouvrir `index.html` dans un navigateur moderne.
2. Cliquer sur `Jouer`.

Aucune installation n'est requise.

## Contrôles

Desktop:
- `Flèche gauche` / `Q`: aller à gauche
- `Flèche droite` / `D`: aller à droite
- `Espace`: sauter
- `F`: Choco-Flamme
- `Échap`: pause/reprendre

Mobile:
- boutons tactiles gauche/droite/saut/attaque

## Structure

- `index.html` : écran titre, HUD, overlays, canvas
- `style.css` : style global, responsive, contrôles tactiles
- `src/game.js` : boucle de jeu, états, score, victoire/game over
- `src/player.js` : physique joueur et attaque Choco-Flamme
- `src/enemy.js` : patates ennemies et patrouille
- `src/level.js` : données niveau 1 + base des mondes suivants
- `src/input.js` : clavier + tactile
- `src/ui.js` : HUD et écrans
- `src/collision.js` : collisions AABB + plateformes
- `src/storage.js` : meilleur score local + faux classement
- `assets/` : réservé aux assets futurs

## Fonctionnalités MVP livrées

- écran titre + bouton jouer
- niveau jouable "La Rue Chocolatiere"
- déplacement, saut, gravité, collisions plateformes
- 20 pièces chocolat (simples + rares)
- score mondial affiché
- vies et game over
- 3 ennemis patates patrouilleurs
- stomp (saut sur ennemi) pour les vaincre
- tasse chocolat chaud qui débloque Choco-Flamme
- attaque courte devant le joueur
- porte/barrière supprimable via Choco-Flamme
- sortie de niveau + écran victoire
- faux classement mondial local
- sauvegarde meilleur score en `localStorage`
- pause avec `Échap`
- rendu responsive desktop/mobile

## Limites connues

- un seul niveau jouable (base data prête pour extension)
- effets sonores/musiques non inclus
- sprites dessinés en formes pixel simples (pas d'assets externes)
- IA ennemie volontairement basique pour MVP

## Prochaines améliorations recommandées

1. Ajouter des checkpoints intermédiaires.
2. Ajouter différents types de patates (casquée, friteuse, germée).
3. Ajouter des projectiles ennemis et patterns avancés.
4. Ajouter FX audio + musique.
5. Créer les mondes 2 à 5 avec progression de difficulté.
