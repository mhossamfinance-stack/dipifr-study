// The daily plan from today to the exam. Pure: it reads what is left and returns one entry per study day, so a missed day only moves the rest.
// c: {now, exam, off: weekdays with no study (0 = Sunday), force: study today even on a day off, left: topic ids still to learn in order,
//     gates: {topic: earliest date}, end: date of the last lecture, last: {d, t} latest finished lessons, today: topics finished today,
//     hold: no paper today,
//     big: the weekday with time for a paper (0 = Sunday), if the learner chose one: papers fall on it,
//     mocks: papers still to sit, lastMock: date of the latest one}
// Kinds: l new lesson, w writing on the last lesson, r revision, m full paper, x correct the paper, z light day before the exam
const pDate=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),pAdd=(x,n)=>{const d=new Date(x+'T12:00');d.setDate(d.getDate()+n);return pDate(d)},pDay=x=>new Date(x+'T12:00').getDay();
function dayPlan(c){const D=[];for(let d=c.now;d<c.exam;d=pAdd(d,1))if(!c.off.includes(pDay(d))||c.force&&d===c.now)D.push({d,k:'r'});const N=D.length;if(!N)return D;
const n=c.left.length,prev=d=>{let x=pAdd(c.now,-1);for(let i=0;i<7&&c.off.includes(pDay(x));i++)x=pAdd(x,-1);return d>=x&&d<c.now};
// Papers are counted back from the exam: the last one four study days before it, five days between two papers, less when time is short
const rs=c.lastMock&&(c.lastMock===c.now||prev(c.lastMock))?2:c.hold?1:0;let m=Math.min(c.mocks,N>=4+rs?Math.floor((N-4-rs)/2)+1:0),g=m>1?Math.max(2,Math.min(5,Math.floor((N-4-rs)/(m-1)))):0;const end=c.end?D.findIndex(x=>x.d>=pAdd(c.end,4)):-1,big=c.big==null?[]:D.map((x,i)=>pDay(x.d)===c.big&&i>=rs&&i<=N-4&&i>=Math.max(N-40,end>0?end-3:0)?i:-1).filter(i=>i>=0),onBig=m>0&&big.length>=Math.min(3,m);if(onBig)m=Math.min(m,big.length);
const at=()=>onBig?big.slice(-m):[...Array(m)].map((_,j)=>Math.max(0,N-4-(m-1-j)*g));
// Lessons take the first 70% of the days, and never the last 36 days unless there is no other way
let L=Math.max(N-36,Math.round(.7*N));if(m)L=Math.min(L,at()[0]);const course=end>=0&&end<N-8;if(course)L=Math.max(L,end);
L=Math.max(1,L);const al=n+c.today.length;if(al>2*L)L=Math.min(Math.max(1,N-(N>3?2:1)),Math.ceil(al/2));if(n&&c.today.length&&L<2)L=Math.min(2,N);
if(n){const gate=t=>course&&c.gates[t]>c.now?c.gates[t]:c.now,G=[...new Set(c.left.map(gate))].sort();let from=0,wait=[];
G.forEach((a,i)=>{const s=Math.max(from,D.findIndex(x=>x.d>=a)),b=i+1<G.length?D.findIndex(x=>x.d>=G[i+1]):L,e=Math.min(L,b<0?L:b),u=[...wait,...c.left.filter(t=>gate(t)===a)];wait=[];const k=e-s;if(k<1){wait=u;from=s;return}
let o=0;if(!s){if(c.today.length)o=Math.min(k-1,Math.ceil(k/(u.length+1)));else if(c.last&&prev(c.last.d))o=Math.min(k-1,Math.max(0,Math.ceil(k/u.length)-1));else if(c.last){const gap=k/u.length,ds=Math.round((new Date(c.now+'T12:00')-new Date(c.last.d+'T12:00'))/864e5);o=Math.min(k-1,Math.max(0,Math.ceil(gap)-ds))}}
u.forEach((t,j)=>{const x=D[s+o+Math.floor(j*(k-o)/u.length)];x.k='l';(x.t=x.t||[]).push(t)});from=e});
if(wait.length){const x=D[Math.max(0,Math.min(N-1,L-1))];x.k='l';x.t=[...(x.t||[]),...wait]}}
if(c.today.length){D[0].k='l';D[0].t=[...c.today,...(D[0].t||[])]}else if(D[0].k==='r'&&c.last&&prev(c.last.d)){D[0].k='w';D[0].t=c.last.t}
for(let i=1;i<N;i++)if(D[i].k==='r'&&D[i-1].k==='l'){D[i].k='w';D[i].t=D[i-1].t}
if(D[N-1].k!=='l')D[N-1]={d:D[N-1].d,k:'z'};
if(c.lastMock===c.now){D[0]={d:D[0].d,k:'m',ok:1}}else if(c.lastMock&&prev(c.lastMock)&&D[0].k!=='l')D[0]={d:D[0].d,k:'x'};
for(const i of m?at():[]){if(D[i].k==='l'||D[i].ok||D[i].k==='z')continue;D[i]={d:D[i].d,k:'m'};if(D[i+1]&&D[i+1].k!=='l'&&D[i+1].k!=='z')D[i+1]={d:D[i+1].d,k:'x'}}
return D}
