#!/bin/sh
# Builds the standalone site into dist/. Needs Node. Usage: sh standalone/build.sh
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit --no-fund
rm -rf ../dist && mkdir ../dist
cp ../*.js config.js ai.js app.js manifest.webmanifest icon-*.png ../dist/
rm ../dist/check.js
npx esbuild account.src.js --bundle --minify --format=iife --target=es2020 --outfile=../dist/account.js --log-level=warning
node -e "
const fs=require('fs'),D='../dist/';let h=fs.readFileSync('../index.html','utf8');
h=h.replace(/<meta name=\"claude:search\" content=\"([^\"]*)\">/,'<meta name=\"description\" content=\"\$1\">').replace('content=\"width=device-width,initial-scale=1\"','content=\"width=device-width,initial-scale=1,viewport-fit=cover\"').replace('</title>','</title>\n<link rel=\"manifest\" href=\"manifest.webmanifest\"><link rel=\"icon\" href=\"icon-192.png\"><link rel=\"apple-touch-icon\" href=\"icon-180.png\"><meta name=\"theme-color\" content=\"#ffffff\"><meta name=\"apple-mobile-web-app-title\" content=\"DipIFR\">').replace('<script src=\"content.js\"></script>','<script src=\"config.js\"></script>\n<script src=\"account.js\"></script>\n<script src=\"app.js\"></script>\n<script src=\"ai.js\"></script>\n<script src=\"content.js\"></script>');
for(const m of ['account.js','app.js','ai.js','manifest.webmanifest','viewport-fit'])if(!h.includes(m))throw Error('build marker not found: '+m);if(h.includes('claude:search'))throw Error('claude:search left in');
fs.writeFileSync(D+'index.html',h);fs.writeFileSync(D+'.nojekyll','');
for(const m of h.matchAll(/<script src=\"([^\"]+)\"/g))if(!fs.existsSync(D+m[1]))throw Error('missing file: '+m[1]);
const l=fs.readdirSync(D).filter(f=>f[0]!=='.').sort(),v=require('crypto').createHash('sha256');l.forEach(f=>v.update(f).update(fs.readFileSync(D+f)));
if(l.some(f=>/\.js$|\.html$/.test(f)&&/sk-ant-[A-Za-z0-9]{3}/.test(fs.readFileSync(D+f,'utf8'))))throw Error('an API key is in the build');
fs.writeFileSync(D+'sw.js',fs.readFileSync('sw.js','utf8').replace('__VERSION__',v.digest('hex').slice(0,12)).replace('__FILES__',JSON.stringify(['./',...l])))"
