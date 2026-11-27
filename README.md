# Bulle

Petites apps du quotidien, réunies dans une PWA :

- **Énergie** (`humeur/`) : un budget de 12 points par jour (théorie des cuillères) — ce qui coûte, ce qui recharge, et un menu de petits plaisirs.
- **Envies** (`envies/`) : une liste d'envies et une cagnotte.
- **Médicament** (widget de l'accueil) : la prochaine délivrance, tous les 28 jours.
- **Inquiétudes** (widget de l'accueil) : garer une inquiétude quand elle arrive, la traiter au créneau du jour.

Détails d'Énergie :

- Au centre, un bonhomme dont la couleur et l'expression suivent le score du jour (bleu = 0, vert = 100).
- Chaque jour repart de 50. Chaque entrée (Mal, Bof, Bien, Super) le fait monter ou descendre.
- En faisant défiler la timeline, la jauge montre l'humeur de chaque moment passé.

Les données restent sur l'appareil (stockage local du navigateur) : rien n'est envoyé sur un serveur.

Démo avec des entrées simulées : ajouter `?demo` à l'adresse.
