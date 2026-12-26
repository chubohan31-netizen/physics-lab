// Expressions follow the selected plot and the current phase.
function expression(q){
 const [a,b,d]=p, result=reading(q[tab]),sym=names[tab][1],unit=names[tab][2];
 let form;
 switch(i){
 case 0: form=['v₀t','½gt²','gt'];break;
 case 1: form=['½at²','at','g sin θ − f/m'];break;
 case 2: form=['½gt²','gt','½mv²'];break;
 case 3: {
  let same=abs(q[2])<1e-8;
  form=[same?'ut − (u − v₀)t₁/2':'v₀t + ½at²',same?'u':'v₀ + at','v − u'];break
 }
 case 4: {
  let same=abs(q[0]-q[1])<1e-8;
  form=[same?'mv₀/(m + M)':'v₀ − μgt',same?'mv₀/(m + M)':'μmgt/M','x₁ − x₂'];break
 }
 case 5: form=['A cos(ωt)','−Aω sin(ωt)','−ω²x'];break;
 case 6: form=['(u − v sin θ)t','vt cos θ','v合 t'];break;
 case 7: form=['r cos(ωt)','r sin(ωt)','v²/r'];break;
 case 8: form=[t<1?'v₀':'v₀(m₁ − em₂)/(m₁ + m₂)',t<1?'0':'(1 + e)m₁v₀/(m₁ + m₂)','½m₁v₁² + ½m₂v₂²'];break;
 case 9: form=['a₀(1 − e cos E)','√[GM(2/r − 1/a₀)]','GM/r²'];break
 default:form=m.form
 }
 $('#equation').textContent=sym+' = '+form[tab]+' ≈ '+result+' '+unit
}
