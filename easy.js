// Learning to write in four small steps, for learners who find a blank page hard (#easy).
// Help is taken away from the end backwards: sort a finished answer, fill its gaps, write the last part, write the last two parts.
const EASY=(()=>{
const LV=[['رتّب','الإجابة جاهزة. قول كل جملة نوعها إيه.'],['كمّل','الإجابة ناقصها كلمات. اختارها من تحت.'],['اكتب الآخر','القاعدة والتطبيق مكتوبين. اكتب الرقم رايح فين.'],['اكتب جزأين','القاعدة مكتوبة. اكتب التطبيق والمكان.']];
// Words that carry the marks, longest first
const KEY=['other comprehensive income','profit or loss','statement of financial position','directly attributable','discontinued operations','performance obligation','significant influence','non-controlling interest','retained earnings','contract liability','financing category','investing category','operating category','recoverable amount','carrying amount','present value','deferred tax','fair value','finance cost','value in use','past event','held for sale','useful life','goodwill','provision','probable','liability','equity','control','capitalised','derecognised','recognised','disclosed','depreciation','impairment','expensed','expense','revenue','asset','disclose','notes','inventory','cost'];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// One part as pieces: text, or {b: the missing words}. At most one term and one amount in each part
const gaps=p=>{const used=new Set();return p.m.map(t=>{const hit=[];for(const k of KEY){const m=new RegExp('(^|[^\\w-])('+esc(k)+')(?![\\w-])','i').exec(t);if(m&&!used.has(k)){used.add(k);hit.push([m.index+m[1].length,m[2]]);break}}
const n=[...t.matchAll(/[$€£]\d(?:[\d,.]*\d)?(?:\s?(?:million|m)\b)?/g)].filter(m=>!used.has(m[0])).at(-1);if(n&&!hit.some(h=>n.index<h[0]+h[1].length&&h[0]<n.index+n[0].length)){used.add(n[0]);hit.push([n.index,n[0]])}
// A part without a listed term or an amount gives its longest plain word
if(!hit.length){const w=[...t.matchAll(/[A-Za-z-]+/g)].filter(m=>/^[a-z]{6,}$/.test(m[0])&&!used.has(m[0])&&!/^(therefore|because|however|whether|before|another|should)$/.test(m[0])).sort((a,b)=>b[0].length-a[0].length)[0];if(w){used.add(w[0]);hit.push([w.index,w[0]])}}
hit.sort((a,b)=>a[0]-b[0]);const o=[];let i=0;for(const [x,w] of hit){if(x>i)o.push(t.slice(i,x));o.push({b:w});i=x+w.length}if(i<t.length)o.push(t.slice(i));return o})};
// Writing levels use only the cases whose own model answer passes the automatic marking, part by part
const fit=(p,lv)=>lv<2||(lv===2?['w']:['a','w']).every(k=>AUTO.mark({pts:p.pts.filter(x=>x[2]===k).map(x=>[x[0],x[1].replace(/<[^>]+>/g,'')])},p.body.replace(/<[^>]+>/g,' ')+'\n'+p.req,p.m['raw'.indexOf(k)]).every(x=>x.ok));
// Two good cases in a row move up a step
const up=(s,good)=>{const lv=s.lv,ok=good?(s.ok||0)+1:0;return ok>1?{lv:lv+1,ok:0}:{lv,ok}};
return{LV,gaps,fit,up}})();
