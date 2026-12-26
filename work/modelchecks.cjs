const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const source=['models','extensions','catalog','sources','library'].map(f=>fs.readFileSync(path.join(__dirname,f+'.js'),'utf8')).join('\n');
const {models,initial,lessonsIndex,sortedIDs,sequence,tracks,questionRefs,paperRefs,lookup,search}=new Function(source+'\nreturn {models,initial,lessonsIndex,sortedIDs,sequence,tracks,questionRefs,paperRefs,lookup:(id,n)=>{era=paperRefs[id][0];paperChoice=id;qChoice=n;return models.flatMap((m,j)=>matchesRefs(j).length?[j]:[])},search:key=>models.flatMap((m,j)=>matchesModel(j,key)?[j]:[])}')();
const ids=models.map((_,j)=>j),ascending=(a,b)=>a-b;
assert.deepEqual([...sortedIDs].sort(ascending),ids);
assert.deepEqual(Object.values(tracks).flat().sort(ascending),ids);
assert(lessonsIndex.every(k=>k.list.length));
assert.equal(new Set(models.map(m=>m.name)).size,models.length);
const urls=new Set(),papers=new Set(),addressed=new Set();
for(const [n,links,code] of questionRefs){
 if(code.split('/').every(c=>c.startsWith('~'))){
  const j=Number(code.slice(1).split('/')[0]);
  assert(lessonsIndex[j].list.some(t=>t.addresses.some(a=>a.no===n&&a.id===links[0][0]&&a.focus)))
 }
 const relevant=code.split('/').map(c=>Number(c.replace('~',''))).sort(ascending);
 assert.equal(new Set(relevant).size,relevant.length);
 for(const [id,anchor] of links){
  papers.add(id);
  const url=paperRefs[id][2]+'#q-'+anchor;
  assert.match(url,/^https:\/\/gaokaohub\.com\/paper\/[^#]+\.html#q-\d+$/);
  assert(!urls.has(url));urls.add(url);
  assert(!addressed.has(id+'-'+n));addressed.add(id+'-'+n);
  assert.deepEqual(lookup(id,n),relevant);
  for(const j of relevant)assert(lessonsIndex[j].list.some(item=>item.addresses.some(a=>a.url===url)));
 }
}
assert.equal(papers.size,paperRefs.length);
assert.deepEqual(search('2025年 河南卷 第6题'),[10]);
assert.deepEqual(search('2025河南第6题'),[10]);
assert.deepEqual(search('2025 河南 第16题'),[]);
assert.deepEqual(search('2024山东卷第1题'),[10]);
assert.deepEqual(search('2025 河南卷 第 15 题'),[16,17]);
let count=0,frames=0;
function eq(a,b,eps=1e-7){assert(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);count++}
for(const [j,m] of models.entries()){
 assert.equal(m.opts.length,3,m.name);
 assert.equal(m.data.length,4,m.name);
 assert.equal(m.quiz[1].length,3,m.name);
 assert(m.quiz[1][m.quiz[2]]);
 for(let k=0;k<=8;k++){
  const params=k===8?initial(j):m.p.map((v,n)=>v[k>>n&1?3:4]);
  const [a,b,c]=params,[T,run]=m.calc(params);
  assert(T>0&&Number.isFinite(T));
  for(let step=0;step<=60;step++){
   const t=T*step/60,q=run(t),[x,y,z,w]=q;
   assert(q.length>=4&&q.every((v,n)=>Number.isFinite(v)||(j===14&&n===3&&v===null)),m.name+' t='+t);
   frames++;
   switch(j){
    case 10:eq(x,(c*y+z)/(1+c));break;
    case 16:eq(Math.hypot(x,y),w);break;
    case 17:eq(y,.05*z*t);break;
    case 19:eq(x*y,a*b);break;
    case 20:eq(x*x+19.6*z,w*w);break;
    case 25:eq(y,-z);break;
    case 30:eq(x,y+z);break;
    case 34:eq(x-.5*c,y+z);break;
    case 35:eq(x*y/z,w);break;
    case 42:eq(x+y,z);eq(x,.5*a*w*w);break;
    case 53:eq(z+.5*b*(y/1000)**2*1000,.5*a*c*c);break;
    case 62:eq(x+y,z);eq(x*x/(2*a)+y*y/(2*b),w);break;
    case 63:eq(x,y+z);break;
    case 66:eq(x+y,z);eq(x*a,y*w);break;
    case 67:eq(x+z,y);break;
    case 68:if(step===60)eq(y,a*(8-(b+c)/2));break;
    case 75:eq(y,b*x-(t<60?a:0));eq(z,.5*c*x*x);break;
    case 76:eq((y*1000)**2,x*b*1000*(1+t));eq(w,c*x);break;
    case 77:eq(x*y,b*c);break;
    case 78:eq(y+z,100);break;
    case 79:if(step===60)eq(z,a*(b-1)*(c-1));break;
    case 80:eq(x+y,0);eq(z*a+w*b,0);break;
    case 83:eq(x,y*c);break;
    case 84:eq(x+z,y);break;
    case 87:eq(z,-w);break;
    case 88:eq(y+w,run(0)[1]);break;
    case 89:eq(w,0);eq(z,-a*c*x);break
   }
  }
 }
}
for(const [k,t,expected] of [[0,106,75],[1,87,31.25],[2,2,100/3],[2,4,12.5]]){
 const m=models[10];m.selectPreset(k);
 eq(m.calc(m.presets[k][1])[1](t)[0],expected,1e-6)
}
console.log({models:models.length,groups:Object.keys(tracks).length,levels:sequence.map(l=>l.length),papers:papers.size,urls:urls.size,records:questionRefs.length,relatedOnly:questionRefs.filter(([,links,c])=>c.split('/').every(i=>i.startsWith('~'))).length,frames,checks:count});
