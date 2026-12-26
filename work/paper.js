// Offline copies embed the PDFs. The hosted copy loads only the selected paper.
const sampleTasks=[
 [0,[12,5,10],'小球落地点到平台底部有多远？','C　12 m。先由下落高度求出 t = √(2h/g) = 1 s，再算水平距离 x = 12 × 1 = 12 m。',[[0,'水平抛出'],[.5,'半程时间'],[1,'落地读数']]],
 [1,[30,.2,2],'沿斜面向下的加速度是多少？','B　约 3.2 m/s²。重力沿斜面的分量大于最大静摩擦力，a = g(sin 30° − 0.20 cos 30°) ≈ 3.20 m/s²。',[[0,'初始受力'],[.5,'观察下滑'],[1,'到达底端']]],
 [8,[2,3,1],'碰撞后瞬间，球 A 会向哪边运动？','A　−0.8 m/s。动量与动能同时守恒，v₁ = (2 − 3) × 4 / (2 + 3) = −0.8 m/s。负号代表反向。',[[.45,'碰撞前'],[.5,'碰撞瞬间'],[.78,'碰撞后']]],
 [2,[20,10,1],'下落 1 秒时，动能和重力势能各是多少？','A　50 J 和 150 J。此时速度 10 m/s，下落 5 m，高度还剩 15 m。机械能始终是 200 J。',[[0,'释放'],[.5,'第 1 秒'],[1,'落地']]],
 [7,[1.5,3,2],'合力方向在变，大小会变吗？','D　12 N。速度方向始终沿切线，合力始终指向圆心。F = mv²/r = 2 × 3² / 1.5 = 12 N。',[[0,'从 P 出发'],[.25,'四分之一圈'],[.5,'半圈']]],
 [6,[4,2,30],'船头向上游偏 30°，需要多久到达对岸？','C　约 8.7 s。横渡分速度为 4 cos 30° m/s，时间为 30 / (4 cos 30°) s。沿岸分速度 2 − 4 sin 30° = 0。',[[0,'离岸'],[.5,'速度合成'],[1,'到达对岸']]]
];
const pdfBox=$('#pdfcanvas'),paperScroll=$('#scrollpaper');
let pdfLib,doc,sourceData,paperName,bookID,pg=1,zoom=1,busy=false,job=0,items=[],selected=null,localSheet,lastY=0;
const unpack=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0));
async function pdfBytes(asset){
 if(!pdfPack.external)return unpack(asset);
 const response=await fetch(asset,{mode:'same-origin'});
 if(!response.ok)throw Error('PDF asset '+response.status);
 return new Uint8Array(await response.arrayBuffer())
}
async function engine(){
 if(pdfLib)return pdfLib;
 const script=bytes=>URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}));
 const src=pdfPack.external?new URL(pdfPack.lib,document.baseURI).href:script(unpack(pdfPack.lib));
 // Fetch the worker alongside the library and the first paper, only when a paper opens.
 pdfLib=Promise.all([import(src),pdfBytes(pdfPack.worker)]).then(([lib,worker])=>{
  lib.GlobalWorkerOptions.workerSrc=script(worker);
  return lib
 }).catch(error=>{pdfLib=null;throw error});
 return pdfLib
}
class OfflineFiles{
 async fetch({filename}){let entry=pdfPack.resources[filename];if(!entry)throw Error('PDF resource missing');return pdfBytes(entry)}
}
// Page coordinates are fixed at publication. Every question can be reached from the index.
const papers={
 october:{name:'10 月检测训练',title:'27 届高三 10 月检测训练 · 力学选题',key:'october-27-mechanics',pages:octoberPages.map((row,j)=>row.map(v=>({...v,page:j+1,key:'q'+v.number,task:lessons.findIndex(a=>a.number===v.number)})))},
 sample:{name:'力学专项训练',title:'力学专项训练 · 原创模拟卷',key:'pdf-57750dc6032f1207ac2debc2bbabb69e',pages:[0,1].map(j=>[0,1,2].map(n=>{let id=n+j*3;return {number:id+1,page:j+1,key:'q'+id,box:[.048,(139+n*208)/842,.904,153/842],task:id}}))}
};
let paperID=null,requested=null;
const qKey=v=>v.page+'-'+v.key;
const known=v=>!!localSheet.done[qKey(v)];
function paperSave(){record.papers??={};record.papers[bookID]=localSheet;save()}
const percent=n=>(100*n)+'%';
function bounds(el,[x,y,w,h]){
 Object.assign(el.style,{left:percent(x),top:percent(y),width:percent(w),height:percent(h)})
}
function examRoute(){
 const key=location.hash.split('/')[1],show=Object.hasOwn(papers,key);
 $('#catalog').hidden=show;$('#paperDetail').hidden=!show;
 if(!show){
  for(const [id,book] of Object.entries(papers)){
   const all=book.pages.flat(),n=all.filter(v=>record.papers?.[book.key]?.done[qKey(v)]).length;
   $('[data-progress="'+id+'"]').textContent=all.length+' 道题　·　已掌握 '+n+' 题'
  }
  return
 }
 const focus=bookFocus25(papers[key],location.hash.split('/')[2]);
 if(key!==requested||!doc)openPaper(key,focus?.page||1,focus);
 else if(focus&&!busy)showPg(focus.page,focus);
 else if(paperID===key&&!busy)chooseQ(selected,false,true)
}
function status(){
 const all=papers[paperID].pages.flat(),n=all.filter(known).length;
 $('#barfill').style.width=percent(n/all.length);
 $('#count').textContent='已掌握 '+n+' / '+all.length+' 题';
 $('#qmap').replaceChildren();$('#targets').replaceChildren();
 all.forEach(v=>{
  const opt=document.createElement('button');
  let suffix=(known(v)?' done':'')+(selected===v?' sel':'');
  opt.className=suffix;opt.textContent=v.number;
  opt.title='第 '+v.number+' 题'+(lessons[v.task].hub?' · '+lessons[v.task].name:'')+(known(v)?' · 已掌握':'');
  opt.setAttribute('aria-label',opt.title);opt.setAttribute('aria-pressed',v===selected);
  const info=lessons[v.task],title=info.name||models[sampleTasks[v.task][0]].name;
  opt.onclick=()=>v.page===pg?chooseQ(v,true):showPg(v.page,v);
  $('#qmap').append(opt);
  if(v.page!==pg)return;
  const hit=document.createElement('button');
  hit.className='hit'+suffix;bounds(hit,v.box);hit.title=opt.title+' · '+title;
  hit.setAttribute('aria-label',hit.title);hit.setAttribute('aria-pressed',v===selected);
  hit.onclick=()=>chooseQ(v);
  $('#targets').append(hit)
 });
 if(papers[paperID].url)sourceTargets25(papers[paperID]);
 if(selected){
  $('#master').innerHTML=icon(known(selected)?'checked':'circle')+(known(selected)?'已掌握':'标记掌握');
  $('#master').setAttribute('aria-pressed',known(selected));
  $('#master').title=known(selected)?'取消掌握标记':'标记掌握'
 }
}
function shiftPage(){
 const split=selected?selected.box[1]+selected.box[3]:1;
 const gap=split<1?62:0;
 const bottom=$('#lowerpage');
 bottom.hidden=!gap;pdfBox.style.clipPath=gap?'inset(0 0 '+percent(1-split)+' 0)':'none';
 bottom.style.clipPath='inset('+percent(split)+' 0 0 0)';
 $$('.hit').forEach((el,j)=>{el.style.translate=items[j].box[1]>=split-.001?'0 '+gap+'px':'none'});
 $$('.sourceTarget').forEach(el=>{if(el.dataset.slot)el.style.translate=$$('.hit')[+el.dataset.slot].style.translate})
}
function position(){
 if(!selected)return;
 const area=$('#targets'),H=area.clientHeight,W=area.clientWidth,[x,y,w,h]=selected.box;
 bounds($('#ring'),[x,y*H/(H+63),w,h*H/(H+63)]);
 let bar=$('#under'),l=bar.offsetWidth;
 bar.style.left=clamp((x+w*.5)*W-l/2,paperScroll.scrollLeft+4,paperScroll.scrollLeft+paperScroll.clientWidth-l-4)+'px';
 bar.style.top=(y+h)*H+6+'px'
}
function locate(){
 if(!selected)return;
 const [x,y,w]=selected.box;paperScroll.scrollLeft=(x+w*.5)*$('#sheet').clientWidth-paperScroll.clientWidth*.5;
 const r=$('#ring').getBoundingClientRect();
 if(r.top<65||r.bottom>innerHeight-75)window.scrollBy({top:r.height>innerHeight-170?r.bottom-innerHeight+80:r.top-95,behavior:'instant'})
}

