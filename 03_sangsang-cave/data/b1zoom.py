import json,sys
from PIL import Image,ImageDraw,ImageFont
S=70;X0,X1,Z0,Z1=-1,26,-1.5,10
im=Image.new('RGB',(int((X1-X0)*S),int((Z1-Z0)*S)),'white');d=ImageDraw.Draw(im)
fnt=ImageFont.truetype('arial.ttf',11)
P2=lambda x,z:((x-X0)*S,(z-Z0)*S)
for x in range(-1,27):d.line([P2(x,Z0),P2(x,Z1)],fill=(255,200,200));d.text(P2(x+.05,Z0+.05),str(x),fill='red',font=fnt)
for z in range(-1,11):d.line([P2(X0,z),P2(X1,z)],fill=(255,200,200));d.text(P2(X0+.05,z+.05),str(z),fill='red',font=fnt)
labs=[]
for l in open(r'C:/Users/user20251117/Desktop/gl-ai-studio/culture-gourmet/data/skp_faces.jsonl',encoding='utf8'):
  f=json.loads(l)
  if not f['p'].startswith('/B1'):continue
  P=[(v[0]/1000+.66,v[2]/1000+5.4,36.08-v[1]/1000) for v in f['v']]
  if not any(X0<p[0]<X1 and Z0<p[2]<Z1 for p in P):continue
  p=f['p']
  if '계단' in p:
    for t in f['t']:
      a,b,c=[P[i] for i in t]
      nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]);ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
      n=(nx*nx+ny*ny+nz*nz)**.5 or 1
      if abs(ny/n)>.5:
        y=(a[1]+b[1]+c[1])/3;g=int(max(0,min(255,255-y*45)))
        d.polygon([P2(q[0],q[2]) for q in(a,b,c)],fill=(g,g,255),outline=(90,90,200))
  elif any(s in p for s in['벽체','기둥']):
    for t in f['t']:d.polygon([P2(P[i][0],P[i][2]) for i in t],outline=(0,0,0))
  elif any(s in p for s in['실내문','창호']):
    for t in f['t']:d.polygon([P2(P[i][0],P[i][2]) for i in t],outline=(0,160,0))
im.save(sys.argv[1])
