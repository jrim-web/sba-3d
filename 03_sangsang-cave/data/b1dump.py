import json,sys
from PIL import Image,ImageDraw
S=40;X0,X1,Z0,Z1=-12,40,-12,40
im=Image.new('RGB',(int((X1-X0)*S),int((Z1-Z0)*S)),'white');d=ImageDraw.Draw(im)
col={'벽체':(40,40,40),'기둥':(200,0,0),'계단':(0,120,255),'실내문':(0,170,0),'창호':(0,200,200),'가구':(230,160,0),'슬래브':(225,225,225),'천장':None,'건축참고':(150,150,150),'원본':(120,0,160)}
out=[]
for l in open(r'C:/Users/user20251117/Desktop/gl-ai-studio/culture-gourmet/data/skp_faces.jsonl',encoding='utf8'):
  f=json.loads(l)
  if not f['p'].startswith('/B1'):continue
  P=[(v[0]/1000+.66,v[2]/1000,36.08-v[1]/1000) for v in f['v']]
  c=None
  for k,v in col.items():
    if k in f['p']:c=v;break
  if c is None:continue
  for t in f['t']:
    pts=[((P[i][0]-X0)*S,(P[i][2]-Z0)*S) for i in t]
    if '슬래브' in f['p']:d.polygon(pts,fill=c)
  for t in f['t']:
    pts=[((P[i][0]-X0)*S,(P[i][2]-Z0)*S) for i in t]
    if '슬래브' not in f['p']:d.polygon(pts,outline=c)
for x in range(X0,X1):
  d.line([((x-X0)*S,0),((x-X0)*S,im.height)],fill=(255,190,190) if x%5 else (255,80,80))
  d.text(((x-X0)*S+2,2),str(x),fill='red')
for z in range(Z0,Z1):
  d.line([(0,(z-Z0)*S),(im.width,(z-Z0)*S)],fill=(255,190,190) if z%5 else (255,80,80))
  d.text((2,(z-Z0)*S+2),str(z),fill='red')
im.save(sys.argv[1])
