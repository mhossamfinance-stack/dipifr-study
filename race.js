// Competition between learners. Pure functions; index.html draws the screen and standalone/account.src.js stores one public record per learner.
// Points of one item count once a week, however many times it is repeated. A new week starts on Saturday.
const RACE_PTS={les:10,q:2,mark:2,mem:1,game:1,drill:2,group:5};
// c: {qs, lessons, essays: lists of ids}. from, to: times. Without them everything ever done is counted
function racePoints(S,c,from=0,to=Infinity){const on=o=>!!o&&(o.t||0)>=from&&(o.t||0)<to,n=(g,l,f)=>l.filter(i=>on(S[g][i])&&f(S[g][i])).length,set=(re,f)=>Object.entries(S.set).filter(([k,x])=>re.test(k)&&on(x)&&f(x.v)).length;
const p={les:n('done',c.lessons,x=>x.v),q:n('quiz',c.qs,x=>x.ok),mark:c.essays.reduce((a,i)=>a+(on(S.essays[i])?Math.max(0,Number(S.essays[i].score)||0):0),0),mem:Object.values(S.cards).filter(x=>on(x)&&x.b>0).length,
game:Object.values(S.set['mil-log']?.v||{}).filter(x=>Array.isArray(x)&&x[0]&&on({t:Number(x[1])||0})).length,drill:set(/^(calc|je)-/,v=>v?.ok>0),group:set(/^grp-/,v=>v?.best>0)};
return{p,sum:Math.min(99999,Math.round(Object.keys(p).reduce((a,k)=>a+p[k]*RACE_PTS[k],0)))}}
// The week as a number, from its Saturday. A record keeps week*100000+points in one field, so one sort gives the board of a week
const raceWeek=sat=>Math.floor((Date.parse(sat+'T00:00Z')/864e5-2)/7),raceKey=(w,p)=>w*1e5+p;
// Names are shown to others: no control or direction characters, single spaces, 2 to 20 letters
const raceName=s=>[...String(s??'').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim()].slice(0,20).join('').trim();
// Equal points share a place
const raceRank=l=>{let k=0;return l.map((x,i)=>({...x,k:k=i&&l[i-1].pts===x.pts?k:i+1}))};
