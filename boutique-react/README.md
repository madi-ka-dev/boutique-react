# Boutique Sénégalaise

Petite boutique en ligne pour vendre des produits sénégalais, avec catalogue, filtres et panier.

## Lancer le projet

npm install
npm run dev

## Comparaison Atelier 1 / Atelier 2

1. Combien de fois on écrit afficherPanier() ou afficherCatalogue() ?
- Atelier 1 : à chaque action, après chaque ajout, retrait, filtre. On doit y penser à chaque fois.
- Atelier 2 : 0 fois. On ne les appelle jamais, React re-affiche tout seul quand l'état change.

2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?
- types.ts, catalogue.ts, outils.ts, panier.ts
- Parce que la logique métier ne change pas, seule la façon d'afficher change.

3. Avantage de React ressenti, et difficulté rencontrée ?
- Avantage : plus besoin de re-afficher à la main, l'écran suit l'état tout seul.
- Difficulté : comprendre les props et les types, et faire passer les données entre App et les composants.