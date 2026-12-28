// The weekly report, Saturday to Friday. Pure: it reads the saved progress and returns numbers and the weakest topics.
// c: {from, to: first and last day of the week (YYYY-MM-DD), off: weekdays with no study, qs, lessons: ids, essays: [{id, t: topics, m: marks}], rules, spots: [{id, t}], mil: [{t: topic, ok, at: time}] answers in the Million Tower}
function weekReport(S,c){const a=+new Date(c.from+'T00:00'),b=+new Date(pAdd(c.to,1)+'T00:00'),on=o=>!!o&&(o.t||0)>=a&&o.t<b,W={},w=t=>W[t]=W[t]||{t,p:0,q:0,e:[],r:0,s:0,g:0},days=[...Array(7)].map((_,i)=>S.days[pAdd(c.from,i)]?.n||0);
const plan=[...Array(7)].map((_,i)=>pAdd(c.from,i)).filter(d=>d<=c.to&&!c.off.includes(pDay(d))).length,q=c.qs.filter(x=>on(S.quiz[x.id])),es=c.essays.filter(x=>S.essays[x.id]?.score!=null&&on(S.essays[x.id])),ru=c.rules.filter(x=>on(S.cards[x.id])),sp=c.spots.filter(x=>on(S.cards[x.id])),ml=(c.mil||[]).filter(x=>on({t:x.at}));
q.forEach(x=>{if(!S.quiz[x.id].ok){const y=w(x.t.id);y.q++;y.p++}});
es.forEach(x=>{const s=Number(S.essays[x.id].score)||0,h=s/x.m;if(h<.6)x.t.forEach(t=>{const y=w(t);y.e.push([x.id,s,x.m]);y.p+=(x.t.length>1?3:5)*(1-h)})});
ru.forEach(x=>{if(!S.cards[x.id].b){const y=w(x.t);y.r++;y.p+=2}});sp.forEach(x=>{if(!S.cards[x.id].b)x.t.forEach(t=>{const y=w(t);y.s++;y.p+=.8})});
ml.forEach(x=>{if(!x.ok){const y=w(x.t);y.g++;y.p++}});
return{days,on:days.filter(Boolean).length,plan,steps:days.reduce((x,y)=>x+y,0),les:c.lessons.filter(t=>S.done[t]?.v&&on(S.done[t])),q:q.length,ok:q.filter(x=>S.quiz[x.id].ok).length,wr:es.length,sc:es.reduce((x,y)=>x+(Number(S.essays[y.id].score)||0),0),mk:es.reduce((x,y)=>x+y.m,0),ru:ru.length+sp.length,ruOk:[...ru,...sp].filter(x=>S.cards[x.id].b).length,ml:ml.length,mlOk:ml.filter(x=>x.ok).length,
weak:Object.values(W).map(x=>({...x,p:Math.round(10*x.p*(EXAM_WEIGHT[x.t]||1))/10})).filter(x=>x.p>=1).sort((x,y)=>y.p-x.p||(x.t<y.t?-1:1)).slice(0,3)}}
// A later look at an old week can only see less, because work done again carries a new date. Keep the fuller one.
const fuller=(o,n)=>o&&o.q+o.wr+o.ru+o.steps+o.les.length>n.q+n.wr+n.ru+n.steps+n.les.length?o:n;
