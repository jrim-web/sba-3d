import fitz,glob,json,warnings
from PIL import Image,ImageDraw
import sys
B=sys.argv[1];O='out/review';import os;os.makedirs(O,exist_ok=True);D=json.load(open('out/lines.json'))
def base(g,p,r,z):
    d=fitz.open(glob.glob(f'{B}/{g}')[0]);x=d[p].get_pixmap(matrix=fitz.Matrix(z,z),clip=fitz.Rect(*r));return Image.frombytes('RGB',(x.width,x.height),x.samples)
# 평면 1/100
z=3.4;im=base('A-263*',0,(1330,1050,1900,1450),z);k=1000/(35.2778/z);f=lambda x,y:(263+x*k,411+y*k);im=im.resize((im.width*2,im.height*2));d=ImageDraw.Draw(im)
for m,a,b,c,e in D['plan']:d.line([tuple(2*t for t in f(a,b)),tuple(2*t for t in f(c,e))],fill=(0,160,255) if m=='glass' else (255,0,60),width=3)
im.crop((300,600,3876,2720)).save(f'{O}/01_plan_overlay.png')
# 천장 1/200
z=7;im=base('A-701*',4,(985,1035,1250,1200),z);k=1000/(70.5556/z);d=ImageDraw.Draw(im);f=lambda p:(39+p[0]*k,128+p[1]*k)
for m,t in D['ceil']:d.polygon([f(p) for p in t],outline=(255,0,60) if m!='panel' else (0,120,255))
im.save(f'{O}/02_ceiling_overlay.png')
# 입면(필로티측): 도면은 남→북이 왼→오른쪽. X4열 = 2014px(1.7배율)
z=5;im=base('A-643*',2,(700,1250,1380,1400),z);s=5/1.7;X4=(2014/1.7+150-700)*z;FL=(382/1.7+1150-1250)*z;k=((2014-491)/1.7*z)/31.6;d=ImageDraw.Draw(im);f=lambda p:(X4-(p[0]-.55)*k,FL-p[1]*k)
for m,t in D['elev']:
    if m!='glass':d.polygon([f(p) for p in t],outline=(255,0,60))
im.save(f'{O}/03_elevation_overlay.png');print(im.size)
