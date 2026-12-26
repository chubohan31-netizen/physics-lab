const fs=require('fs');
const path=require('path');
const pages=process.argv.includes('--pages');
const destination=path.resolve(__dirname,pages?'../docs':'../outputs');
const read=name=>fs.readFileSync(__dirname+'/'+name,'utf8');
const pack=name=>{
 const source=path.resolve(__dirname,name);
 if(!pages)return fs.readFileSync(source).toString('base64');
 const asset='assets/'+name.replace(/\.mjs$/,'.js');
 const output=path.join(destination,asset);
 fs.mkdirSync(path.dirname(output),{recursive:true});
 fs.copyFileSync(source,output);
 return asset;
};
const pdfPack={external:pages,lib:pack('vendor/pdf.min.mjs'),worker:pack('vendor/pdf.worker.min.mjs'),resources:{},sample:pack('sample.pdf'),october:pack('october.pdf')};
for(const id of Object.keys(JSON.parse(read('pages25.json'))))pdfPack[id]=pack(id+'.pdf');
for(const folder of ['cmaps','standard_fonts','wasm']){
 for(const name of fs.readdirSync(__dirname+'/vendor/'+folder)){
  if(!name.startsWith('LICENSE'))pdfPack.resources[name]=pack('vendor/'+folder+'/'+name)
 }
}
const notices=['LICENSE',...['cmaps','standard_fonts','wasm'].flatMap(d=>fs.readdirSync(__dirname+'/vendor/'+d).filter(n=>n.startsWith('LICENSE')).map(n=>d+'/'+n))].map(n=>read('vendor/'+n)).join('\n').replace(/<\//g,'<\\/');
let js='const pages25='+read('pages25.json')+';\nconst octoberPages='+read('october.json')+';\n'+['models','extensions','catalog','sources','scene','law','ui','spatial','demos','lessons','october','tasks25','motion25','paper','shelf25','walk','graphics','library'].map(n=>read(n+'.js')).join('\n');
js+='\n'+read('views.js');
new Function(js);
js+='\nconst pdfPack='+JSON.stringify(pdfPack)+';\nsetRate(1);setTheme();bootStudy();';
const out=read('page.html').replace('<!--walk-->',()=>read('walk.html')).replace('<!--exam-->',()=>read('exam.html')).replace('/*styles*/',()=>read('style.css')+read('exam.css')+read('walk.css')+read('library.css')).replace('/*scripts*/',()=>'"use strict";\n'+js).replace('</body>',()=>'<script type="text/plain" id="notices">'+notices+'</script></body>');
fs.mkdirSync(destination,{recursive:true});
if(pages)fs.writeFileSync(path.join(destination,'.nojekyll'),'');
fs.writeFileSync(path.join(destination,'index.html'),out);
