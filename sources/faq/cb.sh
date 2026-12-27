O="--bundle --minify --loader:.glb=base64 --loader:.jpg=dataurl --loader:.woff2=dataurl --loader:.png=dataurl --loader:.css=text --legal-comments=none"
npx esbuild scene.js --format=esm $O --outfile=dist/scene.js 2>&1 | grep -E "rror" 
npx esbuild montre_data.js --format=iife $O --outfile=dist/montre.js 2>&1 | grep -E "rror"
[ -f page.js ] && npx esbuild page.js --format=iife $O --outfile=dist/faq.js 2>&1 | grep -E "rror"; ls -la dist | awk '{print $5,$9}'
