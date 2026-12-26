// Each sample lesson carries its printed question, not a paraphrase of the answer.
// Bracketed facts are linked in order to the corresponding line in the fixed data panel.
const lessons=[
 {
  stem:'某同学用平抛装置探究小球的运动。小球从距地面 [5 m] 的平台边缘以 [12 m/s] 的初速度水平飞出。忽略空气阻力，取 [g = 10 m/s²]。小球落地点到抛出点正下方的水平距离为（　　）',
  choices:['5 m','6 m','12 m','15 m'],
  data:[['平台高度','h','5 m'],['水平初速度','v₀','12 m/s'],['重力加速度','g','10 m/s²']],
  find:['水平距离','x'],
  equations:[['竖直自由落体','h = ½gt²'],['水平匀速运动','x = v₀t']],
  steps:[['先看竖直方向。小球从 5 m 高处下落，初始竖直速度为零。','t = √(2h/g) = 1 s'],['再看水平方向。用水平初速度乘以刚求出的飞行时间。','x = 12 × 1 m']],
  result:[2,'12 m','落地时间由高度决定。'],
  alt:'小球从高度为 h 的平台水平飞出，沿抛物线落地。',
  fig:'<path d="M9 42H54V115H9M9 115H215"/><path class="dash" d="M54 33Q137 33 202 112"/><path class="arr" d="M66 33H115"/><text x="84" y="22">v₀</text><text x="34" y="83">h</text><circle class="metal" cx="54" cy="33" r="9"/>'
 },
 {
  stem:'质量为 [2 kg] 的滑块从倾角为 [30°] 的固定斜面顶端由静止释放，斜面长 [10 m]，滑块与斜面间的摩擦因数为 [0.20]。取 [g = 9.8 m/s²]，最大静摩擦力近似等于滑动摩擦力。下滑加速度约为（　　）',
  choices:['1.7 m/s²','3.2 m/s²','4.9 m/s²','6.6 m/s²'],
  data:[['滑块质量','m','2 kg'],['斜面倾角','θ','30°'],['斜面长度','L','10 m'],['摩擦因数','μ','0.20'],['重力加速度','g','9.8 m/s²']],
  find:['下滑加速度','a'],
  equations:[['支持力','N = mg cos θ'],['滑动摩擦力','f = μN'],['沿斜面列式','ma = mg sin θ − f']],
  steps:[['先判断能否下滑。沿斜面的重力分量大于最大静摩擦力。','tan 30° ≈ 0.577 > 0.20'],['取沿斜面向下为正，代入支持力和摩擦力，约去质量。','a = 9.8(sin 30° − 0.20 cos 30°)']],
  result:[1,'3.2 m/s²','加速度沿斜面向下。'],
  alt:'静止释放的滑块位于倾角 30° 的固定斜面上。',
  fig:'<path d="M18 17V122H200Z"/><path d="M149 122A51 51 0 0 1 156 96"/><text x="116" y="113">30°</text><rect class="solid" x="51" y="8" width="40" height="28" rx="2" transform="rotate(30 51 36)"/>'
 },
 {
  stem:'在光滑水平面上，质量为 [2 kg] 的小球 A 以 [4 m/s] 的速度向右运动，与[静止]的质量为 [3 kg] 的小球 B 发生一维完全弹性碰撞。取向右为正方向。碰撞后瞬间，小球 A 的速度为（　　）',
  choices:['−0.8 m/s','0.8 m/s','1.6 m/s','3.2 m/s'],
  data:[['A 球质量','m_A','2 kg'],['A 球初速度','u_A','4 m/s'],['B 球质量','m_B','3 kg'],['B 球初速度','u_B','0 m/s']],
  links:[0,1,3,2],
  find:['碰后 A 球速度','v_A'],
  equations:[['动量守恒','m_A u_A = m_A v_A + m_B v_B'],['完全弹性正碰','v_B − v_A = u_A − u_B']],
  steps:[['向右为正。B 球起初静止，碰前总动量为 8 kg·m/s。代入质量和速度，得到','2v_A + 3v_B = 8'],['完全弹性正碰时，分离速率等于接近速率。','v_B = v_A + 4'],['代回第一式，消去 B 球的速度。','2v_A + 3(v_A + 4) = 8']],
  result:[0,'−0.8 m/s','负号表示 A 球碰后向左反弹。'],
  alt:'A 球在左侧以初速度向右运动，B 球在右侧静止。',
  fig:'<path d="M6 96H214"/><path class="dash" d="M8 101H212"/><circle class="metal" cx="42" cy="77" r="19"/><circle fill="url(#graphite)" cx="178" cy="77" r="19"/><path class="arr" d="M68 77H127"/><text x="34" y="46">A</text><text x="171" y="46">B</text><text x="78" y="63" style="font:14px Arial">4 m/s</text>'
 },
 {
  stem:'将质量为 [1 kg] 的小球从离地 [20 m] 高处由静止释放，忽略空气阻力。取 [g = 10 m/s²]，以地面为零势能面。释放 [1 s] 后，小球的动能和重力势能分别为（　　）',
  choices:['50 J，150 J','100 J，100 J','150 J，50 J','200 J，0 J'],
  data:[['小球质量','m','1 kg'],['初始高度','h','20 m'],['重力加速度','g','10 m/s²'],['下落时间','t','1 s']],
  find:['动能与重力势能','E_k，E_p'],
  equations:[['自由落体','v = gt，s = ½gt²'],['动能','E_k = ½mv²'],['重力势能','E_p = mg(h − s)']],
  steps:[['定位到第 1 秒，此时速度为 10 m/s，已下落 5 m，离地还有 15 m。'],['用速度求动能，用离地高度求重力势能。试着算出这两个值。','E_k = ½ × 1 × 10² J','E_p = 1 × 10 × 15 J']],
  result:[0,'50 J，150 J','两者相加为 200 J，与初始机械能相等。'],
  alt:'小球从距离地面 20 m 的高处向下做自由落体运动。',
  fig:'<path d="M35 120H183M86 16V120M80 16H92M80 120H92"/><text x="34" y="72">20 m</text><circle class="metal" cx="124" cy="16" r="10"/><path class="arr" d="M124 33V82"/>'
 },
 {
  stem:'质量为 [2 kg] 的小球在水平面内做匀速圆周运动。已知运动半径为 [1.5 m]，线速度大小为 [3 m/s]。小球从图中 P 点出发，沿逆时针方向转动。运动中，小球所受合力的大小为（　　）',
  choices:['3 N','6 N','9 N','12 N'],
  data:[['小球质量','m','2 kg'],['运动半径','r','1.5 m'],['线速度','v','3 m/s']],
  find:['合力大小','F'],
  equations:[['向心加速度','a = v²/r'],['牛顿第二定律','F = ma']],
  steps:[['速度方向沿切线变化，合力指向圆心。先求向心加速度。','a = 3²/1.5 = 6 m/s²'],['用质量乘以向心加速度，求出合力大小。','F = 2 × 6 N']],
  result:[3,'12 N','运动中合力大小不变，方向始终指向圆心。'],
  alt:'小球从圆的最右端 P 点沿逆时针运动，速度向上。',
  fig:'<circle cx="104" cy="67" r="55"/><path d="M104 67H159"/><circle cx="104" cy="67" r="2" class="solid"/><circle cx="159" cy="67" r="8" class="metal"/><path class="arr" d="M159 58V10"/><text x="87" y="84">O</text><text x="127" y="58">r</text><text x="173" y="72">P</text><text x="171" y="23">v</text>'
 },
 {
  stem:'一小船渡过宽为 [30 m] 的河流，水流速度为 [2 m/s]，小船相对于水的速度大小为 [4 m/s]。船头由垂直河岸方向向上游偏转 [30°]，保持航向不变。小船到达对岸所用的时间约为（　　）',
  choices:['5.0 s','7.5 s','8.7 s','15.0 s'],
  data:[['河宽','d','30 m'],['水流速度','u','2 m/s'],['静水船速','v','4 m/s'],['向上游偏角','θ','30°']],
  find:['渡河时间','t'],
  equations:[['垂直河岸的速度','v_⊥ = v cos θ'],['渡河时间','t = d / v_⊥']],
  steps:[['水流平行于河岸，横渡速度只取船速垂直河岸的分量。','v_⊥ = 4 cos 30° = 2√3 m/s'],['用河宽除以横渡速度，结果保留一位小数。','t = 30 / (2√3) s']],
  result:[2,'8.7 s','向上游的分速度恰好抵消水流速度。'],
  alt:'水流向右，船头向上游偏转 30°。',
  fig:'<path d="M9 15H211M9 118H211"/><path class="dash" d="M108 15V118"/><path class="arr" d="M108 118L59 33M128 65H194"/><path d="M108 80A38 38 0 0 0 89 85"/><text x="69" y="73">30°</text><text x="152" y="54">u</text><text x="46" y="52">v</text><circle cx="108" cy="118" r="4" class="solid"/>'
 }
];
function sketch(task){
 return '<svg viewBox="0 0 220 134" role="img" aria-label="'+task.alt+'" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round">'+
 '<defs><radialGradient id="pearl" cx=".3" cy=".18" r=".85"><stop stop-color="#fff"/><stop offset=".64" stop-color="#e3e3e5"/><stop offset="1" stop-color="#939397"/></radialGradient>'+
 '<radialGradient id="graphite" cx=".3" cy=".22" r=".82"><stop stop-color="#959598"/><stop offset=".64" stop-color="#454548"/><stop offset="1" stop-color="#171719"/></radialGradient>'+
 '<marker id="arrowhead" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path fill="currentColor" d="M0 0L6 3 0 6Z"/></marker></defs>'+task.fig+'</svg>'
}
