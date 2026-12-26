const {chromium}=require(require.resolve('playwright',{paths:[__dirname,process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node']}));
const assert=require('node:assert/strict'), url=require('url').pathToFileURL(require('path').resolve(__dirname,'../outputs/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1360,height:960}}),errors=[];
 page.on('pageerror',e=>{errors.push(e.stack);console.log(e.message.slice(0,110))});
 page.setDefaultTimeout(3000);
 await page.goto(url+'#models');
 const shot=async name=>{await page.waitForTimeout(220);await page.screenshot({path:__dirname+'/'+name+'.png'})}
 await shot('lib');
 const data=await page.evaluate(()=>[models.length,sortedIDs.length,new Set(sortedIDs).size,lessonsIndex.every(k=>k.list.length&&k.group&&k.level>=0),questionRefs.length,paperRefs.length]);
 console.log(data);
 assert.deepEqual(data,[90,90,90,true,869,62]);
 await page.selectOption('#libYear','2025');await page.selectOption('#libPaper','10');await page.selectOption('#libQ','6');
 assert.equal(await page.locator('.tile').count(),1);
 await page.click('[data-cite="10"]');
 assert.equal(await page.locator('.citeItem a').first().getAttribute('href'),'https://gaokaohub.com/paper/2025-province-legacy-physics-26968.html#q-214592005282886');
 await page.click('.goModel');await page.waitForTimeout(250);
 await shot('be');
 console.log(await page.evaluate(()=>[i,t,p,f(t),$('#timer').textContent]));
 assert(await page.evaluate(()=>i===10&&t===106&&Math.abs(f(t)[0]-75)<.001));
 await page.click('#trace');await shot('cites');await page.click('#close');
 await page.click('#search');
 await page.fill('.find input','2024 山东 第1题');
 assert.equal(await page.locator('.result').count(),1);
 await page.click('.result');
 assert.deepEqual(await page.evaluate(()=>[m.preset,t,p[1]]),[1,87,87]);
 await page.goto(url+'#models');
 await page.selectOption('#libYear','2022');await page.selectOption('#libPaper','57');await page.selectOption('#libQ','4');
 await page.click('button[data-n="10"]');
 assert.deepEqual(await page.evaluate(()=>[m.preset,t,p[1]]),[2,2,2]);
 await page.click('#reset');assert.deepEqual(await page.evaluate(()=>p),[1,2,2]);
 await page.click('#variants button:first-child');assert.deepEqual(await page.evaluate(()=>p),[53,139,.5]);
 const unchanged=await page.evaluate(()=>{
  const c=document.createElement('canvas');c.width=210;c.height=132;
  const h=c.getContext('2d',{willReadFrequently:true}),diff=[];
  for(let j=10;j<models.length;j++){
   const pars=initial(j),[T,fn]=models[j].calc(pars);
   const samples=[0,.83].map(r=>{
    volume(c,j,pars,r*T,T,fn(r*T),[true,true,true],true);
    return h.getImageData(0,0,c.width,c.height).data
   });
   if(!samples[0].some((n,k)=>n!==samples[1][k]))diff.push(j)
  }
  return diff
 });
 assert.deepEqual(unchanged,[]);
 const checks=await page.evaluate(()=>{
  const bad=[];
  for(const [j,model] of models.entries()){
   try{
    init(j);viewMode(true);
    for(const R of [0,.5,1]){seek(R);if(!f(t).slice(0,3).every(Number.isFinite))throw Error('nonfinite')}
    viewMode(false);
    for(let mask=0;mask<8;mask++){
     p=model.p.map((param,k)=>param[(mask>>k)&1?3:4]);calc(.42);
     if(!series.every(q=>q.every((v,k)=>Number.isFinite(v)||(j===14&&k===3&&v===null))))throw Error('param '+p);
    }
    for(const k of [0,1,2])selectTab(k)
   }catch(e){bad.push([j,e.message,e.stack.split('\n')[1]])}
  }
  return bad
 });
 console.log('parameter test',checks);
 await page.setViewportSize({width:390,height:844});await page.goto(url+'#model/10');await shot('beSmall');
 await page.goto(url+'#models');await page.click('.clearLib');await shot('libSmall');
 const exceeds=async()=>page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
 console.log(await exceeds());
 await page.selectOption('#libPaper','10');await page.selectOption('#libQ','15');await shot('selSmall');
 assert.equal(await page.locator('.tile').count(),2);await page.click('button[data-n="16"]');await shot('orbitSmall');
 for(const width of [390,320,768,1080]){
 await page.setViewportSize({width,height:855});
 const clips=await page.evaluate(()=>{let out=[];for(let j=0;j<models.length;j++){init(j);if(document.documentElement.scrollWidth>window.innerWidth||$('.graph').scrollWidth>$('.graph').clientWidth+2)out.push(j)}return out});
 console.log('overflow',width,clips);assert.deepEqual(clips,[]);
 }
 assert(!checks.length&&!errors.length);
 }finally{await browser.close()}
})()
