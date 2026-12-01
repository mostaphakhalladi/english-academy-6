# English Academy 6

Application statique d’apprentissage de l’anglais (6e primaire). 1 180 entrées réparties entre quatre packs, 1 121 phrases anglaises uniques après regroupement. Profils et progrès stockés localement dans le navigateur; export/import JSON. FSRS via ts-fsrs 6.0.1 (licence MIT dans vendor). Aucun compte ni collecte de données.

## Développement

- `node build-catalog.cjs` reconstruit catalog.json à partir des quatre packs sources.
- `node test.cjs` teste le catalogue, les QCM et FSRS.
- `node preview.cjs` démarre une prévisualisation sur http://127.0.0.1:18764/.
- `node browser-test.cjs` teste le parcours dans Edge avec playwright-core (à installer localement avec npm).

## Publication

GitHub Pages : branche main, dossier / (root). Le dépôt ne doit contenir aucune sauvegarde personnelle d’élève. Les données de progression ne sont pas synchronisées entre appareils. La PWA dispose d’un service worker, à qualifier sur HTTPS après déploiement.