function chooseQ(v,move=false,silent=false){
 selected=v;status();shiftPage();
 for(const name of ['#under','#ring','#focusCard'])$(name).hidden=!v;
 if(!v)return;
 const a=lessons[v.task],c=$('#smallView');fit(c);
 let name=a.name,hint=a.prompt;
 if(a.number){
  volume(c,-a.number,[],a.preview,1,[],[],true)
 }else{
  const [id,p,text]=sampleTasks[v.task],[end,fn]=models[id].calc(p),at=end*(id===8?.4:.57);
  name=models[id].name;hint=text;volume(c,id,p,at,end,fn(at),[true,true,true],true)
 }
 $('#focusTitle').textContent='第 '+v.number+' 题 · '+name;
 $('#focusText').textContent=hint;
 $('#onlineQ25').hidden=!a.source;
 if(a.source)$('#onlineQ25').href=a.source;
 position();if(silent)return;
 if(move)locate();else{
  let r=$('#under').getBoundingClientRect();
  if(r.bottom>innerHeight-12)window.scrollBy({top:r.bottom-innerHeight+32,behavior:'smooth'})
 }
}
function mark(){
 if(!selected)return;
 const key=qKey(selected);
 if(known(selected))delete localSheet.done[key];else localSheet.done[key]=1;
 paperSave();status();shiftPage();position();updateLessonMark()
}
function scaleSheet(n){zoom=clamp(n,1,2.5);$('#sheet').style.width=percent(zoom);$('#scale').textContent=Math.round(zoom*100)+'%';$('#minus').disabled=zoom<=1;$('#plus').disabled=zoom>=2.5;position()}
$('#plus').onclick=()=>scaleSheet(zoom+.25);$('#minus').onclick=()=>scaleSheet(zoom-.25);$('#scale').onclick=()=>scaleSheet(1);
paperScroll.onscroll=position;new ResizeObserver(position).observe(paperScroll);
function waiting(msg){
 $('#loading').textContent=msg;$('#loading').hidden=!msg;paperScroll.hidden=!!msg;$('.exinfo').hidden=!!msg;$('.pdfTools').inert=!!msg
}

