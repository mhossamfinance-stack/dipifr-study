// Daily target against what was done. Pure functions; index.html saves the results.
// Saved in S.set: 'today' (the open session), 'day-<date>' (one record a day) and 'ahead' (the plan as it stood on the last visit).
// Day record: {it: [[kind, topic or item id, how many, minutes, done 0/1], ...], plan: [kind, topics]}. A day the site was not opened has only plan.
const packStep=(x,ok)=>[x.k,x.o||'',x.ids?x.ids.length:0,x.m,ok?1:0];
// Was the step finished between two times? The same rules as stepDone, with an end
function doneBetween(S,x,a,b){const f=(g,i)=>{const t=S[g][i]?.t||0;return t>=a&&t<b},G=['grp-1','grp-2','grp-3','grp-pl1','grp-pl2','grp-pl3'];
return x.k==='r'?!!S.done[x.o]?.v&&(S.done[x.o].t||0)<b:x.k==='p'||x.k==='a'?S.essays[x.o]?.score!=null&&f('essays',x.o):x.k==='q'?x.ids.every(i=>f('quiz',i)):x.k==='n'?f('set','calc-'+x.o):x.k==='g'?G.some(k=>f('set',k)):x.ids.every(i=>f('cards',i))}
// Steps of the open session joined to the day's record. Finished steps never turn back, and an earlier session's finished steps stay.
function joinDay(old,it,plan){const key=x=>x.slice(0,4).join('|'),was=(old?.it||[]),keep=was.filter(x=>x[4]&&!it.some(y=>key(y)===key(x)));
return{it:[...keep,...it.map(y=>was.some(x=>x[4]&&key(x)===key(y))?[...y.slice(0,4),1]:y)],plan:old?.plan||plan}}
// full: all of it, part: some of it, none: a target with nothing done, off: no target that day
function dayState(r,lessons){if(!r)return lessons?'part':'off';if(r.it?.length){const n=r.it.filter(x=>x[4]).length;return n===r.it.length?'full':n||lessons?'part':'none'}
const t=r.plan?.[0]==='l'?r.plan[1]:[];return t.length?(lessons>=t.length?'full':lessons?'part':'none'):lessons?'part':r.plan?'none':'off'}
// What is still missing in one topic
function topicLeft(S,id,c){const n=(l,f)=>[l.filter(f).length,l.length],w=[...c.paras.filter(p=>p.t[0]===id),...c.practice.filter(p=>!p.mix&&p.t[0]===id)],q=n(c.qs.filter(x=>x.t.id===id),x=>S.quiz[x.id]?.ok),r=!!S.done[id]?.v,wr=n(w,p=>S.essays[p.id]?.score!=null);
return{id,read:r,q,mem:n(c.mem.filter(x=>x.t===id),x=>S.cards[x.id]),wr,min:Math.round(((r?0:15)+(q[1]-q[0])*1.2+(wr[0]||!wr[1]?0:10))/5)*5}}
// Share of the due lessons finished, 0 to 100, weighted by time as in topicLeft: the lesson 15 minutes, a question 1.2, the first written answer 10. 100 only when nothing is missing
function duePct(l){let a=0,b=0;for(const x of l){const w=x.wr[1]?10:0;b+=15+x.q[1]*1.2+w;a+=(x.read?15:0)+x.q[0]*1.2+(x.wr[0]?w:0)}return!b||b-a<.01?100:Math.min(99,Math.floor(100*a/b))}
