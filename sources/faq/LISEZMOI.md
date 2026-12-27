# « Questions fréquentes » en 3D : la tour aux douze tiroirs

- `cours/faq/tf_faq_v1.js` (page et scène) et `tf_faq_montre_v1.js` (montre du sommet) sont fabriqués par `cb.sh` (npm : three, meshoptimizer, esbuild ; polices et logo : `cours/fonts`, `cours/logo.png`).
- Modèle : `export.py` (Blender en Python), puis gltfpack `-cc -kn -km -vp 14 -vn 10 -vc 8`.
- Les questions et les réponses sont lues dans la leçon 11867026 (`details.tf3-faq`). Dix au plus en 3D ; l'objet est choisi par mots-clés (`MOTS` dans `page.js`).
- Lancement : bloc « tf:faq » du code personnalisé de la formation « Démarrer ici » (`cours/faq/bloc.txt`). Pour retirer la 3D : supprimer ce bloc.
