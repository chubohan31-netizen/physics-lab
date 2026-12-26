// Perspective camera. World axes are right (x), up (y) and toward the viewer (z).
let camera={yaw:-.42,pitch:.34},spatial=false,lesson=null;
function volume(canvas,id,params,time,total,q,toggles,preview=false){
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;if(!W||!H)return;
 const flat=(id<0||id>=10)&&!preview&&!spatial,ratio=W/(canvas.clientWidth||W);
 const [a,b,d]=params,[x,y,z,l]=q,r=time/total;
 const ang=flat?0:preview?(id>=10?-.2:id<0?-.22:-.44):camera.yaw,beta=flat?0:preview?(id>=10?.19:id===-5?.94:id<0?.21:.36):id===-8?min(camera.pitch,.38):camera.pitch;
 const Z=flat?1e7:29,top=preview?0:($('.hud').offsetTop+$('.hud').offsetHeight+3)*ratio;
 const bottom=preview?H:$('.player').offsetTop*ratio-6*ratio,space=max(50*ratio,bottom-top);
 let S=min(W/13.7,space/(preview?7.5:id===1?8.2:7.15)),ox=W/2,oy=(top+bottom)/2;
 // Frame the full trajectory and vector tips once per camera angle. Timing never moves the camera.
 function frameWorld(points,pad=.6){
  S=1;ox=oy=0;
  const projected=points.map(project),xs=projected.map(v=>v[0]),ys=projected.map(v=>v[1]);
  const x0=min(...xs),x1=max(...xs),y0=min(...ys),y1=max(...ys);
  S=min((W-2*ratio*12)/(x1-x0+pad*2),(space-2*ratio*8)/(y1-y0+pad*2),W/10,space/5.5);
  ox=W/2-(x0+x1)*S*.5;oy=(top+bottom)/2-(y0+y1)*S*.5
 }
 const add=(A,B)=>A.map((v,j)=>v+B[j]),mul=(A,k)=>A.map(v=>v*k);
 const floor=-2.1;
 let projectile;
 if(id===0||id===2){
  const h=id===0?b:a,X=id===0?a*total:0,sc=min(8.8/max(1,X),4.35/h),u=-X*sc/2,base=floor+.3,H=h*sc;
  const F=k=>[u+X*sc*k,base+H*(1-k*k),0],K=1.93/max(1,id===0?a:0,total*(id===0?d:b));
  const U=id===0?a*K:0,V=(id===0?d:b)*total*K;
  projectile={F,K,H,u,U,V};
  const pts=[[u-1.4,floor,1],[u-1.4,floor+H,-1],F(0),F(1)];
  for(let j=0;j<=10;j++)for(const shift of [[0,0,0],[U,0,0],[0,-V*j/10,0],[U,-V*j/10,0]])pts.push(add(F(j/10),shift));
  frameWorld(pts,.65)
 }else if(id===7||id===9){
  const rr=id===9?4.25:2.5+.56*a,maxV=id===9?3.25:b*.54;
  frameWorld(Array.from({length:72},(_,j)=>[hypot(rr,maxV)*cos(tau*j/72),0,hypot(rr,maxV)*sin(tau*j/72)]),.61)
 }else if(id===-5){
  const narrow=W<space*1.13;
  ox=W*(narrow?.5:.278);oy=top+space*(narrow?.304:.5);
  S=min(W*(narrow?.128:.071),space*(narrow?.078:.137))
 }else if(id===-8){
  ox=W*.5;oy=top+space*.765;S=min(W/13.65,space/7.26)
 }else if(id===-14&&!preview&&lesson?.compare){
  const narrow=W<space*1.13;
  ox=W*(narrow?.5:.286);oy=top+space*(narrow?.31:.5);
  S=min(W*(narrow?.24:.152),space*(narrow?.195:.297))
 }else if(id<0){
  const h=id<=-100?2.99:id===-14?2.85:2.75;
  frameWorld([-1,1].flatMap(x=>[-1,1].map(y=>[x*5.45,y*h,0])),.4)
 }
 const shade=ctx.createRadialGradient(ox,H*.6,0,ox,H*.6,W*.72);
 shade.addColorStop(0,'#303032');shade.addColorStop(.7,'#121214');shade.addColorStop(1,'#090909');
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);

 function project([u,v,w]){
  if(id===-8)v+=1.36;
  const X=u*cos(ang)+w*sin(ang),D=w*cos(ang)-u*sin(ang),Y=v*cos(beta)-D*sin(beta),depth=D*cos(beta)+v*sin(beta),s=S*Z/(Z-depth);
  return [ox+X*s,oy-Y*s,depth,s]
 }
 const white='#f8f8f8',pale='#c3c3c9',hair='#ffffff45',lw=max(.86*ratio,S*.021);ctx.lineCap='round';ctx.lineJoin='round';
 function line2(pts,color,width=1,fill=null,dash=[]){
  ctx.beginPath();pts.forEach(([u,v],k)=>k?ctx.lineTo(u,v):ctx.moveTo(u,v));
  if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}if(color){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([])}
 }
 function path(pts,color=white,width=lw,dash=false){line2(pts.map(project),color,width,null,dash?[4*lw,4*lw]:[])}
 function label(m,X,Y){if(preview||!m)return;ctx.save();ctx.shadowBlur=5;ctx.shadowColor='black';ctx.fillStyle=white;ctx.font='italic '+clamp(S*.34,14*W/canvas.clientWidth,22*W/canvas.clientWidth)+'px Georgia,serif';ctx.textAlign='center';X=clamp(X,ctx.measureText(m).width/2+5,W-ctx.measureText(m).width/2-5);Y=clamp(Y,top+16*ratio,bottom-5*ratio);if(m==='A'&&id===8){ctx.fillStyle='#111';ctx.shadowBlur=0}drawStudyLabel(ctx,m,X,Y);ctx.restore()}
 function vec(A,V,m,color=white){
  let [u,v]=project(A),[X,Y]=project(add(A,V)),h=hypot(X-u,Y-v);if(h<4)return;
  let dx=(X-u)/h,dy=(Y-v)/h,n=min(h*.45,S*.2);
  line2([[u,v],[X,Y]],color,lw*1.6);
  line2([[X,Y],[X-n*dx-n*.42*dy,Y-n*dy+n*.42*dx],[X-n*dx+n*.42*dy,Y-n*dy-n*.42*dx]],null,1,color);
  label(m,X+S*.27*dx,Y+S*.29*dy-(m==='vₓ'?S*.33:dy<.3?S*.1:-S*.18))
 }
 function sphere(A,R=.32,dark=false){
  let [u,v,,s]=project(A),h=R*s;
  const g=ctx.createRadialGradient(u-h*.4,v-h*.55,0,u,v,h);
  (dark?['#bbb','#606064','#212123','#565658']:['white','#efefef','#bbb','#777']).forEach((c,k)=>g.addColorStop([0,.44,.82,1][k],c));
  ctx.save();ctx.shadowColor=dark?'#0008':'#ffffff35';ctx.shadowBlur=h*.53;ctx.beginPath();ctx.arc(u,v,h,0,tau);ctx.fillStyle=g;ctx.fill();
  if(h>4*ratio){ctx.strokeStyle='#ffffff5f';ctx.lineWidth=.7*ratio;ctx.stroke();
   ctx.beginPath();ctx.ellipse(u-h*.3,v-h*.48,h*.23,h*.095,-.46,0,tau);ctx.fillStyle='#ffffff30';ctx.fill()}
  ctx.restore()
 }
 function solid(pts,faces,brightness){
  faces.map(([vertices,light])=>{let P=vertices.map(k=>project(pts[k]));return [P,P.reduce((a,b)=>a+b[2],0)/P.length,light]})
   .sort((a,b)=>a[1]-b[1]).forEach(([P,,light])=>{let c=Math.round(light*brightness);line2(P,'#ffffff45',lw*.65,'rgb('+c+','+c+','+(c+2)+')')})
 }
 function box(A,w,h,len,light=1,theta=0){
  let pts=Array.from({length:8},(_,k)=>{let u=k&1?w/2:-w/2,v=k&2?h/2:-h/2;return add(A,[u*cos(theta)-v*sin(theta),u*sin(theta)+v*cos(theta),k&4?len/2:-len/2])});
  solid(pts,[[[0,1,3,2],64],[[4,5,7,6],106],[[0,4,6,2],74],[[1,5,7,3],58],[[2,3,7,6],164],[[0,1,5,4],45]],light)
 }
 function trail(F){path(Array.from({length:97},(_,k)=>F(k/96)),pale,lw,true);path(Array.from({length:61},(_,k)=>F(k*r/60)),white,lw*1.7)}
 function dots(F){for(let k=0;k<=10;k++)sphere(F(k/10),.065)}
 if(id<9&&id!==-5&&!flat&&!(id===-14&&!preview&&lesson?.compare)){
  const floor=id===-8?-2.08:id<0?-2.9:-2.1;
  for(let k=-12;k<=12;k++){
   path([[k,floor,-12],[k,floor,12]],'#ffffff21',lw*.65);
   path([[-13,floor,k],[13,floor,k]],'#ffffff21',lw*.65)
  }
 }
 if(id>=10){
  drawExtension(id,params,time,total,q,toggles,{ctx,W,H,S,ratio,top,bottom,project,add,mul,path,line2,vec,label,box,sphere,solid,white,pale,hair,lw,flat,preview});return
 }
 if(id<0){
  (id<=-100?motion25:drawDemo)(-id,r,{ctx,W,H,S,ratio,top,bottom,project,add,mul,path,line2,vec,label,box,sphere,solid,white,pale,hair,lw,flat,preview});
  return
 }
 const [one,two,three]=toggles;
 if(id===0||id===2){
  const {F,u,H,U,V}=projectile,A=F(r),end=F(1);
  if(!id){
   box([u-.73,floor+H/2,0],1.46,H,1.9,.9);
   box([u-.73,floor+H-.035,0],1.51,.07,1.96,1.35)
  }else box([0,floor+.05,0],2,.1,2);
  if(one){
   const target=k=>[end[0]+.45*cos(k),floor+.02,.45*sin(k)];
   path(Array.from({length:57},(_,j)=>target(j*tau/56)),hair,lw);
   trail(F)
  }
  if(three)for(let j=0;j<=10;j++){
   if(abs(j/10-r)<.03)continue;
   ctx.globalAlpha=j/10<r?.75:.46;sphere(F(j/10),j/10<r?.087:.055);ctx.globalAlpha=1
  }
  path([A,[A[0],floor,0]],hair,lw,true);
  let [X,Y]=project([A[0],floor+.02,0]);ctx.save();ctx.translate(X,Y);ctx.scale(1,max(.09,sin(beta)*.54));
  const sh=ctx.createRadialGradient(0,0,0,0,0,S*.78);
  sh.addColorStop(0,'#000c');sh.addColorStop(1,'#0000');ctx.fillStyle=sh;ctx.fillRect(-S,-S,2*S,2*S);ctx.restore();
  if(two){
   const v=r*V;
   if(!id){
    if(v>.25)path([add(A,[U,0,0]),add(A,[U,-v,0]),add(A,[0,-v,0])],'#ffffff77',lw*.91,true);
    vec(A,[U,0,0],'vₓ',pale);
    if(v>.25)vec(A,[0,-v,0],'vᵧ',pale);
    if(v>.36)vec(A,[U,-v,0],'v');
   }else if(v>.18)vec(A,[0,-v,0],'v')
  }
  sphere(A,.3)
 }else if(id===1){
  const th=a*pi/180,L=min(9,4.15/sin(th)),w=L*cos(th),h=L*sin(th),start=[-w/2,floor+h,0],D=[cos(th),-sin(th),0],N=[sin(th),cos(th),0];
  let pts=[-1.3,1.3].flatMap(Z=>[[-w/2,floor,Z],[w/2,floor,Z],[-w/2,floor+h,Z]]);
  solid(pts,[[[0,1,2],76],[[3,4,5],82],[[2,1,4,5],130],[[0,2,5,3],59],[[0,1,4,3],40]],1);
  const F=k=>add(add(start,mul(D,.6+(L-1.2)*k)),mul(N,.44)),A=F(x/10);
  if(three&&z>0)dots(k=>F(k*k));box(A,1.15,.88,1.05,1.48,-th);
  let G=1.94;if(one){vec(A,[0,-G,0],'mg');vec(A,mul(N,G*cos(th)),'N');if(l>0)vec(A,mul(D,-G*l/(g*d)),'f')}
  if(two){vec(A,mul(D,G*sin(th)),'Gₓ',pale);vec(A,mul(N,-G*cos(th)),'Gᵧ',pale)}
 }else if(id===3||id===4){
  const belt=id===3,finish=models[id].calc(params)[1](total),s=belt?9/16:8.8/(finish[4]+finish[2]);
  let X=-4.5+(belt?x:q[4]+z)*s,A=[X,.06,0],V=belt?y:x;
  if(belt){
   for(let k of [-4.3,4.3])box([k,-1.6,0],.35,1.1,1.9);
   box([0,-.77,0],10.4,.66,2.1,.88);
   for(let k=0;k<19;k++){let v=-5+(k*.55+b*time*s)%10.45;path([[v,-.42,-1],[v,-.42,1]],'#fff9')}
   if(three)dots(k=>[-4.5+models[id].calc(params)[1](k*total)[0]*s,.84,0]);
  }else{
   let left=-4.5+s*q[4];box([left+s*finish[2]/2,-.78,0],s*finish[2]+1.55,.68,1.7,.8);
   if(three)path([[left,1.75,0],[X,1.75,0]],white,lw,true)
  }
  box(A,1,1,1,1.55);if(one){vec([X,.8,0],[V*.38,0,0],'v₁');vec([-3,-1.36,1.15],[(belt?b:y)*.44,0,0],belt?'u':'v₂')}
  if(two&&abs(belt?z:x-y)>1e-5){vec(A,[belt?-Math.sign(z)*1.46:-1.46,0,0],'f');if(!belt)vec([X,-.74,1],[1.46,0,0],'f′')}
 }else if(id===5){
  let u=3.8*x,A=[u,0,0];box([0,-.76,0],11,.32,2);box([-5,.2,0],.3,1.6,2);
  if(three)path([[0,-.6,0],[0,2,0]],pale,lw,true);
  path(Array.from({length:361},(_,k)=>[-4.9+(u+4.3)*k/360,.35*sin(k*pi/15),.35*cos(k*pi/15)]),white,lw*2);
  box(A,1.2,1.2,1.2,1.5);if(one)vec([u,1,0],[-x*2,0,0],'F');if(two)vec([u,1.85,0],[y*2/sqrt(b/d),0,0],'v')
 }else if(id===6){
  const th=d*pi/180,dx=total*(b-a*sin(th)),s=min(.23,8/max(1,abs(dx))),F=k=>[dx*s*(k-.5),-.4,(.5-k)*30*s],A=F(r);
  box([0,-.6,0],11,.27,30*s,.63);
  for(let k of [-1,1])box([0,-.48,k*(15*s+.38)],11,.48,.76);
  for(let j=0;j<50;j++){let v=(time*b*s+j*1.71)%10.4-5.2,w=(j*29%51/51-.5)*28*s;path([[v,-.44,w],[v+.26,-.44,w]],hair)}
  if(one)trail(F);if(three)dots(F);
  const ship=[[-.37,0,.58],[.37,0,.58],[.42,0,-.24],[0,0,-.92],[-.42,0,-.24],[0,.35,0]].map(([u,v,w])=>add(A,[u*cos(th)+w*sin(th),v,w*cos(th)-u*sin(th)]));
  solid(ship,Array.from({length:5},(_,k)=>[[k,(k+1)%5,5],130+26*k]),1);
  if(two){let V=add(A,[0,.45,0]);vec(V,[b*.53,0,0],'u');vec(V,[-a*sin(th)*.53,0,-a*cos(th)*.53],'v');if(b)vec(V,[(b-a*sin(th))*.53,0,-a*cos(th)*.53],'v合',pale)}
 }else if(id===8){
  box([0,-.59,0],11.5,.26,1.85,.9);
  if(three)path([[-.6,-.45,0],[-.6,2,0]],pale,lw,true);
  for(let k=0;k<=1;k++){
   let v=k?y:x,A=[-.6+(k?.49:-.49)+(time-1)*v*.76,0,0];
   sphere(A,.49,!!k);if(two){let [u,w]=project(A);label(k?'B':'A',u,w+.1*S)}
   if(one)vec([A[0],.83+.65*k,0],[v*.37,0,0],collisionVelocity(k,time))
  }
 }else{
  let orbit=id===9,e=orbit?b:0,rx=orbit?4.25:2.5+a*.56,rz=rx*sqrt(1-e*e),center=[-rx*e,0,0],F=k=>[rx*cos(k*tau),0,-rz*sin(k*tau)],A=orbit?[center[0]+q[4]*rx*(1-e)/(6371+a),0,-q[5]*rx*(1-e)/(6371+a)]:F(r);
  if(orbit){ctx.fillStyle='#ffffff80';for(let k=0;k<200;k++)ctx.fillRect(k*793%W,k*541%H,1.4,1.4)}
  if(one)path(Array.from({length:121},(_,j)=>F(j/120)),pale,lw*1.2);
  path([A,center],hair,lw,true);sphere(center,orbit?.77:.1,true);
  if(two)vec(A,orbit?[q[6]*.26,0,-q[7]*.26]:[-sin(r*tau)*b*.54,0,-cos(r*tau)*b*.54],'v');
  if(three)vec(A,mul(add(center,mul(A,-1)),.54),'F');
  sphere(A)
 }
}
let rotating=null;
scene.addEventListener('pointerdown',e=>{if(spatial&&e.button===0){rotating=[e.clientX,e.clientY,camera.yaw,camera.pitch];scene.setPointerCapture(e.pointerId)}});
scene.addEventListener('pointermove',e=>{
 if(!spatial)return;scene.style.cursor=rotating?'grabbing':'grab';
 if(rotating&&hypot(e.clientX-rotating[0],e.clientY-rotating[1])>3){camera.yaw=rotating[2]+(e.clientX-rotating[0])*.009;camera.pitch=clamp(rotating[3]+(e.clientY-rotating[1])*.007,.06,1.43);draw()}
});
scene.addEventListener('lostpointercapture',()=>rotating=null);
function viewMode(on){
 spatial=on;$('#spatial').innerHTML=icon('cube')+(on?'切换 2D':'切换 3D');$('#rotateTip').hidden=!on;scene.style.cursor=on?'grab':'default';
 if((m||lesson?.demo)&&page==='lab')draw()
}
$('#spatial').onclick=()=>viewMode(!spatial);