async function showPg(n,focus=null){
 if(!doc||n<1||n>doc.numPages)return;
 const ticket=++job;
 busy=true;waiting('正在读取第 '+n+' 页…');
 try{
  const pageObj=await doc.getPage(n),vp=pageObj.getViewport({scale:1}),v=pageObj.getViewport({scale:paperID==='october'?1100/536:min(2150/vp.width,3500/vp.height)});
  if(ticket!==job)return;
  const scratch=document.createElement('canvas');scratch.width=Math.ceil(v.width);scratch.height=Math.ceil(v.height);
  await pageObj.render({canvasContext:scratch.getContext('2d'),viewport:v}).promise;
  if(ticket!==job)return;
  for(const c of [pdfBox,$('#lowerpage')]){
   c.width=scratch.width;c.height=scratch.height;c.getContext('2d').drawImage(scratch,0,0)
  }
  pg=n;items=papers[paperID].pages[n-1];selected=null;
  $('#pages').value=n;$('#prevPage').disabled=n<=1;$('#nextPage').disabled=n>=doc.numPages;
  waiting('');scaleSheet(1);paperScroll.scrollLeft=0;
  if(page==='exam'&&!$('#paperDetail').hidden&&window.scrollY>$('.reader').offsetTop)window.scrollTo(0,$('.reader').offsetTop-8);
  chooseQ(focus,!!focus)
 }catch(err){if(ticket===job){waiting('本页无法读取，请重新打开试卷。');console.warn(err)}}
 finally{if(ticket===job)busy=false}
}
async function openPaper(id,n=1,focus=null){
 const ticket=++job,book=papers[id];requested=id;busy=true;selected=null;
 source25(book);$('#paperTitle').textContent=book.name;waiting('正在打开试卷…');
 try{
  const [lib,bytes]=await Promise.all([engine(),pdfBytes(pdfPack[id])]);
  if(ticket!==job)return;
  const next=await lib.getDocument({data:bytes.slice(),useWorkerFetch:false,isEvalSupported:false,BinaryDataFactory:OfflineFiles,disableFontFace:false}).promise;
  if(ticket!==job){await next.destroy();return}
  if(doc)doc.destroy().catch(()=>{});
  doc=next;sourceData=bytes;paperID=id;bookID=book.key;paperName=book.title;
  localSheet=record.papers?.[bookID]||{done:{}};
  $('#pages').replaceChildren();
  for(let k=1;k<=doc.numPages;k++)$('#pages').add(new Option(k+' / '+doc.numPages,k));
  await showPg(n,focus)
 }catch(e){if(ticket===job){console.warn(e);requested=null;busy=false;waiting('试卷未能加载，请返回试卷列表重试。')}}
}
$('#prevPage').onclick=()=>showPg(pg-1);$('#nextPage').onclick=()=>showPg(pg+1);$('#pages').onchange=e=>showPg(+e.target.value);
$('#master').onclick=mark;$('#jump').onclick=locate;
$('#getPDF').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([sourceData],{type:'application/pdf'}));a.download=paperName+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
function cut(){
 const [x,y,w,h]=selected.box,c=document.createElement('canvas');
 c.width=Math.round(w*pdfBox.width);c.height=Math.round(h*pdfBox.height);
 c.getContext('2d').drawImage(pdfBox,Math.round(x*pdfBox.width),Math.round(y*pdfBox.height),c.width,c.height,0,0,c.width,c.height);
 return c
}
