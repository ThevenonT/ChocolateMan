Utilise le skill Game Studio.

Projet : créer un jeu web pixel art nommé “ChocolateMan”.

Objectif :
Construire une première version jouable d’un jeu de plateforme 2D en navigateur, inspiré des platformers classiques, mais avec une identité originale autour de la Belgique, du chocolat et de l’humour.

Important :
Ne copie pas Mario, ni ses assets, ni ses mécaniques exactes. Le jeu doit être original, avec son propre univers, ses personnages, ses ennemis, son style visuel et ses règles.

Stack technique souhaitée :
- HTML5
- CSS3
- JavaScript vanilla
- Canvas 2D
- Pas de dépendance lourde au départ
- Code clair, modulaire et facile à améliorer
- Responsive desktop + mobile

Nom du jeu :
ChocolateMan

Concept :
Le joueur contrôle ChocolateMan, un héros belge en pixel art. Il traverse des niveaux inspirés de la Belgique pour récupérer des pièces en chocolat. Les ennemis sont des pommes de terre vivantes qui essaient de bloquer sa progression. Quand ChocolateMan récupère une tasse de chocolat chaud, il débloque temporairement une attaque spéciale appelée “Choco-Flamme”, un jet de chocolat chaud façon lance-flamme qui permet de repousser ou détruire les ennemis.

Ambiance :
Pixel art 2D coloré, fun et lisible.
Thèmes visuels :
- rues pavées belges
- chocolateries
- friteries
- maisons en briques
- gaufres
- drapeaux noir-jaune-rouge
- canaux
- toits de Bruxelles
- château final du Roi Patator

Gameplay MVP à livrer :
Créer une version jouable avec :
1. Un écran titre avec le nom “ChocolateMan”
2. Un bouton “Jouer”
3. Un niveau jouable complet
4. Un personnage contrôlable
5. Déplacement gauche/droite
6. Saut avec gravité
7. Plateformes solides
8. Pièces en chocolat à ramasser
9. Score visible en haut de l’écran sous la forme “Score mondial”
10. Système de vies
11. Ennemis pommes de terre qui patrouillent
12. Collision joueur/ennemi
13. Possibilité de vaincre un ennemi en sautant dessus
14. Objet “tasse de chocolat chaud”
15. Activation temporaire de l’arme spéciale “Choco-Flamme”
16. Attaque en cône ou projectile court devant le joueur
17. Les ennemis touchés par le Choco-Flamme sont éliminés
18. Fin de niveau avec panneau ou porte de sortie
19. Écran victoire avec score final
20. Écran game over
21. Faux classement mondial local
22. Sauvegarde du meilleur score en localStorage

Contrôles desktop :
- Flèche gauche / Q : aller à gauche
- Flèche droite / D : aller à droite
- Espace : sauter
- F : utiliser Choco-Flamme
- Échap : pause

Contrôles mobile :
Ajouter des boutons tactiles :
- gauche
- droite
- saut
- attaque

Direction artistique :
Créer les graphismes en pixel art directement avec Canvas si aucun asset n’est présent.
Utiliser des formes simples mais propres :
- ChocolateMan : petit personnage belge avec écharpe noir-jaune-rouge
- pièces en chocolat : petits disques/brillances marron-doré
- tasse de chocolat chaud : tasse pixel art avec vapeur
- ennemis : pommes de terre vivantes avec yeux et petites jambes
- plateformes : pavés / briques / sol de rue belge
- fond : silhouettes de maisons belges, chocolaterie, friterie, drapeaux

Architecture demandée :
Créer une structure propre :

/index.html
/style.css
/src/game.js
/src/player.js
/src/enemy.js
/src/level.js
/src/input.js
/src/ui.js
/src/collision.js
/src/storage.js
/assets/
README.md

Si tu préfères simplifier pour le MVP, tu peux commencer avec moins de fichiers, mais le code doit rester propre et séparé par responsabilités.

Système de score :
- Pièce chocolat simple : +10
- Pièce chocolat rare : +50
- Ennemi vaincu : +100
- Finir le niveau : +500
- Bonus temps restant : +1 par seconde restante
- Vie restante : +250
- Choco-Flamme combo : multiplicateur x2 si plusieurs ennemis sont touchés rapidement

Affichage HUD :
Afficher en haut :
- Monde 1-1
- Score mondial : nombre actuel
- Vies
- Jauge Choco-Flamme
- Temps restant

Classement mondial :
Pour le MVP, faire un faux classement mondial local.
Exemple :
1. ChocoKing — 98450
2. FriteHunter — 81200
3. BelgianBoss — 75900
4. Joueur — score actuel

Le classement doit mélanger des faux scores et le meilleur score local du joueur.

Niveau 1 demandé :
Nom : “La Rue Chocolatière”
Décor :
- rue pavée
- vitrines de chocolaterie
- petite friterie
- drapeaux belges
- maisons en briques

Le niveau doit contenir :
- zone de départ
- quelques plateformes simples
- 15 à 25 pièces en chocolat
- 3 pommes de terre ennemies
- 1 tasse de chocolat chaud
- 1 zone nécessitant l’utilisation du Choco-Flamme
- 1 sortie de niveau

Difficulté :
Le premier niveau doit être simple mais déjà amusant.
Il doit présenter :
- le saut
- les ennemis
- les collectibles
- l’arme spéciale
- la fin de niveau

Prévoir la suite :
Même si le MVP ne contient qu’un niveau, prépare une structure de données permettant d’ajouter facilement :
- Monde 1 : La Rue Chocolatière
- Monde 2 : La Friterie Enragée
- Monde 3 : Les Toits de Bruxelles
- Monde 4 : Les Canaux de Bruges
- Monde 5 : Le Château du Roi Patator

Ennemis futurs prévus :
- Patate Marcheuse : ennemi simple
- Patate Casquée : deux coups nécessaires
- Patate Friteuse : lance des frites
- Patate Germée : saute de manière imprévisible
- Roi Patator : boss final

Critères de qualité :
- Le jeu doit être jouable immédiatement en ouvrant index.html
- Pas d’erreurs console
- Boucle de jeu fluide avec requestAnimationFrame
- Collisions fiables
- Physique simple mais agréable
- Responsive mobile
- Code commenté aux endroits importants
- README expliquant comment lancer et modifier le jeu

Tests à faire avant de terminer :
1. Lancer le jeu localement
2. Vérifier que le joueur peut bouger et sauter
3. Vérifier les collisions avec les plateformes
4. Vérifier le ramassage des chocolats
5. Vérifier le score
6. Vérifier les dégâts des ennemis
7. Vérifier que le Choco-Flamme fonctionne
8. Vérifier que les ennemis sont éliminés
9. Vérifier la victoire
10. Vérifier le game over
11. Vérifier le localStorage pour le meilleur score
12. Vérifier l’affichage mobile

Livrable attendu :
Une première version jouable de ChocolateMan, propre, fun, et prête à être améliorée.
À la fin, fournis :
- la liste des fichiers créés/modifiés
- comment lancer le jeu
- ce qui est déjà fonctionnel
- les limites connues
- les prochaines améliorations recommandées