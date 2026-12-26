const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const icons={
 scan:'<path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M3 12h18M8 8h8M8 16h5"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
 circle:'<circle cx="12" cy="12" r="9"/>',
 checked:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 box:'<rect x="3" y="3" width="18" height="18" rx="3" stroke-dasharray="4 4"/>',
 cube:'<path d="M12 2 3 7v10l9 5 9-5V7zm0 20V12L3 7m9 5 9-5"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.7"/><path d="m16.4 16.4 5 5"/>',
 moon:'<path d="M20.9 14A9.2 9.2 0 0 1 10 3.1 9.1 9.1 0 1 0 20.9 14Z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
 right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>',
 bookmark:'<path d="M5 5q0-2 2-2h10q2 0 2 2v16l-7-4.7L5 21Z"/>',
 clock:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6.5v6l4 2"/>',
 repeat:'<path d="m16 2 3.5 3.5L16 9m3.5-3.5H7a4 4 0 0 0-4 4v1M8 22l-3.5-3.5L8 15m-3.5 3.5H17a4 4 0 0 0 4-4v-1"/>',
 expand:'<path d="M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5"/>',
 shrink:'<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
 reset:'<path d="M3 10a9 9 0 1 1 1.5 7M3 4v6h6"/>',
 play:'<path d="M6 4.6q0-2 1.8-1L20 11q1.6 1 0 2L7.8 20.4q-1.8 1-1.8-1Z" fill="currentColor" stroke="none"/>',
 pause:'<rect x="5.5" y="4" rx="1" width="4.5" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" rx="1" width="4.5" height="16" fill="currentColor" stroke="none"/>',
 step:'<path d="M5 5v14l10-7Z" fill="currentColor" stroke-width="1.3"/><path d="M19 5v14" stroke-width="2.4"/>',
 sliders:'<path d="M2 6h4m5 0h11M2 12h12m5 0h3M2 18h6m5 0h9"/><circle cx="8.5" cy="6" r="2.3"/><circle cx="16.5" cy="12" r="2.3"/><circle cx="10.5" cy="18" r="2.3"/>',
 activity:'<path d="M1.5 12H7l3.5-9 4.2 18 3-9h4.8"/>',
 chart:'<path d="M3 3v17a1 1 0 0 0 1 1h17M7 15l4-5 4 3 6-8"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 bulb:'<path d="M9 17c0-3-4-3.5-4-8a7 7 0 1 1 14 0c0 4.5-4 5-4 8Zm1 4h4"/>'
};
const icon=(name,filled=false)=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const scene=$('#scene'),plot=$('#plot'),stage=$('#stage'),dialog=$('dialog'),root=document.documentElement;
const read=()=>{try{return JSON.parse(localStorage.getItem('physicslab.v1'))||{}}catch{return {}}};
let record={recent:[],fav:[],done:[],dark:false,...read()},memory=true;
function save(){try{localStorage.setItem('physicslab.v1',JSON.stringify(record))}catch{if(memory){notify('当前浏览器仅在本次打开期间保留记录');memory=false}}}
let toast;
function notify(msg){clearTimeout(toast);$('#toast').textContent=msg;$('#toast').classList.add('show');toast=setTimeout(()=>$('#toast').classList.remove('show'),2000)}
let i=0,m,p,T,f,t,options,names,series,playing=false,rate=1,loop=false,tab=0,last,anchor,frame,page='lab',filter='全部',hist='最近学习',active=false;
const fmt=(n,d=2)=>abs(n)<.5*10**(-d)?(0).toFixed(d):n.toFixed(d);
function reading(n){
 if(n===null)return '—';
 if(abs(n)>1e-12&&abs(n)<.005||abs(n)>=1e6)return n.toExponential(2);
 return fmt(n,abs(n)>=1000?1:2)
}
function time(n){
 const a=lesson?.demo;
 if(a){
  if(a.number===5)return +fmt(2*n/T)+' t₀';
  if(a.number===7)return fmt(n/T)+' s';
  return Math.round(100*n/T)+'%'
 }
 if(m?.axis)return +fmt(n+(m.offset||0),m.steps?0:2)+(['°','%',''].includes(m.unit)?'':' ')+m.unit;
 return i===9?fmt(n/60,2)+' min':fmt(n)+' s'
}
function setTheme(){
 root.classList.toggle('dark',record.dark);$('#theme').innerHTML=icon(record.dark?'sun':'moon');
 $('#theme').title=record.dark?'切换浅色模式':'切换深色模式';$('#theme').setAttribute('aria-label',$('#theme').title);
 if(m&&page==='lab')graph()
}
$('#theme').onclick=()=>{record.dark=!record.dark;save();setTheme()};
function fill(input){input.style.setProperty('--p',100*(input.value-input.min)/(input.max-input.min)+'%')}
function calc(r){
 [T,f]=m.calc(p);t=clamp(r)*T;
 series=Array.from({length:241},(_,j)=>f(T*j/240));
 draw()
}
function draw(){
 if(page!=='lab'||(lesson&&lesson.phase!=='live'))return;
 const demo=lesson?.demo,q=demo?[]:f(t);
 anchor=demo?volume(scene,-demo.number,[],t,T,q,[]):(spatial||i>=10)?volume(scene,i,p,t,T,q,options):paint(scene,i,p,t,T,q,options);
 $('#timer').textContent=time(t);$('#timeline').value=t/T*10000;fill($('#timeline'));$('#timeline').setAttribute('aria-valuetext',time(t));
 $('#duration').textContent=time(T);syncNodes();if(demo)return;
 $$('.datum b').forEach((v,j)=>v.textContent=reading(q[j]));
 graph()
}
function graph(){
 if(lesson?.demo||!plot.width||!plot.clientWidth||!series)return;
 expression(f(t));const ctx=plot.getContext('2d'),W=plot.clientWidth,H=plot.clientHeight;
 ctx.setTransform(plot.width/W,0,0,plot.height/H,0,0);ctx.clearRect(0,0,W,H);
 const vs=series.map(q=>q[tab]),val=f(t)[tab],hi=max(...vs,0),lo=min(...vs,0);
 let range=hi-lo||1,k=10**Math.floor(Math.log10(range/4)),step=[1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(a=>a*k>=range/4)*k;
 let bottom=Math.floor(lo/step)*step,count=max(4,Math.ceil((hi-bottom)/step-1e-9));
 if(hi===0&&lo<0)bottom=-count*step;
 let left=46,right=W-26,base=H-27,top=31;
 let X=r=>left+(right-left)*r,Y=v=>base-(base-top)*(v-bottom)/(count*step);
 let style=getComputedStyle(root),color=key=>style.getPropertyValue('--'+key);
 function line(x,y,u,v,c,dash=[]){ctx.beginPath();ctx.setLineDash(dash);ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=color(c);ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([])}
 function label(text,x,y,align='center'){ctx.font='12px Arial';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color('secondary');ctx.fillText(text,x,y)}
 label(names[tab][1]+(names[tab][2]?' ('+names[tab][2]+')':''),4,10,'left');
 for(let n=0;n<=count;n++){
  let y=bottom+n*step;line(left,Y(y),right,Y(y),abs(y)<1e-9?'line':'border',y?[3,4]:[]);
  label(abs(y)>=10000||abs(y)>1e-10&&abs(y)<.001?y.toExponential(0):+fmt(y,4),left-5,Y(y),'right')
 }
 const sec=i===9?T/60:T;
 for(let n=0;n<=4;n++){
  if(W<340&&n%2)continue;
  line(X(n/4),base,X(n/4),top,n?'border':'line',n?[3,4]:[]);
  label(+fmt(n*sec/4+(m.offset||0),2),X(n/4),base+17)
 }
 label(m.axis||(i===9?'min':'t (s)'),right+12,10,'right');
 ctx.beginPath();vs.forEach((v,n)=>{if((i===8||i===75&&tab===1||i===46&&tab>0)&&n===120)ctx.lineTo(X(.5),Y(vs[119]));ctx.lineTo(X(n/240),Y(v))});
 ctx.strokeStyle=color('ink');ctx.lineWidth=2;ctx.stroke();
 ctx.lineTo(right,Y(0));ctx.lineTo(left,Y(0));ctx.closePath();
 let shade=ctx.createLinearGradient(0,top,0,base);shade.addColorStop(0,record.dark?'#fff2':'#00000014');shade.addColorStop(1,'#8880');ctx.fillStyle=shade;ctx.fill();
 const x=X(t/T),y=Y(val);
 line(x,base,x,y,'secondary',[4,3]);ctx.beginPath();ctx.arc(x,y,5.5,0,tau);ctx.fillStyle=color('ink');ctx.fill();ctx.strokeStyle=color('panel');ctx.lineWidth=2;ctx.stroke()
}
function controls(){
 const custom=$('#variants');
 custom.hidden=!m.presets;
 if(m.presets){
  custom.innerHTML=m.presets.map(([title],j)=>'<button aria-pressed="'+(m.preset===j)+'">'+title+'</button>').join('');
  $$('#variants button').forEach((el,j)=>el.onclick=()=>{pause();m.selectPreset(j);p=m.presets[j][1].slice();
   const related=lessonsIndex[i].list.find(item=>item.addresses.some(a=>m.presetFor(a.id,a.no)===j));
   showTrace(i,related);$('#note').textContent=m.note;controls();calc(m.presets[j][2])})
 }
 $('#params').innerHTML=m.p.map(([name,sym,unit,lo,hi,step],j)=>{
  let attrs=' min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+p[j]+'" aria-label="'+name+'"';
  return '<div class="param"><div class="row"><label for="slider'+j+'">'+name+' <em>'+sym+'</em></label><label class="value"><input type="number" '+attrs+'>'+unit+'</label></div><input type="range" id="slider'+j+'" '+attrs+'></div>'
 }).join('');
 $$('#params .param').forEach((el,j)=>{
  let [n,s]=el.querySelectorAll('input');
  function update(){
   n.value=s.value;n.style.width=max(2,n.value.length)*8.5+'px';p[j]=+s.value;fill(s)
  }
  update();s.oninput=()=>{update();calc(t/T)};
  n.onchange=()=>{if(n.value!=='')s.value=n.value;update();calc(t/T)};n.onkeydown=e=>{if(e.key==='Enter')n.blur()};n.onfocus=()=>{n.style.width='62px';n.select()};n.onblur=()=>{n.style.width=max(2,n.value.length)*8.5+'px'}
 });
 $('#toggles').innerHTML=m.opts.map((name,j)=>'<label class="switchrow">'+name+'<input type="checkbox" role="switch" '+(options[j]?'checked':'')+'></label>').join('');
 $$('#toggles input').forEach((el,j)=>el.onchange=()=>{options[j]=el.checked;draw()})
}
function selectTab(j){
 tab=j;$$('#tabs button').forEach((b,n)=>{b.classList.toggle('sel',j===n);b.setAttribute('aria-pressed',j===n)});graph()
}
function quiz(){
 let [question,answers,correct,feedback]=m.quiz;
 $('#question').innerHTML='<div class="row"><h2>'+icon('bulb')+'随堂挑战</h2><span class="small">'+(record.done.includes(i)?'已掌握':'')+'</span></div><p>'+question+'</p><div class="answers">'+answers.map((v,j)=>'<button>'+('ABC'[j])+'　'+v+'</button>').join('')+'</div><div id="feedback" role="status" hidden></div>';
 $$('.answers button').forEach((el,j)=>el.onclick=()=>{
  $$('.answers button').forEach(b=>b.classList.toggle('chosen',b===el));
  $('#feedback').hidden=false;$('#feedback').textContent=(j===correct?'答对了！':'再试一次。')+feedback;
  if(j===correct){if(!record.done.includes(i))record.done.push(i);save();$('#question .small').textContent='已掌握'}
 })
}
function bookmark(){
 const on=record.fav.includes(i);let b=$('#fav');b.innerHTML=icon('bookmark',on);b.title=on?'取消收藏':'收藏模型';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',on)
}
$('#fav').onclick=()=>{let on=record.fav.includes(i);record.fav=on?record.fav.filter(n=>n!==i):[i,...record.fav];save();bookmark();notify(on?'已取消收藏':'已添加到学习记录的收藏中')};
function init(n,row){
 const source=row?.addresses[0]||matchesRefs(n)[0]?.addresses[0];
 pause();i=n;m=models[n];if(m.presets)m.selectPreset(m.presetFor(source?.id,source?.no));
 names=labels(i);p=m.presets?m.presets[m.preset][1].slice():initial(i);options=[true,i!==1,true];tab=0;
 record.recent=[n,...record.recent.filter(j=>j!==n)];save();
 $('#title').textContent=m.name;showTrace(n,row);$('#category').textContent=m.cat;bookmark();
 $('#readings').innerHTML=names.map(([name,sym,unit])=>'<div class="datum">'+name+' <em>'+sym+'</em><div><b></b>'+unit+'</div></div>').join('');
 $('#tabs').innerHTML=names.slice(0,3).map((a,j)=>'<button title="'+a[0]+'的变化图像">'+a[3]+'</button>').join('');
 $$('#tabs button').forEach((b,j)=>b.onclick=()=>selectTab(j));
 $('#note').textContent=m.note;quiz();controls();fit(scene);fit(plot);calc([.56,.55,.6,.45,.42,.18,.44,.12,.38,.15][i]??m.presets?.[m.preset][2]??m.start??.46);selectTab(0)
}
function resize(){if(page==='lab'&&(m||lesson?.demo)&&(!lesson||lesson.phase==='live')){fit(scene);fit(plot);if((f||lesson?.demo)&&T)draw()}}
function pause(){playing=false;cancelAnimationFrame(frame);$('#play').innerHTML=icon('play');$('#play').title='播放 (空格)';$('#play').setAttribute('aria-label','播放')}
function tick(now){
 if(!playing)return;
 const dt=min(.08,max(0,(now-last)/1000));last=now;
 t+=dt*rate*(!lesson?.demo&&i===9?600:!lesson?.demo&&i>=10?T/8:1);if(t>=T){if(loop)t%=T;else{t=T;pause()}}
 draw();if(playing)frame=requestAnimationFrame(tick)
}
function play(){
 if(playing)return pause();
 if(t>=T)t=0;
 playing=true;last=performance.now();$('#play').innerHTML=icon('pause');$('#play').title='暂停 (空格)';$('#play').setAttribute('aria-label','暂停');frame=requestAnimationFrame(tick)
}
function seek(r){pause();t=T*clamp(r);draw()}
$('#play').onclick=play;$('#start').onclick=()=>seek(0);
function advance(dir=1){seek((t+dir*(!lesson?.demo&&i===9?10:!lesson?.demo&&i>=10?T/480:1/60))/T)}
$('#step').onclick=()=>advance();$('#timeline').oninput=e=>seek(e.target.value/10000);
$('#repeat').onclick=()=>{loop=!loop;$('#repeat').classList.toggle('on',loop);$('#repeat').setAttribute('aria-pressed',loop);$('#repeat').title=loop?'关闭循环':'循环播放'};
$('#reset').onclick=()=>{pause();p=lesson?lesson.p.slice():m.presets?m.presets[m.preset][1].slice():initial(i);options=[true,i!==1,true];controls();calc(0);notify('已恢复默认参数')};
function setRate(value){
 rate=value;$('#speed').innerHTML=rate+'×'+icon('down');
 $('#rates').innerHTML=[.1,.25,.5,1,1.5,2].map(v=>'<button class="'+(v===rate?'sel':'')+'">'+v+'×</button>').join('');
 $$('#rates button').forEach(b=>b.onclick=()=>{setRate(parseFloat(b.textContent));$('#rates').hidden=true})
}
$('#speed').onclick=()=>$('#rates').hidden=!$('#rates').hidden;
document.addEventListener('click',e=>{if(!e.target.closest('.ratebox'))$('#rates').hidden=true});
function fullUI(){
 const on=document.fullscreenElement===stage||stage.classList.contains('large'),b=$('#wide');
 b.innerHTML=icon(on?'shrink':'expand');b.title=on?'退出全屏':'全屏';
 b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on));
 $('#rotateTip').textContent=on?'拖动旋转 · 双击退出全屏':'拖动旋转 · 双击全屏';
 resize()
}
async function toggleScreen(){
 if(document.fullscreenElement===stage)await document.exitFullscreen().catch(()=>{});
 else if(stage.classList.contains('large'))stage.classList.remove('large');
 else try{await stage.requestFullscreen()}catch{stage.classList.add('large')}
 fullUI()
}
$('#wide').onclick=toggleScreen;
document.addEventListener('fullscreenchange',fullUI);
stage.addEventListener('dblclick',e=>{
 if(e.target.closest('button,input,.player,.views')||e.button!==0||performance.now()-touchSwitch<550)return;
 e.preventDefault();toggleScreen()
});
let touchDown=null,lastTap=null,touchSwitch=-1000;
scene.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'){
  touchDown=e.isPrimary?{x:e.clientX,y:e.clientY,time:performance.now()}:null;
  if(!e.isPrimary)lastTap=null
 }
});
scene.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'&&touchDown&&hypot(e.clientX-touchDown.x,e.clientY-touchDown.y)>10)touchDown=lastTap=null
});
scene.addEventListener('pointercancel',()=>touchDown=lastTap=null);
scene.addEventListener('pointerup',e=>{
 if(e.pointerType!=='touch'||!touchDown)return;
 const now=performance.now(),tap=touchDown;touchDown=null;
 if(now-tap.time>280){lastTap=null;return}
 if(lastTap&&now-lastTap.time<350&&hypot(tap.x-lastTap.x,tap.y-lastTap.y)<26){
  lastTap=null;touchSwitch=now;e.preventDefault();toggleScreen()
 }else lastTap=tap
});
function drag(el,start,move){
 let dragging=false;
 el.onpointerdown=e=>{if(e.button!==0||!start(e))return;dragging=true;el.setPointerCapture(e.pointerId);if(el!==scene)move(e)};
 el.onpointermove=e=>{if(dragging)move(e)};
 el.onlostpointercapture=()=>dragging=false
}
drag(plot,()=>true,e=>seek((e.clientX-plot.getBoundingClientRect().left-46)/(plot.clientWidth-72)));
let track;
function point(e){let b=scene.getBoundingClientRect(),k=max(540,b.width)/b.width;return [(e.clientX-b.left)*k,(e.clientY-b.top)*k]}
drag(scene,e=>{
 if(spatial||!anchor)return false;
 let [x,y]=point(e);if(hypot(x-anchor[0],y-anchor[1])>42)return false;
 let W=max(540,scene.clientWidth),H=scene.height*W/scene.width,B=H-max(min(103,H*.24),84*W/scene.clientWidth,H*.22),top=max(min(72,H*.19),55*W/scene.clientWidth,H*.158),R=clamp(min(W/41,(B-top)/14),12,26);
 if(i===0){let D=p[0]*T*min(W*.68/max(21,p[0]*T),(B-top-R)/max(10,p[1]));track=(u,v)=>(u-x)/max(.01,D)+t0}
 else{let D=(B-top-2*R)*min(1,p[0]/10);track=(u,v)=>sqrt(max(0,(v-y)/D+t0*t0))}
 let t0=t/T;return true
},e=>seek(track(...point(e))));
scene.addEventListener('pointermove',e=>{if(spatial)return;let [x,y]=point(e);scene.style.cursor=anchor&&hypot(x-anchor[0],y-anchor[1])<38?'grab':'default'});
$('#export').onclick=()=>{
 let rows=[[m.axis||'时间 (s)',...names.map(v=>v[0]+' ('+v[2]+')')],...series.map((q,j)=>[j*T/240+(m.offset||0),...q.slice(0,4)].map(n=>n===null?'':fmt(n,7)))];
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 a.download=m.name+'-实验数据.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
};
function modal(title,html){
 pause();$('#modalTitle').textContent=title;$('#modalbody').innerHTML=html;dialog.showModal();dialog.scrollTop=0
}
$('#guide').onclick=()=>modal(m.name+' · 实验指南','<p>'+m.desc+(i!==9&&!m.p.includes(gravity)&&[1,3,4].includes(i)?' 取 g = 9.8 m/s²。':'')+'</p><h3>核心公式</h3><div class="formula">'+m.law+'</div><h3>试一试</h3><p>'+m.tip+'</p><h3>操作提示</h3><p>拖动进度条或下方图像回看任意时刻。修改参数时保留当前进度百分比。点击数值可直接输入。空格播放或暂停，左右方向键逐帧查看。'+(i>=10?'标准播放速度下 8 秒展示完整过程，读数以横轴为准。':i===9?'每帧 10 秒。':'每帧 1/60 秒。')+'箭头长度按画面自适应，精确数值以数据面板为准。</p>');
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
function find(search=true){
 modal(search?'搜索模型':'切换模型','<label class="find">'+icon('search')+'<input type="search" aria-label="搜索模型、考点或试卷" placeholder="搜索模型、考点或试卷"></label><div id="matches"></div>');
 const input=$('.find input');
 function list(){
  const key=input.value.trim();
  const rank=({j,row})=>!key?0:models[j].name===key?0:models[j].name.includes(key)?1:row?.related?3:2;
  const found=sortedIDs.map(j=>searchModel(j,key)).filter(Boolean).sort((a,b)=>rank(a)-rank(b));
  $('#matches').innerHTML=found.map(({j,row})=>'<button class="result '+(m===models[j]?'sel':'')+'" data-n="'+j+'">'+models[j].name+'<span>'+(row?citeLabel(row):models[j].cat)+'</span></button>').join('')||'<p class="empty">未找到相关模型</p>';
  $$('.result').forEach((el,k)=>el.onclick=()=>openLab(found[k].j,found[k].row))
 }
 input.oninput=list;input.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter'){e.preventDefault();$('.result')?.click()}};list();if(search)input.focus()
}
$('#search').onclick=()=>find();$('#choose').onclick=()=>find(false);
function openLab(n,row){
 if(dialog.open)dialog.close();
 if(page!=='lab'||lesson||location.hash.startsWith('#model/'))location.hash='lab';routeStudy(false);
 $('#lab').hidden=false;$('#library').hidden=true;page='lab';
 init(n,row);window.scrollTo(0,0)
}
let previews=[];
function route(){
 pause();if(dialog.open)dialog.close();if(document.fullscreenElement===stage)document.exitFullscreen().catch(()=>{});
 stage.classList.remove('large');fullUI();
 const studying=location.hash==='#study'&&!!lesson,returning=!!lesson&&!studying;
 page=location.hash.startsWith('#exam/')?'exam':['#history','#models','#exam'].includes(location.hash)?location.hash.slice(1):'lab';
 $('#exam').hidden=page!=='exam';
 routeStudy(studying);
 $$('nav a').forEach(a=>a.classList.toggle('selected',a.hash==='#'+(studying?'exam':page)));
 $('#library').hidden=page==='lab'||page==='exam';$('#lab').hidden=page!=='lab';
 if(page==='lab'){
  const deep=location.hash.match(/^#model\/(\d+)$/);
  if(studying)prepareStudy();else if(deep&&models[+deep[1]])init(+deep[1]);else if(!m)init(record.recent[0]??0);else resize()
 }
 else if(page==='exam')examRoute();
 else library();
 window.scrollTo(0,page==='exam'&&returning&&location.hash.endsWith('/'+paperID)?lastY:0)
}
window.onhashchange=()=>{
 if(location.hash==='#study'&&!lesson){
  if(selected&&doc){study();return}
  bootStudy();return
 }
 route()
};
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&stage.classList.contains('large')){stage.classList.remove('large');fullUI();return}
 if(dialog.open||e.target.tagName==='SELECT'||e.target.tagName==='INPUT'||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'){stage.classList.remove('large');$('#rates').hidden=true;fullUI();return}
 if(e.key==='/'&&!document.fullscreenElement&&!stage.classList.contains('large')){e.preventDefault();find();return}
 if(page!=='lab'||(lesson&&lesson.phase!=='live'))return;
 if(e.code==='Space'&&(e.target===document.body||e.target===$('#play'))){e.preventDefault();play()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}
});
new ResizeObserver(()=>{if(page==='lab')resize();else if(page!=='exam')previews.forEach(f=>f())}).observe(document.querySelector('main'));
new ResizeObserver(()=>{if(page==='lab')resize()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});



