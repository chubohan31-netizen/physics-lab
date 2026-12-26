// Procedural relief cached in a disk. A raised rim and a depressed bowl share the same light.
let lunarDisk;
function drawMoon(ctx,[u,v,,scale],R){
 if(!lunarDisk){
  const N=456,c=document.createElement('canvas');c.width=c.height=N;
  const q=c.getContext('2d'),pixels=q.createImageData(N,N),height=new Float32Array(N*N);
  let seed=31;const rand=()=>{seed=1664525*seed+1013904223>>>0;return seed/4294967296};
  for(let j=0;j<1200;j++){
   const r=1+rand()**6*(j<32?38:13),cx=rand()*N,cy=rand()*N;
   for(let y=max(0,Math.floor(cy-r*1.25));y<min(cy+r*1.25,N);y++)
    for(let x=max(0,Math.floor(cx-r*1.25));x<min(cx+r*1.25,N);x++){
     const d=hypot(x-cx,y-cy)/r;
     height[y*N+x]+=r*(.058*Math.exp(-((d-1)**2)*90)-.14*max(0,1-d*d))
    }
  }
  for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
   const i=x+y*N,j=i*4,U=x*2/N-1,V=y*2/N-1,z2=1-U*U-V*V;
   if(z2<0)continue;
   const Z=sqrt(z2),slope=(height[i+1]-height[i-1]+height[i+N]-height[i-N])*.31;
   const shade=.53*Z-.64*U-.55*V+slope;
   const rock=.92+.06*cos(x*.08+2*cos(y*.04))+.04*sin(.06*y+.07*x)+.13*(rand()-.5);
   const c=32+202*rock*max(0,shade)**.72+23*(1-Z)**6;
   pixels.data.set([c,c,c+3,255],j)
  }
  q.putImageData(pixels,0,0);lunarDisk=c
 }
 const rad=scale*R;
 ctx.save();ctx.shadowColor='#ffffff30';ctx.shadowBlur=rad*.34;
 ctx.drawImage(lunarDisk,u-rad,v-rad,rad*2,rad*2);
 ctx.beginPath();ctx.arc(u,v,rad,0,tau);ctx.lineWidth=rad*.009;ctx.strokeStyle='#ffffff50';ctx.stroke();ctx.restore()
}

