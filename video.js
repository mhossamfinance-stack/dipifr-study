// Animated lessons with a recorded voice (audio/<id>.mp3). VID: scenes [caption, layout, data]. VAUD: start of every scene in seconds, and the length.
const VID={
ias37:[
['شركة باعت أجهزة بضمان سنة، وعليها قضية لسه ما اتحكمش فيها. آخر السنة تسجل إيه؟ ولا تستنى لما تدفع؟ ده موضوع IAS 37. هنعرف إمتى نسجل مخصص، وبكام، وإمتى نكتفي بإيضاح. وفي الآخر هنكتب فقرة تاخد درجتها في الامتحان.','T',['IAS 37: المخصصات','إمتى نسجل، وبكام؟']],
['المخصص، أو الـprovision، هو التزام عليك فعلًا، بس مش عارف مبلغه أو ميعاده بالظبط. فاتورة الكهربا اللي وصلت مش مخصص، لأنك عارف الرقم والميعاد. وخد بالك: المخصص مش فلوس متشالة على جنب، ده التزام في المركز المالي.','C',[['Provision',['التزام موجود','المبلغ أو الميعاد مش مؤكد']],['Payable',['التزام موجود','المبلغ والميعاد معروفين']]]],
['علشان تسجل مخصص، لازم تلات شروط مع بعض. واحد: عليك التزام النهارده بسبب حدث حصل. اتنين: الدفع احتماله أكتر من 50%. تلاتة: تقدر تقدّر المبلغ بشكل معقول. لو شرط واحد ناقص، مفيش مخصص.','R',[['الشرط','بالإنجليزي'],[['التزام حالي من حدث سابق','Present obligation'],['الدفع أكتر من 50%','Probable outflow'],['المبلغ ممكن يتقدّر','Reliable estimate']]]],
['الالتزام بييجي من مكانين. يا إما قانون أو عقد، وده التزام قانوني. يا إما إنت عوّدت الناس أو أعلنت سياسة، فبقوا متوقعين منك تنفذ. زي محل طول عمره بيرجّع فلوس الزباين، من غير ما القانون يلزمه. ده اسمه constructive obligation.','C',[['Legal',['قانون','عقد']],['Constructive',['سياسة معلنة','عادة ثابتة','الناس متوقعة منك']]]],
['أهم سؤال في المعيار كله: أقدر أتجنب المصروف لو غيرت شغلي في المستقبل؟ قانون هيلزمك تركب فلتر السنة الجاية؟ النهارده تقدر تقفل المصنع أو تغير طريقتك، يبقى مفيش مخصص. لكن لو لوثت الأرض خلاص، والقانون بيلزمك تنضفها، مفيش مفر. سجل مخصص.','C',[['أقدر أتجنبه',['فلتر السنة الجاية','مفيش مخصص']],['مفيش مفر',['تلوث حصل خلاص','سجل مخصص']]]],
['نطبق على محلات الضي. باعت 10,000 جهاز بضمان. الخبرة بتقول: 90% مش هيعطلوا، و8% عطل بسيط بيكلف 50، و2% عطل كبير بيكلف 200. الحدث هو البيع، وحصل خلاص. فالالتزام موجود، حتى لو الجهاز لسه ما عطلش.','R',[['10,000 جهاز','النسبة','التكلفة'],[['من غير أعطال','90%','0'],['عطل بسيط','8%','50'],['عطل كبير','2%','200']]]],
['حالات كتير شبه بعض؟ استخدم القيمة المتوقعة. 800 جهاز في 50 بـ40,000. و200 جهاز في 200 بـ40,000. يبقى مخصص الضمان 80,000.','W',[[['800 × 50','40,000'],['200 × 200','40,000'],['Warranty provision','80,000']]]],
['والقيد: من حساب مصروف الضمان، لحساب مخصص الضمان، 80,000. المصروف نزل في نفس سنة البيع. ولما الزبون يرجع بالجهاز بعد كده، التصليح يتخصم من المخصص، مش مصروف جديد.','J',['<bdi dir="ltr">31 December</bdi>',[['Warranty expense','80,000']],[['Warranty provision','80,000']]]],
['نيجي للقضية. المحامي بيقول احتمال الخسارة 60%، والمبلغ 132,000. هنا حالة واحدة، فما تضربش 60% في المبلغ. خد النتيجة الأكثر احتمالًا: 132,000 كاملة. دي غلطة مشهورة في الامتحان.','C',[['حالات كتير',['Expected value','زي الضمان']],['حالة واحدة',['Most likely amount','زي القضية']]]],
['بس الدفع بعد سنة، والمعدل 10%. لو أثر الوقت مهم، سجل القيمة الحالية: 132,000 على 1.1 يساوي 120,000. والسنة الجاية الالتزام يزيد 12,000، اسمها unwinding، وتروح مصروف تمويل.','E',['132,000','÷','1.10','=','120,000']],
['وفيه قضية تانية احتمال خسارتها 30%. أقل من النص، يبقى مفيش مخصص. نكتب عنها في الإيضاحات، واسمها contingent liability. ولو الاحتمال بعيد جدًا، ولا حتى كلمة.','R',[['الاحتمال','نعمل إيه'],[['أكتر من 50%','مخصص'],['ممكن، بس أقل من 50%','إيضاح بس'],['بعيد جدًا','ولا حاجة']]]],
['والعكس: لو إنت اللي رافع القضية وغالبًا هتكسب، إيضاح بس. ما تسجلش أصل غير لما المكسب يبقى شبه مؤكد. لاحظ الفرق: الخسارة بتتسجل بأكتر من 50%، والمكسب لازم يكون شبه مؤكد.','C',[['Loss',['أكتر من 50%','سجل مخصص']],['Gain',['شبه مؤكد','سجل أصل']]]],
['طيب لو شركة التأمين هترجعلك جزء من المبلغ؟ لو الاسترداد شبه مؤكد، سجله أصل لوحده. ما تخصمهوش من المخصص في المركز المالي، وما ينفعش يزيد عن المخصص نفسه.','R',[['مثال',''],[['Provision','600,000'],['Reimbursement asset','200,000'],['الاتنين منفصلين','مش 400,000']]]],
['تلات حاجات ممنوع تعمل لها مخصص، وبييجوا في الامتحان كتير. خساير تشغيل متوقعة السنة الجاية. وصيانة لسه ما اتعملتش. وقرار مجلس إدارة، محدش برة الأوضة عرف بيه. كل دول تقدر ترجع فيهم.','F',['خساير تشغيل مستقبلية','صيانة لسه ما اتعملتش','قرار ما اتعلنش']],
['العقد الخسران، onerous contract. مثال: لو كملت هتخسر 90,000، ولو لغيت هتدفع غرامة 70,000. سجل الأقل من الاتنين: 70,000. لأن ده أقل مبلغ مالكش مفر منه.','B',[['تكمّل',90,'90,000'],['تلغي',70,'70,000']]],
['إعادة الهيكلة. لازم خطة تفصيلية، والناس عرفت بيها أو التنفيذ بدأ، قبل آخر السنة. وتحط في المخصص مكافآت اللي هيمشوا، وغرامات إلغاء العقود. لكن تدريب ونقل اللي هيكملوا، برة المخصص.','C',[['جوه المخصص',['مكافآت نهاية الخدمة','غرامات العقود']],['برة المخصص',['التدريب','نقل الموظفين','أنظمة جديدة']]]],
['دورك. شركة لوثت أرض. مفيش قانون بيلزمها تنضف، بس هي معلنة سياسة إنها بتنضف أي تلوث، وطول عمرها ملتزمة بيها. التكلفة المتوقعة 400,000. تسجل مخصص ولا لأ؟ وقف الفيديو وفكر.','Q','شركة لوثت أرض. مفيش قانون بيلزمها، بس عندها سياسة معلنة بالتنضيف وملتزمة بيها. التكلفة 400,000. تسجل مخصص؟'],
['أيوه، تسجل 400,000. التلوث حصل، والسياسة المعلنة خلت الناس تتوقع منها التنضيف. يعني constructive obligation. والدفع متوقع، والمبلغ متقدّر. التلات شروط موجودين.','W',[[['Past event','التلوث حصل'],['Constructive obligation','سياسة معلنة'],['Provision','400,000']]]],
['وفي الامتحان، اكتبها في تلات جمل. القاعدة: المخصص محتاج التزام حالي من حدث سابق. التطبيق: التلوث حصل، والناس متوقعة التنضيف بسبب السياسة. والنتيجة: مخصص 400,000، والمصروف في الربح أو الخسارة. أغلب الدرجات في التطبيق.','R',[['الجملة','مثال'],[['القاعدة','Present obligation, past event'],['التطبيق','The land is already polluted'],['النتيجة','Provision of $400,000']]]],
['نلخص. تلات شروط مع بعض. حالات كتير: قيمة متوقعة، وحالة واحدة: الأكثر احتمالًا. أقل من النص: إيضاح بس. ولو تقدر تتجنب المصروف، مفيش مخصص. يلا، حل أسئلة الدرس دلوقتي.','F',['3 شروط مع بعض','كتير = Expected value','واحدة = Most likely','أقدر أتجنبه؟ مفيش مخصص']]
]};
/*AUD*/const VAUD={"ias37":{"t":[0,17.18,32.68,48.44,64.47,81.82,100.57,112.11,125.67,142.52,159.57,171.53,187.23,199.06,212.31,226.49,240.73,255.84,268.92,286.14],"end":300.75}};
const VLAY = {
  Q: d => `<div class="qq">${d}</div>`,
  W: d => `<div class="wk">${d[0].map(x => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`,
  T: d => `<div class="t1">${d[0]}</div><div class="rule" style="--i:1"></div><div class="t2" style="--i:1.5">${d[1]}</div>`,
  F: d => `<div class="fl">${d.map((x, i) => `<span class="a" style="--i:${i}"><i>${i + 1}</i><bdi>${x}</bdi></span>`).join('')}</div>`,
  C: d => `<div class="cp">${d.map((c, j) => `<div class="a" style="--i:${j * 2}"><b><bdi>${c[0]}</bdi></b>${c[1].map((x, i) => `<span class="a" style="--i:${j * 2 + 1 + i * .5}"><bdi ${/[\u0600-\u06ff]/.test(x) ? 'dir="rtl"' : ''}>${x}</bdi></span>`).join('')}</div>`).join('')}</div>`,
  E: d => `<div class="eqn">${d.map((x, i) => `<span class="a ${x.length < 2 ? 'o' : 'p'}" style="--i:${i * .7}">${x}</span>`).join('')}</div>`,
  B: d => { const m = Math.max(...d.map(x => x[1])); return `<div class="bs">${d.map((x, i) => `<div class="a" style="--i:${i}"><bdi>${x[0]}</bdi><u><i style="width:${x[1] / m * 62}%"></i><bdi>${x[2]}</bdi></u></div>`).join('')}</div>`; },
  R: d => `<table><tr class="a">${d[0].map(h => `<th><bdi>${h}</bdi></th>`).join('')}</tr>${d[1].map((r, i) => `<tr class="a" style="--i:${i + 1}">${r.map(c => `<td><bdi>${c}</bdi></td>`).join('')}</tr>`).join('')}</table>`,
  N: d => `<div class="nb"><bdi>${d[0]}</bdi></div><div class="t2" style="--i:1">${d[1]}</div><div class="en" style="--i:2">${d[2]}</div>`,
  J: d => `<div class="ta"><h4>${d[0]}</h4><div><div><em>Dr مدين</em>${d[1].map((x, i) => `<p class="a" style="--i:${i + 1}"><span>${x[0]}</span><b>${x[1]}</b></p>`).join('')}</div><div><em>Cr دائن</em>${d[2].map((x, i) => `<p class="a" style="--i:${i + 3}"><span>${x[0]}</span><b>${x[1]}</b></p>`).join('')}</div></div></div>`
};
// One player at a time; the voice is always the recorded file, never a voice of the device.
let vPlayer=null;
const vTime=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
class Player{
constructor(el,id,o={}){vPlayer?.hush();vPlayer=this;const l=this.l=VID[id],A=VAUD[id];Object.assign(this,{el,id,o,i:0,on:false,fresh:true,end:false,bad:0,rate:1,snd:true,T:A.t,len:A.end});
el.innerHTML=`<div class="pl"><div class="stage"><div class="sc"></div><div class="endc" hidden><b>الفيديو خلص</b><button class="pri" data-c="q">${o.next||'حل أسئلة الدرس'}</button></div><button class="big" aria-label="شغل الفيديو"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span></button></div><p class="cap"></p><div class="seg">${l.map((_,i)=>`<button data-i="${i}" aria-label="المشهد ${i+1}"><i></i></button>`).join('')}</div><div class="ctl"><button class="go2"></button><button data-c="prev">السابق</button><button data-c="next">التالي</button><bdi class="tm" dir="ltr"></bdi><button data-c="snd" class="sp"></button><button data-c="rate"></button><button data-c="full">ملء الشاشة</button></div><p class="vo">الصوت مولّد بالكمبيوتر.</p><details class="tx"><summary>اقرأ كلام الفيديو</summary><ol>${l.map((s,i)=>`<li><button data-i="${i}">${s[0]}</button></li>`).join('')}</ol></details></div>`;
this.p=el.firstElementChild;
this.p.onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;
if(b.dataset.i)this.go(+b.dataset.i);else if(b.matches('.big,.go2'))this.on?this.pause():this.play();
else if(c==='prev')this.go(Math.max(0,this.i-1));else if(c==='next')this.go(Math.min(l.length-1,this.i+1));
else if(c==='snd'){this.snd=!this.snd;if(this.a)this.a.muted=!this.snd;this.ui()}
else if(c==='rate'){this.rate={1:1.25,1.25:1.5,1.5:.75,.75:1}[this.rate];if(this.a)this.a.playbackRate=this.rate;this.ui()}
else if(c==='q'){if(document.fullscreenElement)document.exitFullscreen();o.go?.()}
else if(c==='full')(document.fullscreenElement?document.exitFullscreen():this.p.requestFullscreen?.())?.catch?.(()=>{})};
this.draw();this.ui()}
q(s){return this.p.querySelector(s)}
draw(){const s=this.l[this.i],c=this.q('.sc'),n=c.cloneNode(false);n.innerHTML=VLAY[s[1]](s[2]);c.replaceWith(n);this.q('.cap').textContent=s[0]}
ui(){this.q('.endc').hidden=!this.end;this.q('.big').hidden=!this.fresh;this.q('.go2').textContent=this.on?'وقف':this.end?'من الأول':'شغل';this.q('[data-c=snd]').textContent=this.snd?'الصوت شغال':'الصوت مقفول';const r=this.q('[data-c=rate]');r.innerHTML=`<bdi dir="ltr">${this.rate}x</bdi>`;r.setAttribute('aria-label','السرعة '+this.rate);this.p.querySelectorAll('.seg button').forEach((b,i)=>b.className=i<this.i||this.end?'d':i===this.i?'n':'');this.clock()}
clock(){this.q('.tm').textContent=vTime(this.end?this.len:this.a?this.a.currentTime:this.T[this.i])+' / '+vTime(this.len)}
hush(){this.on=false;clearTimeout(this.tm);this.a?.pause()}
pause(){this.hush();this.ui()}
play(){if(this.end){this.end=false;this.i=0;if(this.a)this.a.currentTime=0;this.draw()}this.on=true;this.fresh=false;this.run()}
go(i){this.i=i;this.end=this.fresh=false;clearTimeout(this.tm);if(this.a)this.a.currentTime=this.T[i]+.02;this.draw();this.ui();if(this.on)this.run()}
fin(){this.on=false;this.end=true;this.ui();this.o.done?.()}
run(){this.ui();
// sound file failed three times: captions only
if(this.bad>2){clearTimeout(this.tm);this.tm=setTimeout(()=>{if(!this.on)return;if(this.i<this.l.length-1){this.i++;this.draw();this.run()}else this.fin()},Math.max(3500,this.l[this.i][0].length*78/this.rate));return}
if(!this.a){const a=this.a=new Audio('audio/'+this.id+'.mp3'+(this.bad?'?r='+this.bad:''));a.preload='auto';if(this.i)a.currentTime=this.T[this.i]+.02;
a.ontimeupdate=()=>{if(!this.p.isConnected)return this.hush();if(!this.on||a.seeking)return;this.clock();let i=0;while(i<this.T.length-1&&this.T[i+1]<=a.currentTime+.03)i++;if(i!==this.i){this.i=i;this.draw();this.ui()}};
a.onended=()=>{if(this.on)this.fin()};
a.onerror=()=>{if(this.a!==a)return;this.a=null;if(++this.bad>2)this.q('.vo').textContent='ملف الصوت ماتحملش، فالفيديو شغال بالكلام المكتوب.';if(this.on)this.tm=setTimeout(()=>this.run(),800)}}
this.a.muted=!this.snd;this.a.playbackRate=this.rate;this.a.play().catch(e=>{if(e.name==='NotAllowedError')this.pause()})}
}
globalThis.addEventListener?.('hashchange',()=>{if(vPlayer?.on)vPlayer.pause()});
