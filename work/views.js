// Count a visible document once. Do not count hash navigation or bfcache restores.
(()=>{
 const canonical='https://chubohan31-netizen.github.io/physics-lab/';
 const online=location.origin+location.pathname.replace(/index\.html$/,'')===canonical;
 const output=document.getElementById('viewCount');
 const display=(label,count,hint)=>{
  document.getElementById('viewLabel').textContent=label;
  output.textContent=count==null?'—':count.toLocaleString('zh-CN');
  document.getElementById('viewStats').title=hint;
 };
 const read=key=>{try{const n=Number(localStorage.getItem(key));return Number.isSafeInteger(n)&&n>0?n:0}catch{return 0}};
 const saveCount=(key,n)=>{try{localStorage.setItem(key,String(n));return true}catch{return false}};
 const localKey='physicslab.views.local',cacheKey='physicslab.views.pages';
 async function count(){
  if(!online){
   const n=read(localKey)+1;
   if(saveCount(localKey,n))display('本机浏览',n,'仅统计此浏览器打开或刷新本地版本的次数');
   else display('本机浏览',null,'浏览器未启用本地存储');
   return
  }
  const cached=read(cacheKey);
  if(cached)display('上次统计',cached,'正在更新全站浏览量');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
  try{
   // The page count uses one fixed path, separate from any other site on this github.io host.
   const response=await fetch('https://events.vercount.one/api/v2/log',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({url:canonical,isNewUv:false}),
    referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store',
    signal:controller.signal
   });
   if(!response.ok)throw Error('Counter unavailable');
   const result=await response.json(),n=Number(result.data?.page_pv??result.page_pv);
   if(result.status==='error'||!Number.isSafeInteger(n)||n<1)throw Error('Invalid view count');
   saveCount(cacheKey,n);
   display('累计浏览',n,'Vercount 统计全站打开和刷新次数，切换模型或题目不重复计数')
  }catch{
   display(cached?'上次统计':'累计浏览',cached||null,'浏览量暂时无法更新')
  }finally{clearTimeout(timer)}
 }
 function onVisible(){
  if(document.visibilityState!=='visible'||document.prerendering)return;
  document.removeEventListener('visibilitychange',onVisible);
  document.removeEventListener('prerenderingchange',onVisible);
  count()
 }
 document.addEventListener('visibilitychange',onVisible);
 document.addEventListener('prerenderingchange',onVisible);
 onVisible()
})();
