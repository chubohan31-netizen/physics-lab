// Run in work/ after changing model questions, illustrations or paper layout.
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node']}));
const fs=require('fs'),read=n=>fs.readFileSync(__dirname+'/'+n+'.js','utf8');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:794,height:1123}});
  await p.setContent('<meta charset=utf-8><style>@page{size:794px 1123px;margin:0}*{box-sizing:border-box;margin:0}body{font:17px/1.8 "Microsoft YaHei",sans-serif;print-color-adjust:exact;color:#181819}main{height:1123px;padding:38px 50px;break-after:page;position:relative}header,footer,h2{display:flex;justify-content:space-between;align-items:center}header{font:bold 13px Arial;letter-spacing:1.5px;border-bottom:1.4px solid;padding-bottom:11px}a{color:inherit;text-decoration:none;font:13px "Microsoft YaHei"}h1{font-size:27px;letter-spacing:1px;margin:22px auto 1px;text-align:center}aside{font:14px/1.8 "Microsoft YaHei";color:#65656b;text-align:center;margin:0 auto 16px}article{height:287px;margin:10px -8px;padding:20px 12px;border-top:.8px solid #bbb}small{font-size:13px;color:#666;font-weight:400;margin-left:6px}h2{font-size:19px;margin-bottom:9px}section{display:flex;align-items:center;gap:20px}section p{flex:1;line-height:1.89;text-align:justify}canvas,img{width:232px;height:148px;border-radius:9px}h3{font-size:16px;margin-top:12px;font-weight:500}footer{position:absolute;bottom:32px;left:50px;right:50px;border-top:1px solid;padding-top:9px;font-size:13px;color:#57575b}</style><div id="pages"></div>');
  const runtime=read('models').split('const models=')[0]+'\nconst tau=pi*2;\n'+read('sources')+'\n'+read('tasks25')+'\n'+read('motion25')+'\n'+read('spatial').split('let rotating=')[0];
  const keys=await p.evaluate(s=>new Function(s+';window.volumes=volumes25;window.paint25=volume;return volumes25.map(v=>v.id)')(),runtime);
  const pages={};
  for(const id of keys){
   pages[id]=await p.evaluate(async id=>{
    const v=window.volumes.find(k=>k.id===id),all=v.all,root=document.getElementById('pages');root.replaceChildren();
    document.title=v.title;
    const output=[];
    for(let j=0;j<all.length;j+=3){
     const row=all.slice(j,j+3),page=document.createElement('main');root.append(page);
     page.innerHTML='<header>PHYSICS LAB　 /　 2025 <a href="'+v.url+'">GaokaoHub　·　查看原卷 ↗</a></header><h1>'+v.name+'　物理模型选题</h1><aside>按原卷题号编排　·　题意提炼与模型示意　·　共 '+all.length+' 题</aside><footer><span>物理引擎　 Physics Lab</span><span>第 '+(1+j/3)+' 页　/　共 '+Math.ceil(all.length/3)+' 页</span></footer>';
     for(const task of row){
      const article=document.createElement('article');page.append(article);
      article.innerHTML='<h2><span>'+task.n+'．'+task.name+(task.part?' <small>选讲 '+task.part+'</small>':'')+'</span><a href="'+task.source+'">原题 ↗</a></h2><section><p>'+task.stem.replace(/[\[\]]/g,'')+'</p><canvas width="696" height="444"></canvas></section><h3>'+task.prompt+'</h3>';
      window.paint25(article.querySelector('canvas'),-task.code,[],task.preview,1,[],[],true);
      const cv=article.querySelector('canvas'),img=new Image();img.src=cv.toDataURL('image/jpeg',.94);await img.decode();cv.replaceWith(img);
     }
     await document.fonts.ready;
     output.push([...page.querySelectorAll('article')].map((el,i)=>{
       if(el.lastChild.getBoundingClientRect().bottom>el.getBoundingClientRect().bottom-3)throw Error('Overflow '+row[i].code);
       const {left,top,width,height}=el.getBoundingClientRect();
       return {number:row[i].n,box:[left/794,(top-page.offsetTop)/1123,width/794,height/1123]}
     }));
    }
    return output
   },id);
   await p.pdf({path:__dirname+'/'+id+'.pdf',preferCSSPageSize:true,printBackground:true});
   console.log(id,pages[id].flat().length)
  }
  fs.writeFileSync(__dirname+'/pages25.json',JSON.stringify(pages))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

