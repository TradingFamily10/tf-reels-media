# Décor « montre » de l'accompagnement

`cours/js/ambiance.js` est fabriqué par `cb.sh` à partir de `cours_amb.js` (npm : three, meshoptimizer, esbuild).
- 12 éditions, tableau `ED` : le métal suit le palier (I : semaines 1-2 or jaune, II : 3-6 or rose, III : 7-10 acier, IV : 11-12 noir et or), le cadran, l'angle et la lumière changent chaque semaine. Leçons sans semaine : édition 1.
- Une semaine compte comme terminée quand ses 4 leçons (ouverture, entraînement, défi, livrable) sont marquées terminées dans le sommaire : la pièce se pose alors dans la montre (fin des leçons « Ouverture » et « Livrable & bilan »).
- En ligne depuis le 27 décembre 2026 (commit e2c3d02). Ancien décor de bougies : commit 6d67a62. Le choix se fait dans l'adresse du bloc « tf:immersion » du code personnalisé du cours, sans toucher aux leçons.
- Essais en local : `photo2.py`, `banc2.html`.
