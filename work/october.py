"""Build the four-page mechanics handout and its clickable regions.
Run with the folder containing the eight numbered paper screenshots as argument.
Only selected question regions are rendered into the final PDF.
"""
import json, sys, tempfile, subprocess
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pathlib import Path
root=Path(__file__).resolve().parent
source=Path(sys.argv[1])
# Source page, left margin, top and bottom of the printed question. Keep the original width.
src={2:'59d348',3:'4b7fd3',4:'c604ff',5:'76bff5',6:'99069f',7:'f7fb24'}
regions={
 3:[(2,103,442,1006)],
 5:[(2,81,1727,2072),(3,81,449,710)],
 6:[(3,83,711,1455)],
 7:[(3,90,1455,2073)],
 8:[(4,82,533,1074)],
 12:[(5,134,1390,2064),(6,82,442,703)],
 14:[(7,70,442,1354)]
}
width=1100
def question_pdf(n,name):
 blocks=regions[n]
 height=sum(bottom-top for _,_,top,bottom in blocks)
 q=Canvas(str(name)+'.pdf',pagesize=(width/2,height/2),invariant=1)
 offset=0
 for page,left,top,bottom in blocks:
  path=next(source.glob(src[page]+'*.jpg'))
  q.saveState()
  y=(height-offset)/2
  clip=q.beginPath()
  clip.rect(0,y-(bottom-top)/2,width/2,(bottom-top)/2)
  q.clipPath(clip,stroke=0)
  q.drawImage(str(path),-left/2,y-(2781-top)/2,640,2781/2)
  offset+=bottom-top
  q.restoreState()
 q.showPage()
 q.save()
 # Flatten the PDF clip so the exported handout contains no off-page phone UI or other questions.
 subprocess.run(['pdftoppm','-scale-to-x',str(width),'-scale-to-y',str(height),'-singlefile','-png',str(name)+'.pdf',str(name)],check=True)
 return height
pdfmetrics.registerFont(TTFont('cn','C:/Windows/Fonts/simhei.ttf'))
W,H=595,842
out=Canvas(str(root/'october.pdf'),pagesize=(W,H),invariant=1,pageCompression=1)
out.setTitle('27 届高三 10 月检测训练 · 物理（力学选题）')
out.setAuthor('物理引擎 · Physics Lab')
pages=[]
with tempfile.TemporaryDirectory() as temp:
 for pg,ns in enumerate([[3,5],[6,7],[8,12],[14]],1):
  out.setFont('cn',13)
  out.drawString(35,H-30,'27 届高三 10 月检测训练    物理')
  out.setFont('cn',10)
  out.drawRightString(560,H-30,'力学选题    /    '+str(pg)+'')
  out.setLineWidth(.65)
  out.line(35,H-40,560,H-40)
  y=58
  page=[]
  for n in ns:
   name=Path(temp)/str(n)
   w=536
   h=question_pdf(n,name)*w/width
   out.drawImage(str(name)+'.png',(W-w)/2,H-y-h,w,h)
   page.append(dict(number=n,box=[round(x,7) for x in [(W-w-10)/(2*W),(y-5)/H,(w+10)/W,(h+10)/H]]))
   y+=h
   if n!=ns[-1]:
    out.saveState()
    out.setStrokeGray(.85);out.line(36,H-y-11,559,H-y-11)
    out.restoreState();y+=22
  assert y<810, y
  out.setFont('Helvetica-Bold',8)
  out.drawString(36,17,'PHYSICS LAB     /     MECHANICS')
  out.setFont('cn',9)
  out.drawRightString(559,17,'第 '+str(pg)+' 页   共 4 页')
  out.showPage()
  pages.append(page)
out.save()
(root/'october.json').write_text(json.dumps(pages,indent=2),encoding='utf-8')

