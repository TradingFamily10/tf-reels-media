# Le Détecteur — figures chartistes (Trading Family)

- `index.html` : la page de la leçon « Le Détecteur » (chargée par un petit code dans la formation systeme.io).
- `detecteur.json` : les figures du dernier passage (mis à jour toutes les 4 heures par une tâche planifiée Claude).
- `moteur/` : le détecteur (Python). `python3 passage.py scan`, revue à l'œil des planches, puis `python3 passage.py publier 0,2,3 --zones 1 --trendlines 0,2`.
- `moteur/trendlines.py` : cassures de longues trendlines (H4 et D1, hors forex), onglet « Trendlines cassées ».

Détection de figures à but pédagogique, pas un conseil d'investissement.
