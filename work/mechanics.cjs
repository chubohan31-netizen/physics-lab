const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=['models.js','demos.js'].map(file=>fs.readFileSync(path.join(__dirname,file),'utf8')).join('\n');
const {arcPath,swingPath,enginePath,moonState,flightState,launchCase}=new Function(src+';return {arcPath,swingPath,enginePath,moonState,flightState,launchCase}')();
let count=0;
function close(a,b,tol=1e-7){assert(Math.abs(a-b)<tol, a+' vs '+b);count++}
close(moonState(0).distance,3);close(moonState(.5).distance,1);close(moonState(1).distance,3);
close(2*Math.PI/moonState(.5).b,2-Math.SQRT1_2);
close(swingPath.sample(1)[0],Math.PI/2,.001);
close(arcPath.sample(1)[0],Math.PI,.001);
close(enginePath.sample(.2)[0],.3,.0001);close(enginePath.sample(.2)[1],.6,.0001);
close(flightState(.52).X,flightState(0).A);
const {u,R,L,flight}=flightState(1);
close(5*R,4*u*u);
close(Math.hypot(u*flight,flight*flight/2),L);
close(flightState(1).angle,Math.PI);
close(launchCase(1).speed,3**.25);
for(let j=0;j<3;j++){
 const {u,time,speed}=launchCase(j);
 close(Math.hypot(u*time,time**2/2),1);
 assert(speed>=launchCase(1).speed)
}
for(let j=0;j<=500;j++){
 const t=j/500, [a,w]=swingPath.sample(t);
 close(w*w,2*Math.sin(a),1e-5);
 let [x,v]=enginePath.sample(t);
 if(j>100){
  const [X,V]=enginePath.sample(t-1/500);
  close((v+V)/2*(1+(v-V)/(.01)),.96,.0001)
 }
 const s=flightState(t);
 if(!s.ta)close(2*s.X+s.Y,2*s.right+s.left);
 if(t>.52)close(s.tf,(t-.52)/.48*flight);
 assert(s.X>=s.Y&&s.tf>=0&&s.angle<=Math.PI+1e-5);
 assert(moonState(t).distance>=1&&moonState(t).distance<=3)
}
console.log('October mechanics:',count,'checks passed');
