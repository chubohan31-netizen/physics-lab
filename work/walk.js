// The PDF reader owns the selection. Reading a question never starts a simulation.
const walk=$('#walk');
function collisionVelocity(ball,seconds){
 if(lesson?.question.task===2)return (seconds<1?'u':'v')+(ball?'B':'A');
 return ball?'v₂':'v₁'
}
function drawStudyLabel(ctx,label,x,y){
 if(!/^[uv][AB]$/.test(label)){ctx.fillText(label,x,y);return}
 let w=ctx.measureText(label[0]).width;
 ctx.fillText(label[0],x-.38*w,y);ctx.save();ctx.translate(x+.55*w,y+.43*w);ctx.scale(.7,.7);ctx.fillText(label[1],0,0);ctx.restore()
}

function study(){
 clearTimeout(toast);$('#toast').classList.remove('show');
 lastY=scrollY;lesson={question:selected,original:cut(),phase:'read'};
 try{sessionStorage.setItem('physicslab.reading',String(selected.task))}catch{}
 if(location.hash==='#study')route();else location.hash='study'
}
$('#learn').onclick=$('#smallView').onclick=study;
$('#lessonMark').onclick=mark;
$('#backPaper').onclick=()=>location.hash='exam/'+paperID;
function updateLessonMark(){
 if(!lesson||!selected)return;
 let on=known(selected),b=$('#lessonMark');
 b.innerHTML=icon(on?'checked':'circle')+(on?'已掌握':'标记掌握');b.setAttribute('aria-pressed',on)
}
function routeStudy(on){
 $('#lab').classList.toggle('studying',on);walk.hidden=!on;
 if(on)return;
 if(lesson){pause();setRate(1);
  if(lesson.demo)[t,T]=lesson.savedTime;
  lesson=null;$('#questionBody').replaceChildren()}
 if(stage.parentElement!==$('.workspace'))$('.workspace').prepend(stage);
 viewMode(false)
}
function phase(name){
 walk.dataset.phase=lesson.phase=name;
 $('#goArea').hidden=name!=='read';
 $('#givens').hidden=name==='read';
 $('#liftArea').hidden=name!=='extracted';
 $('#visual').hidden=$('#method').hidden=name!=='live'
}
function prepareStudy(){
 pause();phase('read');updateLessonMark();
 const v=lesson.question,task=lessons[v.task];
 $('#paperOrigin').textContent=paperName;
 $('#studyTitle').textContent='第 '+v.number+' 题';
 $('#questionType').textContent=task.hub?task.name:task.kind||'单项选择题';
 for(const id of ['givenRows','want','laws','reason','conclusion','lessonSteps'])$('#'+id).replaceChildren();
 const body=$('#questionBody');body.replaceChildren();
 let j=0;
 const stem=task.stem.replace(/\[([^\]]+)\]/g,(all,str)=>{let n=j++;return '<mark data-at="'+(task.links?.[n]??n)+'">'+str+'</mark>'});
 if(task.hub)return read25(body,task,stem);
 const choices=task.choices?'<ol class="qChoices '+(v.task===3?'wide':'')+'">'+task.choices.map((answer,k)=>'<li><b>'+('ABCD'[k])+'</b>'+answer+'</li>').join('')+'</ol>':
 '<div class="subQuestions">'+task.parts.map((p,k)=>'<p>（'+(k+1)+'）'+p+'</p>').join('')+'</div>';
 if(!task.number){
  body.innerHTML='<div class="stem"><p>'+stem+'</p>'+sketch(task)+'</div>'+choices;return
 }
 const textView=document.createElement('div');
 textView.className='printQuestion q'+task.number;
 textView.innerHTML='<div class="stem"><p>'+stem+'</p><canvas class="printedFig" role="img" aria-label="第 '+task.number+' 题原图"></canvas></div>'+choices;
 // Retain the source graph instead of reconstructing scales or labels.
 const fig=textView.querySelector('canvas'),[x,y,w,h]=task.figure;
 fig.width=w;fig.height=h;
 fig.getContext('2d').drawImage(lesson.original,x+10,y+10,w,h,0,0,w,h);
 const source=document.createElement('div');source.className='paperCrop';source.hidden=true;
 const c=lesson.original;c.id='inlineOriginal';c.setAttribute('aria-label','第 '+task.number+' 题原卷截图');source.append(c);
 const toggle=document.createElement('button');toggle.className='cropToggle';toggle.textContent='查看原卷排版';
 toggle.onclick=()=>{
  source.hidden=!source.hidden;textView.hidden=!source.hidden;
  toggle.textContent=source.hidden?'查看原卷排版':'返回阅读排版'
 };
 body.append(textView,source,toggle)
}
const eqText=s=>s.replace(/_(max|min|[甲乙弹合总绳∥A-Za-z⊥])/g,'<sub>$1</sub>');

function addFact([name,symbol,value],n){
 let el=document.createElement('div');el.dataset.at=n;
 const key=document.createElement('span'),val=document.createElement('b');key.textContent=name;
 if(symbol){let sym=document.createElement('i');sym.innerHTML=eqText(symbol);val.append(sym,' = ')}
 val.append(value);el.append(key,val);$('#givenRows').append(el)
}
function associate(){
 $$('#walk [data-at]').forEach(v=>{
  const highlight=on=>$$('#walk [data-at="'+v.dataset.at+'"]').forEach(n=>n.classList.toggle('linked',on));
  v.onpointerenter=()=>highlight(true);v.onpointerleave=()=>highlight(false)
 })
}

