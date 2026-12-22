// The road to 100%: five stages measured from saved progress. Nothing new is stored.
const STAGES=[
{id:'read',w:15,n:'افهم',d:'اقرأ شرح كل بند في منهج ACCA',by:'2027-04-24',u:'بند',us:'بنود'},
{id:'fix',w:20,n:'ثبّت',d:'كل سؤال اختيار صح مرتين، وبينهم 7 أيام',by:'2027-05-22',u:'سؤال',us:'أسئلة'},
{id:'keep',w:15,n:'احفظ',d:'الكروت والمصطلحات وجمل الامتحان',by:'2027-05-22',u:'كارت',us:'كروت'},
{id:'write',w:30,n:'طبّق',d:'أسئلة مكتوبة 80% أو أكتر، وقيود، وتجميع',by:'2027-05-22',u:'تدريب',us:'تدريبات'},
{id:'sit',w:20,n:'امتحن',d:'6 امتحانات كاملة بالوقت، 80 درجة أو أكتر',by:'',u:'امتحان',us:'امتحانات'}];
const PASS_SHARE=.8;
// c: {qs, cards, ws, fixed(q), box(x), journal(id), groupBest:[[best,max]], mocks:[{score,done}]}
function roadOf(S,c){
const read=SYL.filter(o=>S.done['o-'+o.c]?.v||S.done[o.t]?.v).length,ok=c.qs.filter(q=>S.quiz[q.id]?.ok).length,fx=c.qs.filter(c.fixed).length;
const mem=c.cards.filter(x=>c.box(x)>2).length+c.ws.filter(x=>c.box(x)>2).length,memAll=c.cards.length+c.ws.length;
const share=p=>S.essays[p.id]?.score!=null?Math.min(1,(Number(S.essays[p.id].score)||0)/marksOf(p)):0,wr=PRACTICE.filter(p=>share(p)>=PASS_SHARE).length;
const je=JE.filter(x=>c.journal(x.id)>1).length,gr=c.groupBest.filter(x=>x[0]>=x[1]).length;
const mk=c.mocks.filter(m=>m.done&&m.score>=80).length;
const v={read:[read,SYL.length,read/SYL.length],fix:[fx,c.qs.length,(ok+fx)/2/c.qs.length],keep:[mem,memAll,mem/memAll],
write:[wr+je+gr,PRACTICE.length+JE.length+c.groupBest.length,.6*PRACTICE.reduce((a,p)=>a+Math.min(1,share(p)/PASS_SHARE),0)/PRACTICE.length+.2*je/JE.length+.2*gr/c.groupBest.length],
sit:[mk,c.mocks.length,c.mocks.reduce((a,m)=>a+(m.done?Math.min(1,m.score/80):0),0)/c.mocks.length]};
const more={read:'',fix:`${ok} صح لحد دلوقتي، ${fx} منهم متقن`,keep:'',write:`${wr} سؤال مكتوب، ${je} قيد، ${gr} مستوى تجميع`,sit:''};
// A stage shows 100% only when every item in it is finished.
const st=STAGES.map(s=>{const [n,all,p]=v[s.id];return{...s,done:n,all,left:all-n,pct:n===all?100:Math.min(99,Math.floor(100*p)),raw:p,more:more[s.id]}});
const sum=st.reduce((a,s)=>a+s.w*s.raw,0);return{st,pct:st.every(s=>s.pct===100)?100:Math.min(99,Math.floor(sum))}}
// Four checks for one topic: [done, all] for reading, questions, memory and writing
function topicRoad(S,t,c){const o=SYL.filter(x=>x.t===t.id),q=c.qs.filter(x=>x.t===t),m=[...c.cards.filter(x=>x.t===t),...c.ws.filter(x=>x.t===t.id)],p=PRACTICE.filter(x=>x.t.includes(t.id));
return[[S.done[t.id]?.v?o.length:o.filter(x=>S.done['o-'+x.c]?.v).length,o.length],[q.filter(c.fixed).length,q.length],[m.filter(x=>c.box(x)>2).length,m.length],[p.filter(x=>S.essays[x.id]?.score!=null&&S.essays[x.id].score/marksOf(x)>=PASS_SHARE).length,p.length]]}
// How to earn all 25 marks in each question: [minutes, step]
const FULL=[
{q:1,t:'القوائم المجمعة',go:['group','مدرب التجميع'],s:[[5,'اقرأ المطلوب الأول، وارسم هيكل المجموعة: النسبة، تاريخ الاستحواذ، وعدد الشهور.'],[15,'اعمل الـworkings: net assets، goodwill، NCI، retained earnings. كل working له عنوان.'],[8,'اعمل التسويات: أرباح غير محققة، أرصدة داخلية، fair value، والإهلاك الإضافي.'],[14,'املا القائمة سطر سطر، حتى السطور السهلة اللي مفيهاش تعديل.'],[3,'راجع: شهور ما بعد الاستحواذ، والـassociate سطر واحد مش مجمع.']],k:'الشرح في السؤال ده مالوش درجات، الأرقام والـworkings بس. الدرجات متوزعة على الخطوات. رقم نهائي غلط بـworking واضح لسه بياخد معظم الدرجة.'},
{q:2,t:'معاملات وأخلاقيات',go:['practice','الأسئلة المدمجة'],s:[[4,'حدد كل معاملة تابعة لأنهي معيار، واكتب درجاتها جنبها.'],[28,'لكل معاملة: القاعدة في جملة، التطبيق على أرقام الحالة، ومكان الرقم: current ولا non-current، وأنهي فئة في P/L.'],[10,'في الأخلاقيات: الموقف من السيناريو، التهديد، المبدأ المتأثر، ثم الخطوة العملية.'],[3,'راجع إن كل مطلوب فرعي له إجابة تحت رقمه.']],k:'اسم المبدأ لوحده من غير ربطه بشخص وموقف في الحالة ما بياخدش الدرجة.'},
{q:3,t:'معيار بعمق',go:['practice','الأسئلة المكتوبة'],s:[[4,'افصل الجزء النظري عن الحسابي، ووزع وقتك على الدرجات.'],[12,'النظري: نقطة لكل درجة، في جمل قصيرة ومنفصلة.'],[25,'الحسابي: كل خطوة في سطر، وبعدها سبب المعالجة بجملة واحدة.'],[4,'اقفل بملخص: المركز المالي، وOCI، وP/L بالفئة: operating أو investing أو financing.']],k:'الشرح له درجات زي الحساب. رقم من غير سبب بيسيب درجات على الترابيزة.'},
{q:4,t:'ردود على استفسارات',go:['practice','الأسئلة المكتوبة'],s:[[4,'حدد مين بيسأل، وكام سؤال، ودرجة كل واحد.'],[36,'رد على كل سؤال لوحده: الإجابة المباشرة، بعدها القاعدة، بعدها مثال أو رقم من الحالة.'],[5,'راجع إنك جاوبت السؤال نفسه، مش كل اللي تعرفه عن المعيار.']],k:'التنوع هنا كبير، فالطريق للدرجة الكاملة إن مفيش معيار متساب خالص.'}];
