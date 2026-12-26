const {chromium}=require(require.resolve('playwright',{paths:[__dirname,process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node']}));
const assert=require('node:assert/strict'), url=require('url').pathToFileURL(require('path').resolve(__dirname,'../outputs/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const errors=[],p=await browser.newPage({viewport:{width:1340,height:946},reducedMotion:'reduce'});
 p.on('pageerror',e=>{console.log(e);errors.push(e.stack)});
 p.on('console',s=>{if(['warning','error'].includes(s.type()))console.log(s.text().slice(0,130))});
 p.setDefaultTimeout(6200);
 const click=s=>p.locator(s).click(),shot=(name,sel)=>sel?p.locator(sel).screenshot({path:__dirname+'/'+name+'.png',animations:'disabled'}):p.screenshot({path:__dirname+'/'+name+'.png',animations:'disabled'});
 const wait=n=>p.waitForTimeout(n),ev=(fn,arg)=>p.evaluate(fn,arg);
 await p.goto(url+'#exam');
 await shot('catalog25');assert.equal(await p.locator('#shelf25 a').count(),4);
 const seen=new Set();
 for(const [id,num] of [['henan25',15],['national25',15],['beijing25',18],['yunnan25',14]]){
  await click('[href="#exam/'+id+'"]');
  await p.waitForFunction(id=>typeof paperID!=='undefined'&&paperID===id&&!busy,id);
  assert.equal(await p.locator('#qmap button').count(),num);
  if(id==='henan25'){await click('#targets .hit:first-child');await shot('paper25');await click('#master')}
  if(id==='national25')assert.equal(await p.locator('#qmap .done').count(),1);
  const count=await ev(()=>doc.numPages);assert.equal(count,Math.ceil(num/3));
  for(let j=1;j<=count;j++){
   if(j>1){await click('#nextPage');await p.waitForFunction(n=>!busy&&pg===n,j)}
   let sizes=await ev(()=>[items.length,document.documentElement.scrollWidth,innerWidth,pg]);assert.equal(sizes[1],sizes[2]);
   for(let k=0;k<sizes[0];k++){
    const code=await ev(k=>{let v=items[k],a=lessons[v.task];chooseQ(v);
     const hit=$$('.hit')[k],el=hit.getBoundingClientRect(),r=$('#ring').getBoundingClientRect();
     if(Math.abs(r.y-el.y)>3||Math.abs(r.height-el.height)>4)throw Error('bad box '+v.number);
     return a.code},k);
    seen.add(code);
    await click('#learn');await p.waitForSelector('#walk[data-phase=read]');
    assert.equal(await ev(()=>$('#givens').hidden&&$('#visual').hidden&&$('#method').hidden&&$('#questionBody a').href===lessons[selected.task].source&&$('#questionBody a').href.startsWith(papers[paperID].url+'#q-')),true);
    if(code===106&&id==='henan25'){await p.reload();await p.waitForSelector('#walk[data-phase=read]');await shot('read25')}
    await click('#extract');assert.equal(await ev(()=>$$('#givenRows>div').length===$$('.hubStem mark').length),true);
    await click('#lift');await p.waitForSelector('#scene');
    let details=await ev(()=>{
     const a=lesson.demo;
     if(!a||a.book!==paperID||$$('.hint.revealed').length)throw Error('study setup');
     if($$('#lessonSteps button').length!==3||a.equations.some(q=>!q[1]))throw Error('bad lesson '+a.code);
     for(const mode of [false,true]){
      viewMode(mode);
      for(let r of [0,.15,.39,.55,.8,.99,1])seek(r);
     }
     $$('#lessonSteps button')[1].click();
     for(let el of $$('.hintToggle'))el.click();
     return [a.code,document.documentElement.scrollWidth,innerWidth,$$('.hint.revealed').length,$('#conclusion').textContent,$('#scene').width]
    });
    if(details[0]!==code||details[1]>details[2]||details[3]!==3||details[4].includes('undefined')||details[5]===0)throw Error(details);
    if([106,207,217,303,314].includes(code)&&id!=='national25'){
     await ev(()=>$('#visual').scrollIntoView());await shot('live25-'+code);
     if(code===217){await p.locator('#scene').dblclick();await p.waitForFunction(()=>document.fullscreenElement===stage||stage.classList.contains('large'));await click('#wide');await wait(90)}
    }
    await click('#backPaper');await p.waitForFunction(id=>location.hash==='#exam/'+id&&!busy&&selected&&page==='exam',id);
    assert.equal(await ev(()=>lessons[selected.task].code),code);
   }
  }
  console.log('checked',id,num,count);await click('.returnPaper[href="#exam"]')
 }
 assert.equal(seen.size,47);
 for(let width of [525,375,320]){
  await p.setViewportSize({width,height:810});await wait(40);
  if(width===375)await shot('phone25');await click('[href="#exam/beijing25"]');await p.waitForFunction(()=>paperID==='beijing25'&&!busy);
  await click('#qmap button:last-child');await p.waitForFunction(()=>!busy&&selected?.number===20);
  for(let [i,action] of ['#learn','#extract','#lift','.hintToggle:last-of-type'].entries()){
   assert.equal(await ev(()=>document.documentElement.scrollWidth),width);
   if(width===375)await shot('mob25-'+i);
   await p.locator(action).first().click();await wait(80)
  }
  await click('#backPaper');await click('.returnPaper[href="#exam"]')
 }
 assert.deepEqual(errors,[]);console.log('passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

