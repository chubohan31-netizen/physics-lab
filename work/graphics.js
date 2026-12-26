// Geometry for additional experiments. Identical projection and camera for thumbnails and the main player.
function drawExtension(id,p,t,T,q,toggles,{ctx,W,H,S,ratio,top,bottom,project,add,mul,path,line2,vec,label,box,sphere,white,pale,hair,lw,flat,preview}){
 const [a,b,d]=p,[x,y,z,w]=q,[one,two,three]=toggles,r=t/T,u=t+(models[id].offset||0),O=[0,0,0],V=(x,y,z=0)=>[x,y,z],P=(a,R=1)=>V(R*cos(a),R*sin(a));
 const at=(s,A)=>label(s,...project(A)),arc=(C,R,k=0,end=tau,n=80)=>Array.from({length:n+1},(_,i)=>add(C,P(k+(end-k)*i/n,R))),
 curve=(F,to=1,n=96)=>Array.from({length:n+1},(_,j)=>F(to*j/n)),
 line=(A,B,c=white,n=1,dash=false)=>path([A,B],c,lw*n,dash),
 ghost=(A,B)=>line(A,B,'#ffffff66',1,true),
 dot=(A,R=.12)=>sphere(A,R),sign=(A,positive=true,size=.12)=>{
  line(add(A,[-size,0,0]),add(A,[size,0,0]));if(positive)line(add(A,[0,-size,0]),add(A,[0,size,0]))
 };
 const crossGrid=(height=2.4)=>{for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++){let Y=j*height/2;line(V(i-.09,Y-.09),V(i+.09,Y+.09),'#ffffff60');line(V(i-.09,Y+.09),V(i+.09,Y-.09),'#ffffff60')}};
 const floor=(l=-5,h=5,Y=-1)=>{box(V((l+h)/2,Y-.12),h-l,.24,1.4,.86);for(let j=l;j<=h;j++)line(V(j,Y,.71),V(j,Y-.1,.71),pale)};
 const spring=(X,Y,L)=>path(curve(s=>V(X+s*L,Y+.16*sin(tau*12*s),.17*cos(tau*12*s)),1,180),pale,1.7*lw);
 const trajectory=(F,v=r)=>{path(curve(F),hair,lw,true);path(curve(F,v),white,lw*1.9)};
 const shine=(A,B,c=white)=>{ctx.save();ctx.shadowBlur=5*ratio;ctx.shadowColor=c;line(A,B,c,1.7);ctx.restore()};
 const tickLabel=(A,str)=>{if(three)at(str,A)};
 const bar=(X,Y,k,width=3)=>{line(V(X,Y),V(X+width,Y),hair,6);line(V(X,Y),V(X+width*clamp(k),Y),white,5)};
 function field(up=1){
  for(const s of [-1,1]){
   box(V(0,2.35*s),9.2,.17,1.35,s===1?.86:1.37);
   for(let j=-4;j<=4;j++)sign(V(j,2.7*s),s*up<0)
  }
  for(let j=-4;j<=4;j++)vec(V(j,-1.95*up),V(0,3.9*up),'','#ffffff3d')
 }
 if(id===10){
  for(let group=0;group<2;group++){
   let U=group?2.7:-2.7,rem=group?z:y;
   for(let j=0;j<100;j++){
    let A=V(U+(j%10-4.5)*.396,1.8-Math.floor(j/10)*.396);
    if((j*67+19)%100<Math.round(rem))sphere(A,.137);
    else if(one)path(arc(A,.102,0,tau,12),'#ffffff43',.86*lw)
   }
   if(two)at((group?'T₂':'T₁')+'   '+(+rem.toFixed(2))+'%',V(U,2.4))
  }
  if(three){bar(-4.55,-2.39,x/100,9.1);at('R = '+(+x.toFixed(2))+'%',V(0,-2.95))}
 }else if([11,26,34,40,51,52,55].includes(id)){
  floor();let X=-4+7*r,v=1,F=1;
  if(id===11){
   const D=s=>a*s*T+b*(s*T)**2/2,peak=D(clamp(b?-a/b/T:0)),lo=min(0,D(1)),hi=max(0,D(1),peak);
   let loc=s=>-4+7*(D(s)-lo)/max(.01,hi-lo);X=loc(r);v=y/max(1,a,abs(a+b*T));F=b/5;
   if(three)for(let j=0;j<=10;j++)dot(V(loc(j/10),-1.42),.069)
  }
  if(id===26){v=u/40;F=x/b;X=-3.6+6*r}
  if(id===55||id===51){X=-3.9+6*r*r;v=r;F=id===51?d/10:b/10}
  if(id===40){let k=min(1,t/d);X=-4+6*(2*k-k*k);v=w/b;F=t<d?-1:0}
  if(id===52){X=-2+4*max(0,t-w)/(30-w);v=y/60;F=t/30}
  if(id===34){v=w/sqrt(1+20*(a-b)/d);F=a/10}
  const A=V(X,-.44);
  if(id===51){line(A,add(A,[-2,0,0]));box(add(A,[-2,0,0]),1,.95,1);tickLabel(V(X-2,.56),'m₁');tickLabel(V(X,.56),'m₂')}
  if(id===26||id===11){
   box(A,1.62,.51,.96,1.47);box(V(X-.08,.02),.94,.44,.8,.84);
   for(let sx of [-.5,.5]){let C=V(X+sx,-.78,.5);sphere(C,.235,true);line(C,add(C,P(-r*22,.18)),pale)}
  }else box(A,1.1,1.09,.98,1.42);
  if(one)vec(V(X,.92),V(1.8*v,0),id===52?'a':'v');
  if(two)vec(V(X,1.82),V(1.64*F,0),id===11?'a':'F',pale);
  if(three&&[52,34,26,55].includes(id))vec(V(X-.7,-.46),V(-(id===52?x/20:id===26?d/2:id===55?d:b),0),'f');
  if(three&&id===40)spring(2.62,-.48,2)
 }else if(id===12||id===49){
  const A=s=>id===12?a*.67*sin(tau*(t/d-s*5/b)):.62*a*sin(tau*(t-2*s)),
   B=s=>id===12?0:.62*b*sin(tau*(t+2*s)+d*rad),L=s=>s*10-5;
  line(V(-5,0),V(5,0),hair);
  if(one)path(curve(s=>V(L(s),id===12?a*.67*sin(-tau*5*(s-.5)/b):A(s-.5))),pale,lw,true);
  if(two&&id===49)path(curve(s=>V(L(s),B(s-.5))),hair,lw*2);
  let F=s=>V(L(s),A(s-.5)+B(s-.5));path(curve(F,1,180),white,1.75*lw);
  if(two&&id===12)for(let j=0;j<=40;j++)sphere(F(j/40),.078);
  if(three){ghost(V(0,-2.5),V(0,2.5));sphere(F(.5),.19);at('M',add(F(.5),[.36,.34,0]))}
  vec(V(-5,2.66),V(1.8,0),'u');if(id===49)vec(V(5,2.66),V(-1.8,0),'u')
 }else if(id===13){
  const C=V(0,2.42),L=2.75+1.03*a,A=add(C,P(-pi/2+x*rad*4,L));
  box(add(C,[0,.09,0]),3.6,.18,1);
  if(one)path(arc(C,L,-pi/2-b*rad*4,-pi/2+b*rad*4),pale,lw,true);
  if(three)ghost(C,V(0,-2.82));line(C,A,white,1.8);
  if(two)vec(A,P(x*rad*4,2*y/(b*rad*sqrt(d*a))),'v');sphere(A,.35)
 }else if(id===14){
  box(V(0,-1.47,-.58),10.7,2.94,.82,.48);
  if(one)ghost(V(0,2.8),V(0,-2.8));let h=t*rad,k=min(4.7,2.7/cos(h));
  let A=V(-sin(h)*k,cos(h)*k),B=V(-A[0],A[1]);
  shine(A,O);vec(mul(A,.66),mul(A,-.28),'');
  if(two||w===null){line(O,B,w===null?white:pale,w===null?2:1);vec(mul(B,.37),mul(B,.3),'')}
  if(w!==null){let v=w*rad,D=V(sin(v),-cos(v)),K=mul(D,min(4.7,2.6/cos(v)));shine(O,K);vec(mul(K,.38),mul(K,.28),'')}
  dot(O,.09);
  if(three){path(arc(O,.86,pi/2,pi/2+h),pale);at('i = '+(+fmt(t,1))+'°',V(-3.8,2.36));at(w===null?'全反射':'r = '+(+fmt(w,1))+'°',V(-3.8,-2.1))}
 }else if(id===15){
  let D=.56+r*1.76,L=3+6*sqrt(b/200);
  for(const s of [-1,1]){
   box(V(0,D*s),L,.16,2.3,s>0?1.5:.8);
   if(two){let count=2+Math.round(9/(u**.6));for(let j=0;j<count;j++)sign(V(L*((j+.5)/count-.5),D*s+.34*s),s>0)}
  }
  if(one)for(let j=-3;j<=3;j++)vec(V(j*L/7,D-.18),V(0,-2*D+.36),'',pale);
  if(three){line(V(-L/2-.46,D),V(-L/2-.46,-D));at('d',V(-L/2-.77,0))}
 }else if(id===16||id===20){
  const mag=id===16,ang=mag?r*tau:q[4],R=2.37,A=V(R*sin(ang),-R*cos(ang));
  if(mag)crossGrid();
  if(!mag||one)for(let k of mag?[0]:[-.28,-.08,.12,.32])path(arc(V(0,0,k),mag?R:R+.21),mag?pale:'#bbb',lw*(mag?1:1.9),mag);
  path(arc(O,R,-pi/2,ang-pi/2),white,lw*1.65);ghost(O,A);
  if(mag?two:one)vec(A,P(ang,mag?1.68:1.8*x/w),'v');
  if(mag?three:two)vec(A,mul(A,mag?-.64:-.7*y/(d*g*(5*b*b+1))),mag?'F':'N');
  if(!mag&&three)vec(A,V(0,-.67),'mg',pale);sphere(A,.23)
 }else if(id===17||id===43){
  const deflection=100*d*b/(a*a),scaleY=2.58/(10+abs(deflection));
  const F=s=>id===17?V(-4+8*s,deflection*scaleY*(s*s-.5)):V(-4.8+9.6*s,-1.93+4*s*(1-s)*min(4.28,2.4*Math.tan(b*rad)));
  if(id===17&&three)field();else if(id===43&&three)floor(-5,5,-2.12);
  if(one)trajectory(F);
  const A=F(r);if(two){vec(A,V(1.15,0),'vₓ');vec(A,V(0,id===17?2*deflection*scaleY*r/3:z/a*1.8),'vᵧ')}
  sphere(A,.2)
 }else if(id===18){
  for(let j of [-1,1]){
   box(V(-2.6,j*1.75),4,.45,.72,.88);box(V(-2.6+1.78*j,0),.45,3.6,.72);
   let turns=4+Math.round((j<0?a:b)/60);
   path(curve(s=>V(-2.6+j*1.78+.48*cos(tau*s*turns),-1.43+2.86*s,.49*sin(tau*s*turns)),1,300),white,lw*1.9);
   if(two)at(j<0?'n₁':'n₂',V(-2.6+1.78*j,2.48))
  }
  if(one)vec(V(-2.6-cos(pi*t/10),1.75,.43),V(2*cos(pi*t/10),0),'Φ');
  if(three){
   line(V(.37,0),V(5.4,0),hair);let k=2/max(a,b);
   for(const n of [a,b]){let F=s=>V(.4+5*s,k*n*sin(4*pi*s));path(curve(F),n===a?pale:white,1.6*lw,n===a);dot(F(r))}
  }
 }else if(id===19||id===35){
  const L=8*(id===19?y/a:y/2),X=-4+L;
  for(let j of [-1,1])box(V(0,j*1.74),8.37,.15,1.2);
  box(V(-4.1,0),.2,3.55,1.2);box(V(X,0),.26,3.3,1.18,1.6);box(V((X+5)/2,0),5-X,.32,.4);
  if(one)for(let j=1;j<=48;j++){
   const f=s=>1-abs(s%2-1);sphere(V(-3.83+(L-.4)*f(j*.53+r*(3+j%5)),3*f(j*.149+r*(5+j%3))-1.5,(j%7-3)/8),.081)
  }
  if(two)for(let h of [-1,1])vec(V(5.35,h),V(X-5.04,0),'',pale);
  if(three){ghost(V(id===19?4:0,2.12),V(id===19?4:0,-2.28));at('V = '+(+fmt(y))+' L',V(-4+L/2,2.43))}
 }else if(id===21||id===59){
  const C=id===21?V(0,-.64):O,A=id===21?P(pi/2+a*rad):P(d*rad),B=id===21?P(pi/2-t*rad):P((d+t)*rad);
  if(id===21){
   for(const U of [A,B]){let H=add(C,mul(U,3.02));line(C,H,pale);box(H,.78,.14,.4)}
   let k=2.58/max(x,y,w);if(one){vec(C,mul(A,k*x),'T₁');vec(C,mul(B,k*y),'T₂')}
   if(two)vec(C,V(0,-1.65),'mg');
   if(three)for(let U of [mul(A,k*x),mul(B,k*y)])ghost(add(C,U),add(C,[0,U[1],0]));
   sphere(C,.26)
  }else{
   let s=2.7/(a+b)*1.25,U=mul(A,s*a),V2=mul(B,s*b),D=add(U,V2),C=mul(D,-.5);
   if(one){ghost(add(C,U),add(C,D));ghost(add(C,V2),add(C,D))}
   if(two){vec(C,U,'F₁',pale);vec(C,V2,'F₂',pale)}
   vec(C,D,three?'F':'');dot(C)
  }
 }else if(id===22||id===38){
  const dual=id===22;
  for(let j=-1;j<=1;j+=2)box(V(-3.52,j*(dual?1.85:1.58)),.15,dual?1.86:2.76,.85);
  if(dual)box(V(-3.52,0),.15,1.42,.85);
  let Q=V(4.05,(r-.5)*5.48);
  for(let j of dual?[-.82,.82]:[0]){
   let C=V(-3.46,j);if(one)for(let h=1;h<=8;h++)path(arc(C,h*.001*a*1.4,-.3,.3),hair,lw);
   if(two)line(C,Q,pale)
  }
  const fn=models[id].calc(p)[1];
  for(let j=0;j<220;j++){let k=j/220,I=fn(T*k)[0]*.01,Y=(k-.5)*5.48;line(V(4.1,Y),V(4.92,Y),'rgba(255,255,255,'+(.06+.94*I)+')',max(1.05,.032*S/lw))}
  if(three)vec(V(5.74,Q[1]),V(-.72,0),'');
  dot(Q)
 }else if(id===23){
  if(one)crossGrid();
  let X=-3.42+7.7*(1-Math.exp(-4*r))
  for(const h of [-1.73,1.73])box(V(0,h),10,.14,.4);
  line(V(-4.9,-1.7),V(-4.9,1.7));box(V(-4.9,0),.32,1.32,.38,1.53);box(V(X,0),.26,3.95,.45,1.78);
  if(two)vec(V(X,-1.15,.3),V(0,2.3,.01),'I');
  if(three)vec(V(X,0,.4),V(-1.45*x/b,0),'F');
  vec(V(X,2.34),V(1.7*x/b,0),'v')
 }else if(id===24){
  for(let j of [-1,1])box(V(j*3.8,0),.26,4,1,.95);
  if(three){sign(V(3.8,2.46),false);sign(V(-3.8,2.46))}
  for(let j=0;j<b;j++){
   let h=(j+.5)/b*3.2-1.6;
   if(one){let f=s=>V(-5.7+2*s,h+.08*sin(16*s*pi-24*r),.6);path(curve(f),white,lw)}
   if(x>0){
    let k=(j*.39+3*r)%1,v=d/x,stop=v>=1?1/v:1;
    let X=s=>-3.52+7.04*(v>=1?4*s*(1-s)*stop:s*(2-s*(1-sqrt(1-v)))/(1+sqrt(1-v)));
    if(two)ghost(V(-3.54,h),V(-3.54+7.08*stop,h));sphere(V(X(k),h),.112)
   }
  }
  at(x<=0?'未逸出':x<=d?'被阻回':'到达收集极',V(0,-2.5))
 }else{
  // Compact diagrams share the same measurement and annotation tools.
  if(id===88){
   const F=X=>V(1.28*X,1.78*cos(pi*X));
   path(curve(s=>F(8*s-4),1,180),pale,2*lw);
   if(one)for(const j of [-3,-1,1,3])ghost(F(j),V(1.28*j,1.78));
   let A=add(F(x),V(0,.238));
   if(two)vec(A,V(z/b,.0),'F');
   path(curve(s=>F(a+(x-a)*s)),white,2.8*lw);sphere(A,.24);
   tickLabel(V(1.28*x,-2.42),'x = '+fmt(x)+' m')
  }else if(id===89){
   const Y=2.05-r*4.1;
   for(let j=0;j<26;j++){const X=(j*17%24)/2-5.75;if(abs(X)>1)line(V(X,.47*(j%12-6)),V(X+.5,.47*(j%12-6)),hair)}
   if(one)for(let j=0;j<9;j++)dot(V(0,2.05-4.1*j/8),.06);
   if(two){vec(V(-.31,Y),V(0,.81),'F');vec(V(-.31,Y),V(0,-.81),'mg')}
   if(three)vec(V(1.01,Y),V(0,-b*.24),'v',pale);
   sphere(V(0,Y),.34)
  }else if(id===80){
   floor();
   const D=d/pi*(t<1?t-sin(pi*t)/pi:2*t-1);
   for(const s of [-1,1]){
    let m=s<0?a:b,A=V(s*(.83+3.65*D/m/(3*d/pi)*min(a,b)),-.41);
    box(A,1.54,.74,.87,s<0?1.45:.8);
    for(const j of [-1,1])sphere(add(A,V(j*.45,-.36,.41)),.23,true);
    if(one)vec(add(A,V(0,.73)),V(s*1.7*y/d,0),s<0?'F₁':'F₂');
    if(two)vec(add(A,V(0,1.67)),V(1.64*(s<0?z:w)*min(a,b)*pi/(2*d),0),'v',pale);
    tickLabel(add(A,V(0,2.37)),m+' kg')
   }
  }else if(id===81){
   const X=-4.55+r*9.1;
   if(one){
    box(V(0,-.55),9.1,.22,.82);
    line(V(-4.55,-.44),V(4.55,1.56*b/4-.44),pale,3);
   }
   if(two){
    vec(V(X-.55,2.48),V(.55,-2.92),'');
    vec(V(X,-.44),V(.56,2.89),'');
    vec(V(X,1.56*r*b/4-.44),V(1,2.89-1.56*r*b/4),'')
   }
   const sample=models[id].calc(p)[1];
   for(let j=0;j<260;j++){
    const xx=9.1*j/260-4.55;
    line(V(xx,-1.54),V(xx,-2.03),'rgba(255,255,255,'+(.04+.96*sample(j/260*T)[0]/100)+')',max(1.1,.037*S/lw))
   }
   dot(V(X,-1.28));tickLabel(V(0,-2.5),'d = '+fmt(y)+' μm')
  }else if(id===82){
   for(const s of [-1,1]){
    const X=3.04*s;
    line(V(X,-2.06),V(X,2.06),pale,1.6);line(V(X,0),V(.74*s,0),white,1.4);
    for(let h of [-1,1]){
     line(V(X,2.06*h),V(0,2.06*h),pale,1.6);
     box(V(X,1.09*h),.54,.92,.43);
     if(one)at(s<0?h>0?'R₁':'R₂':h>0?'R₃':'Rₓ',V(X+.73*s,h*1.09))
    }
    dot(V(X,0));tickLabel(V(X*.64,.38),fmt(s<0?y:z)+' V')
   }
   path(arc(O,.74),white,1.6*lw);dot(O);if(two)vec(O,P(pi/2-x*.27,.67),'');
   at('6 V',V(0,2.4));at('0 V',V(0,-2.42));at('U = '+fmt(x)+' V',V(0,-1.44))
  }else if(id===83){
   const Y=4*r-2;
   path([V(-4,.18),V(-4,2.26),V(-.8,2.26),V(-.8,-2.26),V(-4,-2.26),V(-4,-.18)],pale,1.8*lw);
   line(V(-4.44,.18),V(-3.56,.18),white,2.2);line(V(-4.23,-.18),V(-3.77,-.18),white,2.2);
   box(V(-.8,0),.5,4,.6);line(V(-.8,-2,.33),V(-.8,Y,.33),white,3);
   path([V(1.22,Y),V(1.22,2.33),V(3.65,2.33),V(3.65,-2.26),V(-.8,-2.26)],pale,lw*1.6);
   vec(V(1.22,Y),V(-1.77,0),'');box(V(3.65,0),.58,1.85,.63);
   if(one)for(let j=0;j<=8;j++)line(V(-1.18,j*.5-2),V(-1.42,j*.5-2),pale);
   if(two)vec(V(4.45,.83),V(0,-1.66*x/a),'I');
   tickLabel(V(2.31,-1.52),fmt(x)+' V')
  }else if(id===84){
   for(const s of [-1,1]){
    let X=3.88*s;box(V(X,0),1.73,2.46,.85,s<0?.65:1.32);
    tickLabel(V(X,1.84),(s<0?d:35)+' °C');
    if(one){vec(V(s<0?-2.86:.89,0,.04),V(1.96,0),s<0?'Q冷':'Q热');
     for(let j=0;j<4;j++)dot(V((s<0?-2.86:.89)+(j/4+2*r)%1*1.93,.01,.05))}
   }
   path(arc(O,.81),white,lw*1.4);
   for(let i=0;i<4;i++)line(O,P(tau*(r*3+i/4),.67),pale,3);
   if(two)vec(V(0,-2.35),V(0,1.39),'W');
   bar(-4.77,-1.86,r,1.76);bar(3,-1.86,r,1.76)
  }else if(id===85){
   let A=V(-2.37+4.05*cos(u*rad),-2.02),B=V(-2.37,-2.02+4.05*sin(u*rad)),C=mul(add(A,B),.5);
   if(one)path([V(-2.43,2.66),V(-2.43,-2.12),V(4.42,-2.12)],pale,2*lw);
   for(const s of [-1,1])line(add(A,V(0,0,s*.4)),add(B,V(0,0,s*.4)),white,3);
   for(let k=1;k<9;k++){let D=add(mul(A,k/9),mul(B,1-k/9));line(add(D,V(-.11,.05,-.4)),add(D,V(.11,-.05,.4)),pale,1.7)}
   if(two){
    vec(A,V(-1.52*x/y,0),'f');vec(B,V(1.52*x/y,0),'N墙');vec(A,V(0,1.52),'N');vec(C,V(0,-1.52),'mg')
   }
   tickLabel(V(2.68,1.83),x<=z?'可静止':'将滑动')
  }else if(id===86){
   const F=k=>V(.78*cos(tau*k),1.85*sin(tau*k),-1.87*cos(tau*k));
   if(one)for(let s of [-1,1])for(let j=0;j<3;j++)path(curve(k=>V((3.72-j*.77)*sin(tau*k),s*(1.19+j*.14)*(1-cos(tau*k))-.24*s)),hair,lw);
   path(curve(F),white,lw*2.2);
   if(two&&u!==0)vec(F(.47),add(F(.47+.07*Math.sign(u)),mul(F(.47),-1)),'I');
   let A=V(3*d/12,0);ghost(V(-5,0),V(5,0));
   vec(A,V(1.4*u/5*w,0),'B');dot(A);
   tickLabel(V(3.28,1.15),'x = '+d+' cm')
  }else if(id===87){
   if(one)for(let j=0;j<=14;j++){
    let v=j*(5*a+12.5*b)/14,X=4*v/(a+sqrt(a*a+2*b*v))-5;
    line(V(X,-2.18),V(X,2.18),pale,.9,true)
   }
   const A=V(-5+10*r,0);
   if(two){vec(add(A,V(0,.71)),V(1.4*y/(a+5*b),0),'E');vec(A,V(1.41*y*d/(a+5*b)/5,0),'F')}
   sphere(A,.27,d<0);tickLabel(V(0,-2.48),'φ = '+fmt(x)+' V')
  }else if(id===75){
   const on=t<60,k=x*b/a;
   path([V(-1.64,1.7),V(-4,1.7),V(-4,.48)],pale,lw*1.6);
   path([V(1.64,1.7),V(4,1.7),V(4,-1.65),V(-4,-1.65),V(-4,-.42)],pale,lw*1.6);
   if(on)line(V(-4,.48),V(-4.87,-.4),white,2);dot(V(-4,.48));dot(V(-4.87,-.4));dot(V(-4,-.42));
   path([V(-4.87,-.4),V(-4.87,-.8)],white,lw);
   path([V(-4.87,-1.14),V(-4.87,-1.65),V(-4,-1.65)],white,lw);
   line(V(-5.31,-.8),V(-4.43,-.8),white,2);
   line(V(-5.12,-1.14),V(-4.62,-1.14),white,2);
   if(!on)line(V(-4,.48),V(-4,-.42),white,2);
   box(V(0,-1.65),1.7,.56,.5,.7+k);at('R',V(0,-2.33));
   if(one)for(let j=0;j<Math.round(5*k);j++)path(curve(s=>V((2.11+.17*j)*cos(s*tau),1.7+(.52+.15*j)*sin(s*tau))),hair,lw);
   path(curve(s=>V(-1.64+3.28*s,1.7+.4*sin(tau*s*10),.4*cos(tau*s*10)),1,180),white,lw*1.9);
   if(two){vec(V(4,1.14),V(0,-2.15*k),'I');vec(V(0,.3),V(2.38*y/a,0),'ε',pale)}
   tickLabel(V(1.25,-.55),on?'电源接通':'移去电源')
  }else if(id===76){
   const C=V(-.56,0),radius=.61*(1+u),A=add(C,P(.67,radius));
   if(one){
    path(arc(C,radius),white,1.4*lw);
    for(let j=2;j<=4;j++)path(arc(C,j*.61),hair,lw,true)
   }
   sphere(C,.61,true);
   if(three){
    let D=add(C,V(-radius,0));
    ghost(C,D);at('r = '+fmt(1+u)+' R',add(C,V(-2.7,-.55)));
    at('M',add(C,V(0,-.12)))
   }
   if(two){
    vec(A,P(.67+pi/2,1.38/sqrt(1+u)),'v');
    vec(A,P(.67+pi,min(radius,1.66/(1+u)**2)),'F',pale)
   }
   sphere(A,.15);at('T = '+fmt(z)+' h',V(3.35,-1.55))
  }else if(id===77){
   const L=.59-2.72*r,h=1.92*y/d;
   for(let j=-5;j<5;j++)line(V(j,.59),V(j+1,.59),pale,1.7);
   for(let j=0;j<14;j++){
    let X=-4.96+((j*39)%99)/10,B=.73-((j*43)%35)/10;
    if(abs(X)>1.62)line(V(X,B),V(X+.49,B),hair);
   }
   path([V(-1.43,L-.44),V(-1.43,L+h),V(1.43,L+h),V(1.43,L-.44)],white,lw*2);
   line(V(-1.43,L),V(1.43,L),white,2.2);
   if(two)for(let j=0;j<38;j++){
    const f=h=>abs((h%2)-1);
    dot(V(-1.3+2.6*f(j*.23+r*(2+j%4)),L+.08+(1.92-.16)*y/d*f(j*.177+r*(j%3+2))),.061)
   }
   if(one){for(let j=0;j<=10;j++)line(V(2.8,.59-j*.272),V(3.03,.59-j*.272),pale);ghost(V(1.43,L),V(3,L))}
   if(three){vec(V(2.36,.59),V(0,L-.59),'h');at(fmt(t,1)+' m',V(4,0))}
  }else if(id===78){
   for(let j=0;j<256;j++){
    const A=V(-4.66+.282*(j%16),2.14-Math.floor(j/16)*.282);
    if((j*111+19)%256<Math.round(y*2.56))sphere(A,.1);
    else if(one)path(arc(A,.068,0,tau,10),hair,.9*lw)
   }
   if(two){bar(.91,0,y/100,3.8);at(fmt(y)+'%',V(2.69,.72))}
   tickLabel(V(2.69,-.92),'t = '+fmt(w,1)+' 天')
  }else if(id===79){
   const F=(v,p)=>V(-4.13+2.3*(v-1),-2.22+4.2*(p/a-1)/2),A=F(1,a),B=F(1,a*b),C=F(d,a*b),D=F(d,a);
   vec(V(-4.62,-2.55),V(9.47,0),'V',pale);vec(V(-4.62,-2.55),V(0,5.1),'p',pale);
   if(one)for(let j=1;j<25;j++){let k=1+(d-1)*j/25;line(F(k,a),F(k,a*b),hair)}
   path([A,B,C,D,A],pale,1.7*lw);
   if(two)for(const [start,stop] of [[A,B],[B,C],[C,D],[D,A]])vec(add(mul(start,.78),mul(stop,.22)),mul(add(stop,mul(start,-1)),.39),'');
   if(three)for(const [name,U,s] of [['A',A,-1],['B',B,-1],['C',C,1],['D',D,1]])at(name,add(U,V(.3*s,.3)));
   sphere(F(y,x),.184);at('W = '+fmt(z,1)+' J',V(2.32,2.46))
  }else if(id===42){
   const F=k=>V(-4.73+6.38*k,-1.88+3.72*k),A=F(r);
   const foot=(k,s)=>add(F(k),V(.12,-.24,s*.245));
   for(let s of [-1,1])line(foot(0,s),foot(1,s),pale,2.3);
   for(let j=0;j<=15;j++)line(foot(j/15,-1),foot(j/15,1),hair,1.2);
   if(one){
    for(let j=0;j<=5;j++){
     const B=F(j/5);
     if(j)ghost(V(-4.73,B[1]),B);
     line(V(-4.88,B[1]),V(-4.62,B[1]),pale,1.5)
    }
    line(F(0),V(-4.73,F(1)[1]),pale);
    ghost(V(-4.73,A[1]),A)
   }
   if(two)vec(A,mul(V(1.5,.875),w/sqrt(b*b+10*d)),'v');
   if(three)at('h = '+fmt(t)+' m',add(A,V(-.28,.78)));
   sphere(A,.28);
   for(const [k,e,name] of [[1.1,x,'Eₖ'],[0,y,'Eₚ'],[-1.1,z,'E']]){
    bar(2.39,k,e/z,2.36);at(name,V(2.04,k))
   }
  }else if(id===72){
   let D=P(t*rad,2.54);
   if(one){ghost(D,V(D[0],0));ghost(D,V(0,D[1]))}
   if(two)vec(O,V(4.28,0),'x',pale);
   vec(O,D,'F');dot(O);tickLabel(V(-3.96,2.18),'kg·m/s²')
  }else if(id===73){
   box(V(-2.66,0),.28,4.62,.45);sphere(V(-2.66,-2.26),.45);
   line(V(-2.66,-2.1,.28),V(-2.66,-2.1+r*4.23,.28),white,4);
   if(one)for(let j=0;j<=10;j++)line(V(-2.27,-2.1+j*.423),V(-1.98,-2.1+j*.423),pale);
   box(V(1.66,0),3.54,1.18,.77,1.51);spring(-.06,0,3.46);
   if(two)vec(V(.36,1.24),V(2.6,0),'I');tickLabel(V(1.71,-1.42),'U = '+fmt(y)+' V')
  }else if(id===74){
   const F=k=>V(0,-2.03+15.52*k*(1-k)),A=F(r);
   if(one)for(let j=0;j<=10;j++)dot(F(j/10),.075);
   if(two)vec(add(A,[.58,0,0]),V(0,1.21*y/a),'v');
   if(three)vec(add(A,[-.58,0,0]),V(0,-.7),'g',pale);
   sphere(A,.24);floor(-1,1,-2.28)
  }else if(id===60){
   const before=r<.5,coord=V(before?-4+8*r:8*r-4,1.2*abs(2*r-1));
   for(let j=0;j<32;j++){let D=P(2.399*j,sqrt(j)*.22);sphere(D,.229,j%2)}
   for(let k=0;k<(before?4:1);k++)sphere(add(coord,P(k*pi/2,before?.18:0)),.177,k%2);
   if(one)ghost(V(-4,1.2),O);if(two)vec(O,V(3.77,1.13),'');
   tickLabel(V(0,-2.08),before?'A = '+a+'   Z = '+b:'A′ = '+z+'   Z′ = '+w)
  }else if(id===61){
   const A=V(u*1.42,d*1.42-1.22);
   let scale=1.8/max(1,x,abs(q[4])*hypot(u+1.5,d),abs(q[5])*hypot(u-1.5,d));
   for(let j of [-1,1]){let D=V(2.13*j,-1.22),v=j<0?a:b;
    if(one)ghost(D,A);
    if(two)vec(A,mul(V(u-j*1.5,d),scale*q[j<0?4:5]),'','#bbb');
    sphere(D,.31,v<0);tickLabel(add(D,[0,-.85,0]),v+' nC')
   }
   vec(A,mul(V(y,z),scale),'E');dot(A)
  }else if(id===62){
   let X1=-.42-r*4.1*b/max(a,b),X2=.42+r*4.1*a/max(a,b);
   floor();
   for(let j of [-1,1]){
    let X=j<0?X1:X2; sphere(V(X,-.58),.41,j<0);
    if(two)vec(V(X,.2),V(j*1.27*sqrt(d/12),0),'p');tickLabel(V(X,1.1),j<0?'m₁':'m₂')
   }
   if(one)ghost(O,V(0,-1.81))
  }else if(id===63||id===67){
   const values=id===63?[x,y,z]:[y,x,z],names=id===63?['ΔU','Q','W']:['E','W','Q'];
   let m=id===63?max(abs(a+b),abs(a),abs(b),1):a*10;
   if(one)ghost(V(0,-2.52),V(0,2.52));
   values.forEach((v,k)=>{let h=1.63*(1-k),L=4.42*v/m;box(V(L/2,h),max(.04,abs(L)),.56,.65,k===0?1.65:1);
    if(two)at(names[k],V(-5.07,h));tickLabel(V(L/2,h+.58),+fmt(v)+' '+(id===63?'J':'kJ'))
   })
  }else if(id===64||id===71){
   const A=id===64?-4.68+(y*9.36/max(8*b,8*d+a)):y/8,B=id===64?-4.68+(z*9.36/max(8*b,8*d+a)):z/8;
   for(let k of [0,1]){
    const X=k?B:A,Y=k?-1.26:1.26;
    line(V(-5,Y-.53),V(5,Y-.53),hair,2);
    box(V(X,Y),1.36,.49,.86,k?1:1.56);
    for(let h of [-.42,.42])sphere(V(X+h,Y-.38,.37),.16,true);
    if(two)vec(V(X,Y+.73),V(.31*(id===64?(k?d:b):(k?b:a)),0),k?'v₂':'v₁');
    if(one)ghost(V(X,Y),V(X,0))
   }
   line(V(B,0),V(A,0));tickLabel(V((A+B)/2,.37),'Δx')
  }else if(id===65){
   if(one)for(let j=-2;j<=2;j++)vec(V(-4.8,j),V(9.6,0),'','#ffffff50');
   let n=P(t*rad),U=P(t*rad+pi/2),R=2.5*sqrt(b/200);
   path(curve(k=>add(mul(U,R*cos(k*tau)),V(0,0,R*sin(k*tau)))),white,2.2*lw);
   if(two)vec(O,mul(n,2.17),'n');tickLabel(V(-3.84,2.41),'B')
  }else if(id===66){
   let C=V(0,-.29);path(arc(C,2.55,.08*pi,.92*pi),pale,lw*1.7);
   for(let k=0;k<=30;k++){
    let U=P(pi*(.92-.84*k/30));line(add(C,mul(U,k%5?2.39:2.24)),add(C,mul(U,2.55)),pale)
   }
   vec(C,P(pi*(.92-.84*r),2.31),'');dot(C,.155);
   if(one)path([C,V(-3.65,-.29),V(-3.65,-1.8),V(3.65,-1.8),V(3.65,-.29),C],pale);
   box(V(0,-1.8),2.75,.59,.6,1.37);if(two)vec(V(-3.6,-1.18),V(1.4,0),'Iₛ');
   tickLabel(V(0,-2.76),'Rₛ = '+fmt(w)+' Ω')
  }else if(id===68){
   const F=k=>V(-4.8+9.6*k,-1.92+3.82*min(1,8*k/b,8*(1-k)/d));
   if(one){vec(V(-4.8,-1.92),V(10.1,0),'t');vec(V(-4.8,-1.92),V(0,4.56),'v')}
   if(two)line2([...curve(F,r),V(F(r)[0],-1.92)].map(project),null,0,'#ffffff30');
   trajectory(F);dot(F(r),.17);tickLabel(V(0,-2.54),'x = '+fmt(y)+' m')
  }else if(id===69){
   let F=k=>V(-5+10*k,1.33*sin(tau*1550/u*k));
   if(one)line(V(-5,0),V(5,0),hair);
   path(curve(F,1,420),white,1.74*lw);
   if(two)for(let j=0;j<min(14,Math.round(w));j++)dot(F((j/14+r)%1));
   tickLabel(V(0,-2.07),'λ = '+fmt(u,0)+' nm')
  }else if(id===70){
   for(let j=0;j<=60;j++){
    let X=j/6-5,offset=d*.11*sin(tau*(u*a/1000-X*.3));
    for(let h of [-1,0,1])sphere(V(X+offset,h*.86),.057);
    if(j===30)dot(V(X+offset,0),.16)
   }
   if(two)vec(V(-2,1.82),V(4,0),'u');
   if(one)ghost(V(0,-1.53),V(0,1.51));tickLabel(V(0,-2.04),'λ = '+fmt(w)+' m')
  }else  if(id===25||id===33||id===54){
   if(id===54){
    if(one)crossGrid();field(-1);
    const A=V(-3.8+7.6*r,0);if(two){let sc=1.65/max(y,z);vec(A,V(0,-sc*y),'Fₑ');vec(A,V(0,sc*z),'Fᵦ')}
    dot(A,.23);tickLabel(V(0,-2.9),x>1e-7?'↑':x< -1e-7?'↓':'F = 0')
   }else{
    if(one)for(let j=-4;j<=4;j++)ghost(V(j,-2.4),V(j,2.4));
    for(let j=-2;j<=2;j++)vec(V(-4.6,j),V(9.2,0),'','#ffffff50');
    let A=id===25?P(t*rad,2.42):V(-4+8*r,0);
    if(id===25){line(O,A,pale);dot(O);ghost(A,V(A[0],0))}
    else for(let k of [-1,1])box(V(4.38*k,0),.22,5,.72);
    if(two)vec(A,V(id===25?Math.sign(d)*1.65:1.6*sqrt(r),0),id===25?'F':'v');
    sphere(A,.25);tickLabel(add(A,[0,.57,0]),id===25?'q':' + ')
   }
  }else if(id===27){
   let h=-2+(.5*min(t,2)**2+2*clamp(t-2,0,2)+2*max(0,t-4)-.5*max(0,t-4)**2)*d*.39+(d<0?3.12:0);
   for(let k of [-2,2])line(V(k,-2.6),V(k,2.6),pale,2);
   box(V(0,h),3.76,.22,1.2);box(V(0,h+.19),1.64,.18,1.24,1.5);sphere(V(0,h+.76),.47);
   if(one)vec(V(-.85,h+.68),V(0,-1),'mg');
   if(two)vec(V(.85,h+.68),V(0,x/w),'N');
   tickLabel(V(3.64,0),y===0?'N = mg':y>0?'N > mg':'N < mg')
  }else if(id===28){
   let k=min(8/(a+b),3.9/b),shift=V(-a*k/2,-b*k*sin(d*rad)/2),B=add(shift,V(a*k,0)),A=add(shift,V(z*k,w*k));
   if(one)path([shift,B,add(B,P(d*rad,k*b))],pale,lw,true);
   if(two)vec(shift,V(z*k,w*k),'r');
   for(let D of [shift,A])sphere(D,.19);tickLabel(add(B,[0,-.48,0]),'A')
  }else if([29,41,44,50,53,56].includes(id)){
   const battery=()=>{for(let h of [-.17,.17])line(V(-4,h-.02),V(-4,h+.02));line(V(-4.71,.16),V(-3.29,.16),white,2);line(V(-4.4,-.16),V(-3.6,-.16),white,2)};
   function coil(){
    path(curve(k=>V(-1.6+3.2*k,1.69+.34*sin(tau*k*10),.34*cos(tau*k*10)),1,160),white,1.65*lw)
   }
   function res(X,Y,R){box(V(X,Y),1.64,.67,.55,1.14);tickLabel(V(X,Y+.74),R)}
   if(id===56){
    let size=.2+b*.44,L=3+r*5.5;
    box(O,L,size*2,size*2,1.2);
    if(one)for(let j=-1;j<=1;j+=2)ghost(V(L*j/2,-1.86),V(L*j/2,1.9));
    if(two){vec(V(-L/2,1.34),V(L,0),'L');vec(V(-1,-1.22),V(2,0),'I')}
    tickLabel(V(0,-2.16),'R = '+fmt(x)+' Ω')
   }else{
    const cap=id===44||id===53,parallel=id===50&&d===2;
    for(let h of [-1,1]){
     path([V(-4,h*.16),V(-4,h*1.68),V(id===53&&h===1?-1.6:4,h*1.68)],pale,lw*2);
     if(cap){line(V(4,h*1.68),V(4,h*.21),pale,2);line(V(3.1,h*.21),V(4.9,h*.21),white,2.3)}
     if(two&&id!==53)for(let j=0;j<8;j++)dot(V((j/8+(id===44?1-Math.exp(-t/w):r)*h*2+3)%1*8-4,h*1.68),.076)
    }
    if(!cap)line(V(4,-1.68),V(4,1.68),pale,2);
    if(id===53){if(two)vec(V(0,-2.26),V(-2*sin(t*rad),0),'I');line(V(-4,.2),V(-4,-.2));coil();line(V(1.6,1.68),V(4,1.68));tickLabel(V(0,2.56),'L')}
    else{battery();res(0,1.68,id===50?'R₁':'R')}
    if(parallel)path([V(-2,1.68),V(-2,0),V(2,0),V(2,1.68)],pale,lw*1.4);
    if(id===50)res(0,parallel?0:-1.68,'R₂');
    if(id===29){for(const s of [-1,1])path([V(2*s,1.68),V(2*s,0),V(.41*s,0)],pale,lw*1.4);path(arc(O,.41),white,1.3*lw);at('V',V(0,-.12))}
    if(one&&cap)for(let k=0;k<Math.round(5*abs(x)/(id===53?a*d:a));k++)for(let j of [-1,1])sign(V(3.26+.36*k,.55*j),j*x>0,.088);
    if(one&&!cap)vec(V(-1.8,-2.3),V(-2,0),'');
    tickLabel(V(-4.53,.64),id===53?'':' + ')
   }
  }else if(id===30||id===58){
   let n=id===58?q[4]+w:0,R=id===30?1.18:1.45,center=V(-1.65,0);
   function nucleus(C,R,N){
    for(let k=0;k<N;k++){
     let D=add(C,P(2.4*k,R*sqrt(k/N)));
     sphere(D,R*.24,k%3===1)
    }
   }
   nucleus(center,R,64);
   if(id===30){
    if(one)for(let j=0;j<14;j++){let v=P(tau*j/14);line(add(center,mul(v,1.51)),add(center,mul(v,1.58+r*1.14)),pale,1.4)}
    if(two)bar(.78,-.58,r,3.9);
    tickLabel(V(2.7,.48),'E = '+fmt(x)+' μJ');tickLabel(V(-1.65,-2.11),'M′ = '+fmt(a-b,3)+' u')
   }else{
    for(let k=0;k<n;k++){
     let C=V(1.5+k%3*1.34,1.02-Math.floor(k/3)*2);
     if(k<q[4])nucleus(C,.42,6);else dot(C,.15);
     if(two)at(k<q[4]?'α':'β⁻',add(C,[0,-.82,0]))
    }
    if(one)ghost(V(.2,0),V(5,0));tickLabel(V(-1.65,-2.36),'A = '+x+'   Z = '+y)
   }
  }else if(id===31||id===32||id===46||id===57){
   if(id===57){
    let X=-3+6.7*r;
    if(one)for(let k=1;k<5;k++)path(arc(V(-3.7,0),.56*k),k===4?pale:hair,lw);
    for(let h of [-3.7,X]){path(arc(V(h,0),.22),white,lw);if(h===X||a>0)dot(V(h,0),.08);else if(a<0)for(let j of [-1,1])line(V(h-.13,.13*j),V(h+.13,-.13*j))}
    if(two)vec(V(X,0),V(-Math.sign(y)*min(1.2,abs(y)/35),0),'F');
    tickLabel(V(X,1.12),'I₂')
   }else if(id===46){
    if(one)crossGrid();
    path(arc(O,2.29),white,lw*2);
    if(two){let h=y>0?-1:1;vec(V(-.6*h,2.28),V(1.2*h,0),'I')}
    bar(-1.43,0,w/a,2.86);tickLabel(V(0,-.76),'Φ')
   }else{
    if(one)for(let j=-2;j<=2;j++)vec(V(-4.8,j),V(9.6,0),'','#ffffff50');
    if(id===31){
     let v=V(-1.75*sin(t*rad),0,1.75*cos(t*rad)),h=V(0,2.05);
     path([[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].map(([j,k])=>add(mul(v,j),mul(h,k))),white,lw*2.8);
     if(two)vec(O,V(cos(t*rad)*2.4,0,sin(t*rad)*2.4),'n')
    }else{
     const U=P(t*rad,2.45);line(mul(U,-1),U,white,5);
     if(two)vec(O,U,'I');path(arc(O,.47),white,lw);if(x>1e-4)for(let h of [-1,1])line(V(-.29,h*.29),V(.29,-h*.29))
    }
    tickLabel(V(4.27,2.52),'B')
   }
  }else if(id===36){
   const X=-4.2+8.4*(b+u)/45;box(V(-4.42,0),.38,3,1.3);box(V(X,0),.25,2.26,1.3,1.52);
   for(let j=0;j<d;j++)spring(-4.2,(j-(d-1)/2)*.78,X+4.2);
   if(one)ghost(V(-4.2+8.4*b/45,-2),V(-4.2+8.4*b/45,2));
   if(two)vec(V(X,1.56),V(-u/10,0),'F');
   tickLabel(V(X,-1.8),'x = '+fmt(u,1)+' cm')
  }else if(id===37){
   const pos=n=>-2.43+.68*(n-1),n=q[4];
   for(let k=1;k<=8;k++){line(V(-4.7,pos(k)),V(.4,pos(k)),k===a||k===n?white:hair,k===n?2.7:1);if(three&&(k===a||k===n))at('n = '+k,V(-3.1,pos(k)+.22))}
   dot(V(-.64,pos(n)),.18);if(two)vec(V(-.64,pos(n)),V(0,pos(a)-pos(n)),'');
   if(one)path(curve(s=>V(.93+4*s,.32*sin(tau*(3+min(9,x))*s-10*r))),white,lw*1.5);
   tickLabel(V(3,1.26),'λ = '+fmt(y,1)+' nm')
  }else if(id===39||id===45){
   const D=V(-3.62,0),A=V(-1.83+r*6.12,0);
   if(one&&id===39&&a!==0)for(let j=0;j<12;j++){
    let U=P(j*pi/6);vec(add(D,mul(U,a>0?.78:2.03)),mul(U,a>0?1.25:-1.25),'','#ffffff80')
   }
   sphere(D,.56,id===39&&a<0);sphere(A,.4,id===39&&b<0);
   if(two)vec(A,V(1.6*Math.tanh((id===39?z:y)/15),0),'F');
   if(one&&id===45)ghost(D,A);tickLabel(V((A[0]+D[0])/2,-1.1),'r')
  }else if(id===47){
   for(let s of [-1,1]){
    const C=V(2.66*s,0),phase=rad*(s<0?b:t);
    path(arc(C,2.24),pale,lw*1.8);
    if(one)for(let j=-6;j<=6;j++){let mid=add(C,P(phase+pi/2,.34*j)),L=P(phase,sqrt(2.24**2-(.34*j)**2));line(add(mid,L),add(mid,mul(L,-1)),hair)}
    if(two)vec(C,P(phase,2.07),'');tickLabel(add(C,V(0,-2.82)),s<0?'I₀':fmt(z,1)+'%')
   }
  }else if(id===48){
   let R=2.56*sqrt(u/240);
   if(one)for(let k=-10;k<=10;k++){let X=k*d*.37;if(abs(X)<=2.88){line(V(-4.2,X),V(4.2,X),hair);line(V(X,-2.88),V(X,2.88),hair)}}
   if(two)line2(arc(O,R).map(project),white,lw,'#ffffff38');
   tickLabel(V(3.82,0),'S')
  }
 }
}
