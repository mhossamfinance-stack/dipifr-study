// Expected exam score and the daily session. Pure functions: they read the saved progress and return data.
const EXAM_WEIGHT={ifrs3:1.6,ifrs10:1.6,ias28:1.3,ifrs15:1.3,ifrs16:1.3,ifrs9:1.3,ias12:1.3,ias36:1.3,ias16:1.2,ias37:1.2,ifrs5:1.2,ethics:1.2};
const GROUP_T=['ifrs3','ifrs10','ias28','ias27'],QKIND={1:'القوائم المجمعة',2:'معاملات وأخلاقيات',3:'معيار بعمق',4:'ردود على استفسارات'};
const marksOf=q=>q.pts.reduce((a,x)=>a+x[0],0);
// Which exam questions a practice question is evidence for
const qOf=p=>p.t.some(t=>GROUP_T.includes(t))?[1]:p.mix?[2]:[3,4];
// Only written marks count. Recent work counts more (half after 45 days), and a full paper more than a short question.
function estimate(S,now=Date.now()){const ev={1:[],2:[],3:[],4:[]},add=(k,share,w,t)=>{if(Number.isFinite(share))ev[k].push([Math.min(1,Math.max(0,share)),w*Math.pow(.5,Math.max(0,now-(t||now))/(45*864e5)),w])};
for(const p of PRACTICE){const e=S.essays[p.id],m=marksOf(p);if(e?.score!=null)qOf(p).forEach(k=>add(k,Number(e.score)/m,m/25,e.t))}
for(const x of MOCKS){const timed=S.set['mock-'+x.id]?.v?.start;for(const q of x.qs){const e=S.essays[q.id];if(e?.score!=null)add(q.q,Number(e.score)/25,timed?2:1.5,e.t)}}
for(const s of SITTINGS)for(const k of[1,2,3,4]){const e=S.set['of-'+s[0]+'-'+k];if(e&&e.v!==''&&e.v!=null)add(k,Number(e.v)/25,2,e.t)}
const q={};for(const k of[1,2,3,4]){const l=ev[k],w=l.reduce((a,x)=>a+x[1],0),raw=l.reduce((a,x)=>a+x[2],0);if(raw<.8||!w){q[k]={n:l.length,ok:false};continue}
const v=25*l.reduce((a,x)=>a+x[0]*x[1],0)/w,g=Math.min(7,Math.max(2,6/Math.sqrt(w)));q[k]={n:l.length,ok:true,v,lo:Math.max(0,v-g),hi:Math.min(25,v+g)}}
const all=[1,2,3,4].every(k=>q[k].ok),sum=f=>[1,2,3,4].reduce((a,k)=>a+(q[k][f]||0),0),v=sum('v'),g=.7*(sum('hi')-sum('lo'))/2;
return{q,all,v,lo:Math.max(0,v-g),hi:Math.min(100,v+g)}}
// When a short paragraph comes back, as a time, or 0: 3 days after a mark below 3, then once more 7 days after the first good mark. e.h keeps the earlier marks
const redoAt=e=>{if(!e)return 0;const h=Array.isArray(e.h)?e.h:[],t=e.t||0;if(e.score==null)return h.length?t||1:0;return Number(e.score)<3?t+3*864e5:h.length&&Number(h.at(-1))<3?t+7*864e5:0};
// 0 to 1: written marks matter most, then multiple-choice answers, then the lesson
function strength(S,t,qs){const l=qs.filter(q=>q.t.id===t),mc=l.length?l.filter(q=>S.quiz[q.id]?.ok).length/l.length:0,w=PRACTICE.filter(p=>p.t.includes(t)&&S.essays[p.id]?.score!=null),read=S.done[t]?.v?.1:0;
if(!w.length)return read+.5*mc;const m=w.reduce((a,p)=>a+marksOf(p),0);return .1*(read?1:0)+.35*mc+.55*w.reduce((a,p)=>a+Number(S.essays[p.id].score),0)/m}
const need=(S,t,qs)=>(1-strength(S,t,qs))*(EXAM_WEIGHT[t]||1);
// c: {S, now, min, qs, due, words, rules: {due: ids, fresh: [{id, t}]}, links and spots: the same with t a list of topics, started: topic ids already taught, soon: topic ids of a lecture today or tomorrow, plan: today's entry of dayPlan}
function session(c){const{S,now,qs}=c,out=[],DAYMS=864e5,seen=new Set();let left=c.min;const add=x=>{out.push(x);left-=x.m};
const known=c.started.filter(t=>S.done[t]?.v||strength(S,t,qs)>=.2),rank=[...c.started].sort((a,b)=>need(S,b,qs)-need(S,a,qs)||c.started.indexOf(a)-c.started.indexOf(b));
const list=(k,ids,max,each,o)=>{const n=Math.min(ids.length,max,Math.floor(left/each));if(n<1||left<3)return;const l=ids.slice(0,n);if(k==='q')l.forEach(i=>seen.add(i));add({k,ids:l,m:Math.max(1,Math.round(n*each)),...(o?{o}:{})})};
// The day's own work comes first: the new lesson with its questions, or writing on the last one
const D=c.plan||{},dt=D.t||[],read=c.plan?[]:[...c.soon,...rank].filter((t,i,l)=>!S.done[t]?.v&&l.indexOf(t)===i);if(D.k==='z')left=Math.min(left,20);
// Rules to write from memory: those due again, then new ones on lessons already studied
const R=c.rules||{due:[],fresh:[]},fresh_=l=>R.fresh.filter(x=>l.includes(x.t)).map(x=>x.id);
// Links between the day's lesson and those already studied, and cases where the learner names the standards
const K=c.links||{due:[],fresh:[]},H=c.spots||{due:[],fresh:[]},in_=l=>l.every(t=>known.includes(t)||dt.includes(t)),links=()=>list('k',[...K.fresh.filter(x=>x.t.some(t=>dt.includes(t))&&in_(x.t)).map(x=>x.id),...K.due],3,.7);
const para=()=>{const a=PARAS.find(p=>dt.includes(p.t[0])&&S.essays[p.id]?.score==null);if(a&&left>=10)add({k:'a',o:a.id,m:10})},drill=()=>{const a=DRILLS.find(x=>dt.includes(x.t)&&!S.set['calc-'+x.id]?.v?.ok);if(a&&left>=5)add({k:'n',o:a.id,m:5})};
if(D.k==='l'){const l=dt.filter(t=>!S.done[t]?.v).slice(0,4);for(const t of l){add({k:'r',o:t,m:15});if(l.length>1)left=Math.max(left,10);list('q',qs.filter(q=>q.t.id===t&&!S.quiz[q.id]?.ok).map(q=>q.id),l.length>1?5:8,1.2,t)}if(l.length<2){list('u',fresh_(dt),2,1.5);links();para();drill()}}
if(D.k==='w'){list('u',[...R.due,...fresh_(dt)],4,1.5);links();const p=PRACTICE.filter(p=>!p.mix&&p.t.some(t=>dt.includes(t))&&p.t.every(t=>known.includes(t))&&S.essays[p.id]?.score==null&&marksOf(p)*1.95<=left).sort((a,b)=>marksOf(b)-marksOf(a))[0];if(p)add({k:'p',o:p.id,m:Math.round(marksOf(p)*1.95)});else para();drill()}
const has=(...k)=>out.some(x=>k.includes(x.k)),easy=D.k==='z';
if(!has('u')){const l=[...R.due,...(easy?[]:fresh_(rank.filter(t=>known.includes(t))))];list('u',l,R.due.length>3?4:3,1.5)}
if(!easy&&D.k!=='l'&&D.k!=='w'){list('h',[...H.due,...H.fresh.filter(x=>in_(x.t)).map(x=>x.id)],3,1.3);list('k',K.due,3,.7)}
if(read[0]&&left>=15)add({k:'r',o:read[0],m:15});
const back=PARAS.filter(p=>{const d=redoAt(S.essays[p.id]);return d&&d<=now}).sort((a,b)=>redoAt(S.essays[a.id])-redoAt(S.essays[b.id]))[0];if(!easy&&!has('p','a')&&D.k!=='l'&&back&&left>=10)add({k:'a',o:back.id,m:10});
const lastW=Math.max(0,...PRACTICE.filter(p=>S.essays[p.id]?.score!=null).map(p=>S.essays[p.id].t||0));
if(!easy&&!has('p')&&D.k!=='l'&&now-lastW>1.5*DAYMS){const l=PRACTICE.filter(p=>{const e=S.essays[p.id],m=Math.round(marksOf(p)*1.95);return m<=left&&m<=c.min*.85&&p.t.every(t=>known.includes(t))&&!(e?.score!=null&&(e.score/marksOf(p)>=.8||now-e.t<14*DAYMS))}).map(p=>[p,p.t.reduce((a,t)=>a+need(S,t,qs),0)/p.t.length-(S.essays[p.id]?.score!=null?.3:0)]).sort((a,b)=>b[1]-a[1]);if(l[0])add({k:'p',o:l[0][0].id,m:Math.round(marksOf(l[0][0])*1.95)})}
if(!easy&&!has('p','a')&&left>=10){const v=p=>S.essays[p.id]?.score!=null?Number(S.essays[p.id].score):-1,a=PARAS.filter(p=>known.includes(p.t[0])&&v(p)<0).sort((a,b)=>v(a)-v(b))[0];if(a)add({k:'a',o:a.id,m:10})}
if(!easy&&!has('n')&&left>=16){const n=x=>S.set['calc-'+x.id]?.v,a=DRILLS.filter(x=>known.includes(x.t)&&!(n(x)?.ok&&now-S.set['calc-'+x.id].t<14*DAYMS)).sort((a,b)=>(n(a)?.n||0)-(n(b)?.n||0))[0];if(a)add({k:'n',o:a.id,m:5})}
list('c',c.due,20,.4);list('q',qs.filter(q=>S.quiz[q.id]&&!S.quiz[q.id].ok).map(q=>q.id),8,1.2);list('v',c.words,12,.4);
const lv=['grp-1','grp-2','grp-3','grp-pl1','grp-pl2','grp-pl3'],lastG=Math.max(0,...lv.map(k=>S.set[k]?.t||0));if(!easy&&c.started.includes('ifrs10')&&left>=20&&now-lastG>4*DAYMS)add({k:'g',m:20});
const more=read.filter(t=>t!==out[0]?.o)[0];if(more&&left>=25)add({k:'r',o:more,m:15});
if(!easy)for(const t of c.plan?rank.filter(t=>known.includes(t)):rank){if(left<5||out.length>=6)break;const l=qs.filter(q=>q.t.id===t&&!seen.has(q.id)&&(!S.quiz[q.id]||S.quiz[q.id].ok&&now-(S.quiz[q.id].s||S.quiz[q.id].t)>=7*DAYMS&&!(S.quiz[q.id].t-S.quiz[q.id].s>=7*DAYMS)));list('q',l.map(q=>q.id),8,1.2,t)}
return out}
// Has everything in this step been done since the session began?
const stepDone=(S,x,t0)=>{const f=(g,i)=>(S[g][i]?.t||0)>=t0;return x.k==='r'?!!S.done[x.o]?.v:x.k==='p'||x.k==='a'?S.essays[x.o]?.score!=null&&f('essays',x.o):x.k==='q'?x.ids.every(i=>f('quiz',i)):x.k==='n'?f('set','calc-'+x.o):x.k==='g'?['grp-1','grp-2','grp-3','grp-pl1','grp-pl2','grp-pl3'].some(k=>f('set',k)):x.ids.every(i=>f('cards',i))};
