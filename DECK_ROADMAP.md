# Roadmap du Deck — Slides réservées [01] à [03]

Le deck est conçu de manière modulaire dans `src/data/deck-data.ts` et `src/components/deck/PitchDeck.tsx`.

## Slides actuellement actives
- `[04]` **LE MARCHÉ** — Pourquoi maintenant, quelle taille de marché
- `[05]` **POSITIONNEMENT** — Concurrence, différenciation, innovation
- `[06]` **BUSINESS MODEL** — Comment ça gagne de l'argent
- `[07]` **L'ÉQUIPE** — Qui a fait quoi en 32 heures
- `[08]` **LE CLOSING** — Une phrase qui reste en tête du jury

## Slides réservées à ajouter ultérieurement
Les emplacements suivants sont déjà déclarés dans `RESERVED_SLIDES` (`src/data/deck-data.ts`) et visibles dans la vue d'ensemble (`G`) :

- **`[01]` LE PROBLÈME** — Qui souffre, pourquoi, pourquoi maintenant
- **`[02]` LA SOLUTION** — Le MVP Ajna en une phrase claire
- **`[03]` LA DÉMO LIVE** — Le cœur du pitch : le produit qui tourne

## Comment les activer
1. Créer `Slide01Problem.tsx`, `Slide02Solution.tsx` et `Slide03LiveDemo.tsx` dans `src/components/slides/`.
2. Déplacer leurs entrées de `RESERVED_SLIDES` vers `ACTIVE_SLIDES` dans `src/data/deck-data.ts`.
3. Les enregistrer dans la table `SLIDE_COMPONENTS` de `src/components/deck/PitchDeck.tsx`.
