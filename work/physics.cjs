const assert=require('assert'),fs=require('fs');
let count=0;
function check(a,b){assert(Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);count++}
const {models,initial}=new Function(fs.readFileSync(__dirname+'/models.js','utf8')+';return {models,initial}')();
for(let [j,m] of models.entries()){
 for(let k=0;k<9;k++){
  let p=k===8?initial(j):m.p.map((v,n)=>v[k>>n&1?3:4]),[a,b,c]=p,[T,f]=m.calc(p),q=f(T),g=9.8,rad=Math.PI/180;
  if(j===0){check(q[1],b);check(q[0],T*a)}
  if(j===1)check(q[0],Math.tan(rad*a)<=b?0:10);
  if(j===2)check(q[0],a);
  if(j===3)check(q[0],16);
  if(j===4)check(q[0],q[1]);
  if(j===5)check(q[0],a);
  if(j===6)check(q[1],30);
  if(j===7||j===9)q.forEach((n,l)=>check(n,f(0)[l]));
  for(let l=0;l<=100;l++){
   let t=T*l/100,[x,y,z,u,s]=f(t);
   if(j===0)check(u*u,a*a+2*c*y);
   if(j===1)check(c*z+u,c*g*Math.sin(a*rad));
   if(j===2)check(z+u,a*b*c);
   if(j===3){check(u,Math.abs(x-b*t));check(y-b,z)}
   if(j===4)check(x+b*y,a);
   if(j===5)check(u+.5*c*y*y,.5*b*a*a);
   if(j===6)check(x*x+y*y,z*z);
   if(j===7)check(x*x+y*y,a*a);
   if(j===8){check(a*x+b*y,4*a);if(t>=1)check(y-x,4*c)}
   if(j===9){check(.5*y*y-398600/x,-398600*(1-b)/(2*(6371+a)));check(u,z*c)}
  }
 }
}
console.log(count+' checks passed')
