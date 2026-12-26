// Integration checks with a fake counter. No real visits or credentials are needed.
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node']}));
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const uri='https://chubohan31-netizen.github.io/physics-lab/';
const root=path.resolve(__dirname,'../docs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(7000);
  const requests=[],errors=[],papers=[];
  page.on('pageerror',e=>errors.push(e.message));
  let mode='ok';
  await page.route('**/*',async route=>{
   const req=route.request(),url=req.url();
   if(url.startsWith('file:'))return route.continue();
   if(url==='https://events.vercount.one/api/v2/log'){
    requests.push([req.method(),req.postDataJSON(),req.headers().referer]);
    if(mode==='down')return route.abort();
    let data={status:'success',data:{page_pv:12500+requests.length,site_pv:67000}};
    if(mode==='bad')data={status:'error',data:{page_pv:99}};
    return route.fulfill({json:data,headers:{'Access-Control-Allow-Origin':'*'}});
   }
   if(url.startsWith(uri)){
    const name=url.slice(uri.length).split('?')[0]||'index.html';
    if(name.endsWith('.pdf'))papers.push(name);
    const file=path.resolve(root,name);
    if(file.startsWith(root+path.sep)&&fs.existsSync(file))return route.fulfill({path:file})
   }
   return route.abort()
  });
  async function expectCount(n,label){
   await page.waitForFunction(([n,label])=>document.getElementById('viewCount').textContent===n&&document.getElementById('viewLabel').textContent===label,[n,label])
  }
  await page.goto(uri+'?source=test#models');
  await expectCount('12,501','累计浏览');
  await page.click('nav a[href="#exam"]');
  await page.waitForSelector('#shelf25');
  assert.deepEqual(papers,[]);
  for(const id of ['henan25','national25','beijing25','yunnan25','october','sample']){
   await page.click('a[href="#exam/'+id+'"]');
   await page.waitForFunction(id=>paperID===id&&!busy&&items.length&&$('#pdfcanvas').width>500,id);
   assert.equal(papers.at(-1),'assets/'+id+'.pdf');
   await page.click('#qmap button:first-child');await page.click('#learn');
   await page.click('#extract');await page.click('#lift');await page.waitForSelector('#scene');
   await page.click('#backPaper');await page.click('.returnPaper[href="#exam"]')
  }
  assert.deepEqual(requests,[['POST',{url:uri,isNewUv:false},undefined]]);
  await page.goto(uri+'index.html#history');
  await expectCount('12,502','累计浏览');
  for(const width of [320,375,768,1280]){
   await page.setViewportSize({width,height:880});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  }
  for(mode of ['bad','down']){
   await page.reload();
   await page.waitForFunction(()=>$('#viewStats').title.includes('暂时'));
   await expectCount('12,502','上次统计')
  }
  await page.evaluate(()=>localStorage.removeItem('physicslab.views.pages'));
  await page.reload();
  await page.waitForFunction(()=>$('#viewStats').title.includes('暂时'));
  await expectCount('—','累计浏览');
  const total=requests.length;
  await page.goto(require('node:url').pathToFileURL(path.resolve(root,'../outputs/index.html')).href+'#exam');
  await expectCount('1','本机浏览');await page.reload();await expectCount('2','本机浏览');
  assert.equal(requests.length,total);assert.deepEqual(errors,[]);
  console.log('Passed: online total, no duplicate SPA counts, six PDFs on demand, missing counter fallback, widths 320–1280, offline isolation.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

