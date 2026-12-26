const tracks={
 '运动学':[72,28,71,11,68,64,2,74,6,0,43],
 '力与运动':[59,89,55,80,36,52,1,21,85,27,51,3,4],
 '能量与动量':[34,42,88,40,26,67,8,62],
 '圆周与引力':[7,76,9,20],
 '振动与波':[13,5,12,70,49],
 '静电场':[25,39,61,87,15,33,17],
 '直流电路':[50,56,29,82,83,73,66,41,44],
 '磁场与感应':[57,86,65,32,31,46,18,75,53,16,54,23],
 '热学':[48,19,35,77,45,63,84,79],
 '光学':[14,47,38,22,81],
 '近代物理':[58,60,30,78,10,37,24,69]
};
const levels=['基础','进阶','综合'],sequence=[
 [2,11,28,72,71,68,59,89,55,80,36,34,40,25,50,56,13,12,70,47,48,58,60,30,69,78,65,76],
 [0,1,6,7,74,64,21,85,52,27,42,62,67,5,9,39,15,29,41,66,83,73,33,57,86,32,31,18,14,38,22,19,35,77,63,84,10,37,24],
 [43,51,3,4,26,8,20,49,61,17,44,46,53,16,54,23,75,79,45,82,87,81,88]
];
const sortedIDs=sequence.flat();
const lessonsIndex=models.map((m,j)=>({
 group:Object.keys(tracks).find(k=>tracks[k].includes(j)),level:sequence.findIndex(seq=>seq.includes(j)),list:[]
}));
for(const [no,links,code] of questionRefs){
 const addresses=links.map(([id,key])=>{
  const [year,title,url]=paperRefs[id];return {year,title,id,focus:focusByAnchor[links[0][1]],url:url+'#q-'+key,no}
 });
 for(const item of code.split('/')){
  const related=item.startsWith('~'),j=Number(item.replace('~',''));
  lessonsIndex[j].list.push({addresses,related})
 }
}
for(const topic of lessonsIndex)topic.list.sort((a,b)=>Number(a.related)-Number(b.related)||b.addresses[0].year-a.addresses[0].year);
const fields=(ref)=>ref.year+' '+ref.title+' 第 '+ref.no+' 题';
const cleanQuery=s=>s.toLowerCase().replace(/\s|年|·|省|市|高考|物理|第|卷/g,'');
// Search tokens which describe an exam must match a single paper and question.
function searchModel(j,key){
 if(!key)return {j};
 const m=models[j],info=lessonsIndex[j];
 const text=cleanQuery([m.name,m.cat,m.desc,m.note,m.law,m.tip,...(m.presets||[]).map(v=>v[0]),info.group,levels[info.level],...m.data].join(' '));
 const number=key.match(/(?:第\s*(\d{1,2})\s*题?|(\d{1,2})\s*题)/);
 let words=(number?key.replace(number[0],' '):key).replace(/(?:20)?(2[2-6])年/g,' 20$1 ').trim().split(/\s+/).map(cleanQuery).filter(Boolean);
 const no=number?+(number[1]||number[2]):0;
 words=words.filter(k=>/^\d+$/.test(k)||!text.includes(k));
 if(!no&&!words.length)return {j};
 for(const {addresses,related} of info.list)for(const a of addresses){
  if(no&&no!==a.no)continue;
  const paper=cleanQuery(a.year+a.title);
  if(words.every(k=>{
   if(/^\d+$/.test(k)&&k.length<=2)return String(a.no)===k;
   return paper.includes(k)||cleanQuery(a.focus||"").includes(k)||(!no&&(paper+a.no).endsWith(k))
  }))return {j,row:{addresses:[a],related}}
 }
}
function matchesModel(j,key){return !!searchModel(j,key)}
let era=0,paperChoice=-1,qChoice=0,difficulty=-1;
function matchesRefs(j,active=true){
 const rows=lessonsIndex[j].list;
 if(!active||(!era&&paperChoice<0&&!qChoice))return rows;
 return rows.map(({addresses,related})=>({related,addresses:addresses.filter(a=>(!era||a.year===era)&&(paperChoice<0||a.id===paperChoice)&&(!qChoice||a.no===qChoice))})).filter(row=>row.addresses.length)
}
function citeLabel(row){
 const a=row.addresses[0];return (row.related?'关联练习 · ':'')+fields(a)
}
function showTrace(j,row){
 const info=lessonsIndex[j],el=$('#trace'),rows=info.list;
 const selected=row||matchesRefs(j)[0]||rows[0];
 el.hidden=false;
 el.innerHTML='<b>'+levels[info.level]+' · '+info.group+'</b><span>'+citeLabel(selected)+'</span><strong>考题索引 '+rows.length+icon('right')+'</strong>';
 const focus=selected.addresses[0].focus;
 if(focus&&(row||qChoice||selected.related&&rows.length===1)){
  const hint=document.createElement('small');hint.textContent=focus;el.append(hint)
 }
 el.onclick=()=>showSources(j,false);
 $('#scene').setAttribute('aria-label',models[j].name+'动画，双击全屏或退出全屏')
}
function showSources(j,current=true){
 const info=lessonsIndex[j],rows=matchesRefs(j,current),n=info.list.length;
 modal(models[j].name+' · 考题索引','<div id="citations"></div>');
 function list(filtered,year=0){
  const all=filtered?rows:info.list,years=[...new Set(all.map(x=>x.addresses[0].year))].sort((a,b)=>b-a);
  const picked=all.filter(r=>!year||r.addresses[0].year===year);
  $('#citations').innerHTML='<p>'+info.group+'　/　'+models[j].cat+'　·　'+levels[info.level]+'</p>'+
   '<div class="refsTabs">'+(filtered&&rows.length<n?'<button id="allRefs">查看全部 '+n+' 题</button>':'')+
   (years.length>1?[0,...years].map(y=>'<button class="'+(y===year?'sel':'')+'" data-yr="'+y+'">'+(y||'全部')+'</button>').join(''):'')+'</div>'+
   '<div class="citeHint">按 GaokaoHub 公开题号定位，点击在新窗口打开。综合题按考点归类。“关联练习”适合练习相关规律，题中的具体情境可能不同。</div>'+
   picked.map(({addresses,related})=>'<div class="citeItem">'+addresses.map((ref,k)=>'<a target="_blank" rel="noopener noreferrer" href="'+ref.url+'"><span>'+fields(ref)+'</span><small>'+(k?'同题入口':related?'关联练习':'')+' ↗</small></a>').join('')+localEntry25(addresses[0])+(addresses[0].focus?'<div class="refFocus">'+addresses[0].focus+'</div>':'')+'</div>').join('')+
   (page!=='lab'?'<button class="goModel">进入实验 '+icon('right')+'</button>':'');
  $$('#citations [data-yr]').forEach(b=>b.onclick=()=>list(filtered,+b.dataset.yr));
  if($('#allRefs'))$('#allRefs').onclick=()=>list(false);
  if($('.goModel'))$('.goModel').onclick=()=>openLab(j,picked[0]);
  dialog.scrollTop=0
 }
 list(current)
}
function libCard(j,history){
 const info=lessonsIndex[j],refs=matchesRefs(j,!history),fav=record.fav.includes(j);
 return '<article class="modelCard"><button class="tile" data-n="'+j+'"><canvas aria-hidden="true"></canvas><strong>'+models[j].name+'</strong><small>'+info.group+'　·　'+models[j].cat+(record.done.includes(j)?'　✓ 已掌握':'')+(history?'　·　'+levels[info.level]:'')+'</small><span>'+icon(fav?'bookmark':'right',fav)+'</span></button>'+
 '<button class="refStrip" data-cite="'+j+'" aria-label="查看'+models[j].name+'的考题索引">'+icon('book')+'<span>'+citeLabel(refs[0])+'</span><b>'+refs.length+' 题 '+icon('right')+'</b></button></article>'
}
function dropdown(name,id,values,value){
 return '<label class="libSelect"><select aria-label="'+name+'" id="'+id+'">'+values.map(([k,v])=>'<option value="'+k+'"'+(k===value?' selected':'')+'>'+v+'</option>').join('')+'</select>'+icon('down')+'</label>'
}
function resetLibrary(){filter='全部';era=0;paperChoice=-1;qChoice=0;difficulty=-1;library()}
function library(){
 const history=page==='history',which=history?hist:filter,vals=history?['最近学习','我的收藏','已掌握']:['全部',...Object.keys(tracks)],
 ids=history?[record.recent,record.fav,record.done][vals.indexOf(which)].filter(j=>models[j]):sortedIDs.filter(j=>(difficulty<0||lessonsIndex[j].level===difficulty)&&(filter==='全部'||filter===lessonsIndex[j].group)&&matchesRefs(j).length);
 const count=history?0:ids.length===models.length?questionRefs.length:new Set(ids.flatMap(j=>matchesRefs(j).map(row=>row.addresses[0].url))).size;
 const heading=history?'本机记录 · 已答对 '+record.done.length+' / '+models.length:(paperChoice>=0?era+' '+paperRefs[paperChoice][1]+(qChoice?' 第 '+qChoice+' 题':''):(era||'2022–2026')+' 高考物理')+' · '+ids.length+' 个模型'+(!qChoice?' · '+count+' 条题号索引':'');
 const volumes=paperRefs.map(([y,title],j)=>[j,y+' '+title]).filter(([j])=>!era||paperRefs[j][0]===era);
 const prompts=paperChoice<0?[]:questionRefs.filter(([n,li])=>li.some(a=>a[0]===paperChoice)).map(([n])=>[n,'第 '+n+' 题']);
 const filters=history?'':'<div class="libControls">'+dropdown('难度','libLevel',[[-1,'全部难度'],...levels.map((k,j)=>[j,k])],difficulty)+
 dropdown('年份','libYear',[[0,'全部年份'],...[2026,2025,2024,2023,2022].map(v=>[v,v+' 年'])],era)+
 dropdown('试卷','libPaper',[[-1,'全部试卷'],...volumes],paperChoice)+
 (paperChoice<0?'':dropdown('题号','libQ',[[0,'全部题号'],...prompts],qChoice))+
 ((filter!=='全部'||era||difficulty>=0||paperChoice>=0)?'<button class="clearLib" aria-label="清除筛选">'+icon('reset')+'重置</button>':'')+'</div>';
 let content=history?'<div class="grid">'+ids.map(j=>libCard(j,true)).join('')+'</div>':sequence.map((seq,k)=>{
  let selected=seq.filter(j=>ids.includes(j));
  return selected.length?'<section class="tier"><div class="levelHeading"><h2><i>0'+(k+1)+'</i>'+levels[k]+'</h2><span>'+['认识物理量与基本规律','用图像和受力分析解决问题','组合多个过程与约束条件'][k]+'</span><b>'+selected.length+' 个</b></div><div class="grid">'+selected.map(j=>libCard(j,false)).join('')+'</div></section>':''
 }).join('');
 $('#library').innerHTML='<div class="titlebar"><div><h1>'+(history?'学习记录':'物理模型库')+'</h1><div class="libTotal">'+heading+'</div></div>'+filters+'</div><div class="filters">'+vals.map(a=>'<button class="filter '+(a===which?'sel':'')+'" aria-pressed="'+(a===which)+'">'+a+'</button>').join('')+'</div>'+
 (ids.length?content:'<div class="empty">'+(history?'这里还没有记录<a href="#models">前往模型库</a>':'当前筛选下没有模型<button class="clearLib">清除筛选</button>')+'</div>')+
 (history?'':'<div class="libCredits">试卷与题号来自 <a href="https://gaokaohub.com/exam/physics/" target="_blank" rel="noopener noreferrer">GaokaoHub ↗</a>，按网站公开题号标注，可能与原卷页码、题号不同。索引用于选择训练模型，部分考题只涉及其中一个过程。未收录模拟卷，同题多入口合并展示。模型归类与难度由物理引擎整理，难度依据前置知识划分。</div>');
 $$('#library .filter').forEach(b=>b.onclick=()=>{if(history)hist=b.textContent;else filter=b.textContent;library()});
 $$('.clearLib').forEach(b=>b.onclick=resetLibrary);
 if(!history){
  $('#libLevel').onchange=e=>{difficulty=+e.target.value;library()};
  $('#libYear').onchange=e=>{era=+e.target.value;paperChoice=-1;qChoice=0;library()};
  $('#libPaper').onchange=e=>{paperChoice=+e.target.value;qChoice=0;if(paperChoice>=0){era=paperRefs[paperChoice][0];difficulty=-1;filter='全部'}library()};
  if($('#libQ'))$('#libQ').onchange=e=>{qChoice=+e.target.value;filter='全部';difficulty=-1;library()}
 }
 $$('.refStrip').forEach(b=>b.onclick=()=>showSources(+b.dataset.cite,!history));
 mountPreviews()
}
let previewObserver;
function mountPreviews(){
 previewObserver?.disconnect();previews=[];
 previewObserver=new IntersectionObserver(entries=>{for(let item of entries)if(item.isIntersecting)item.target.renderPreview()},{rootMargin:'240px'});
 $$('#library .tile').forEach(el=>{
  const j=+el.dataset.n,c=el.querySelector('canvas'),model=models[j],variant=model.presetFor?.(paperChoice,qChoice);
  const preset=model.presets?.[variant],values=preset?.[1]??initial(j),[end,fn]=model.calc(values,model.presetScale?.(variant));
  let r=[.58,.57,.69,.39,.46,.21,.48,.16,.36,.14][j]??preset?.[2]??models[j].start??.46,raf;
  const preview=()=>{if(c.width&&c.clientWidth)(j>=10?volume:paint)(c,j,values,r*end,end,fn(r*end),[true,j!==1,true],true)};
  c.renderPreview=()=>{fit(c);preview()};previewObserver.observe(c);
  previews.push(()=>{let b=c.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)c.renderPreview()});el.onclick=()=>openLab(j);
  el.onpointerenter=e=>{if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let then=performance.now();function animate(now){if(!el.isConnected||!el.clientWidth)return;r=(r+(now-then)/5200)%1;then=now;preview();raf=requestAnimationFrame(animate)}cancelAnimationFrame(raf);raf=requestAnimationFrame(animate)};
  el.onpointerleave=()=>cancelAnimationFrame(raf)
 })
}