// The illustrated problems use normalized lengths and time. Event markers refer to their own clip.
function integratePath(dx,dy,finish){
 let x=0,y=0,time=0;
 const dt=1/1600,values=[[x,y]];
 while(!finish(x,y,time)&&time<15){
  const vx=dx(x,y),vy=dy(x,y),mx=x+vx*dt*.5,my=y+vy*dt*.5;
  x+=dt*dx(mx,my);y+=dt*dy(mx,my);
  time+=dt;values.push([x,y])
 }
 const sample=r=>{
  const at=clamp(r)*(values.length-1),j=Math.floor(at),v=values[j],w=values[min(values.length-1,j+1)];
  return v.map((k,n)=>k+(w[n]-k)*(at-j))
 };
 return {time,sample}
}
// Pendulum released horizontally. The track starts at D with v² = 5gR.
const swingPath=integratePath((a,w)=>w,a=>cos(a),a=>a>=pi/2);
const arcPath=integratePath(a=>sqrt(3+2*cos(a)),()=>0,a=>a>=pi);
// One compatible x-t and v-t curve: m = f = t₀ = 1, F = 1.6. dx/dt = v.
const enginePath=integratePath((x,v)=>v,(x,v)=>v<.6?.6:.96/v-1,(x,v,t)=>t>=5);
function moonState(r){
 const b=2*pi*r/(1-1/sqrt(8)),a=b/sqrt(8)+pi;
 return {a,b,distance:sqrt(5-4*cos(b-a))}
}
function launchCase(j){
 const u=[.28,3**(-.25),1.6][j],time=sqrt(2*(sqrt(u**4+1)-u*u));
 return {u,time,speed:hypot(u,time)}
}
function flightState(r){
 const R=1.18,L=2.32,u=sqrt(1.25*R),D=-2.65,A=2.25;
 const flight=sqrt(2*(sqrt(u**4+L*L)-u*u)),arc=sqrt(R)*arcPath.time;
 // Choose the initial free travel lengths so that both endpoints can be inspected together.
 const drift=(A-D-2+2*u*(arc-flight))/(3*u),free=flight+drift;
 const loosen=flight*.52/.48-drift,time=r*(loosen+free)-loosen;
 const delta=loosen*u*2/pi;
 const left=D+2*u*(free-arc),right=A-u*drift;
 const s=time<0?-delta*cos((1+time/loosen)*pi/2):u*time;
 const tf=max(0,time-drift),ta=clamp((time-free+arc)/arc);
 const angle=ta>=1?pi:arcPath.sample(ta)[0];
 return {R,L,u,A,D,left,right,flight,tf,angle,ta,loose:time>=0,
  X:right+s,Y:max(D,left-2*s)}
}
function drawDemo(id,r,p){
 const {ctx,W,H,S,ratio,top,bottom,project,add,mul,path,line2,vec,box,sphere,white,pale,hair,lw,flat,preview}=p;
 const pt=(x,y,z=0)=>[x,y,z],sample=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n));
 const curve=(fn,color=white,width=1,dashed=false,n=100)=>path(sample(n,fn),color,width*lw,dashed);
 const line=(A,B,color=white,w=1,dash=false)=>path([A,B],color,w*lw,dash);
 function text(str,A,dx=0,dy=0,style='math',opacity=1){
  if(preview)return;
  let [x,y]=project(A);
  const size=clamp(S*(style==='small'?.3:.37),ratio*(style==='small'?10:12),ratio*(style==='small'?17:23));
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=(style==='math'?'italic ':'500 ')+size+'px '+(style==='math'?'Georgia,"Times New Roman",serif':'Arial,"Microsoft YaHei",sans-serif');
  const w=ctx.measureText(str).width;
  x=clamp(x+dx*S,6*ratio+w/2,W-6*ratio-w/2);y=clamp(y-dy*S,top+.6*size,bottom-.65*size);
  ctx.shadowColor='#000';ctx.shadowBlur=size*.38;ctx.lineWidth=size*.27;ctx.strokeStyle='#18181bd9';ctx.globalAlpha=opacity;
  ctx.strokeText(str,x,y);ctx.fillStyle=style==='small'?'#d2d2d7':white;ctx.fillText(str,x,y);ctx.restore()
 }
 function coil(A,B,radius,loops){
  const u=B[0]-A[0],v=B[1]-A[1],L=hypot(u,v)||1;
  const P=k=>{
   const a=k*loops*tau,h=radius*min(1,k*loops*2,(1-k)*loops*2);
   return pt(A[0]+k*u-v/L*h*cos(a),A[1]+k*v+u/L*h*cos(a),A[2]+h*sin(a))
  };
  curve(P,'#141416',3.7,false,loops*14);
  curve(P,'#dfdfe3',1.8,false,loops*14)
 }
 function ruler(A,B,title){
  const horiz=abs(B[0]-A[0])>abs(B[1]-A[1]),cap=horiz?pt(0,.095):pt(.095,0);
  line(A,B,pale,.9,true);
  for(const a of [A,B])line(add(a,cap),add(a,mul(cap,-1)),pale);
  text(title,mul(add(A,B),.5),horiz?0:-.34,horiz?.34:0)
 }
 function hub(A,rad){
  const circle=(fraction,z)=>curve(k=>add(A,pt(rad*fraction*cos(k*tau),rad*fraction*sin(k*tau),z)),fraction===1?white:pale,1.4,false,48);
  circle(1,-.05);circle(1,.05);circle(.75,.05);sphere(A,.075,true)
 }
 function arrow(A,V,name,color=white){
  vec(A,V,'',color);
  const [x,y]=project(A),P=add(A,V),[X,Y]=project(P);
  if(name&&hypot(x-X,y-Y)>4*ratio)text(name,P,.22*Math.sign(X-x),Y>y?.23:.29)
 }
 // Graphs use fixed screen coordinates. Orbiting the camera never changes their apparent slopes.
 function chart(X,Y,w,h,fn,axis,end,labels,t0){
  const point=k=>[X+k*w,Y-fn(k)*h];
  const size=clamp(min(h*.16,w*.116),ratio*11,ratio*22);
  function tag(s,x,y,align='center'){
   if(preview)return;
   ctx.save();ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle='#eee';
   ctx.font='italic '+size+'px Georgia,serif';ctx.shadowColor='#101012';ctx.shadowBlur=4*ratio;
   ctx.fillText(s,x,y);ctx.restore()
  }
  const thick=max(ratio*.89,size*.062);
  function axisLine(x,y,dx,dy){
   line2([[x,y],[x+dx,y+dy]],'#ffffffb8',thick);
   const d=size*.34,tip=[x+dx,y+dy];
   line2(dx?[tip,[tip[0]-d,tip[1]-d*.4],[tip[0]-d,tip[1]+d*.4]]:[tip,[tip[0]-d*.4,tip[1]+d],[tip[0]+d*.4,tip[1]+d]],null,0,'#ddd')
  }
  axisLine(X,Y,w+size*.84,0);axisLine(X,Y,0,-h-size*.91);
  tag(axis,X+.68*size,Y-h-size*.74);tag('t',X+w+size*.57,Y+size*.71);
  for(const [u,v,s] of labels){
   const y=Y-h*v,x=X+w*u;
   line2([[X,y],[x,y],[x,Y]],'#ffffff51',thick,null,[3*thick,4*thick]);
   tag(s,X-size*.38,y,'right')
  }
  tag('t₀',X+w*t0,Y+.87*size);
  const cur=point(end),past=sample(110,u=>point(u*end));
  const shade=ctx.createLinearGradient(X,Y-h,X,Y);
  shade.addColorStop(0,'#ffffff20');shade.addColorStop(1,'#ffffff00');
  line2([...past,[cur[0],Y],[X,Y]],null,0,shade);
  line2(sample(145,point),'#ffffff56',thick*1.34);
  line2(past,white,thick*1.92);
  line2([[cur[0],Y],cur],'#fffa',thick,null,[3*thick,3*thick]);
  ctx.save();ctx.shadowColor='white';ctx.shadowBlur=8*ratio;
  ctx.beginPath();ctx.arc(...cur,size*.24,0,tau);ctx.fillStyle=white;ctx.fill();ctx.restore()
 }

 switch(id){
 case 3:{
  const k=clamp((r-.2)/.34),angle=k*1.21,before=r<.2;
  // kx = 4mg, M = 3m. Equilibrium moves up by x/4 when the string is cut.
  const x=.97,rise=x*(1-cos(angle))/4,fall=3*x*angle*angle/8;
  const A=pt(-3.25,.02+rise),B=pt(-3.25,-1.19-fall);
  box(pt(-3.25,2.43),2.32,.16,.92,.98);
  coil(pt(-3.25,2.36),A,.155,11);
  if(before)line(A,B,white,1.6);
  else{
   line(A,add(A,pt(.07*sin(k*pi),-.39)),pale,1.3);
   line(B,add(B,pt(-.12,.39)),pale,1.3);
   const slit=pt(-3.25,-.58);
   if(k<.4)for(let j=0;j<6;j++){
    let unit=pt(cos(j*pi/3),sin(j*pi/3));line(add(slit,mul(unit,.09+k*.4)),add(slit,mul(unit,.27+k*.2)),white,1.4)
   }
   arrow(add(A,pt(-.42,.08)),pt(0,1.16*cos(angle)),'a')
  }
  ruler(pt(-4.48,.02),pt(-4.48,x+.02),'x');
  sphere(A,.282);sphere(B,.208,true);text('甲',A,.59,0,'name');text('乙',B,.57,0,'name');
  const h=clamp((r-.54)/.46),s=h*h*(3-2*h),tip=2.08+s*2*x;
  box(pt(-.6,.04),.18,2.44,.9,.9);box(pt(tip,.04),.13,1.89,.63,1.2);
  for(const v of [-.45,.53])coil(pt(-.5,v),pt(tip-.06,v),.16,11);
  line(pt(2.08,-1.54),pt(2.08,1.59),hair,1,true);
  if(s>.05){arrow(pt(tip+.08,.04),pt(1.34*s,0),'F');ruler(pt(2.08,1.45),pt(tip,1.45),h>=.995?'2x':'Δx')}
  text('图 1',pt(-3.25,-2.53),0,0,'small');text('图 2',pt(1.85,-2.53),0,0,'small');
  break
 }
 case 5:{
  ctx.fillStyle='#ffffff62';for(let j=0;j<145;j++)ctx.fillRect((j*743.98)%W,(j*517.8)%H,ratio,ratio);
  const {a,b}=moonState(r),R=1.43,O=pt(0,0),P=(u,d)=>add(O,pt(d*cos(u),flat?d*sin(u):0,flat?0:-d*sin(u)));
  const A=P(a,2*R),B=P(b,R);
  curve(k=>P(k*tau,2*R),'#ffffff88',1.18);
  curve(k=>P(k*tau,R),'#ffffff70',1,true);
  drawMoon(ctx,project(O),R);
  // A dashed chord is a distance construction, including when it passes through the Moon.
  line(A,B,'#ffffffdb',1.45,true);
  for(const [u,d] of [[a,2*R],[b,R]])curve(k=>P(u-.47*(1-k),d),'#fffb',1.8);
  text('x',mul(add(A,B),.5),0,.33);
  for(const [a,str] of [[A,'甲'],[B,'乙']]){
   const dx=.49*Math.sign(project(a)[0]-project(O)[0]);
   box(a,.62,.136,.12,1.21);
   for(const s of [-1,1]){
    box(add(a,pt(.25*s,0)),.24,.26,.065,.84);
    for(const x of [.17,.25,.33])line(add(a,pt(x*s,-.12,.04)),add(a,pt(x*s,.12,.04)),pale,.52)
   }
   sphere(a,.141);text(str,a,dx,project(a)[1]>project(O)[1]?-.31:.36,'name')
  }
  const h=bottom-top,narrow=W<h*1.13;
  chart(W*(narrow?.205:.651),top+h*(narrow?.923:.73),W*(narrow?.62:.263),h*(narrow?.22:.46),k=>moonState(k).distance/3,'x',r,[[.5,1/3,'R'],[1,1,'3R']],.5);
  break
 }
 case 6:{
  // Two independent configurations. The rod direction is (4/5,3/5).
  const U=pt(.8,.6),N=pt(-.6,.8);
  for(const k of [0,1]){
   const L=3.4,A=pt(k?1.54:-4.18,-1.17),along=d=>add(A,mul(U,d)),O=add(along(.8*L),mul(N,.6*L));
   const B=along((k?.35:.8)*L),w=clamp((r-(k?.52:.06))/.33);
   const rod=along(1.38);
   box(rod,5.8,.13,.2,1.05,Math.atan2(.6,.8));
   line(along(-1.52),add(along(-1.52),pt(1.87,0)),pale);
   text('37°',along(-1.52),1.55,.24);
   box(add(O,pt(0,.31)),1.32,.12,.68);
   line(O,add(O,pt(0,.31)));hub(O,.16);line(A,O,white,1.5);line(B,O,white,1.5);
   sphere(A,.22);sphere(B,.22,true);
   text('甲',A,-.45,.17,'name');text('乙',B,.48,-.28,'name');
   const u=Math.atan2(A[1]-O[1],A[0]-O[0]),v=Math.atan2(B[1]-O[1],B[0]-O[0]);
   curve(t=>add(O,pt(.64*cos(u+t*(v-u)),.64*sin(u+t*(v-u)))),pale,1);
   text(k?'16°':'53°',O,k?.17:.18,-.89);
   if(w>.01){
    if(!k){
     const corner=add(B,mul(N,.35));
     path([corner,add(corner,mul(U,.35)),add(B,mul(U,.35))],white,lw*1.3);
     arrow(add(B,pt(.15,-.44)),mul(U,-1.37*w),'v');
     text('v甲 = 0',A,-.9,.74,'small')
    }else{
     for(const [ball,v,s] of [[A,-.95,'v甲'],[B,1.26667,'v乙']]){
      const end=add(ball,mul(U,v*w)),d=add(O,mul(ball,-1)),unit=mul(d,1/hypot(...d));
      const pro=mul(unit,(unit[0]*.8+unit[1]*.6)*v*w);
      arrow(ball,mul(U,v*w),'');arrow(ball,pro,'',pale);line(end,add(ball,pro),pale,1,true);
      text(s,end,v<0?-.48:.36,v<0?.01:.22,'small')
     }
    }
   }
  }
  break
 }
 case 7:{
  const point=(u,t)=>pt(-4.8+4.8*u,1.56*sin(tau*(t-u)+.75*pi));
  const M=point(0,r);
  line(pt(-4.8,-1.97),pt(-4.8,2.1),pale);
  arrow(pt(-5.03,0),pt(10.4,0),'x',pale);
  text('y / cm',pt(-4.8,2.33));text('2',pt(-4.8,1.56),-.33);text('−2',pt(-4.8,-1.56),-.37);
  for(const y of [-1.56,1.56])line(pt(-4.8,y),pt(4.8,y),hair,1,true);
  for(const u of [.5,1,1.5,2]){const X=-4.8+u*4.8;line(pt(X,-.08),pt(X,.08),pale);text(u+'',pt(X,0),0,-.33,'small')}
  curve(k=>point(k*2,0),'#ffffff4d',1.22,true);
  curve(k=>point(k*2,.75),'#ffffff75',1.3,true);
  curve(k=>point(k*2,r),white,2.05);
  for(let j=1;j<=32;j++)sphere(point(j/16,r),.078,j%4!==0);
  arrow(pt(-1.65,2.28),pt(3.15,0),'',pale);
  if(abs(cos(tau*r+.75*pi))>.22)arrow(add(M,pt(.33,0)),pt(0,.75*cos(tau*r+.75*pi),0),'');
  sphere(M,.19);text('M',M,-.66,M[1]>.68?-.37:.37);
  break
 }
 case 8:{
  const [x,v]=enginePath.sample(r),[xmax]=enginePath.sample(1);
  const center=-4.34+8.45*x/xmax;
  const h=bottom-top,ch=h*.32,base=top+.426*h;
  box(pt(0,-1.97),11.6,.18,1.08,.7);
  for(let j of [-.35,.35])line(pt(-5.8,-1.85,j),pt(5.8,-1.85,j),pale,1.8);
  const near=project(pt(center,0,1))[2]>=project(pt(center,0,-1))[2]?1:-1;
  for(const k of [-near,near]){
   if(k===near){
    box(pt(center,-1.36),2.04,.48,.86,1.28);
    box(pt(center-.17,-.94),1.56,.46,.8,1.16);
    box(pt(center-.17,-.691),1.6,.06,.9,.93);
    for(const j of [near]){
     for(let a=0;a<4;a++)box(pt(center-.725+a*.352,-.944,j*.414),.286,.256,.03,.29);
     box(pt(center,-1.47,j*.447),2.01,.052,.024,1.75)
    }
    box(pt(center+.64,-1.03),.148,.26,.76,.71);
    for(const j of [-1,1])sphere(pt(center+1.03,-1.25,.277*j),.06)
   }
   for(const j of [-.66,.66]){
    const P=pt(center+j,-1.664,k*.42);
    const rim=sample(36,u=>project(add(P,pt(.201*cos(u*tau),.201*sin(u*tau)))));
    line2(rim,pale,lw,'#232326');
    line(P,add(P,pt(.152*cos(x*10),-.152*sin(x*10))),pale,.94);
    sphere(P,.064)
   }
  }
  const z=pt(center,-1.37,.51*near);
  arrow(add(z,pt(1.04,0)),pt(min(1.6,.96/max(.01,v))*.72,0),'F');
  arrow(add(z,pt(-1.04,0)),pt(-.72,0),'f',pale);
  chart(W*.13,base,W*.286,ch,j=>enginePath.sample(j)[0]/xmax,'x',r,[[.2,.3/xmax,'x₀']],.2);
  chart(W*.596,base,W*.286,ch,j=>enginePath.sample(j)[1]/.96,'v',r,[[.2,.6/.96,''],[1,1,'k']],.2);
  break
 }
 case 12:{
  const s=clamp(r/.45),a=s===1?pi/2:swingPath.sample(s)[0],b=clamp((r-.5)/.5)**2;
  const O=pt(-1.67,2.07),pos=k=>add(O,pt(-2.78*cos(k),-2.78*sin(k)));
  const ball=pos(a);
  box(add(O,pt(0,.26)),1.77,.13,.77);
  line(O,add(O,pt(0,.3)));hub(O,.11);text('O',O,.4,0);
  curve(k=>pos(k*pi/2),hair,1.3,true);curve(k=>pos(k*a),pale,1.4);
  line(O,ball,white,1.6);line(O,pt(O[0],-1.59),pale,1.35);
  sphere(ball,.22);text('m',ball,-.46,.12);
  box(pt(O[0],-1.63),.66,.66,.69,1.37);
  box(pt(O[0],-2.08),1.39,.23,1.12,.81);
  box(pt(O[0],-2.26),2.41,.13,1.41,1.04);
  text('7m/2',pt(O[0]+1.15,-1.6));text('F₀',pt(O[0]-1.12,-2.03));
  if(s>.68)arrow(add(ball,pt(.28,0)),pt(0,.95),'T');
  const gateO=pt(2.54,1.86),C=pt(2.19,-1.97+1.67*b),block=pt(2.89,1.15-1.67*b);
  box(add(gateO,pt(0,.47)),1.55,.13,.77);hub(gateO,.35);
  line(C,pt(C[0],1.86),white,1.35);line(block,pt(block[0],1.86),white,1.35);
  box(block,.55,.57,.63,1.19);
  const gate=pt(1.37,-.3);
  box(gate,.55,.25,.42,1.43);
  line(gate,pt(2.22,-.3),b>.88?white:pale,1.6,true);
  text('光电门',gate,-.19,.48,'small');
  ruler(pt(.86,-1.97),pt(.86,-.3),'h');
  sphere(C,.19);text('m',C,-.44,-.22);text('7m/2',block,1.05,0);
  if(b>.025){arrow(add(block,pt(.73,-.27)),pt(0,-sqrt(b)),'');arrow(add(C,pt(-.44,.19)),pt(0,sqrt(b)),'')}
  text('图 1',pt(-2.86,-2.7),0,0,'small');text('图 2',pt(2.36,-2.7),0,0,'small');
  break
 }
 case 14:{
  if(!preview&&lesson?.compare){
   // Three launches in units of r and √(gr). Each clip stops at first contact with BC.
   const radius=2.18,A=pt(-1.09,1.09),B=pt(-1.09,-1.09),C=pt(1.09,1.09);
   const h=bottom-top,narrow=W<h*1.13,fs=clamp(W*.028,11*ratio,20*ratio);
   const left=W*(narrow?.26:.617),right=W*(narrow?.86:.932);
   const start=top+h*(narrow?.65:.246),step=h*(narrow?.09:.193);
   const caption=(str,x,y,weight=400)=>{
    ctx.save();ctx.fillStyle='#eee';ctx.textBaseline='middle';ctx.textAlign='left';
    ctx.font=weight+' '+fs+'px Arial,"Microsoft YaHei",sans-serif';ctx.fillText(str,x,y);ctx.restore()
   };
   caption('落点速度大小',left-fs*1.85,start,550);
   line(A,B,hair,1,true);line(A,C,hair,1,true);
   const arc=k=>add(A,pt(radius*sin(k*pi/2),-radius*cos(k*pi/2)));
   curve(arc,pale,2.65);
   text('A',A,-.22,.25);text('B',B,-.21,-.22);text('C',C,.21,.21);
   for(let j=0;j<3;j++){
    const {u,time,speed}=launchCase(j),at=min(time,r*1.46);
    const ball=t=>add(A,pt(radius*u*t,-radius*.5*t*t));
    const color=['#b1b2b8','#fff','#b1b2b8'][j],P=ball(at);
    const label=['①','②','③'][j];
    curve(k=>ball(k*time),hair,1,true);curve(k=>ball(k*at),color,j===1?2.2:1.25);
    sphere(P,.078,j===0);
    text(label,ball(time),.22+(j===2?.08:0),j===2?-.1:-.24,'name');
    const y=start+(j+1)*step;
    caption(label,left-1.85*fs,y);
    line2([[left,y],[right,y]],'#ffffff20',fs*.39);
    if(at>=time){
     const L=(right-left)*speed/1.85;
     line2([[left,y],[left+L,y]],color,fs*.39)
    }
   }
   break
  }


  const {R,L,u,D,A,left,right,flight,tf,angle,ta,loose,X,Y}=flightState(r);
  const arc=a=>pt(D-R*sin(a),.15+R*(1-cos(a))),flightPoint=t=>pt(A+u*t,.17-.5*t*t);
  const landing=flightPoint(flight);
  const rail=fn=>{
   for(const z of [-.28,.28])curve(k=>add(fn(k),pt(0,0,z)),'#bcbcc4',2.25);
   for(let j=0;j<=15;j++){const P=fn(j/15);line(add(P,pt(0,0,-.28)),add(P,pt(0,0,.28)),'#ffffff70',1.22)}
  };
  rail(k=>add(arc(pi*1.11*k),pt(-.15*sin(pi*1.11*k),-.15*cos(pi*1.11*k))));rail(k=>pt(A+(L+.17)*sin(k*pi/2),.17-(L+.17)*cos(k*pi/2)));
  box(pt((D+A)/2,-.1),A-D,.2,.64,.83);
  line(pt(D,0),pt(D,2*R+.15),pale,1,true);
  line(flightPoint(0),pt(A,-L),pale,1,true);line(flightPoint(0),pt(A+L+.17,.17),hair,1,true);
  text('r',pt(A,-L/2),-.3,0);
  for(const [n,P,dx,dy] of [['D',arc(0),0,-.5],['E',arc(pi),.53,.36],['A',flightPoint(0),.02,.42],['B',pt(A,-L),-.37,0],['C',pt(A+L+.17,.17),.35,.1]])text(n,P,dx,dy);
  const first=tf>0?flightPoint(tf):pt(X,.17),second=ta>0?arc(angle):pt(Y,.15);
  coil(pt((loose?left:Y)+.17,.16),pt((loose?right:X)-.2,.16),.104,10);
  curve(k=>flightPoint(k*flight),pale,1.18,true);
  if(tf>0){
   curve(k=>flightPoint(k*tf),white,2);
   line(flightPoint(0),landing,pale,1.1,true);
   text('M',landing,.44,-.36)
  }
  if(ta>0)curve(k=>arc(k*angle),white,1.55);
  sphere(first,.17);
  sphere(second,.15,true);
  text('甲',first,tf>0?-.37:0,-.57,'name');text('乙',second,ta>.56?-.56:0,ta>.56?.36:.59,'name');
  break
 }
 }
}
