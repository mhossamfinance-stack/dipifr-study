// Competition between learners. Pure functions; index.html draws the screen and standalone/account.src.js stores one public record per learner.
// Points of one item count once a week, however many times it is repeated. A new week starts on Saturday.
const RACE_PTS={les:10,q:1,mark:2,mem:1,game:1,drill:2,group:5,combo:1,day:10};
// A right answer is worth more when the question is harder: easy, medium, hard. Every five right answers in a row add a bonus, up to a daily limit
const RACE_Q=[2,3,5],COMBO={every:5,pts:5,max:20};
// c: {qs, lessons, essays: lists of ids, lv(id): difficulty 0 to 2}. from, to: times. Without them everything ever done is counted
function racePoints(S,c,from=0,to=Infinity){const on=o=>!!o&&(o.t||0)>=from&&(o.t||0)<to,n=(g,l,f)=>l.filter(i=>on(S[g][i])&&f(S[g][i])).length,set=(re,f)=>Object.entries(S.set).filter(([k,x])=>re.test(k)&&on(x)&&f(x.v)).length;
const p={les:n('done',c.lessons,x=>x.v),q:c.qs.reduce((a,i)=>a+(on(S.quiz[i])&&S.quiz[i].ok?RACE_Q[c.lv?.(i)??1]:0),0),mark:c.essays.reduce((a,i)=>a+(on(S.essays[i])?Math.max(0,Number(S.essays[i].score)||0):0),0),mem:Object.values(S.cards).filter(x=>on(x)&&x.b>0).length,
game:Object.values(S.set['mil-log']?.v||{}).filter(x=>Array.isArray(x)&&x[0]&&on({t:Number(x[1])||0})).length,drill:set(/^(calc|je)-/,v=>v?.ok>0),group:set(/^grp-/,v=>v?.best>0),
combo:Object.entries(S.set).reduce((a,[k,x])=>a+(/^bon-/.test(k)&&on(x)?Math.min(COMBO.max,Math.max(0,Number(x.v)||0)):0),0),day:set(/^day-\d/,v=>Array.isArray(v?.it)&&v.it.length>0&&dayState(v,0)==='full')};
return{p,sum:Math.min(99999,Math.round(Object.keys(p).reduce((a,k)=>a+p[k]*RACE_PTS[k],0)))}}
// The week as a number, from its Saturday. A record keeps week*100000+points in one field, so one sort gives the board of a week
const raceWeek=sat=>Math.floor((Date.parse(sat+'T00:00Z')/864e5-2)/7),raceKey=(w,p)=>w*1e5+p;
// Names are shown to others: no control or direction characters, single spaces, 2 to 20 letters
const raceName=s=>[...String(s??'').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim()].slice(0,20).join('').trim();
// Equal points share a place
const raceRank=l=>{let k=0;return l.map((x,i)=>({...x,k:k=i&&l[i-1].pts===x.pts?k:i+1}))};
// Levels from all points ever earned, and the shield of each: bronze, silver, gold, emerald
const RANKS=[[0,'مبتدئ'],[100,'متدرب'],[300,'محاسب'],[700,'محاسب أول'],[1300,'مراجع'],[2200,'مراجع أول'],[3500,'مدير مالي'],[5500,'خبير معايير']],TIERS=['','برونزي','فضي','ذهبي','زمردي'];
function rankOf(t){let i=0;while(RANKS[i+1]&&t>=RANKS[i+1][0])i++;const nx=RANKS[i+1];return{i,no:i+1,n:RANKS[i][1],tier:Math.floor(i/2)+1,next:nx?{n:nx[1],left:nx[0]-t,pct:Math.floor(100*(t-RANKS[i][0])/(nx[0]-RANKS[i][0]))}:null}}
// Longest run of study days
function bestRun(days){let b=0,n=0,p='';for(const d of Object.keys(days).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&days[d]).sort()){n=p&&pAdd(p,1)===d?n+1:1;p=d;b=Math.max(b,n)}return b}
// Shields of excellence: one for each part of the syllabus, from its finished lessons and right answers. Steps in per cent
const SHIELD=[[1,40],[2,75],[3,100]];
// c: {areas:{key:name}, les:[{id,a}], qs:[{id,a}], lv(id), full:[{id,m}], paras:[ids], mocks:[{done,score}]}
function shieldsOf(S,c){return Object.entries(c.areas).map(([a,n])=>{const l=c.les.filter(x=>x.a===a),q=c.qs.filter(x=>x.a===a),d=l.filter(x=>S.done[x.id]?.v).length,k=q.filter(x=>S.quiz[x.id]?.ok).length,all=d===l.length&&k===q.length,pct=all?100:Math.min(99,Math.floor(50*d/l.length+50*k/q.length));return{a,n,pct,les:[d,l.length],q:[k,q.length],tier:SHIELD.filter(x=>pct>=x[1]).length}})}
function awardsOf(S,c){const ok=c.qs.filter(x=>S.quiz[x.id]?.ok),les=c.les.filter(x=>S.done[x.id]?.v).length,sc=i=>S.essays[i]?.score!=null?Number(S.essays[i].score)||0:-1,run=bestRun(S.days),cb=Number(S.set.combo?.v)||0,hi=c.full.filter(x=>x.m>=12&&sc(x.id)/x.m>=.8).length,mk=c.mocks.filter(m=>m.done),set=(re,f)=>Object.entries(S.set).filter(([k,x])=>re.test(k)&&f(x?.v)).length,mem=Object.values(S.cards),mil=Object.values(S.set['mil-log']?.v||{}).filter(x=>Array.isArray(x)&&x[0]).length;
return[['les1','أول خطوة','خلص أول معيار',les,1],['les10','ماشي صح','خلص 10 معايير',les,10],['lesall','ختمت المنهج','خلص كل المعايير',les,c.les.length],
['q100','100 صح','جاوب 100 سؤال صح',ok.length,100],['q300','300 صح','جاوب 300 سؤال صح',ok.length,300],['hard25','بتاع الصعب','جاوب 25 سؤال صعب صح',ok.filter(x=>c.lv(x.id)===2).length,25],
['combo10','10 ورا بعض','10 إجابات صح من غير غلطة',cb,10],['combo20','20 ورا بعض','20 إجابة صح من غير غلطة',cb,20],
['run7','أسبوع كامل','ذاكر 7 أيام ورا بعض',run,7],['run30','شهر كامل','ذاكر 30 يوم ورا بعض',run,30],['day10','ملتزم','خلص جلسة اليوم كاملة 10 مرات',set(/^day-\d/,v=>Array.isArray(v?.it)&&v.it.length>0&&dayState(v,0)==='full'),10],
['para1','فقرة كاملة','جيب 4 من 4 في فقرة',c.paras.filter(i=>sc(i)>=4).length,1],['para25','قلمك جاهز','جيب 3 أو أكتر في 25 فقرة',c.paras.filter(i=>sc(i)>=3).length,25],['wr1','سؤال بتفوق','جيب 80% في سؤال مكتوب كبير',hi,1],['wr10','10 أسئلة بتفوق','جيب 80% في 10 أسئلة مكتوبة كبيرة',hi,10],
['mock1','أول امتحان','خلص امتحان تجريبي كامل',mk.length,1],['mock50','ناجح','جيب 50 أو أكتر في امتحان تجريبي',Math.max(0,...mk.map(m=>m.score)),50],['mock80','متفوق','جيب 80 أو أكتر في امتحان تجريبي',Math.max(0,...mk.map(m=>m.score)),80],
['mem200','ذاكرة قوية','ثبّت 200 كارت ومصطلح',mem.filter(x=>x?.b>2).length,200],['je20','محترف القيود','اعمل 20 قيد مختلف صح',set(/^je-/,v=>v?.ok>0),20],['grp6','محترف التجميع','خلص مستويات مدرب التجميع الستة',set(/^grp-/,v=>v?.best>0),6],['mil50','متسلق البرج','جاوب 50 سؤال صح في برج المليون',mil,50]].map(([id,n,d,have,all])=>({id,n,d,have:Math.min(have,all),all}))}
