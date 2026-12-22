// Content checks. Run: node check.js (exits 1 if anything is wrong).
const fs=require('fs');eval(['content','exam','exam2','fun','syl1','syl2','syl3','write','mixed','words','marker','coach','journal','group','grouppl'].map(f=>fs.readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')+`
const bad=[],ids=new Set(TOPICS.map(t=>t.id)),stems=new Set();
for(const q of [...TOPICS.flatMap(t=>t.qs),...SYL.flatMap(o=>o.q)]){if(q.length<6||new Set(q.slice(1,5)).size<4||q.slice(0,6).some(x=>!x))bad.push('question: '+q[0]);if(stems.has(q[0]))bad.push('repeated question: '+q[0]);stems.add(q[0])}
for(const o of SYL)if(!ids.has(o.t))bad.push('outcome without topic: '+o.c);
for(const p of PRACTICE)if(p.reqs)p.reqs.forEach((r,i)=>{const n=p.pts.filter(x=>x[1].startsWith('('+'abcd'[i]+')')).reduce((a,x)=>a+x[0],0);if(n!==r[1])bad.push('marks '+p.id+' part '+'abcd'[i]+': '+n+' for '+r[1])});
for(const q of MOCKS.flatMap(m=>m.qs)){if(q.pts.reduce((a,x)=>a+x[0],0)!==25)bad.push('mock total '+q.id);if(q.req.length>1)q.req.forEach((r,i)=>{const k='('+(q.q===4?i+1:'abcde'[i])+')',n=q.pts.filter(x=>x[1].startsWith(k)).reduce((a,x)=>a+x[0],0);if(n!==r[1])bad.push('marks '+q.id+' '+k+': '+n+' for '+r[1])})}
for(const t of ids)if(!TERMS.some(x=>x.t===t)||!PHRASES.some(x=>x.t===t))bad.push('no terms or phrases: '+t);
for(let lv=1;lv<4;lv++)for(let s=0;s<3000;s++){const c=plCase(lv,s),o=c.own/100,par=c.P.pat-o*c.div+o*c.sa-(c.full?0:c.imp)-c.unw-c.pP+c.as;if(Math.abs(par-c.par)>.01)bad.push('profit or loss case '+lv+'/'+s);groupSteps(groupCase(lv,s))}
for(const e of JE){if(!ids.has(e.t))bad.push('entry topic '+e.id);for(let s=0;s<300;s++){const c=jeCase(e.id,s*7919);if(c.l.some(x=>!x[1])||new Set(c.all).size!==c.all.length||!jeCheck(c,c.l.map(x=>[x[0],Math.sign(x[1]),Math.abs(x[1])])).ok)bad.push('entry '+e.id+'/'+s)}}
console.log(bad.length?bad.join('\\n'):'All content checks passed: '+stems.size+' questions, '+PRACTICE.length+' written questions, '+MOCKS.length+' mock exams, '+TERMS.length+' terms, '+PHRASES.length+' phrases, '+JE.length+' journal entries.');process.exitCode=bad.length?1:0`);
