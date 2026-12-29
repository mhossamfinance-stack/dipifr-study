#!/bin/sh
# Builds the standalone site into dist/. Needs Node. Usage: sh standalone/build.sh
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit --no-fund
rm -rf ../dist && mkdir ../dist
cp ../*.js config.js ai.js app.js manifest.webmanifest icon-*.png og.png ../dist/
rm ../dist/check.js
npx esbuild account.src.js --bundle --minify --format=iife --target=es2020 --outfile=../dist/account.js --log-level=warning
node -e "
const fs=require('fs'),D='../dist/',U='https://mhossamfinance-stack.github.io/dipifr-study/',T='مذاكرة DipIFR بالعربي: شرح وأسئلة وامتحانات مجانية',X='موقع مجاني لمذاكرة دبلومة ACCA DipIFR بالعربي: شرح 37 معيار من الصفر، 661 سؤال، 54 سؤال مكتوب بنموذج إجابة، و8 امتحانات كاملة بالوقت.';let h=fs.readFileSync('../index.html','utf8');
h=h.replace(/<meta name=\"claude:search\" content=\"([^\"]*)\">/,'<meta name=\"description\" content=\"'+X+'\"><link rel=\"canonical\" href=\"'+U+'\"><meta property=\"og:type\" content=\"website\"><meta property=\"og:title\" content=\"'+T+'\"><meta property=\"og:description\" content=\"'+X+'\"><meta property=\"og:url\" content=\"'+U+'\"><meta property=\"og:image\" content=\"'+U+'og.png\"><meta name=\"twitter:card\" content=\"summary_large_image\">').replace('<title>مذاكرة DipIFR</title>','<title>'+T+'</title>').replace('<p>محتوى تعليمي مستقل','<p><a href=\"guide/\">شروحات المعايير ومقالات عن الشهادة</a></p><p>محتوى تعليمي مستقل').replace('content=\"width=device-width,initial-scale=1\"','content=\"width=device-width,initial-scale=1,viewport-fit=cover\"').replace('</title>','</title>\n<link rel=\"manifest\" href=\"manifest.webmanifest\"><link rel=\"icon\" href=\"icon-192.png\"><link rel=\"apple-touch-icon\" href=\"icon-180.png\"><meta name=\"theme-color\" content=\"#ffffff\"><meta name=\"apple-mobile-web-app-title\" content=\"DipIFR\">').replace('<script src=\"content.js\"></script>','<script src=\"config.js\"></script>\n<script src=\"account.js\"></script>\n<script src=\"app.js\"></script>\n<script src=\"ai.js\"></script>\n<script src=\"content.js\"></script>');
for(const m of ['account.js','app.js','ai.js','manifest.webmanifest','viewport-fit','og.png','guide/'])if(!h.includes(m))throw Error('build marker not found: '+m);if(h.includes('claude:search'))throw Error('claude:search left in');
const J={};for(const m of h.matchAll(/<script src=\"([^\"]+)\"/g)){if(!fs.existsSync(D+m[1]))throw Error('missing file: '+m[1]);J[m[1]]=m[1]+'?v='+require('crypto').createHash('sha256').update(fs.readFileSync(D+m[1])).digest('hex').slice(0,10)}
h=h.replace(/<script src=\"([^\"]+)\"/g,(m,f)=>'<script src=\"'+J[f]+'\"');fs.writeFileSync(D+'index.html',h);fs.writeFileSync(D+'.nojekyll','');
const l=fs.readdirSync(D).filter(f=>f[0]!=='.').sort(),v=require('crypto').createHash('sha256');l.forEach(f=>v.update(f).update(fs.readFileSync(D+f)));
if(l.some(f=>/\.js$|\.html$/.test(f)&&/sk-ant-[A-Za-z0-9]{3}/.test(fs.readFileSync(D+f,'utf8'))))throw Error('an API key is in the build');
fs.writeFileSync(D+'sw.js',fs.readFileSync('sw.js','utf8').replace('__VERSION__',v.digest('hex').slice(0,12)).replace('__FILES__',JSON.stringify(['./',...l.map(f=>J[f]||f)])))"
node pages.js
# Lesson sound files: after sw.js, so they are not saved for offline use
cp -r ../audio ../dist/audio
# One-page summaries: under guide/, which the offline copy does not mistake for the app itself
mkdir -p ../dist/guide && cp -r ../pdf ../dist/guide/pdf
