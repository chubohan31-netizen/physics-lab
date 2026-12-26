// Canvas scene in logical pixels, with the background and surface grain cached.
const backdrop=new WeakMap(),tau=pi*2;
function fit(c){
 const rect=c.getBoundingClientRect(),dpr=min(2,window.devicePixelRatio||1.25);
 const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 return [rect.width,rect.height]
}
let grain;
function texture(ctx){
 if(!grain){
  grain=document.createElement('canvas');grain.width=grain.height=256;
  let c=grain.getContext('2d'),im=c.createImageData(256,256),s=327;
  for(let k=0;k<im.data.length;k+=4){
   s=(1664525*s+1013904223)>>>0;
   im.data[k]=im.data[k+1]=im.data[k+2]=s>>>24;im.data[k+3]=255
  }c.putImageData(im,0,0)
 }
 return ctx.createPattern(grain,'repeat')
}
function paint(c,i,p,t,T,q,o,mini=false){
 const ctx=c.getContext('2d'),w=c.width,h=c.height;
 if(!w||!h)return;
 const W=mini?780:max(540,c.clientWidth),H=W*h/w,unit=w/W;
 const B=H-(mini?55:max(min(103,H*.24),84*W/c.clientWidth,H*.22)),top=mini?56:max(min(72,H*.19),55*W/c.clientWidth,H*.158);
 const Y=(top+B)/2,R=clamp(min(W/41,(B-top)/14),12,26);
 let C=ctx;
 ctx.setTransform(unit,0,0,unit,0,0);
 function fillstyle(grad,colors){colors.forEach((a,n)=>grad.addColorStop(n/(colors.length-1),a));return grad}
 function lin(x,y,X,Y,...colors){return fillstyle(C.createLinearGradient(x,y,X,Y),colors)}
 function radial(x,y,r,...colors){return fillstyle(C.createRadialGradient(x,y,0,x,y,r),colors)}
 function rect(x,y,w,h,color){C.fillStyle=color;C.fillRect(x,y,w,h)}
 function ellipse(x,y,a,b,color,stroke,line=1){
  C.beginPath();C.ellipse(x,y,a,b,0,0,tau);if(color){C.fillStyle=color;C.fill()}if(stroke){C.strokeStyle=stroke;C.lineWidth=line;C.stroke()}
 }
 function dot(x,y,r,color){ellipse(x,y,r,r,color)}
 function path(pts,color='#ffffffaa',width=1,dash=[],fill){
  C.beginPath();pts.forEach(([x,y],j)=>j?C.lineTo(x,y):C.moveTo(x,y));
  if(fill){C.closePath();C.fillStyle=fill;C.fill()}
  if(color){C.lineWidth=width;C.strokeStyle=color;C.setLineDash(dash);C.stroke();C.setLineDash([])}
 }
 function line(x,y,X,Z,...a){path([[x,y],[X,Z]],...a)}
 function txt(s,x,y,size=16,align='center',color='#f7f7f7',italic=false){
  if(mini)return;
  C.save();C.font=(italic?'italic ':'')+(size*(W>950?1.12:W<610?1.14:1))+'px '+(italic?'Georgia,serif':'Arial,"Microsoft YaHei",sans-serif');C.textAlign=align;C.textBaseline='middle';C.fillStyle=color;
  C.shadowColor='#000';C.shadowBlur=5;drawStudyLabel(C,s,x,y);C.restore()
 }
 function arrow(x,y,u,v,s='',color='#fff',side=1,dash=false){
  let l=hypot(u,v);if(l<2)return;
  let a=Math.atan2(v,u),X=x+u,Z=y+v,L=min(10,l*.45);
  line(x,y,X-L*.5*cos(a),Z-L*.5*sin(a),color,dash?1.35:1.8,dash?[5,4]:[]);
  path([[X,Z],[X-L*cos(a-.41),Z-L*sin(a-.41)],[X-L*cos(a+.41),Z-L*sin(a+.41)]],null,0,[],color);
  if(s)txt(s,clamp(X+12*cos(a)-side*11*sin(a),16,W-16),clamp(Z+12*sin(a)+side*11*cos(a),top-12,B+12),20,'center',color,true)
 }
 const dim='#ffffff73',gray='#cdced1';
 function ball(x,y,r=R,opacity=1,dark=false){
  C.save();C.globalAlpha=opacity;
  if(opacity===1&&!dark)dot(x,y,2.6*r,radial(x,y,2.6*r,'#ffffff40','#ffffff10','#ffffff00'));
  dot(x,y,r,radial(x-.34*r,y-.47*r,r*1.58,...(dark?['#aaa','#666','#272728','#0d0d0e','#555']:['#fff','#fcfcfc','#e7e7e7','#9f9fa2','#4a4b4d'])));
  ellipse(x,y,r,r,null,'#ffffff5e',.8);C.restore()
 }
 function shadow(x,y,r){C.save();C.translate(x,y);C.scale(1,.19);dot(0,0,r,radial(0,0,r,'#000d','#0000'));C.restore()}
 function surface(pts,style,alpha=.085){
  C.save();path(pts,null,0,[],style);C.clip();C.globalAlpha=alpha;rect(0,0,W,H,texture(C));C.restore()
 }
 function block(x,y,width,height,angle=0,white=true){
  C.save();C.translate(x,y);C.rotate(angle);
  C.fillStyle=lin(0,-height/2,0,height/2,...(white?['#fff','#d8d8da','#98989a']:['#999','#49494a','#222']));
  C.beginPath();C.roundRect(-width/2,-height/2,width,height,4);C.fill();C.strokeStyle='#ffffff8c';C.lineWidth=1;C.stroke();
  rect(-width/2+4,-height/2+1,width-8,2,'#ffffff4c');C.restore()
 }
 function scaleLine(x,X,v,label){
  line(x,v,X,v,dim,1,[4,5]);
  for(let n=0;n<=10;n++){
   let j=x+(X-x)*n/10,tick=n%5===0?7:3;
   line(j,v-tick,j,v+tick,'#ffffffa0')
  }
  txt(label,(x+X)/2,v-21,15)
 }
 function ruler(x,y,z,label){
  line(x,y,x,z,'#ffffff85',1,[4,5]);
  for(let a of [y,z])line(x-5,a,x+5,a,'#fff9');
  if(z-y>33)txt(label,x-11,(y+z)/2,15,'right','#eee')
 }
 function marks(f,n=10){for(let j=0;j<=n;j++){let [x,y]=f(j/n);dot(x,y,3.2,'#e5e5e5')}}
 function trace(f){
  const arr=Array.from({length:121},(_,j)=>f(j/120));
  path(arr,'#ffffff93',1.55,[5,6]);
  path([...arr.slice(0,Math.floor(120*t/T)+1),f(t/T)],'#ffffffe0',1.9)
 }
 const key=[w,h,W,H,i].join(',');
 let bg=backdrop.get(c);
 if(bg?.key!==key){
  const layer=document.createElement('canvas');layer.width=w;layer.height=h;C=layer.getContext('2d');C.scale(unit,unit);
  rect(0,0,W,H,lin(0,0,0,H,'#0d0d0f','#141416','#252527'));
  C.save();C.translate(W*.55,B);C.scale(1,.63);dot(0,0,W*.74,radial(0,0,W*.74,'#ffffff28','#ffffff09','#ffffff00'));C.restore();
  const floor=![6,7,9].includes(i),horizon=([4,5,8].includes(i)?Y+42:B)-39;
  for(let v=20;v<(floor?horizon:H);v+=28)for(let u=18;u<W;u+=28)dot(u,v,.85,'#ffffff22');
  if(floor){
   rect(0,horizon,W,H-horizon,lin(0,horizon,0,H,'#21212300','#39393b','#28282a','#151517','#101012'));
   const pen=lin(0,horizon,0,H,'#ffffff00','#ffffff2a','#ffffff13');
   for(let k=-35;k<=35;k++)line(W/2+k*10,horizon,W/2+k*135,H,pen,.85);
   for(let n=0;n<14;n++){let y=horizon+(H-horizon)*((n+1)/14)**2.65;line(0,y,W,y,pen,.8)}
  }
  C.globalAlpha=.017;rect(0,0,W,H,texture(C));C=ctx;bg={key,layer};backdrop.set(c,bg)
 }
 ctx.drawImage(bg.layer,0,0,W,H);
 let [a,b,d]=p,r=t/T,[x,y,z,l]=q,anchor;
 if(i===0){
  const X=a*T,S=min(W*.68/max(21,X),(B-top-R)/max(10,b)),x0=W*.17,y0=B-R-b*S,stop=x0+X*S;
  let f=j=>[x0+X*j*S,y0+b*S*j*j],[u,v]=f(r);
  let edge=x0-1,front=edge-24,level=y0+R;
  shadow(edge*.5,B+5,W*.23);
  surface([[-1,level+10],[front,level+10],[front,B+10],[-1,B+10]],lin(0,level,front*.55,B,'#69696c','#454548','#272729'),.115);
  surface([[front,level+10],[edge,level],[edge,B],[front,B+10]],lin(front,level,edge,B,'#414144','#202023','#121214'),.11);
  surface([[-1,level-7],[edge-10,level-7],[edge,level],[front,level+10],[-1,level+10]],lin(0,level-7,0,level+10,'#8c8c90','#ccc','#929295'),.115);
  path([[-1,level+10],[front,level+10],[edge,level]],'#ffffff90',1);
  line(front,level+10,front,B+10,'#fff3');
  ruler(edge-(W<720?15:27),y0,B-R,(W<720?'':'h = ')+b+' m');
  if(o[0]){
   shadow(stop,B+1,46);ellipse(stop,B,20,4,'#fff2','#fff9');ellipse(stop,B,8,1.8,'#ffffffb0');
   trace(f)
  }
  if(o[2]){
   for(let n=0;n<=10;n++){
    const j=n/10,[xx,yy]=f(j);
    if(j<r-.035)ball(xx,yy,R*.69,.20+j*.62);
    else if(j>r+.035)dot(xx,yy,3,'#ddd')
   }
  }
  if(o[1]){
   const scale=min(W*.158/a,.31*(B-top)/max(z,.1),(W-u-30)/a);
   const U=a*scale,V=z*scale,dy=min(0,B-v-V+5);C.save();if(dy<0){line(u,v,u,v+dy,'#ffffff66',1,[3,3]);C.translate(0,dy);dot(u,v,3,'white')}
   if(V>3)path([[u+U,v],[u+U,v+V],[u,v+V]],'#ffffff78',1.2,[4,5]);
   arrow(u,v,U,0,'vₓ',gray,-1);
   if(V>3){arrow(u,v,0,V,'vᵧ',gray,1);arrow(u,v,U,V,'v','#fff',-1)}C.restore()
  }
  shadow(u,B,R*2.8);ball(u,v);anchor=[u,v];
 }else if(i===1){
  const A=a*pi/180,w=R*3,h=R*2,margin=R*1.75;
  const full=min(.79*W/cos(A),(B-top-14)/sin(A)),L=full-2*margin;
  const X=(W-full*cos(A))/2,Z=B-full*sin(A),end=X+full*cos(A);
  const f=j=>[X+(margin+j*L)*cos(A)+sin(A)*h/2,Z+(margin+j*L)*sin(A)-cos(A)*h/2],[u,v]=f(x/10);
  surface([[X,Z],[end,B],[X,B]],lin(X,Z,X,B,'#777','#28282a'),.1);
  line(X,Z,end,B,'#eee',2);
  txt(a+'°',end-max(60,26/Math.tan(A)),B-13);
  if(o[2]&&z>0)marks(j=>f(j*j));
  block(u,v,w,h,A,false);
  let k=min(109,(B-top)*.42,B-v+10)*(.78+.22*d/5);
  if(o[1]){arrow(u,v,k*sin(A)*cos(A),k*sin(A)**2,'Gₓ',gray,1,true);arrow(u,v,-k*sin(A)*cos(A),k*cos(A)**2,'Gᵧ',gray,1,true)}
  if(o[0]){arrow(u,v,0,k,'mg');arrow(u,v,k*sin(A)*cos(A),-k*cos(A)**2,'N');if(l>1e-8){let len=k*l/(g*d);arrow(u,v,-len*cos(A),-len*sin(A),'');txt('f',u-(max(w*.55,len)+12)*cos(A),v-(max(w*.55,len)+12)*sin(A),20,'center','#fff',true)}}
 }else if(i===2){
  let h=(B-top-2*R)*min(1,a/10),u=W*.5,y0=B-R-h,v=y0+h*r*r;
  ruler(u-86,y0,B-R,a+' m');shadow(u,B,60);
  if(o[0])line(u,y0,u,B,dim,1,[4,4]);
  if(o[2])marks(j=>[u,y0+h*j*j]);
  if(o[1])arrow(u+R+12,v,0,min(B-v+18,y*6),'v');
  ball(u,v);anchor=[u,v]
 }else if(i===3||i===4){
  let U=W*.11,V=Y+min(35,(B-top)*.12),Hb=R*2.3,u;
  if(i===3){
   let S=W*.78/16;u=U+S*x;scaleLine(U,W-U,top+28,'16 m');
   for(let X of [W*.13,W*.87]){block(X,(V+44+B)/2,17,max(2,B-V-44),0,false);shadow(X,B,42)}block(W/2,V+22,W*.88,44,0,false);
   for(let j=0;j<9;j++){
    let a=t*b*S/16,X=W*.09+j*W*.82/8;
    ball(X,V+22,17,1,true);line(X-12*cos(a),V+22-12*sin(a),X+12*cos(a),V+22+12*sin(a),gray,2)
   }
   for(let j=0;j<W*.88-2;j+=19){let k=(j+b*t*S)%(W*.88);line(W*.06+k,V,W*.06+k+2,V-4,'white',2)}
   if(o[2])marks(j=>[U+S*models[i].calc(p)[1](j*T)[0],V-Hb-8]);
   if(o[0]){arrow(u,V-Hb-28,14*y,0,'v');arrow(W*.26,V+72,14*b,0,'u')}
   
  }else{
   let end=models[i].calc(p)[1](T),S=W*.74/(end[4]+end[2]),left=U+q[4]*S;u=left+z*S;
   shadow(left+end[2]*S/2,V+43,end[2]*S*.6);block(left+end[2]*S/2,V+21,end[2]*S+92,42,0,false);
   if(o[2]){line(left,V-Hb-48,u,V-Hb-48,'#fff9',2,[4,4]);txt('s = '+z.toFixed(2)+' m',(left+u)/2,V-Hb-70)}
   if(o[0]){arrow(u,V-Hb-12,16*x,0,'v₁');arrow(left+25,V+59,25*y,0,'v₂')}
   if(o[1]&&x-y>.0001){arrow(u,V+21,79,0,'f₂')}
  }
  block(u,V-Hb/2,R*3,Hb,0,false);if(i===4&&o[1]&&x-y>.0001)arrow(u,V-Hb/2,-79,0,'f₁');if(i===3&&o[1]&&abs(z)>.00001)arrow(u,V-Hb/2,-Math.sign(z)*90,0,'f')
 }else if(i===5){
  let u=W*.52+x*W*.30,v=Y+43,L=u-R*1.5;
  if(o[2]){line(W*.52,top,W*.52,B,dim,1,[5,5]);txt('平衡位置',W*.52,top-12)}
  line(W*.08,v+1.5*R,W*.93,v+1.5*R,'#ffffffa0',2);scaleLine(W*.22,W*.82,v+1.5*R+45,'0');txt('−1 m',W*.22,v+1.5*R+24,14);txt('1 m',W*.82,v+1.5*R+24,14);block(W*.08,v-22,17,44+R*3.4,0,false);
  let pts=Array.from({length:441},(_,n)=>[W*.08+9+(L-W*.08-9)*n/440+6*sin(n*tau/20),v+17*sin(n*tau/40)]);
  path(pts,'#ddd',2.6);block(u,v,3*R,3*R);
  if(o[0])arrow(u,v-3*R,-W*.14*x/a,0,'F');
  if(o[1])arrow(u,v-5.3*R,W*.14*y/(a*sqrt(b/d)),0,'v')
 }else if(i===6){
  const A=d*pi/180,S=min((B-top-36)/30,W*.59/max(1,abs(x/(r||1))||abs((b-a*sin(A))*T))),U=W*.5-(b-a*sin(A))*T*S/2,Z=Y+15*S;
  rect(0,Z-30*S,W,30*S,'#fff1');for(let j=0;j<2;j++)line(0,Z-j*30*S,W,Z-j*30*S,'#ffffff80',2);
  for(let n=0;n<100;n++){let X=(n*197+b*t*S)%W,Y=Z-(n*163%97+1)/100*30*S;line(X,Y,X+17,Y,'#ffffff25')}
  let f=j=>[U+(b-a*sin(A))*S*T*j,Z-j*S*30],[u,v]=f(r);
  if(o[0])trace(f);if(o[2])marks(f);
  C.save();C.translate(u,v);C.rotate(-A);path([[0,-23],[12,4],[8,20],[-8,20],[-12,4]],'#fff',2,[],'#d4d4d4');block(0,4,12,16,0,false);C.restore();
  if(o[1]){
   let k=min(20,(v-top+30)/(a*cos(A))),dx=-a*sin(A)*k,dy=-a*cos(A)*k;
   arrow(u,v,dx,dy,'');txt('v',u+dx-14,v+dy-10,19,'center',gray,true);
   arrow(u,v,k*b,0,'u');if(b){arrow(u,v,k*b+dx,dy,'',gray);txt('v合',u+k*b+dx+16,v+dy-10,16,'center',gray,true);line(u+dx,v+dy,u+dx+k*b,v+dy,dim,1,[4,4])}
  }
 }else if(i===7||i===9){
  let orbit=i===9,O=W/2,L=min((B-top)*.44,W*.32),A=orbit?(6371+a)/(1-b):a,e=orbit?b:0,S=L/A*(orbit?1:min(1,a/2)),X=O-e*A*S,u=X+(orbit?q[4]:x)*S,v=Y-(orbit?q[5]:y)*S;
  if(o[0])ellipse(O,Y,A*S,A*S*sqrt(1-e*e),null,'#ffffff99',1.4);
  line(X,Y,u,v,dim,1,[4,5]);
  if(orbit){
   for(let j=0;j<220;j++)dot((j*719.41)%W,(j*243.71)%H,j%5===0?1.1:.57,'#fffa');
   let rad=L*.24;ball(X,Y,rad,1,true);
   for(let j=-2;j<3;j++)ellipse(X,Y+rad*j/3,rad*sqrt(1-j*j/9),rad*.12,null,'#ffffff30');
  }else dot(X,Y,4,'#eee');
  let dx=(X-u)/hypot(u-X,Y-v),dy=(Y-v)/hypot(u-X,Y-v),V=orbit?y*8:14*b;
  if(o[1])arrow(u,v,orbit?q[6]*8:-dy*V,orbit?-q[7]*8:dx*V,'v');
  if(o[2]){let len=min(hypot(u-X,v-Y)*.85,orbit?z*9*d/500:15+sqrt(l)*8);arrow(u,v,dx*len,dy*len,'F')}
  ball(u,v,R*.78)
 }else if(i===8){
  let U=W*.43,S=W*.072,Z=Y+44;
  if(o[2]){line(U,top,U,B,dim,1,[4,5]);txt('t = 1 s',U,top-10)}
  for(let j=0;j<2;j++){
   let v=j?y:x,r=R*1.65,u=U+(j?r:-r)+(t-1)*S*v;
   shadow(u,Z+r,60);ball(u,Z,r,1,!!j);
   if(o[1])txt(lesson?.question.task===2?(j?'B':'A'):(j?'2':'1'),u,Z,17,'center',j?'white':'black');
   if(o[0])arrow(u,Z-56-j*44,v*min(16,(W-u-20)/max(1,v)),0,collisionVelocity(j,t))
  }
 }
 return anchor
}


