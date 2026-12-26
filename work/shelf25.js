// The two matching paper entries share progress, but keep distinct article anchors.
function install25(){
 const cover=(index)=>{
  const dark=index===0||index===3,ink=dark?'#fff':'#1a1a1c',grad='url(#orb'+index+')';
  const bead=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+grad+'" stroke="'+ink+'" stroke-opacity=".28" stroke-width=".8"/>';
  const stroke=(p,w=1,opacity=.55,dash='')=>'<path d="'+p+'" stroke="'+ink+'" stroke-width="'+w+'" opacity="'+opacity+'" stroke-dasharray="'+dash+'"/>';
  let art='';
  if(index===0){
   // A refracting cylinder, projected slightly off the axis.
   art='<g transform="rotate(-13 300 104)">';
   for(let k=20;k>=0;k--)art+='<ellipse cx="'+(253+4.7*k)+'" cy="104" rx="67" ry="84" stroke="'+ink+'" fill="'+(k?'none':'url(#lens25)')+'" stroke-opacity="'+(k%20?.073:.67)+'"/>';
   art+=stroke('M253 20H347 M253 188H347',1,.57)+stroke('M253 7V104L347 171 M337 153V203',1,.61,'4 5');
   for(let k=-1;k<=1;k++)art+=stroke('M72 '+(17+k*5)+' L200 '+(53+k*4)+' L307 '+(154+k*2)+' L570 '+(191+k*4),k===0?2:1,k===0?.9:.27);
   art+=bead(200,53,5)+bead(307,154,5)+'</g>'
  }else if(index===1){
   art='<g transform="translate(300 104) rotate(-12)">';
   for(let j=0;j<12;j++)art+='<ellipse rx="'+(125+j*10)+'" ry="'+(25+j*3)+'" stroke="'+ink+'" opacity="'+(j===7?.6:.1)+'"/>';
   art+=bead(0,0,76)+stroke('M-195 0A195 46 0 0 0 195 0',1.3,.75)+stroke('M-235 0A235 58 0 0 0 235 0',1,.48,'4 5')+bead(159,27,13)+bead(-212,-25,6)+'</g>'
  }else if(index===2){
   for(let j=-13;j<=13;j++){
    const F=x=>[x,104+(55-j*.6)*Math.sin(x/48+.78+j*.042)+j*2.38];
    const d=Array.from({length:151},(_,j)=>F(4*j).join(',')).join(' L');
    art+=stroke('M'+d,j===0?1.7:.9,j===0?.96:.24)
   }
   for(let k=1;k<22;k++){let x=k*27;art+=bead(x,104+55*sin(x/48+.78),k%5?3.1:7.6)}
  }else{
   art=stroke('M0 105H600',1,.55,'5 6');
   for(let k=0;k<4;k++)for(let j=0;j<19;j++)art+=stroke('M'+(15+j*31)+' '+(16+k*23)+'l5 5m0 -5l-5 5',1,.19);
   for(let j=0;j<14;j++)art+=stroke('M'+(23+j*43)+' 185v-57l-4 6m4-6l4 6',1,.19);
   art+=stroke('M-12 105 Q56 225 124 105 A116 116 0 0 1 325 105 Q392 225 459 105 A116 116 0 0 1 660 105',2,.94)+bead(124,105,7)+bead(225,47,17)+bead(459,105,7)
  }
  return '<svg viewBox="0 0 600 208" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="orb'+index+'" cx=".33" cy=".19" r=".84"><stop stop-color="#fff"/><stop offset=".28" stop-color="#cbcbce"/><stop offset=".71" stop-color="#444448"/><stop offset=".94" stop-color="#17171a"/><stop offset="1" stop-color="#47474c"/></radialGradient>'+(index===0?'<linearGradient id="lens25" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".41"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></linearGradient>':'')+'</defs>'+art+'</svg>'
 };
 for(const [index,v] of volumes25.entries()){
  const pages=pages25[v.id].map((row,j)=>row.map(item=>{
   const task=v.all.find(a=>a.n===item.number);
   return {...item,key:'q'+item.number,page:j+1,task:lessons.push(task)-1}
  }));
  papers[v.id]={...v,pages};
  const card=document.createElement('a');card.className='paperCard'+([0,3].includes(index)?' night':'');card.href='#exam/'+v.id;
  card.innerHTML='<div class="cover">'+cover(index)+'</div><div class="paperMeta"><div><small>'+['折射 · 电磁场 · 碰撞','天体运动 · 热学 · 实验','波动 · 变轨 · 电路','平抛 · 摩擦 · 磁屏蔽'][index]+'</small><h2>'+v.name+'</h2><p data-progress="'+v.id+'"></p></div><span>'+icon('right')+'</span></div>';
  $('#shelf25').append(card)
 }
}
install25();
function source25(book){
 const paperLink=$('#online25');
 paperLink.hidden=!book.url;
 $('#jump').innerHTML=(book.url?'定位到练习':'定位到原题')+icon('right');
 $('#paperTopic').textContent=book.url?'物理模型选题':'力学';
 $('#paperDetail').classList.toggle('fromHub',!!book.url);
 $('#instructions').textContent=book.url?'点选题目或题号，进入对应的模型练习。题号与原卷一致。'+(book.group===1?'河南卷与新课标Ⅰ卷题目相同，掌握进度同步。':''):'点击原题或题号，标记掌握或开始立体学习。';
 if(book.url)paperLink.href=book.url;
 $('#getPDF').title=book.url?'下载模型选题 PDF':'下载试卷 PDF'
}
function read25(body,task,stem){
 body.innerHTML=(task.part?'<div class="part25">选讲原题第 '+task.part+' 问</div>':'')+'<div class="stem hubStem"><p>'+stem+'</p><canvas width="720" height="440" role="img" aria-label="'+task.name+'示意图"></canvas></div><p class="ask25">'+task.prompt+'</p><a class="original25" target="_blank" rel="noopener noreferrer" href="'+task.source+'">GaokaoHub · 查看第 '+task.n+' 题原题 ↗</a>';
 volume(body.querySelector('canvas'),-task.code,[],task.preview,1,[],[],true)
}

function bookFocus25(book,n){return book.url&&n?book.pages.flat().find(v=>v.number===Number(n)):null}
function localEntry25(ref){
 const v=volumes25.find(s=>s.ref===ref.id),task=v?.all.find(a=>a.n===ref.no);
 return task?'<a class="refPaper25" href="#exam/'+v.id+'/'+task.n+'"><span>专项练习 · '+task.name+'</span><small>选题 →</small></a>':''
}
function sourceTargets25(book){
 // PDF.js paints the page to two canvases. Restore the PDF links over their text,
 // including the offset of the portion below the selection.
 function appendTarget(url,title,box,slot){
  const a=document.createElement('a');a.className='sourceTarget';a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label',title);a.title=title;
  if(slot!=null)a.dataset.slot=slot;
  bounds(a,box);$('#targets').append(a)
 }
 appendTarget(book.url,'在 GaokaoHub 查看整卷',[.675,.025,.265,.035]);
 items.forEach((v,j)=>appendTarget(lessons[v.task].source,'在 GaokaoHub 查看第 '+v.number+' 题',[.853,v.box[1]+.014,.092,.037],j))
}
