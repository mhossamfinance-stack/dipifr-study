// Opens every page of the built site on a 375px wide phone and fails on an error, a dead link or a page wider than the screen.
// Usage: sh standalone/build.sh, then node standalone/screens.js. Needs playwright-core and Chrome (CHROME: path to the browser).
// Pages are found by following links from the home page, so new pages are checked without adding them here.
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright-core');
const D=path.join(__dirname,'../dist'),W=375,TYPE={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/json'};
const server=http.createServer((q,r)=>{let f=path.join(D,decodeURIComponent(new URL(q.url,'http://x').pathname));if(!f.startsWith(D)){r.writeHead(403);return r.end()}if(f.endsWith(path.sep))f+='index.html';fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':TYPE[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
(async()=>{
await new Promise(f=>server.listen(0,'127.0.0.1',f));
const U=`http://127.0.0.1:${server.address().port}/`,bad=[],browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'});
let where='';const fail=m=>bad.push(where+': '+m);
// A visitor: st is the saved progress, empty for a first visit
const visit=async st=>{const c=await browser.newContext({viewport:{width:W,height:760},serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith(U)||/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.request().url())?r.continue():r.abort());
await c.addInitScript(s=>{if(s&&!localStorage.getItem('dipifr-v1'))localStorage.setItem('dipifr-v1',s)},st&&JSON.stringify(st));
const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>fail(e.message.split('\n')[0]));await p.goto(U,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.body.dataset.v);await p.evaluate(()=>Promise.race([document.fonts.ready,new Promise(f=>setTimeout(f,5000))]));return p};
const look=async(p,exam)=>{const x=await p.evaluate(()=>({w:document.documentElement.scrollWidth,t:document.querySelector('#app').innerText}));if(x.w>W)fail(`${x.w}px wide`);if(x.t.trim().length<20)fail('empty page');const m=/\bundefined\b|\bNaN\b|\[object Object\]/.exec(x.t);if(m)fail('shows '+m[0])};
const open=async(p,h)=>{where='#'+h;await p.evaluate(h=>new Promise(f=>{if(location.hash==='#'+h)return f();addEventListener('hashchange',()=>setTimeout(f),{once:true});location.hash=h}),h);const v=await p.evaluate(()=>document.body.dataset.v);if(v!==h.split('-')[0])fail('no such page, opens '+v);await look(p)};
// Steps inside a page that links do not reach
const run=async(p,name,h,f)=>{try{await open(p,h);where=name;await f();await look(p)}catch(e){where=name;fail(e.message.split('\n')[0])}};

let p=await visit(null);where='first visit';await look(p);for(const h of['start','home','path','quiz','play','plan','level'])await open(p,h);await p.context().close();

const now=Date.now(),ids=fs.readFileSync(path.join(D,'../content.js'),'utf8').match(/\{id:"\w+",code:/g).map(x=>x.slice(5,-7)),old=now-3*864e5;
p=await visit({set:{mode:{v:'course',t:old},mil:{v:{bad:[0,31,200],seen:[0,31,200]},t:old}},done:Object.fromEntries(ids.map(i=>[i,{v:1,t:old}])),quiz:{'ias16-q0':{ok:false,t:now},'ias2-q0':{ok:false,c:'rule',t:now}},days:{}});
const seen=new Set(['home']),todo=['home'],kinds={};
while(todo.length){const h=todo.shift();await open(p,h);const k=h.split('-')[0];kinds[k]=(kinds[k]||0)+1;for(const x of await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>decodeURIComponent(a.getAttribute('href').slice(1)))))if(x&&!seen.has(x)){seen.add(x);todo.push(x)}}
where='crawl';if(ids.length<30||kinds.lesson<ids.length)fail('only '+kinds.lesson+' lesson pages found');

await run(p,'quiz question','quiz',async()=>{await p.click('#s0');await look(p);await p.click('.opt');await look(p);await p.click('#nx');await p.click('#stop')});
await run(p,'lesson questions','lesson-ias16',async()=>{await p.click('#done');await p.waitForSelector('#lqa');await look(p);await p.click('#lqa');await look(p);await p.click('#stop')});
await run(p,'million tower','play-million',async()=>{await p.click('[data-a=start]');await look(p);await p.click('[data-a=pick]');await p.click('[data-a=lock]');await look(p);await p.click('[data-a=next]')});
await run(p,'tower game','play-tower',async()=>{await p.click('.opt')});
await run(p,'words','words',async()=>{await p.click('#w2');await look(p);await p.click('#wk')});
await run(p,'rules','rules',async()=>{await p.click('#r2');await p.fill('#ri','It is recognised in profit or loss');await p.click('#rf .go')});
for(const l of[0,1,2,3])await run(p,'writing level '+(l+1),'easy',async()=>{if(await p.$('#ezq'))await p.click('#ezq');await p.click(`[data-ez="${l}"]`);await look(p);if(l===0)for(let i=0;i<3;i++)for(const j of[0,1,2])if(await p.$(`[data-zk="${i}-${i}"]:not(:disabled)`))await p.click(`[data-zk="${i}-${i}"]`);if(l===1)for(let n=0;n<40&&await p.$('[data-zc]');n++)for(const b of await p.$$('[data-zc]:not(:disabled)')){await b.click();break}if(l>1){await p.fill('#ezt','It is recognised as an expense in profit or loss.');await p.click('#ezk');await p.click('#ezh, #ezx');if(await p.$('#ezm'))await p.click('#ezm')}});
await run(p,'suggested plan','plan',async()=>{await p.click('#best');await look(p);if(await p.$('#best'))fail('not applied');await p.click('[data-big=""]');await look(p);await p.click('#bestn');if(await p.$('#best'))fail('still shown')});
await run(p,'sentence bank','para-p-16b',async()=>{if(await p.$('#pc')){await p.fill('#pt1','It is not right at all');await p.click('#pc');await p.click('#ph');await p.click('#pm')}await open(p,'bank');where='sentence bank';await p.click('#bg1');await look(p);await p.fill('#ri','It goes to profit or loss');await p.click('#rf .go');await look(p);await p.click('#rn');await look(p);await p.click('#rq');await p.waitForSelector('[data-bx]');const n=await p.locator('[data-bx]').count();await p.click('[data-bx]');if(await p.locator('[data-bx]').count()!==n-1)fail('sentence not removed')});
await run(p,'journal entry','journal',async()=>{await p.click('#j2')});
await run(p,'consolidation case','group',async()=>{await p.click('[data-lv="1"]')});
await run(p,'mock exam','prep',async()=>{await p.click('[data-start]');await p.waitForSelector('body.exam')});
await browser.close();server.close();
const u=[...new Set(bad)];console.log(u.length?u.slice(0,40).join('\n')+`\n${u.length} problems.`:`All ${seen.size} pages open on a phone: ${Object.entries(kinds).map(([k,n])=>k+(n>1?' '+n:'')).join(', ')}.`);process.exit(u.length?1:0)
})().catch(e=>{console.error(e);process.exit(1)});