function extract(){
 const question=lesson.question,task=lessons[question.task];
 $('#givenRows').replaceChildren();$('#want').replaceChildren();$('#want').hidden=false;
 task.data.forEach(addFact);
 $('#want').innerHTML='<span>求</span><b>'+task.find[0]+(task.find[1]?'　<i>'+eqText(task.find[1])+'</i>':'')+'</b>';associate();
 const origin=$('#original'),before=origin.getBoundingClientRect();
 phase('extracted');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const after=origin.getBoundingClientRect();
  origin.animate([{transform:'translate('+(before.x-after.x)+'px,'+(before.y-after.y)+'px)'},{transform:'none'}],{duration:365,easing:'cubic-bezier(.18,.8,.25,1)'})
 }
 if(matchMedia('(max-width:960px)').matches&&$('#lift').getBoundingClientRect().bottom>innerHeight-12)$('#givens').scrollIntoView({block:'nearest',behavior:'smooth'})
}
$('#extract').onclick=extract;
$('#lift').onclick=liftQuestion;
function setHint(button,open){
 const content=document.getElementById(button.getAttribute('aria-controls'));
 button.setAttribute('aria-expanded',String(open));
 button.closest('.hint').classList.toggle('revealed',open);
 content.inert=!open;
 content.setAttribute('aria-hidden',String(!open));
 const eye='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12Q6 4.5 12 4.5T22 12Q18 19.5 12 19.5T2 12Z"/><circle cx="12" cy="12" r="3"/>'+(open?'<path d="M3 3 21 21"/>':'')+'</svg>';
 button.querySelector('.hintAction').innerHTML=eye+(open?'隐藏':'点击查看')
}
$$('.hintToggle').forEach(button=>{
 button.onclick=()=>setHint(button,button.getAttribute('aria-expanded')!=='true')
});
function fillGuide(task){
 $$('.hintToggle').forEach(button=>setHint(button,false));
 const laws=task.equations;
 $('#laws').innerHTML=laws.map(([name,s])=>'<div class="lawRow">'+(name?'<span>'+name+'</span>':'')+'<strong>'+eqText(s)+'</strong></div>').join('');
 let steps=task.steps;
 $('#reason').innerHTML=steps.map(([body,...math])=>'<li>'+body+math.map(s=>'<span>'+eqText(s)+'</span>').join('')+'</li>').join('');
 const [index,value,why]=task.result,mark=typeof index==='string'?index:'ABCD'[index];
 $('#conclusion').innerHTML=(mark?'<b>'+(task.hub?'原卷 ':'')+mark+'</b>':'')+'<div><strong>'+value+'</strong><span>'+why+'</span></div>'
}
function liftQuestion(){
 const v=lesson.question,task=lessons[v.task];
 phase('live');$('#mount').append(stage);
 if(task.number){
  lesson.demo=task;lesson.savedTime=[t,T];T=task.duration;t=0;
  camera={yaw:task.number===5?-.38:-.2,pitch:task.number===5?1.09:task.number===7?.2:.24};
  fit(scene);viewMode(true)
 }else{
  const [id,params]=sampleTasks[v.task];
  lesson.id=id;lesson.p=params.slice();
  camera={yaw:-.42,pitch:[6,7,9].includes(id)?.77:.32};
  spatial=true;init(id);p=lesson.p.slice();controls();calc(0);viewMode(true)
 }
 fillGuide(task);
 if(loop)$('#repeat').click();
 const stops=task.stops||sampleTasks[v.task][4];
 $('#lessonSteps').replaceChildren();
 for(let [ratio,label] of stops){
  let button=document.createElement('button');button.textContent=label;
  button.onclick=()=>{lesson.compare=false;seek(ratio)};
  button.dataset.r=ratio;$('#lessonSteps').append(button)
 }
 if(task.number===14){
  const compare=document.createElement('button');compare.textContent='比较落速';compare.dataset.mode='compare';
  compare.title='按初速度从小到大排列，比较三次平抛的落点速度';
  compare.onclick=()=>{lesson.compare=true;if(matchMedia('(prefers-reduced-motion: reduce)').matches)seek(1);else{seek(0);play()}};
  $('#lessonSteps').append(compare)
 }
 syncNodes();
 setRate(task.rate??(task.number?1:.25));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play();
 const sceneBox=stage.getBoundingClientRect();
 if(sceneBox.top<0||sceneBox.bottom>innerHeight-4)$('#visual').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function syncNodes(){
 if(lesson?.phase!=='live')return;
 $$('#lessonSteps button').forEach(el=>el.classList.toggle('now',lesson.compare?el.dataset.mode==='compare':abs(t/T-Number(el.dataset.r))<.0001))
}
// Refresh opens the original reading step, with all hints hidden.
async function bootStudy(){
 if(location.hash!=='#study'){route();return}
 let last=6;try{last=Number(sessionStorage.getItem('physicslab.reading')??last)}catch{}
 if(!lessons[last])last=6;
 const key=lessons[last].book||(lessons[last].number?'october':'sample');
 page='exam';$('#lab').hidden=true;$('#exam').hidden=false;$('#catalog').hidden=true;$('#paperDetail').hidden=false;
 const target=papers[key].pages.flat().find(v=>v.task===last);
 await openPaper(key,target.page);
 if(location.hash!=='#study')return;
 if(paperID===key&&items.includes(target)){chooseQ(target,false,true);study()}else location.hash='exam'
}
