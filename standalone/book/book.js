// The printable question book, made from the site's own questions. Run make.sh, not this file
const fs=require('fs'),R=process.argv[2]+'/',PG=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4])):{};
const L=eval(fs.readFileSync(R+'check.js','utf8').match(/eval\((\[.*?\])\.map/s)[1]);
eval(L.map(f=>fs.readFileSync(R+f+'.js','utf8')).join('\n')+';globalThis.Z={PRACTICE,MOCKS,TOPICS}');
const {PRACTICE:P,MOCKS:M,TOPICS:T}=Z,pos=q=>T.findIndex(t=>t.id===q.t[0]),tot=q=>q.pts.reduce((a,p)=>a+p[0],0);
const codes=q=>q.topics||q.t.map(i=>T.find(t=>t.id===i)?.code||'Ethics').join(', ');
const full=P.filter(q=>tot(q)===25).sort((a,b)=>pos(a)-pos(b)),short=P.filter(q=>tot(q)!==25).sort((a,b)=>pos(a)-pos(b));
let n=0;const A=[...short,...full].map(q=>({...q,no:'Q'+ ++n,tot:tot(q)})),MM=M.map((m,i)=>({n:i+1,qs:m.qs.map((q,j)=>({...q,no:`M${i+1}.${j+1}`,tot:tot(q)}))}));
const S=A.slice(0,short.length),F=A.slice(short.length),mk=x=>`${x} mark${x===1?'':'s'}`;
const tb=(t,f)=>`<div class="tb"><div class="cap">${t[0]}</div><table><tr>${t[1].map((c,i)=>`<th${i?'':' class="l"'}>${c}</th>`).join('')}</tr>${t[2].map(r=>`<tr class="${/^(total|gross|operating profit|profit)/i.test(r[0])?'t':''}">${r.map((c,i)=>`<td${i?'':' class="l"'}>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const reqs=q=>Array.isArray(q.reqs)?q.reqs:Array.isArray(q.req)?q.req:[[q.req,q.tot]];
const Q=(q,m)=>`<article class="${m?'pb':''}"><h3 id="q-${q.no}"><span class="tag">${q.no}</span> ${q.title}</h3><p class="mt">${codes(q)} · ${mk(q.tot)} · ${Math.round(q.tot*1.95)} minutes · <a href="#a-${q.no}">Answer${PG['a-'+q.no]?', page '+PG['a-'+q.no]:''}</a></p>${q.tbl?tb(q.tbl):''}${[].concat(q.body).map(b=>`<p>${b}</p>`).join('')}<h4>Required</h4><ol type="a">${reqs(q).map(r=>`<li><span>${r[0]}</span><b>${mk(r[1])}</b></li>`).join('')}</ol></article>`;
const An=q=>`<article><h3 id="a-${q.no}"><span class="tag">${q.no}</span> ${q.title}</h3><p class="mt"><a href="#q-${q.no}">Question${PG['q-'+q.no]?', page '+PG['q-'+q.no]:''}</a></p><ul class="pt">${q.pts.map(p=>`<li><span>${p[1]}</span><b>${p[0]}</b></li>`).join('')}<li class="sum"><span>Total</span><b>${q.tot}</b></li></ul></article>`;
const toc=(h,l)=>`<h3>${h}</h3><table class="toc">${l.map(q=>`<tr><td class="l">${q.no}</td><td class="l"><a href="#q-${q.no}">${q.title}</a></td><td>${q.tot}</td><td>${PG['q-'+q.no]||''}</td><td>${PG['a-'+q.no]||''}</td></tr>`).join('')}</table>`;
const all=[...A,...MM.flatMap(m=>m.qs)];
fs.writeFileSync(process.argv[3],`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>DipIFR Question Book</title><style>
@page{size:A4;margin:18mm 17mm 18mm}*{box-sizing:border-box}body{font:11pt/1.5 "Liberation Sans",Arial,sans-serif;color:#15262b;margin:0}
h1{font-size:34pt;line-height:1.1;margin:70mm 0 6mm}h2{font-size:21pt;break-before:page;margin:0 0 6mm;color:#0b6b63}h3{font-size:13.5pt;line-height:1.3;margin:0 0 1mm;break-after:avoid}h4{font-size:11pt;margin:4mm 0 1mm;break-after:avoid}
p{margin:0 0 3mm;orphans:3;widows:3}.mt{color:#4d6167;font-size:10pt;break-after:avoid}a{color:#0b6b63;text-decoration:none}.tag{color:#0b6b63}
article{margin:0 0 11mm}.pb{break-before:page}h2+.pb{break-before:auto}ol{padding-left:7mm;margin:0}ol li{margin-bottom:1.5mm;break-inside:avoid;padding-right:22mm;position:relative}ol b{position:absolute;right:0;top:0;font-size:10pt}
.tb{break-inside:avoid;margin:3mm 0 5mm}.cap{font-weight:700;margin-bottom:1mm}table{border-collapse:collapse;width:100%;font-size:10pt;font-variant-numeric:tabular-nums}td,th{text-align:right;padding:1.1mm 2mm;border-bottom:.2mm solid #cdd8da}.l{text-align:left}.t td{font-weight:700}
.pt{list-style:none;padding:0;margin:0}.pt li{display:grid;grid-template-columns:1fr 9mm;gap:4mm;padding:1.4mm 0;border-bottom:.2mm solid #dde5e6;break-inside:avoid}.pt b{text-align:right}.sum{font-weight:700}
.toc{margin-bottom:4mm}.toc td{padding:.72mm 2mm}.toc td:first-child{width:14mm}.toc td:nth-child(n+3){width:15mm}.sub{font-size:15pt;color:#4d6167}.sm{font-size:10pt;color:#4d6167;margin-top:55mm}
</style></head><body><h1>DipIFR<br>Question Book</h1><p class="sub">${P.length} written questions and ${M.length} mock exams, with answers and marks</p><p>For the exam in June 2027.</p>
<p class="sm">All the cases and figures in this book are original. It is not published or approved by ACCA or the IASB. The same questions, with timing and marking, are at mhossamfinance-stack.github.io/dipifr-study</p>
<h2>How to use this book</h2><ol style="list-style:decimal"><li>Give yourself just under 2 minutes for each mark: about 49 minutes for a 25-mark question, and 3 hours 15 minutes for a mock exam.</li><li>Write your answer in full before you look at the back. Show your workings, because they earn marks even when the final figure is wrong.</li><li>Mark yourself point by point. Give a mark only if you wrote the idea, not if you only knew it.</li><li>Write down why you lost each mark: a rule you did not know, a calculation, or time. Go back to the lesson for the rules.</li><li>Keep the mock exams for the last weeks and do each one in a single sitting.</li></ol>
<h2 style="break-before:page">Contents</h2><table class="toc"><tr><td class="l"></td><td class="l"></td><td><b>Marks</b></td><td><b>Page</b></td><td><b>Answer</b></td></tr></table>${toc('Part 1. Questions by Standard',S)}${toc('Part 2. Full 25-mark questions',F)}${MM.map(m=>toc('Part 3. Mock exam '+m.n,m.qs)).join('')}
<h2>Part 1. Questions by Standard</h2>${S.map(q=>Q(q)).join('')}<h2>Part 2. Full 25-mark questions</h2>${F.map(q=>Q(q,1)).join('')}${MM.map(m=>`<h2>Part 3. Mock exam ${m.n}</h2><p>3 hours 15 minutes. Answer all four questions. 100 marks.</p>${m.qs.map((q,i)=>Q(q,i)).join('')}`).join('')}
<h2>Answers to part 1</h2>${S.map(An).join('')}<h2>Answers to part 2</h2>${F.map(An).join('')}${MM.map(m=>`<h2>Answers to mock exam ${m.n}</h2>${m.qs.map(An).join('')}`).join('')}</body></html>`);
console.log(all.length+' questions in the book');
