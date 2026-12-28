# Générique d'entrée Haute Précision

Module commun aux outils de l'accompagnement (Le Détecteur, Analyseur IA…).

- `porte_<outil>.html` : la porte (logo, nom de l'outil, bouton Entrer) et les styles, à coller juste après `<body>`.
  L'attribut `data-outil` choisit la scène du générique long.
- `generique_script.html` : le script commun (scènes, son synthétisé, plein écran, version flash), à coller juste avant `</body>`.

1re visite sur un navigateur : générique complet (~5 s). Visites suivantes : flash (~2 s). Passer / Échap / clic à tout moment.
Le Détecteur l'intègre via `detecteur/moteur/page/detecteur_modele.html`. L'Analyseur IA l'a dans le code de sa leçon systeme.io,
entre les repères `<!--tf-generique-->` et `<!--/tf-generique-->`.
