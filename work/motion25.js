// World-space constructions for the selected models. r is a fraction of playback, never a simulated time in seconds.
function motion25(code,r,{ctx,W,H,S,ratio,top,bottom,project,add,mul,path,line2,vec,label,box,sphere,white,pale,hair,lw,flat,preview}){
 const V=(x=0,y=0,z=0)=>[x,y,z],P=(a,R=1)=>V(R*cos(a),R*sin(a)),O=V(),both=[-1,1],
 at=(s,x,y,z=0)=>label(s,...project(V(x,y,z))),dot=(A,R=.1,d=false)=>sphere(A,R,d),
 line=(A,B,c=pale,n=1,d=false)=>path([A,B],c,lw*n,d),dash=(A,B)=>line(A,B,'#ffffff80',1,true),
 curve=(F,end=1,n=100)=>Array.from({length:n+1},(_,j)=>F(j*end/n)),
 arc=(C,R,start=0,end=tau)=>curve(k=>add(C,P(start+(end-start)*k,R))),
 trail=(F,k=r,d=.16)=>{path(curve(F),hair,lw,true);path(curve(F,k),white,1.65*lw);dot(F(k),d)},
 floor=(y=-1.35,w=10,x=0)=>box(V(x,y-.1),w,.2,1.5),
 arrow=(x,y,dx,dy,m='')=>vec(V(x,y),V(dx,dy),m),
 rod=(A,B,w=.12,h=.5,shade=1)=>{let x=B[0]-A[0],y=B[1]-A[1];box(mul(add(A,B),.5),hypot(x,y),w,h,shade,Math.atan2(y,x))},
 coil=(A,B,R=.13)=>{let [x,y]=add(B,mul(A,-1)),a=Math.atan2(y,x);path(curve(k=>{let p=R*sin(24*pi*k);return add(A,V(k*x-p*sin(a),k*y+p*cos(a),R*cos(24*pi*k)))},1,160),white,lw*1.4)},
 wheel=(x,y,R=.2)=>{dot(V(x,y,.42),R,true);dot(V(x,y,.58),R*.32)},
 cart=(x,y,name,m=1)=>{box(V(x,y+.43),1,.52,.74,m);for(let d of both)wheel(x+.32*d,y+.15,.14);at(name,x,y+1.02)},
 ring=(A,R,theta=0,c=white)=>path(curve(t=>add(A,V(R*cos(t*tau),R*sin(t*tau)*cos(theta),R*sin(t*tau)*sin(theta)))),c,lw*1.35),
 field=(x,y,w,h,out=false)=>{for(let i=x;i<x+w;i+=.78)for(let j=y;j<y+h;j+=.78){const A=V(i,j,-.2);if(out){path(arc(A,.09,0,tau),hair,lw);line(A,add(A,V(.006)),pale,2)}else for(const s of both)line(add(A,V(-.08,-s*.08)),add(A,V(.08,s*.08)),hair)}},
 track=(x,y,a,b,k)=>{line(V(x,y),V(x+a,y+b),hair,6);line(V(x,y),V(x+a*k,y+b*k),white,4)},
 ramp=(A,B)=>{rod(A,B,.16,1.45);const C=[B[0],A[1],0];path([A,C,B],pale,lw)},
 phase=(a,b)=>clamp((r-a)/(b-a)),
 ray=(A,B,k)=>{dash(A,B);const U=add(B,mul(A,-1));line(A,add(A,mul(U,k)),white,2);if(k>0&&k<1)dot(add(A,mul(U,k)),.08)},
 xText=(s,y)=>at(s,0,y);
 switch(code){
 case 101:{
  let x=2.9-r*2-3.8*r*r,A=V(x,1.5),B=V(x+1.28,-.94);
  dash(V(-5,-.94),V(5,-.94));box(A,1.55,.55,1.05,1.42);
  for(const s of both)for(const h of both){
   const U=V(x+1.19*s,1.72,h*.73);line(A,U,pale,3);ring(U,.61,pi/2,pale);
   const blade=V(.58*cos(78*r),0,.58*sin(78*r));line(add(U,blade),add(U,mul(blade,-1)),white,2)
  }
  dash(A,V(x,-1.15));line(A,B);box(B,.54,.54,.56,1.55);
  arrow(B[0],B[1],-.87,1.66,'T');arrow(B[0],B[1],0,-1.66,'mg');arrow(x,2.32,-.6-1.35*r,0,'v');break
 }
 case 102:{
  const A=V(0,1.9),B=V(1.9*sin(pi/3),-.95),C=V(-1,2.9),D=add(B,P(-pi*5/12,1.92));
  for(let z of both)ring(V(0,0,z*.55),1.9,0,z===1?pale:hair);
  for(let j=0;j<16;j++){let U=P(j*pi/8,1.9);line(add(U,V(0,0,-.55)),add(U,V(0,0,.55)),hair)}
  dash(V(0,2.94),O);dash(O,mul(B,1.6));dash(B,add(B,V(0,-1.95)));
  ray(C,A,phase(0,.31));ray(A,B,phase(.31,.74));ray(B,D,phase(.74,1));
  at('45°',-.65,1.97);at('O',-.28,-.11);at('n = √2',-3.3,-.2);break
 }
 case 103:case 305:case 207:{
  const ellipse=code===207,solar=code===305;
  const star=V(ellipse?1.47:0,0),a=ellipse?3:solar?1.68:2.45,b=ellipse?sqrt(a*a-star[0]**2):a;
  let point=u=>V(a*cos(u),b*sin(u)),angle=r*(ellipse?pi:tau);
  if(ellipse){for(let j=0;j<12;j++)angle=r*pi+star[0]/a*sin(angle);ring(star,a-star[0],0,hair);at('A',3.38,.2);at('B',-3.4,.2)}
  if(solar)for(let [R,s] of [[.78,'火星'],[2.7,'木星']]){ring(O,R,0,hair);dot(P(r*tau*(3.23/(R/.52))**1.5,R),.106,true);at(s,R+.6,.23)}
  path(curve(k=>point(tau*k)),pale,lw);path(curve(k=>point(k*angle)),white,lw*1.8);
  let A=point(angle);dash(star,A);dot(star,solar?.38:.63,true);dot(A,.2);
  if(!solar)vec(A,mul(V(-a*sin(angle),b*cos(angle)),.36/(1-star[0]/a*cos(angle))),'v');
  if(code===103)at('Gliese 12 b',-3.95,1.97);break
 }
 case 104:{
  let A=V(-3.2,-1.77),B=V(0,3.2*sqrt(3)-1.77),C=V(3.2,-1.77);
  // Fit the equilateral triangle inside the board.
  [A,B,C]=[A,B,C].map(v=>add(mul(v,.77),V(0,-.55)));
  path([A,B,C,A]);for(let [s,U] of [['a  6V',A],['b  4V',B],['c  2V',C]]){dot(U,.14);at(s,U[0],U[1]+.43)}
  let M=mul(add(A,C),.5);dash(B,add(B,mul(add(M,mul(B,-1)),phase(0,.5))));
  if(r>=.5){dot(M);arrow(A[0],A[1]+.1,4.55*phase(.5,1),0,'E')}break
 }
 case 105:{
  let x=6*r-3;box(V(x,0,-.38),4.6,3.7,.12,.73);
  field(-1.5,-1.52,3.1,3.2);arrow(x-1.2,2.18,2.4,0,'v');
  for(const d of both){let y=d*1.35;if(abs(y-x)>1.76)continue;
   let F=u=>V(y+.51*cos(u),1.24*sin(u));path(curve(k=>F(k*tau)),pale,lw);
   for(let j=0;j<4;j++){let a=d*(tau*r*2+pi*j/2);dot(F(a),.07);vec(F(a),V(-.36*d*sin(a),.6*d*cos(a)),'')}}
  break
 }
 case 106:{
  for(let j=0;j<2;j++){
   let left=j?64:Math.round(64*2**(-2*r)),x=j?2.65:-2.65;
   at(j?'¹⁰Be':'⁷Be',x,2.32);
   for(let a=0;a<64;a++)dot(V(x+(a%8-3.5)*.44,(3.5-Math.floor(a/8))*.44),.143,(a*37)%64>=left);
   track(x-1.75,-2.11,3.5,0,left/64);at((left*100/64).toFixed(0)+'%',x,-2.57)
  }break
 }
 case 107:{
  for(let j=0;j<2;j++){
   let y=j?-1.87:.6;floor(y);
   for(let k=0;k<2;k++){
    const u=r<.4?k?1:2.9:k?j?3.18:2.25:j?1.55:.51,x=(k?.52:-.52)+(r-.4)*2.2*u-.9;
    cart(x,y,k?'N':j?'Q':'P',k?1.5:.82);arrow(x-.46,y+1.28,u*.48,0)
   }
  }break
 }
 case 108:{
  dash(V(0,-2.45),V(0,2.52));at('空气',-2.55,2.2);at('水',2.55,2.2);
  for(let j=0;j<2;j++){let y=j?-1.2:.98,f=j?1175/880:1;at(j?'D₆':'A₅',-5.15,y);
   path(curve(k=>{let x=k*9-4.5;return V(x,y+.63*sin(tau*f*(x/(x>0?5.86:1.34)-5*r)))},1,270),white,lw*1.6);
   for(let k=-6;k<7;k++){let x=(k/f+5*r)*(k/f+5*r>0?5.86:1.34);if(abs(x)<4.5)dot(V(x,y),.076)}
  }break
 }
 case 109:{
  const x=-.61*r,y=.35*r;
  for(let j of both){box(V(x+3.37*j,y),.16,4.98,1);box(V(x,y+2.48*j),6.9,.16,1)}
  coil(V(x-3.3,0),V(-1.04,0));coil(V(0,y-2.42),V(0,-1));
  for(let k=0;k<6;k++)ring(V(0,0,.12*k),1.01-.075*k,0,k===5?white:pale);dot(O,.53,true);
  for(let j=0;j<2;j++){const A=j?V(0,1.55):V(1.65,0);box(A,j?1.54:.8,j?.68:1.54,.42,1.4)}
  arrow(1.7,0,1.42*r,0,'F꜀');arrow(0,1.46,0,-.82*r,'F_d');arrow(-1,1.18,-1.32,.76,'a');break
 }
 case 110:{
  for(let j=0;j<2;j++){
   let y=j?-1.27:1.21,L=-4.1+j*r*1.3,R=-L,M=j?L+(R-L)*.34:-4.1+8.2*(1+r)*.34/((1+r)*.34+(1+.53*r)*.66);
   for(let s of both)box(V(0,y+s*.84),9,.1,1);for(let d of [L,M,R])box(V(d,y),.16,1.65,1.05,d===M?1.55:.83);
   for(let n=0;n<46;n++){let a=n<20?L:M,b=n<20?M:R;dot(V(a+.18+(b-a-.36)*(.5+.5*cos(19*n+(j?9:8+2*r)*r)),y+.62*sin(21*r+n*n),.35*cos(n)),.054)}
   at(j?'等温压缩':'等量升温',0,y+.99)
  }break
 }
 case 111:{
  const temp=sin(pi*r),on=r<.5||r>.93;
  box(V(-2,-1.82),4.52,.23,1);box(V(-2,-.87),.68,1.73,.75);coil(V(-2,-1.51),V(-2,-.2),.51);
  let A=V(-4,.74),B=V(.42,on?1.35:.2);rod(A,B,.16,.6,1.5);dot(A,.19);
  for(let [s,y] of [['a',1.5],['b',.08]]){box(V(.42,y),.57,.18,.37);at(s,.98,y+.08)}
  path([V(.42,1.5),V(.42,2),V(4,2),V(4,-1.66),V(1.55,-1.66)],on?white:hair,lw*2);
  coil(V(1.55,-1.66),V(1.55,.6),.28);track(2.82,-1.13,0,2.55,temp);at(on?'加热':'断开',-2,1.85);break
 }
 case 112:{
  let h=4.67*r*r;box(V(-2,2.4-h/2),.45,h,.1,1.5);box(V(-2,2.25-h),1.06,.46,1.06);
  box(V(-2,2.6),1.6,.42,.9,1.4);
  for(let j=0;j<=12;j++){let y=2.4-h+4.67*(j/12)**2;if(y<2.4)dot(V(-2,y,.1),.067,true)}
  path([V(.17,2.4),V(.17,-2),V(4.7,-2)]);at('v²',-.13,2.35);at('h',4.94,-1.96);
  trail(k=>V(.17+4*k,-2+4*k),r*r);break
 }
 case 113:{
  for(let j of both){box(V(1.2*j,1.91),.15,.85,1.45,1.4);box(V(2.9*j,-2.53),1.33,.2,1.5);at(j>0?'+q':'−q',j*3.72,-1.79)}
  arrow(-.9,2.65,1.8,0,'E');
  for(const s of both)trail(k=>V(s*2.9*(k<=1/6?36*k*k:12*k-1)/11,2.36-4.75*k),r,.122);
  break
 }
 case 114:{
  const t=5*r,X=t<.4?7*t-2.5*t*t:t<1?2.4+5*(t-.4):t<1.8?5.4+5*(t-1)-2.5*(t-1)**2:t<4.8?7.8+t-1.8:10.8+t-4.8-2.5*(t-4.8)**2;
  floor(-.6,11.5);for(let n=0;n<3;n++){let x=-4.67+4.05*n;box(V(x+.9,-.5),1.8,.2,1.46,1.78);at(''+(n+1),x+.9,-1.18)}
  let x=-4.67+X*.75;box(V(x,.01),.77,.8,.8,1.5);at('P',x,.84);arrow(x,1.25,.35*(7-5*(min(.4,t)+clamp(t-1,0,.8)+max(0,t-4.8))),0,'v');
  xText(t.toFixed(2)+' s',2.28);break
 }
 case 115:{
  field(-4.5,.47,9.3,2.45,true);dash(V(-5,0),V(5,0));
  for(let x=-4;x<=4;x++)arrow(x,-2.55,0,1.91);
  const h=1.59,z=h*sqrt(3),m=pi*2/3,K=2*m+2*sqrt(3);
  trail(u=>{let a=K*u;if(a<m)return V(-1.5*z+2*h*sin(a/2),h*(2*cos(a/2)-1));
   if(a>K-m)return V(1.5*z-2*h*sin((K-a)/2),h*(2*cos((K-a)/2)-1));
   a-=m;return V(-z/2+a*h/2,h*(a*a/4-sqrt(3)*a/2))});break
 }

 case 201:{
  const x=3.77-5.34*r;
  for(let j of both)box(V(0,j*1.66),8,.14,1.82);box(V(-4,0),.24,3.5,1.82);
  box(V(x,0),.38,3.28,1.8,1.62);box(V((x+5)/2,0),(5-x),.43,.63);
  arrow(4,1,-1.32,0,'F');
  for(let j=0;j<63;j++){let u=(j*51.7+2.1*r+j*.07*r*r)%2;dot(V(-3.78+(x+3.49)*abs(1-u),1.46*(2*abs(1-((j*.618+r*4.1+r*r*2.3)%2))-1),.65*cos(j*18+11*r)),.078)}break
 }
 case 203:{
  field(-4.99,-2.61,10.1,5.36);
  ring(V(6*r-3,1.36),1.14,0,white);arrow(6*r-3,1.36,1.68,0,'v');
  ring(V(0,-1.37),1.16,pi*r);dash(V(-2,-1.37),V(2,-1.37));vec(V(0,-1.37),V(0,-1.23*sin(r*pi),1.23*cos(r*pi)),'n');break
 }
 case 204:{
  for(let j of both){box(V(-3.98*j,0),1.03,3.65,2.4,1+j*.25);at(j>0?'N':'S',-3.98*j,2.31)}
  for(let y of [-1,0,1])arrow(-3.14,y,6.17,0);
  let A=V(1.7*sin(tau*r),-1.7*cos(tau*r)),B=V(0,0,flat?.01:1.9);
  if(flat)B=V(0,.45,.01);
  let pts=[add(A,B),add(A,mul(B,-1)),mul(add(A,B),-1),add(mul(A,-1),B)];path([...pts,pts[0]],white,lw*3);
  line(mul(B,1.55),mul(B,-1.55),pale,2);xText('e = '+(10*sin(tau*r)).toFixed(1)+' V',2.72);break
 }
 case 205:case 307:{
  const yn=code===307,X=yn?-1:-4.9,time=r*(yn?5.5:3),w=yn?2:3.26667;
  const F=x=>{const delay=time-abs(x-X)/w;return V(x,delay<0?0:(yn?-1.24:1.24)*sin(pi*delay))};
  dash(V(-5,0),V(5,0));path(curve(k=>F(k*9.8-4.9),1,280),white,lw*1.54);
  for(let j=0;j<=44;j++)dot(F(j*9.8/44-4.9),.059);
  for(const [x,s] of yn?[[X,'S'],[-2,'P'],[2,'Q']]:[[X,'S'],[4.9,'P']]){dash(V(x,-1.58),V(x,1.62));dot(F(x),.19);at(s,x,-1.83)}
  if(yn){arrow(-1.7,2.05,-1.63,0);xText(time.toFixed(2)+' s',2.44)}
  arrow(1.7,2.05,1.63,0);break
 }
 case 206:{
  const θ=.41,u=P(θ),n=P(θ+pi/2),A=mul(u,-4.62),B=mul(u,4.62),C=mul(n,.56),D=add(mul(n,1.54),mul(u,.21));
  ramp(A,B);box(C,3.2,.96,1.37,1,θ);box(D,1.69,.97,1.22,1.55,θ);
  at('A',D[0],D[1]+.1,.75);at('B',C[0],C[1]+.1,.79);vec(add(C,mul(u,-1.61)),mul(u,-1.86),'F');
  if(r>.22){vec(V(0,.1,.85),V(0,-1.7),'mg');vec(V(1.22,.61,.7),mul(n,1.54),'N')}
  if(r>=.48){vec(V(-.64,1.03,.88),mul(u,-1.33),'f₁');vec(V(.1,1.23,.8),mul(n,-.89),'N₁')}
  if(r>.7)vec(V(.08,.05,.8),mul(u,2.91),'f₂');break
 }
 case 208:{
  let M=V(.86,2.04),A=V(-4.65,-1.56),B=V(3.13,-1.56);floor(-1.73);
  for(let end of [A,B]){
   rod(M,end,.1,1.08);
   const F=k=>add(M,mul(add(end,mul(M,-1)),k)),u=end===A?r:min(r/.65,1);
   for(let j=1;j<5;j++){let U=F(j/5);line(add(U,V(0,0,-.48)),add(U,V(0,0,.5)),white)}
   let C=F(u*u);dot(add(C,V(0,.22)),.19);at(end===A?'A':'B',end[0],-2.23)
  }at('M',.86,2.59);break
 }
 case 209:{
  const k=1-Math.exp(-6*r);
  for(let j of both)line(V(-3.5,2.12*j),V(3.5,2.12*j));
  for(let j=0;j<3;j++){
   let x=3.5*(j-1);line(V(x,2.12),V(x,-.36));line(V(x,-1.64),V(x,-2.12));
   let brightness=[1,1-k,k][j];ctx.save();ctx.shadowColor='white';ctx.shadowBlur=15*ratio*brightness;
   dot(V(x,.74),.41,brightness<.5);ctx.restore();at(['A₁','A₂','A₃'][j],x+.81,.84);
   for(let h=0;h<5;h++)dot(V(x,1.78-((h*.4+3*r)%2)),.08*brightness+.006);
   if(j===2)coil(V(x,-1.64),V(x,-.36),.32);
   else for(let s of both){let y=-1+s*.17;line(V(x,y),V(x,-1+s*.65));let L=j?.66:s>0?.78:.34;line(V(x-L,y),V(x+L,y),white,2)}
   at(['E','C','L'][j],x+1.03,-.98)
  }break
 }
 case 210:{
  for(let j of both){
   const k=j>0?7:4.8,x=2.33*j,A=V(x,2.15),y=.08+1.41*Math.exp(-k*r)*(cos(30*r)+k/30*sin(30*r));
   box(A,2.5,.15,.87);coil(A,V(x,y+.55),.22);box(V(x,y),.84,1.07,.81,1.6);
   dash(V(x-1.67,.08),V(x+1.65,.08));
   if(j===1)for(let l=0;l<4;l++)ring(V(x,-1.8+l*.091),.95,1.48,pale);
   at(j===1?'有铜环':'无铜环',x,-2.25)
  }break
 }
 case 211:{
  let u=min(r,1-r),y=u<.2?-2.23+3.92*u*u/.1:1.69-3.92*(.5-u)**2/.15;
  floor(-2.59,3.71,-2.13);for(let d of both)box(V(-2.13+d*.98,-1.6),.17,2.03,.63);
  box(V(-2.13,y),1.21,.72,.99,1.5);dash(V(-3.51,1.69),V(-.85,1.69));
  const F=t=>V(.2+4.45*t,-1.81*Math.sign(.5-t)*(min(t,1-t)<.2?min(t,1-t)*5:((.5-min(t,1-t))/.3)**1.55));
  arrow(.2,0,4.96,0,'t');arrow(.2,-2.11,0,4.31,'f');trail(F);at('t₃',2.42,.48);break
 }
 case 212:{
  for(let [y,R] of [[1.39,.93],[-1.22,.62]]){
   for(let j of both){
    path(curve(t=>V(3.64*j,y+R*cos(tau*t),R*sin(tau*t))),pale,lw*1.35);
    line(V(-3.64,y+j*R),V(3.64,y+j*R));
    for(let angle of [pi/3,2*pi/3])line(V(-3.64,y+j*R*cos(angle),R*sin(angle)),V(3.64,y+j*R*cos(angle),R*sin(angle)),hair)
   }
   for(let k=0;k<22;k++){
    let d=k%2===0?1:-1,u=(k*.3467+1.45*r*.87/(R*R))%1,A=V(-3.61+u*7.22,y+d*R*(.16+.67*clamp(5*u*r)),.4*sin(k));
    dot(A,.089,d===-1)
   }
   arrow(-4.97,y,.97,0,'v');at('+',4.2,y+R*.71);at('−',4.2,y-R*.71)
  }break
 }
 case 214:{
  floor(-1.87);const F=u=>V(-3.12+7.29*u,.98+1.21*u-3.92*u*u);
  for(let j=0;j<5;j++)line(V(-5,-1.51+j*.87),V(5,-1.51+j*.87),hair);
  for(let k=0;k<4;k++)path(curve(t=>V(-3.12+(k-1.8)*t*2,.98+(.6-k*.6)*t-(3.31-k*.6)*t*t)),hair,lw);
  trail(F,1-abs(2*r-1));for(let [s,t] of [['S',0],['M',.63],['N',1]]){let A=F(t);dot(A,.12);at(s,A[0],A[1]+.46)}break
 }
 case 215:{
  for(let [x,ys] of [[-3.5,[0]],[0,[-.73,.73]]]){
   let y0=-2.35;for(let y of [...ys,2.48]){let y1=y-.13;box(V(x,(y0+y1)/2),.15,y1-y0,.93);y0=y+.13}
   for(let y of ys)for(let i=0;i<7;i++){let R=(i+.6+r*4)%7*.61;if(R>min(x?3.5:4,(x?r:r-.34)*10))continue;
    path(arc(V(x,y),R,-.48,.48),pale,lw)}
   at(x?'A':'B',x,2.66)
  }
  box(V(4,0),.18,5.3,1);
  for(let i=-5;i<=5;i++){let y=.45*i;if(r>.54)box(V(4,y,.55),.32,.14,.11,2-.18*abs(i))}
  for(let j of both)dash(V(0,.73*j),V(4,.9));arrow(-5.1,0,1.45,0);break
 }
 case 216:{
  let C=V(-2.76,-.61),a=pi/2-7.54/1.68*r*r,A=add(C,P(a,1.68));ring(C,1.68);
  line(C,A);dot(A,.21);vec(A,mul(add(C,mul(A,-1)),r*1.06),'aₙ');
  box(V(1.04,1.08),7.61,.41,.13,1.45);
  for(let j=0;j<=10;j++){let x=-2.76+7.54*(r*r-(j/10)**2);if(x>=-2.76)dot(V(x,1.08,.14),.082,true)}
  box(V(-2.76,1.08),.63,.8,.56);arrow(-1.4,1.93,2.8,0,'v');at('M',A[0],A[1]+.45);break
 }
 case 217:{
  let Y=u=>-1.97+4.02*(2*u-u*u);floor(-2.21);dash(V(1.2,-2.21),V(1.2,2.21));
  if(r<.5){dot(V(1.2,Y(2*r)),.26);arrow(1.2,Y(2*r),0,1.61*(1-r*2),'v')}
  else for(let j of both){let F=u=>V(1.2+(j===1?3.1:-6.2)*u,2.05-4.02*u*u),k=2*r-1;
   trail(F,k,j===1?.23:.17);let [x,y]=F(k);at(j===1?'A':'B',x+.36*j,y+.43);arrow(x,y,j===1?.82:-1.64,0)}
  break
 }
 case 218:{
  let C=V(-1.65,0);ring(C,2.25);
  const F=u=>add(C,P(1.6*pi*u,2.25));trail(F);line(C,F(r));dot(C);
  const A=flat?V(3,-2.36):V(3,-.6,-3.51),D=flat?V(0,4.72):V(0,0,7.02);
  vec(A,D,'B');dot(add(A,mul(D,r)),.21);at('1',-4.47,.11);at('2',3.9,.11);break
 }
 case 219:case 302:{
  const plane=code===219,u=plane?r<.6?r*r/.6:1-(1-r)**2/.4:r*r,x=-4+8*u;
  floor(-1.03,11);
  if(plane){
   dash(V(.8,-1.12),V(.8,1.94));at('d',.8,2.37);box(V(x,-.61),2.14,.51,.51,1.53);
   box(V(x,-.59),.52,.15,3.23,1.64);box(V(x-.83,-.18),.43,.63,.29,1.28,-.31);dot(V(x+1,-.59),.28);
   arrow(x,.77,1.8*(r<.6?r/.6:(1-r)/.4),0,'v')
  }else{
   box(V(x,-.03),2.92,1.52,1.43,1.61);
   for(let j of [-1,0,1])box(V(x+j*.87,.16,.74),.68,.63,.16,.53);
   for(let j of both)wheel(x+j,-.86);
   dot(V(x,.29,.98),.155);box(V(x,-.05,.95),.32,.5,.11,1.71);
   arrow(x-1,1.23,r*1.9,0,'v');xText(Math.round(144*r)+' km/h',2.18)
  }break
 }
 case 220:{
  for(let j of both)ring(V(0,0,j*.56),2.72,0,pale);
  for(let i=0;i<18;i++){let A=P(i*pi/9,2.72);line(add(A,V(0,0,-.56)),add(A,V(0,0,.56)),hair)}
  dot(O,.24,true);
  for(let j=0;j<3;j++){let R=.84+.73*j,k=min(2,Math.floor(r*3))===j;ring(O,R,0,k?white:hair);
   let A=P((r*8+1)/R,R);dot(A,k?.18:.096);if(k)vec(A,mul(A,-.69),'F')}
  at('A  +',3.6,.6);at('B  −',-3.6,.6);break
 }

 case 303:{
  const A=V(-4.2,2.14);box(V(-4.78,1.98),1.14,.3,1.14);
  for(let j=0;j<2;j++){
   let F=u=>add(A,V((j?8.33:6.45)*u,-(j?4.48:1.507)*u*u)),B=F(1);
   trail(F,j?r:phase(.42,1),.13);at(j?'N':'M',B[0]+.44,B[1]+.23)
  }at('O',-4.28,2.55);break
 }
 case 304:{
  const xs=[-4.1,-2.31,.94,3.14];
  xs.forEach((x,j)=>{path(curve(k=>V(x+.38*(x/4)*(2*k-1)**2,3.8*k-1.9)),pale,lw*1.45);at(['a','b','c','d'][j],x,-2.23);at(['−2 V','−1 V','1 V','2 V'][j],x,2.28)});
  let x=xs[1]+r*r*(xs[2]-xs[1]);dot(V(x,0),.22);arrow(x,.43,1.14,0,'F');at('e⁻',x,-.45);break
 }
 case 306:{
  // A stronger braking strip farther from the starting point.
  for(let j=0;j<2;j++){
   let y=.79-2.64*j,x0=j?-2.68:-4.75;floor(y,11);
   let u=sqrt(16+2*x0),v=sqrt(u*u-4.5),a=4-u,b=a+(u-v)/2.25,t=r*3.58,c=clamp(t-b,0,v),
    x=t<a?x0+4*t-.5*t*t:t<b?u*(t-a)-1.125*(t-a)**2:1+v*c-.5*c*c;
   box(V(.5,y+.01),1,.13,1.5,1.84);box(V(x,y+.4),.71,.74,.71,1.29);
   at(j?'Ⅱ':'Ⅰ',x0,y+1.23);dash(V(x0,y+.88),V(x,y+.88))
  }at('M',0,.19);at('N',1,.19);break
 }
 case 308:{
  box(V(0,1.88),6.14,.52,1.04);box(V(0,-1.88),6.14,.52,1.04);
  for(let j of both)box(V(j*2.76,0),.62,3.72,.93);
  for(let [x,y,len,N] of [[-2.76,0,3.16,15],[2.76,.92,1.22,3],[2.76,-.92,1.22,3]]){
   let F=k=>V(x+.67*cos(tau*N*k),y+len*(k-.5),.78*sin(tau*N*k));
   path(curve(F,1,N*26),white,lw*1.56);
   dot(F(.5+.49*sin(2*tau*r)),.117);
   if(x>0){at(y>0?'7 kW':'3.5 kW',4.41,y+.25);track(3.81,y-.16,1.21,0,(y>0?1:.5)*phase(.32,.6))}
  }
  at('1100 V',-4.41,.15);at('220 V',.44,.15);break
 }
 case 309:{
  let q=phase(0,.5),w=phase(.5,1),y=-.69+q*1.35-w*.54,h=-1.49-w*.54;
  box(V(0,(h-2.64)/2),6.2,h+2.64,1.48,.77);
  for(let j of both){box(V(j*3.13,-1.88),.13,1.7,1.6);line(V(j*.26,-2.39),V(j*.26,1.13),pale,1.8)}
  ring(V(0,1.89),.84);for(let j=0;j<15;j++)dot(V(.59*cos(j*2.3+r*6),1.89+.49*sin(j*1.3+5*r)),.061);
  box(V(0,(h+y)/2),.44,y-h,.52,1.62);dash(V(.32,y),V(2.68,y));dash(V(.32,h),V(2.68,h));line(V(2.13,h),V(2.13,y));at('h',2.55,(h+y)/2);break
 }
 case 310:{
  const θ=.41,U=P(θ),N=P(θ+pi/2),F=t=>add(mul(U,t),mul(N,.42)),x=-.83-3.19*cos(pi*r);
  ramp(mul(U,-4.94),mul(U,4.94));coil(F(x+.38),F(4.4),.21);box(F(x),.83,.74,.78,1.43,θ);
  for(let [s,u] of [['P',-4.02],['M',-.83],['O',.52]]){let A=F(u);dash(A,add(A,mul(N,-1)));at(s,A[0]+.24,A[1]-1.25)}
  vec(add(F(x),N),mul(U,1.53*sin(pi*r)),'v');break
 }
 case 311:{
  const x=1-2*r,y=1.07*phase(.5,1);
  box(V(x,-.75),8,.36,1.52);box(V(-1,-.03),1.63,1.05,1.18,1.46);box(V(-1,.68),1,.37,.84);
  line(V(-.19,0),V(3.41,-y));dot(V(3.41,-y-.28),.28,true);
  coil(V(3.69,-y-.28),V(3.69,-2.46),.16);arrow(-1,-1.46,-1.8,0,'v');arrow(-.19,0,1.8,-y*.5,'T');at('1.35 N',-1,1.45);break
 }
 case 312:{
  for(let j of both){let y=j*1.37;path([V(-3.45,0),V(-3.45,y),V(3.45,y),V(3.45,0)]);
   if(j===1){ring(V(0,y),.62);at('A₁',0,y+.11);at('62 μA',1.64,y+.5)}
   else {box(V(0,y),1.87,.6,.53,1.32);at('Pt1000',0,y-.67)}
   for(let k=0;k<(j===1?3:11);k++){let t=(2*r+k/(j===1?3:11))%1;dot(V(6.9*t-3.45,y,.43),.092)}
  }line(V(-4.9,0),V(-3.45,0));line(V(3.45,0),V(4.9,0));at('295 μA',-4.55,.51);break
 }
 case 313:{
  const n=1.5,d=2.03,r0=d*2/sqrt(5),oil=r>.64,θ=Math.asin(1/n)*min(1.4,r*2);
  for(let s of [-1.86,.17,1.23])box(V(0,s),7.61,.105,2.8,s>1?1.4:.91);
  const A=V(0,-1.86);dot(A,.14);
  if(!oil)ring(V(0,.21),r0,pi/2-.06,pale);
  for(let j of both){let B=V(j*d*Math.tan(θ),.21);line(A,B,white,1.65);
   let a=oil?θ:Math.asin(min(1,n*sin(θ))),L=min(1/cos(a),3.6-abs(B[0]));
   if(!oil&&r>.5)line(B,add(B,V(j*1.5,-1.5/Math.tan(θ))),white,1.6);
   else line(B,add(B,V(j*L*sin(a),L*cos(a))),white,1.6)}
  xText(oil?'油层':'空气',.89);xText('O',-2.28);break
 }
 case 314:{
  let C=V(-.6,-.65),R=1.53,Q=add(C,V(0,2*R)),D=add(C,V(2*R,0));
  field(-.6,-2.33,5.3,1.49);field(2.96,-.35,2,3);field(-.13,-.37,2.5,2.67);
  path([C,Q,add(D,V(0,2*R)),D,C],pale,lw*1.65);at('Q',Q[0]-.36,Q[1]);at('O',C[0]-.35,C[1]);
  for(let j of both)box(V(-3.32,C[1]-R+j*.39),2.85,.1,.77);
  let F=k=>k<.2?add(C,V(-4.2+21*k,-R)):k<.4?add(C,P((k-.4)*pi/.4,R)):add(add(C,V(-1.5*R,0)),P(Math.asin(.8)*(k-.4)/.6,2.5*R));
  trail(F);at('B₂',1.38,.51);at('B₁',3.73,.49);break
 }
 case 315:{
  let u=phase(.6,1),x=r<.6?-3.43+3.27*(r/.6)**2:-.16+4.36*(.55*u+.45*(1-Math.exp(-2.3*u))/2.3);
  floor(-1.76,11.72);for(let X=1.77;X<=5.39;X+=.85)for(let z of both)vec(V(X,2.26,z*.91),V(0,-3.55,0),'',hair);dash(V(1.48,-1.77),V(1.48,2.66));
  box(V(x,-1.53),3.28,.21,1.5);for(let j of both)box(V(x+j*1.56,-.08),.15,2.78,1.5);
  path([V(x-1.63,1.31),V(x+1.63,1.31)],white,lw);
  box(V(x-1.18+1.962*(u-(1-Math.exp(-2.3*u))/2.3),.73-1.86*u*u),.58,.58,.73,1.73);
  if(r<1)arrow(x+1.64,-.13,1.3,0,'F');if(r>=.6)arrow(x+1.64,1.8,-1.76+.73*u,0,'F磁');break
 }
 default:throw Error('Missing exam scene '+code)
 }
}

