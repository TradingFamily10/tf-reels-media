npx esbuild cours_amb.js --bundle --minify --format=esm --loader:.glb=base64 --loader:.jpg=dataurl --outfile=dist/ambiance.js --legal-comments=none 2>&1 | grep -E "rror" 
