#!/bin/sh
# Builds the standalone site into dist/. Needs Node. Usage: sh standalone/build.sh
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit --no-fund
rm -rf ../dist && mkdir ../dist
cp ../*.js config.js ../dist/
rm ../dist/check.js
npx esbuild account.src.js --bundle --minify --format=iife --target=es2020 --outfile=../dist/account.js --log-level=warning
node -e "
const fs=require('fs');let h=fs.readFileSync('../index.html','utf8');
h=h.replace(/<meta name=\"claude:search\" content=\"([^\"]*)\">/,'<meta name=\"description\" content=\"\$1\">').replace('<script src=\"content.js\"></script>','<script src=\"config.js\"></script>\n<script src=\"account.js\"></script>\n<script src=\"content.js\"></script>');
if(!h.includes('account.js')||h.includes('claude:search'))throw Error('build markers not found');
fs.writeFileSync('../dist/index.html',h);fs.writeFileSync('../dist/.nojekyll','')"
