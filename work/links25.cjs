const {chromium}=require(require.resolve('playwright',{paths:[__dirname,process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node']}));
const assert=require('node:assert/strict'),url=require('url').pathToFileURL(require('path').resolve(__dirname,'../outputs/index.html')).href;
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1220,height:850}});
 p.setDefaultTimeout(6500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url+'#models');
 for(const [x,v] of [['Year','2025'],['Paper','10'],['Q','6']])await p.selectOption('#lib'+x,v);
 await p.click('[data-cite="10"]');
 await p.locator('a.refPaper25').first().click();await p.waitForFunction(()=>!!selected&&!busy&&page==='exam');
 assert.deepEqual(await p.evaluate(()=>[paperID,pg,selected.number]),['henan25',2,6]);
 await p.click('#learn');await p.click('#extract');await p.click('#lift');
 await p.waitForTimeout(550);
 assert.equal(await p.evaluate(()=>t>0&&playing),true);
 await p.click('#backPaper');await p.waitForFunction(()=>page==='exam'&&!busy);
 const n=await p.evaluate(async()=>{
  let n=0;
  for(let v of volumes25){
   await openPaper(v.id);
   for(let j=1;j<=doc.numPages;j++){
    await showPg(j,items[0]?.page===j?items[0]:null);
    const pagePDF=await doc.getPage(j),ann=await pagePDF.getAnnotations(),vp=pagePDF.getViewport({scale:1});
    if(ann.length!==items.length+1)throw Error('missing annotation');
    for(const zoom of [1,1.75]){
     scaleSheet(zoom);chooseQ(items[0],false,true);
     const anchors=$$('.sourceTarget'),view=$('#targets').getBoundingClientRect();
     for(let a of ann){
      const [x,y,x2,y2]=vp.convertToViewportRectangle(a.rect),el=anchors.find(h=>h.href===a.url);
      if(!el)throw Error('no matching URL '+a.url);
      const r=el.getBoundingClientRect(),cx=view.left+(x+x2)*view.width/vp.width/2,cy=view.top+(y+y2)*view.height/vp.height/2+(Number(el.dataset.slot)>0?62:0);
      if(!(cx>=r.left&&cx<=r.right&&cy>=r.top&&cy<=r.bottom))throw Error('bad target '+[a.url,r.left,cx,r.top,cy]);
      n++
     }
    }
   }
  }
  return n
 });
 assert.deepEqual(errors,[]);console.log(n,'active PDF links checked at two zoom levels')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

