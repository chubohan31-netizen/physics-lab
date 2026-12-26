from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pathlib import Path
import math
base=Path(__file__).parent
for alias,name in [('cn','simsun.ttc'),('bold','simhei.ttf')]:
 pdfmetrics.registerFont(TTFont(alias,'C:/Windows/Fonts/'+name))
pdf=canvas.Canvas(str(base/'sample.pdf'),pagesize=(595,842))
pdf.setTitle('高考物理 · 力学专项训练 | Physics Lab 原创练习卷')
pdf.setAuthor('物理引擎 · Physics Lab')
def text(x,y,txt,size=12,font='cn',align=False):
 pdf.setFont(font,size)
 (pdf.drawCentredString if align else pdf.drawString)(x,842-y,txt)
def line(x,y,X,Y):pdf.line(x,842-y,X,842-Y)
def arrow(x,y,X,Y):
 line(x,y,X,Y)
 a=math.atan2(y-Y,x-X)
 for b in (a-.42,a+.42):line(X,Y,X+5*math.cos(b),Y+5*math.sin(b))
def circle(x,y,r=4):pdf.circle(x,842-y,r,fill=1)
qs=[
(['某同学用平抛装置探究小球的运动。小球从距地面','5 m 的平台边缘以 12 m/s 的初速度水平飞出。忽略','空气阻力，取 g = 10 m/s²。小球落地点到抛出点','正下方的水平距离为（　　）'],['5 m','6 m','12 m','15 m']),
(['质量为 2 kg 的滑块从倾角为 30° 的固定斜面顶端','由静止释放，斜面长 10 m，滑块与斜面间的摩擦','因数为 0.20。取 g = 9.8 m/s²，最大静摩擦力近似','等于滑动摩擦力。下滑加速度约为（　　）'],['1.7 m/s²','3.2 m/s²','4.9 m/s²','6.6 m/s²']),
(['在光滑水平面上，质量为 2 kg 的小球 A 以 4 m/s','的速度向右运动，与静止的质量为 3 kg 的小球 B','发生一维完全弹性碰撞。取向右为正方向。碰撞','后瞬间，小球 A 的速度为（　　）'],['－0.8 m/s','0.8 m/s','1.6 m/s','3.2 m/s']),
(['将质量为 1 kg 的小球从离地 20 m 高处由静止','释放，忽略空气阻力。取 g = 10 m/s²，以地面为','零势能面。释放 1 s 后，小球的动能和重力势能','分别为（　　）'],['50 J，150 J','100 J，100 J','150 J，50 J','200 J，0 J']),
(['质量为 2 kg 的小球在水平面内做匀速圆周运动。','已知运动半径为 1.5 m，线速度大小为 3 m/s。小球','从图中 P 点出发，沿逆时针方向转动。运动中，','小球所受合力的大小为（　　）'],['3 N','6 N','9 N','12 N']),
(['一小船渡过宽为 30 m 的河流，水流速度为 2 m/s，','小船相对于水的速度大小为 4 m/s。船头由垂直','河岸方向向上游偏转 30°，保持航向不变。小船','到达对岸所用的时间约为（　　）'],['5.0 s','7.5 s','8.7 s','15.0 s'])]
for page in range(2):
 pdf.setLineWidth(.7)
 text(43,38,'PHYSICS LAB     /     MECHANICS',9,'Helvetica-Bold')
 text(458,38,'原创模拟卷   01',11,'bold')
 line(43,49,552,49)
 text(297.5,86,'高考物理力学专项训练',21,'bold',True)
 text(297.5,112,'单项选择题　　每题只有一个选项符合要求　　共 6 题',11,'cn',True)
 for j in range(3):
  n=page*3+j;top=163+j*208;body,ans=qs[n]
  text(46,top,str(n+1)+'.',14,'Helvetica-Bold')
  for k,txt in enumerate(body):text(68,top+k*23,txt,12.1)
  for k,txt in enumerate(ans):text(68+121*k,top+112,chr(65+k)+'. '+txt,11.5)
  pdf.saveState();pdf.translate(410,-top);pdf.setLineWidth(.95)
  if n==0:
   line(0,74,130,74);line(0,10,34,10);line(34,10,34,74);circle(34,6)
   arrow(39,6,77,6);text(49,0,'v',10,'Times-Italic');text(17,45,'h',11,'Times-Italic')
   pdf.setDash(2,2)
   for d in range(15):line(34+6*d,6+64*(d/15)**2,40+6*d,6+64*((d+1)/15)**2)
  if n==1:
   line(5,75,125,75);line(5,6,5,75);line(5,6,125,75)
   text(70,70,'30°',11)
   pdf.translate(33,-22);pdf.rotate(-30);pdf.rect(-11,0,22,14)
  if n==2:
   line(2,61,134,61);circle(22,52,9);circle(105,52,9);arrow(35,52,73,52)
   text(20,34,'A',12,'Times-Italic');text(102,34,'B',12,'Times-Italic')
  if n==3:
   line(19,76,111,76);circle(74,4,5);arrow(74,12,74,43)
   line(50,4,50,76);line(46,4,54,4);line(46,76,54,76);text(18,44,'20 m',10)
  if n==4:
   pdf.circle(64,842-40,41);circle(105,40);line(64,40,105,40);arrow(105,40,105,0)
   text(112,44,'P',11,'Times-Italic');text(79,34,'r',11,'Times-Italic');text(51,44,'O',11,'Times-Italic')
  if n==5:
   for y in (0,78):line(0,y,131,y)
   circle(63,78,3);arrow(63,78,28,17);arrow(63,39,107,39)
   pdf.setDash(3,3);line(63,78,63,0);text(36,46,'30°',10);text(79,30,'u',10,'Times-Italic')
  pdf.restoreState()
 line(43,781,552,781);text(43,805,'物理引擎　·　力学专项',10);text(464,805,'第 '+str(page+1)+' 页　共 2 页',10)
 pdf.showPage()
pdf.save()
