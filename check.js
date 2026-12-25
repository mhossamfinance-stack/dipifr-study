// Content checks. Run: node check.js (exits 1 if anything is wrong).
const fs=require('fs');eval(['content','exam','exam2','fun','syl1','syl2','syl3','write','mixed','write2','write3','words','words2','zero1','zero2','zero3','marker','coach','journal','group','grouppl','road','begin','begin2','video','auto','para','para2','para3','para4','tr','cat','drill','cases','cases2','mixup'].map(f=>fs.readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')+`
const bad=[],ids=new Set(TOPICS.map(t=>t.id)),stems=new Set();
for(const q of [...TOPICS.flatMap(t=>t.qs),...SYL.flatMap(o=>o.q)]){if(q.length<6||new Set(q.slice(1,5)).size<4||q.slice(0,6).some(x=>!x))bad.push('question: '+q[0]);if(stems.has(q[0]))bad.push('repeated question: '+q[0]);stems.add(q[0])}
for(const o of SYL)if(!ids.has(o.t))bad.push('outcome without topic: '+o.c);
for(const p of PRACTICE)if(p.reqs)p.reqs.forEach((r,i)=>{const n=p.pts.filter(x=>x[1].startsWith('('+'abcd'[i]+')')).reduce((a,x)=>a+x[0],0);if(n!==r[1])bad.push('marks '+p.id+' part '+'abcd'[i]+': '+n+' for '+r[1])});
for(const p of PRACTICE)if(p.mix&&p.pts.reduce((a,x)=>a+x[0],0)!==25)bad.push('full question total '+p.id);
for(const k in WALK)if(!PRACTICE.some(p=>p.id===k)||!WALK[k].some(x=>x.startsWith('! ')))bad.push('walkthrough '+k);
for(const q of MOCKS.flatMap(m=>m.qs)){if(q.pts.reduce((a,x)=>a+x[0],0)!==25)bad.push('mock total '+q.id);if(q.req.length>1)q.req.forEach((r,i)=>{const k='('+(q.q===4?i+1:'abcde'[i])+')',n=q.pts.filter(x=>x[1].startsWith(k)).reduce((a,x)=>a+x[0],0);if(n!==r[1])bad.push('marks '+q.id+' '+k+': '+n+' for '+r[1])})}
for(const t of ids)if(!TERMS.some(x=>x.t===t)||!PHRASES.some(x=>x.t===t))bad.push('no terms or phrases: '+t);
for(let lv=1;lv<4;lv++)for(let s=0;s<3000;s++){const c=plCase(lv,s),o=c.own/100,par=c.P.pat-o*c.div+o*c.sa-(c.full?0:c.imp)-c.unw-c.pP+c.as;if(Math.abs(par-c.par)>.01)bad.push('profit or loss case '+lv+'/'+s);groupSteps(groupCase(lv,s))}
for(const e of JE){if(!ids.has(e.t))bad.push('entry topic '+e.id);for(let s=0;s<300;s++){const c=jeCase(e.id,s*7919);if(c.l.some(x=>!x[1])||new Set(c.all).size!==c.all.length||!jeCheck(c,c.l.map(x=>[x[0],Math.sign(x[1]),Math.abs(x[1])])).ok)bad.push('entry '+e.id+'/'+s)}}
const pid=new Set();for(const p of PARAS){if(pid.has(p.id)||!ids.has(p.t[0])||p.pts.reduce((a,x)=>a+x[0],0)!==4||p.m.length!==3||!p.ar)bad.push('paragraph '+p.id);pid.add(p.id)}
for(const c of CASES)if(!ids.has(c[0])||c.length!==7||c.some(x=>!x)||new Set(c.slice(2,6)).size!==4)bad.push('case: '+c[1]);
for(const o of SYL)if(!ZERO[o.c]||ZERO[o.c].length<4||!ZERO[o.c].some(x=>x.startsWith('> ')))bad.push('no from-zero explanation: '+o.c);for(const k in ZERO)if(!SYL.some(o=>o.c===k))bad.push('explanation without outcome: '+k);
{let a=0,b=0,n=0;for(const p of PARAS){const q=p.body+'\\n'+p.req;n+=4;AUTO.mark(p,q,p.m.join('\\n')).forEach((x,i)=>a+=x.ok?p.pts[i][0]:0);AUTO.mark(p,q,q).forEach((x,i)=>b+=x.ok?p.pts[i][0]:0)}if(a/n<.8||b/n>.02)bad.push('automatic marker: '+a/n+' '+b/n)}
for(const v in VAUD){if(!VID[v]){bad.push('no scenes: '+v);continue}const A=VAUD[v],n=VID[v].length;if(!VNAME[v]||!A||A.t.length!==n||A.t.some((x,i)=>i&&x<=A.t[i-1])||A.end<=A.t[n-1]||!fs.existsSync(require('path').join(__dirname,'audio',v+'.mp3')))bad.push('video times or sound: '+v)}
for(const t of ids){if(CASES.filter(c=>c[0]===t).length<5)bad.push('fewer than five cases: '+t);if(!BEGIN[t])bad.push('no walkthrough: '+t)}
for(const d of DRILLS)for(let i=0;i<400;i++){const c=d.g();if(!ids.has(d.t)||/NaN|undefined|Infinity/.test(c.x+c.ar)||c.q.some(q=>!Number.isFinite(q[1])||q[1]<0||/NaN|undefined/.test(q[2]))){bad.push('problem '+d.id);break}}
for(const m of MIX)if(!m.t.every(t=>ids.has(t))||!m.k.every(k=>k[1]===0||k[1]===1))bad.push('pair '+m.a);
console.log(bad.length?bad.join('\\n'):'All content checks passed: '+stems.size+' questions, '+PRACTICE.length+' written questions, '+MOCKS.length+' mock exams, '+TERMS.length+' terms, '+PHRASES.length+' phrases, '+JE.length+' journal entries, '+PARAS.length+' paragraphs, '+CASES.length+' cases, '+DRILLS.length+' problems, '+MIX.length+' pairs.');process.exitCode=bad.length?1:0`);
