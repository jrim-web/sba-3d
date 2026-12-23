# B1 상상케이브 재구성 평면 3안 — PLAYFUL RETRO POP
# 좌표: m, 1F 컬처고멧과 같은 원점(북서 유리 모서리), x 동쪽 · z 남쪽. 건축은 서울창조산업허브_모델링.skp B1(FL -5.4)
# 계단 밑(히든 · 이야기 굴 · 문 3곳)은 세 안 공통, 홀 배치만 다르다
import json,math,sys,os
sys.stdout.reconfigure(encoding='utf-8')
A=json.load(open(os.path.join(os.path.dirname(__file__),'arch.json')))
outdir=sys.argv[1]
RED='#d9291c';BUT='#f5c84a';COB='#2f4fbf';SKY='#a9cfea';PINK='#f3a7b5';SAGE='#9fc18f';TER='#e07a3f';CR='#f6efe3';CH='#c3c9cf';INK='#1d1d1f';OAK='#d9b98a';MUS='#e3a92c'
K=84;OX,OY=0,0
X=lambda x:OX+(x+.6)*K;Y=lambda z:OY+(z+.3)*K
PW,PH=25.8*K,9.6*K
g=[]
def esc(t):return t.replace('&','&amp;').replace('<','&lt;')
def T(x,y,s,z=15,w=500,c=INK,an='start',extra=''):return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{z}" font-weight="{w}" fill="{c}" text-anchor="{an}" {extra}>{esc(s)}</text>'
def da(d):return f'stroke-dasharray="{d}"' if d else ''
def R(x0,z0,x1,z1,f,rx=.04,st=INK,sw=1.4,op=1,dash=''):
  g.append(f'<rect x="{X(x0):.1f}" y="{Y(z0):.1f}" width="{(x1-x0)*K:.1f}" height="{(z1-z0)*K:.1f}" rx="{rx*K:.1f}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {da(dash)}/>')
def Cc(x,z,r,f,st=INK,sw=1.4,op=1,dash=''):
  g.append(f'<circle cx="{X(x):.1f}" cy="{Y(z):.1f}" r="{r*K:.1f}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {da(dash)}/>')
def L(pts,c=INK,w=1.4,dash='',cap='round'):
  d='M'+'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a,b in pts)
  g.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="{cap}" {da(dash)}/>')
def arc(cx,cz,r,a0,a1,c,w):
  p0=(cx+r*math.cos(a0),cz+r*math.sin(a0));p1=(cx+r*math.cos(a1),cz+r*math.sin(a1));big=1 if (a1-a0)%(2*math.pi)>math.pi else 0
  g.append(f'<path d="M{X(p0[0]):.1f} {Y(p0[1]):.1f}A{r*K:.1f} {r*K:.1f} 0 {big} 1 {X(p1[0]):.1f} {Y(p1[1]):.1f}" fill="none" stroke="{c}" stroke-width="{w*K:.1f}" stroke-linecap="round"/>')
def tag(n,x,z,c=INK):g.append(f'<circle cx="{X(x):.1f}" cy="{Y(z):.1f}" r="15" fill="{c}" stroke="#fff" stroke-width="2.5"/>'+T(X(x),Y(z)+5.5,str(n),15,800,'#fff','middle'))
def note(x,z,s,c='#555',z2=13,an='middle',w=600):g.append(T(X(x),Y(z),s,z2,w,c,an))
def poly(tris,f,st='none'):
  for t in tris:g.append(f'<path d="M{X(t[0][0]):.1f} {Y(t[0][1]):.1f}L{X(t[1][0]):.1f} {Y(t[1][1]):.1f}L{X(t[2][0]):.1f} {Y(t[2][1]):.1f}Z" fill="{f}" stroke="{st if st!="none" else f}" stroke-width=".6"/>')
def dim(xa,za,xb,zb,q,dx=0,dy=-7):
  L([(xa,za),(xb,zb)],'#1769c2',1.8);Cc(xa,za,.04,'#1769c2','none');Cc(xb,zb,.04,'#1769c2','none')
  g.append(T((X(xa)+X(xb))/2+dx,(Y(za)+Y(zb))/2+dy,q,14,700,'#1769c2','middle'))
def checker(x0,z0,x1,z1,s,c,op=1):
  i=0
  while x0+i*s<x1-1e-6:
    j=0
    while z0+j*s<z1-1e-6:
      if (i+j)%2==0:R(x0+i*s,z0+j*s,min(x0+(i+1)*s,x1),min(z0+(j+1)*s,z1),c,0,'none',0,op)
      j+=1
    i+=1
def pixel(x0,z0,x1,z1,s=.3):
  i=0
  while x0+i*s<x1-1e-6:
    j=0
    while z0+j*s<z1-1e-6:
      f=[COB,'#8fa6e6','#d8e2fa'][(i*7+j*3)%5%3];R(x0+i*s,z0+j*s,min(x0+(i+1)*s,x1),min(z0+(j+1)*s,z1),f,0,'none',0,.55);j+=1
    i+=1
def stripes(x0,z0,x1,z1,n,c1=RED,c2='#fff',vert=False):
  for k in range(n):
    if vert:a=x0+(x1-x0)*k/n;R(a,z0,a+(x1-x0)/n,z1,c1 if k%2==0 else c2,0,'none',0)
    else:a=z0+(z1-z0)*k/n;R(x0,a,x1,a+(z1-z0)/n,c1 if k%2==0 else c2,0,'none',0)
  R(x0,z0,x1,z1,'none',0,INK,1.2)

# ---------- 공통 ----------
def base():
  g.append(f'<rect x="0" y="0" width="{PW}" height="{PH}" fill="#fbf8f2"/>')
  R(8.6,.8,24.38,8.74,'#efe9de',0,'none',0)
  R(.72,5.1,8.5,8.45,'#f7c9d1',0,'none',0);R(.72,.58,4.68,5.0,'#f5c9a6',0,'none',0)
def arch():
  def area(t):return abs((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[2][0]-t[0][0])*(t[1][1]-t[0][1]))/2
  for t,h in A['S']:
    if area(t)<.5 and not any(abs(h-q)<.04 for q in(1.32,1.53,2.33,2.67,2.88,3.68,4.02,4.23,5.03,5.4,6.2)):
      v=int(232-h*10);poly([t],f'rgb({v},{v},{v+4})','#9a9aa0')
  for x0,z0,x1,z1 in((.6,.5,4.7,5.0),(.6,5.0,4.7,8.5),(4.7,.5,8.55,8.5)):R(x0,z0,x1,z1,'none',0,'#8a8a92',1.2,1,'3 5')
  L([(8.4,1.6),(7.2,2.6),(6.7,3.6),(6.7,4.35)],BUT,.28*K)
  poly(A['W'],'#3a3a3c');poly(A['C'],'#111');poly(A['G'],'#7fc3ea','#4aa3d6');poly(A['D'],'#9aa','none')
def stair():
  R(.72,4.98,8.5,5.1,'#5a5a5e',0,'none',0)
  R(8.6,5.15,8.98,8.3,BUT,.03,INK,1.4)
  for k in range(1,16):L([(8.6,5.15+k*.2),(8.98,5.15+k*.2)],'#a07a1c',1)
  R(8.6,6.2,8.98,7.35,'#ffd84d',.03,RED,3)
  g.append(f'<path d="M{X(8.55):.1f} {Y(6.2):.1f}A{1.15*K:.1f} {1.15*K:.1f} 0 0 0 {X(7.4):.1f} {Y(7.35):.1f}" fill="none" stroke="{RED}" stroke-width="1.6" stroke-dasharray="6 4"/>')
  L([(8.55,6.2),(7.4,6.2)],RED,1.6,'6 4')
  R(6.3,4.45,7.15,5.1,RED,.12,INK,1.6);L([(6.42,4.6),(6.42,4.95)],CH,3)
  R(7.3,4.6,8.35,4.95,SAGE,.05,INK,1.2)
  R(1.2,4.95,1.9,5.13,PINK,.02,COB,2.5)
  R(.8,5.3,1.75,8.35,OAK,.05,INK,1.4);R(1.75,5.5,2.65,8.15,'#e8cfa6',.05,INK,1.4)
  g.append(f'<path d="M{X(2.65):.1f} {Y(5.5):.1f}Q{X(3.15):.1f} {Y(6.82):.1f} {X(2.65):.1f} {Y(8.15):.1f}" fill="#e8cfa6" stroke="{INK}" stroke-width="1.4"/>')
  for z,c in((5.9,COB),(6.6,BUT),(7.3,RED),(7.95,COB)):R(1.85,z-.22,2.45,z+.22,c,.1,'none',0,.85)
  R(5.55,6.3,7.75,8.2,'#e7d0aa',.25,INK,1.4);Cc(6.65,7.25,.62,PINK,INK,1.6);Cc(6.65,7.25,.3,'#f8d5dc','none',0)
  L([(2.9,5.2),(5.6,5.2)],COB,6)
  R(.8,.66,2.5,.92,TER,.03,INK,1.2)
  for (x,z,c) in((1.4,1.9,BUT),(2.3,2.6,COB),(1.3,3.3,PINK),(2.2,4.15,RED),(1.25,4.4,SAGE),(3.6,1.6,BUT)):Cc(x,z,.27,c,INK,1.1)
  Cc(1.85,3.05,.35,'none','#b25a1f',1.4,1,'4 3')
  L([(4.7,2.3),(4.7,2.8)],TER,7);R(4.72,2.95,4.92,4.85,TER,.02,INK,1.2)
  for n,x,z in(('A',9.45,6.75),('B',6.72,3.95),('C',1.55,5.55),('H',4.4,7.0),('S',2.9,1.9),('F',5.35,3.3)):tag(n,x,z,'#555')
  note(3.35,1.3,'머리 위 1.32 m · 어린이만',"#b25a1f",12);note(3.4,5.85,'머리 위 2.67 m',COB,12);note(6.6,5.85,'머리 위 4.02 m',COB,12)
def niches():   # 창가 굴 — 남쪽 창마다 색이 다른 독서 니치
  R(8.95,7.95,15.5,8.72,CR,.06,INK,1.4)
  for x0,x1,c in((9.35,10.95,RED),(11.85,13.15,BUT),(14.1,15.35,COB)):R(x0,8.05,x1,8.66,c,.25,INK,1.4);R(x0+.15,8.12,x1-.15,8.6,'#fff',.2,'none',0,.35)
def northshelf(x1=16.0):   # 북쪽 앞표지 서가
  bays=[RED,BUT,COB,PINK,SAGE,TER,RED];n=int((x1-9.05)/.98+.01)
  for i in range(n):
    x0=9.05+i*.98;R(x0,.78,x0+.98,1.18,bays[i%7],.02,INK,1.2)
    for q in(.2,.45,.7):L([(x0+q,.84),(x0+q+.18,.84)],'#fff',2)
def phones(xs,z0=.86,w=.5):
  for x in xs:R(x-w/2,z0,x+w/2,z0+.38,RED,.05,INK,1.4);Cc(x,z0+.19,.07,'#111','none',0)
def arcades(zs,x0=23.6,kid=-1):
  for i,z in enumerate(zs):
    R(x0,z-.34,24.33,z+.34,BUT if i==kid else COB,.08,INK,1.4);R(x0,z-.24,x0+.18,z+.24,'#111',.03,'none',0);Cc(x0-.45,z,.17,[RED,PINK][i%2],INK,1.1)
def inspect():
  for x0,x1 in((18.88,19.62),(23.18,23.92)):R(x0,.86,x1,1.45,'none',0,'#888',1.2,1,'4 3')
def shoes(x0,z0,x1,z1):
  R(x0,z0,x1,z1,SAGE,.06,INK,1.4);n=int((z1-z0)/.29)
  for k in range(1,n+1):L([(x0,z0+k*(z1-z0)/(n+1)),(x1,z0+k*(z1-z0)/(n+1))],'#4d6b45',1)
def poles(pts):
  for x,z in pts:Cc(x,z,.33,'none',RED,2.2,1,'5 4');Cc(x,z,.06,RED,RED,1)
def sight(o,ps):
  for p in ps:L([o,p],'#e0409a',1.6,'7 5')
def labels():
  note(18.9,9.2,'주출입구',INK,15,'middle',800);g.append(f'<path d="M{X(18.9)} {Y(9.12)-18}v-22m-7 9l7-9l7 9" stroke="{INK}" stroke-width="2.4" fill="none"/>')
  note(7.5,.25,'1F 로 오르는 계단 ↑',"#666",13);note(19.25,.62,'점검문',"#888",11);note(23.55,.62,'점검문',"#888",11)
  note(12.5,9.15,'남쪽 창 (복도 쪽)','#4aa3d6',13);note(2.6,9.15,'회색 계단 = 머리 위로 지나가는 계단','#777',12)

# ---------- A 레트로 골목 ----------
def planA():
  base()
  # 골목 길 바닥(입구 → 북쪽 → 서쪽 계단까지 ㄱ자) + 노란 중앙선
  R(16.7,.85,20.45,8.74,'#e2ddd3',0,'none',0);R(8.6,1.18,16.7,2.88,'#e2ddd3',0,'none',0)
  L([(18.55,8.5),(18.55,2.05),(9.2,2.05)],BUT,5,'26 16')
  for k in range(5):R(16.1+k*.13,5.8,16.16+k*.13,6.95,'#fff',0,'none',0)
  for k in range(5):R(20.0,2.0+k*.3,20.4,2.14+k*.3,'#fff',0,'none',0)
  # 놀이터 광장(슈즈오프) — 버터 바닥 + 레드 놀이 선
  R(8.72,2.9,16.0,8.72,'#fbe3a0',.35,'#d1a321',2)
  for x,z in((10.2,7.2),(11.2,7.2),(12.2,7.2)):Cc(x,z,.4,'none',RED,2.2)
  L([(14.2,3.4),(15.6,3.4),(15.6,4.8)],RED,2.2)
  pixel(20.6,.85,24.36,4.72);R(20.6,4.85,24.36,8.74,CR,0,'none',0)
  arch();stair();niches();northshelf();inspect()
  # 놀이 블록 섬(낮은 책장 + 위에 앉음) · 방석
  for x0,z0,x1,z1,c in((9.4,3.35,11.1,4.35,RED),(12.1,3.8,13.9,4.8,COB),(10.3,5.4,12.0,6.4,PINK),(13.2,5.8,14.9,6.8,SAGE)):R(x0,z0,x1,z1,c,.35,INK,1.5);R(x0+.15,z0+.15,x1-.15,z1-.15,'#fff',.25,'none',0,.3)
  for x,z,c in((9.6,5.2,BUT),(12.9,7.2,TER),(14.6,4.4,BUT),(15.3,7.1,COB)):Cc(x,z,.24,c,INK,1.1)
  # 버스정류장 부모 벤치 + 신발장
  R(16.0,2.95,16.7,5.65,'none',.05,RED,1.8,1,'6 4');R(16.08,3.05,16.55,5.55,SAGE,.12,INK,1.4);Cc(16.35,2.82,.16,RED,INK,1.2)
  shoes(16.05,7.05,16.5,8.45)
  phones((17.25,17.8,18.35),w=.45)
  # 가게 앞면(차양) — 오락실 · 마켓
  for z0,z1 in((.9,1.85),(3.55,4.72)):stripes(20.2,z0,20.55,z1,int((z1-z0)/.18),COB,'#fff')
  stripes(20.2,4.85,20.55,6.55,9,RED,'#fff');R(20.55,4.72,24.36,4.85,'#5a5a5e',0,'none',0)
  arcades((1.35,2.3,3.25,4.15),kid=3);R(21.0,4.15,22.5,4.6,SAGE,.12,INK,1.4)
  R(20.6,4.95,21.1,6.45,RED,.1,INK,1.6);R(20.62,7.9,21.1,8.5,CH,.05,INK,1.4)
  for x0 in(21.9,22.8):R(x0,4.92,x0+.86,5.36,'#eaf4fb',.04,INK,1.4)
  R(22.0,6.6,23.1,7.6,BUT,.35,INK,1.4);stripes(23.97,5.0,24.33,8.35,16);R(21.35,8.46,22.85,8.7,OAK,.02,INK,1)
  sight((16.3,4.3),((12.0,5.0),(9.2,6.8),(18.6,8.6)))
  dim(13.3,1.18,13.3,2.9,'1,700',26,5);dim(16.7,7.6,20.45,7.6,'3,750');dim(15.9,5.8,15.9,6.95,'1,150',-30,5)
  for n,x,z in((1,18.9,7.7),(2,20.85,5.7),(3,22.5,7.1),(4,22.6,2.0),(5,17.8,1.75),(6,16.35,4.3),(7,16.3,7.75),(8,11.6,4.95),(9,12.5,7.65),(10,12.5,1.6),(11,18.55,4.3)):tag(n,x,z)
  note(12.3,3.2,'놀이터 광장 · 신발 벗음',RED,16,'middle',800);note(22.5,4.45,'',)
  return dict(code='A',name='레트로 골목',sub='입구에서 계단까지 이어지는 ㄱ자 골목 — 양쪽에 놀이터와 가게가 늘어선다',col=COB,
   items=[('주출입구','골목 길이 시작되는 곳. 노란 중앙선이 계단까지 안내'),('마켓 카운터 + 책 소독기','가게 앞면의 창구처럼 골목을 봄'),('마켓','줄무늬 차양 굿즈 벽 · 매대 · 냉장고 진열'),('오락실','오락기 4대(1대는 어린이 높이) · 대기 의자'),('공중전화 골목','북쪽 끝 공중전화 3대, 점검문은 비움'),('버스정류장 벤치','부모 자리. 놀이터를 보고 앉음, 정류장 표지'),('신발장','건널목 입구 옆. 걸터앉는 높이'),('놀이 블록 섬','낮은 책장 위에 앉는 둥근 블록 4개'),('창가 굴 3칸','남쪽 창마다 다른 색 니치'),('북쪽 앞표지 서가','골목 벽을 가게 진열대처럼'),('골목 길','폭 3.75 m, 건널목 · 중앙선 그래픽')],
   zones=[((RED,CR),'마켓','레드 차양 · 크림'),((BUT,RED),'놀이터 광장','버터 바닥 · 레드 놀이 선'),((COB,'#8fa6e6'),'오락실','코발트 차양 · 픽셀 타일'),(('#e2ddd3',BUT),'골목','웜 그레이 · 노란 중앙선')],
   pros=['길 하나로 동선이 가장 명확함 — 입구 · 계단 · 각 구역이 모두 골목에 면함','가게 앞면 · 차양 · 건널목으로 「일상 공간」 위트가 가장 강함'],
   cons=['골목 폭만큼 라운지가 동쪽으로 덜 넓어짐','부모 자리가 골목 쪽 한 줄 벤치뿐'],
   stats=[('약 47 석','부모 7 · 어린이 40'),('3,750','골목 폭'),('약 42 ㎡','홀 슈즈오프')])

# ---------- B 원형 마당 ----------
def planB():
  base()
  checker(16.35,6.3,20.5,8.74,.35,'#f2b7ad');pixel(20.55,.85,24.35,5.5);R(20.55,5.62,24.36,8.74,CR,0,'none',0)
  R(8.72,2.9,15.55,8.72,SKY,.35,'#5d8fbd',2);R(9.0,3.15,15.3,7.75,'none',.25,'#fff',2.2)
  arch();stair();niches();northshelf();inspect()
  cx,cz=12.4,5.3;arc(cx,cz,1.75,math.radians(15),math.radians(285),BUT,.42)
  Cc(cx,cz,.62,CR,RED,3);Cc(cx,cz,.36,'#fff',RED,1.2)
  for x,z,c in((11.2,4.55,PINK),(13.55,4.3,RED),(13.75,6.1,COB),(11.05,6.2,SAGE),(12.4,6.55,TER)):Cc(x,z,.24,c,INK,1.2)
  L([(15.55,2.95),(15.55,5.3)],'#fff',4,'10 7');shoes(15.55,5.42,15.97,8.05)
  R(17.4,2.95,18.8,5.5,MUS,.7,INK,1.6);R(18.03,3.25,18.17,5.2,'#b9801a',.07,'none',0);poles(((18.1,3.25),(18.1,4.22),(18.1,5.2)))
  R(20.75,4.92,22.95,5.36,SAGE,.12,INK,1.4)
  for k in range(15):x=20.65+k*.23;R(x,5.44,x+.08,5.66,COB,.01,RED,1.1)
  arcades((1.45,2.45,3.45,4.45),kid=3);phones((20.95,21.75,22.55))
  R(20.65,6.0,21.15,7.35,RED,.1,INK,1.6);R(20.65,7.5,21.15,8.15,CH,.05,INK,1.4)
  for x0 in(22.15,23.05):R(x0,5.74,x0+.86,6.2,'#eaf4fb',.04,INK,1.4)
  R(21.95,6.95,23.05,7.85,BUT,.35,INK,1.4);stripes(23.97,6.35,24.33,8.35,10);R(21.35,8.46,22.85,8.7,OAK,.02,INK,1)
  sight((18.1,4.22),((13.9,5.3),(9.0,6.8),(23.4,2.5),(18.9,8.6)))
  dim(13.3,1.18,13.3,2.9,'1,700',26,5);dim(15.97,3.6,17.4,3.6,'1,450');dim(18.8,3.6,20.55,3.6,'1,750')
  for n,x,z in((1,18.9,7.85),(2,20.4,6.65),(3,22.5,7.4),(4,22.75,2.0),(5,21.75,1.65),(6,21.85,4.55),(7,17.7,2.55),(8,16.35,6.6),(9,12.4,5.3),(10,12.5,7.65),(11,12.5,1.6)):tag(n,x,z)
  note(12.0,2.62,'원형 마당 · 신발 벗음',RED,16,'middle',800)
  return dict(code='B',name='원형 마당',sub='가운데 둥근 마당을 중심으로 — 부모 아일랜드에서 모든 구역이 보인다 (v1 다듬음)',col=RED,
   items=[('주출입구','레드 · 크림 체커 바닥'),('안내 · 대출 카운터','책 소독기를 바로 옆에'),('마켓 숍','줄무늬 굿즈 벽 · 매대 · 냉장고 진열'),('오락실','오락기 4대(1대는 어린이 높이)'),('공중전화','레드 3대, 북쪽 벽'),('지하철 벤치','부모 대기석 + 코발트 · 레드 핀 스크린'),('부모 아일랜드','머스터드 등맞댄 소파 + 레드 폴 조명'),('신발장','걸터앉는 단 높이 400'),('원형 마당','둥근 책섬 + 버터 튜브 벤치 + 방석'),('창가 굴 3칸','남쪽 창마다 다른 색 니치'),('북쪽 앞표지 서가','칸마다 다른 색 뒤판')],
   zones=[((RED,CR),'입구 · 숍','1F 레드를 이어받음'),((SKY,BUT,RED),'원형 마당','하늘 바닥 · 버터 · 레드'),((RED,MUS),'부모 아일랜드','레드 폴 · 머스터드'),((COB,RED),'오락실','코발트 · 레드 핀 · 픽셀 타일')],
   pros=['부모 아일랜드 한 자리에서 라운지 · 오락실 · 입구가 다 보임','둥근 마당이 공간의 중심이 되어 사진 한 장으로 읽힘'],
   cons=['기존 안(둥근 라운지)과 구성이 가장 비슷함','홀 가운데 섬 때문에 동선이 둘로 나뉨'],
   stats=[('약 47 석','부모 11 · 어린이 36'),('1,450 · 1,750','섬 양쪽 통로'),('약 40 ㎡','홀 슈즈오프')])

# ---------- C 컬러 하우스 ----------
def house(x0,z0,x1,z1,c,door='s'):
  R(x0,z0,x1,z1,c,.06,INK,1.8);R(x0+.12,z0+.12,x1-.12,z1-.12,'#fff',.03,'none',0,.45)
  if (x1-x0)>(z1-z0):L([(x0+.1,(z0+z1)/2),(x1-.1,(z0+z1)/2)],INK,1.2,'8 5')
  else:L([((x0+x1)/2,z0+.1),((x0+x1)/2,z1-.1)],INK,1.2,'8 5')
  w=min(x1-x0,z1-z0)*.4
  if door=='s':R((x0+x1)/2-w/2,z1-.14,(x0+x1)/2+w/2,z1+.02,'#fbf8f2',.0,'none',0)
  if door=='w':R(x0-.02,(z0+z1)/2-w/2,x0+.14,(z0+z1)/2+w/2,'#fbf8f2',0,'none',0)
def planC():
  base()
  R(8.72,2.9,15.8,8.72,'#dcebd2',.35,'#7fa06c',2)
  checker(17.2,7.2,20.5,8.74,.35,'#f2b7ad')
  arch();stair();niches();northshelf();inspect()
  # 읽는 집 두 채(지붕 선 = 점선), 방석 마당
  house(9.5,3.35,11.6,5.05,BUT);house(12.4,3.35,14.5,5.05,PINK)
  for x,z,c in((10.4,6.3,COB),(11.6,6.9,RED),(13.0,6.2,TER),(14.4,6.8,SAGE),(12.4,7.45,BUT)):Cc(x,z,.26,c,INK,1.1)
  # 부모 관람석 2단 + 신발장
  R(15.85,2.95,16.35,5.8,'#f0c36a',.08,INK,1.4);R(16.35,2.95,16.85,5.8,MUS,.08,INK,1.4)
  for z in(3.5,4.4,5.3):Cc(16.6,z,.12,'#fff','none',0,.6)
  shoes(15.85,7.2,16.3,8.45);L([(15.82,5.95),(15.82,7.1)],'#fff',4,'10 7')
  # 공중전화 부스 세 칸(유리 앞면)
  for i in range(3):x0=17.25+i*.9;R(x0,1.55,x0+.82,2.35,RED,.06,INK,1.6);L([(x0+.1,2.35),(x0+.72,2.35)],'#7fc3ea',4);Cc(x0+.41,1.75,.08,'#111','none',0)
  # 패밀리 테이블 + 레드 폴 조명
  R(17.4,3.7,20.1,4.5,OAK,.4,INK,1.6);poles(((17.9,4.1),(19.6,4.1)))
  for x in(17.7,18.3,18.9,19.5):Cc(x,3.45,.17,RED,INK,1.1);Cc(x,4.75,.17,BUT,INK,1.1)
  # 오락실 박스 — 코발트 핀 앞면
  pixel(21.05,.85,24.36,4.4)
  for k in range(11):z=.95+k*.23;R(20.9,z,21.1,z+.08,COB,.01,RED,1.1)
  R(21.05,4.4,24.36,4.52,'#5a5a5e',0,'none',0)
  arcades((1.4,2.35,3.3),kid=-1);R(21.6,3.7,22.15,4.25,BUT,.08,INK,1.4);Cc(21.88,3.45,.15,PINK,INK,1.1)
  # 마켓 키오스크 — 빨간 작은 집, 서쪽 창구가 카운터
  R(21.0,5.3,23.0,7.6,RED,.08,INK,2);R(21.15,5.45,22.85,7.45,'#f6d6d0',.03,'none',0)
  R(21.15,5.7,21.6,7.2,CR,.05,INK,1.2);L([(21.0,5.75),(21.0,7.15)],'#fff',5)
  L([(21.1,6.45),(22.9,6.45)],INK,1.2,'8 5')
  R(20.6,7.9,21.1,8.5,CH,.05,INK,1.4);stripes(23.97,5.0,24.33,8.35,16);R(21.35,8.46,22.85,8.7,OAK,.02,INK,1)
  sight((16.6,4.4),((10.5,4.2),(12.2,6.3),(9.1,6.8)));sight((18.75,4.1),((22.6,2.4),(18.9,8.6)))
  dim(13.3,1.18,13.3,2.9,'1,700',26,5);dim(16.85,6.1,20.9,6.1,'4,050');dim(23.0,6.3,23.97,6.3,'970')
  for n,x,z in((1,18.9,7.0),(2,21.38,6.45),(3,22.3,6.9),(4,22.7,2.0),(5,18.15,1.25),(6,18.75,5.15),(7,16.35,2.6),(8,16.07,6.9),(9,10.55,4.2),(10,12.5,7.65),(11,12.5,1.6),(12,13.45,4.2)):tag(n,x,z)
  note(12.2,2.62,'방석 마당 · 신발 벗음',RED,16,'middle',800)
  return dict(code='C',name='컬러 하우스',sub='콘텐츠마다 색이 다른 작은 집 — 방 속의 방들이 모인 동네',col=MUS,
   items=[('주출입구','레드 · 크림 체커 바닥'),('마켓 키오스크 창구','빨간 작은 집의 서쪽 창이 안내 · 대출 · 계산대'),('마켓 키오스크','바깥벽이 진열장, 동쪽 벽은 줄무늬 굿즈 벽'),('오락실 박스','코발트 핀으로 둘러싼 방, 오락기 3대 + 어린이용 1대'),('공중전화 부스','유리 앞면 부스 3칸, 북쪽 점검문 앞은 비움'),('패밀리 테이블','부모 · 아이가 함께 앉는 긴 테이블 + 레드 폴 조명'),('부모 관람석','2단 계단 벤치, 마당을 내려다봄'),('신발장','관람석 끝, 걸터앉는 높이'),('버터 하우스','들어가 앉아 읽는 작은 집'),('창가 굴 3칸','남쪽 창마다 다른 색 니치'),('북쪽 앞표지 서가','칸마다 다른 색 뒤판'),('핑크 하우스','작은 집 두 번째 채, 입구는 마당 쪽')],
   zones=[((RED,'#f6d6d0'),'마켓 키오스크','레드 집 · 연분홍 속'),(('#dcebd2',BUT,PINK),'방석 마당','세이지 바닥 · 버터 · 핑크 집'),((MUS,OAK,RED),'부모 자리','머스터드 관람석 · 오크 테이블'),((COB,RED),'오락실 박스','코발트 핀 · 레드 엣지')],
   pros=['구역마다 색 덩어리가 분명해 레퍼런스의 컬러 블로킹에 가장 가까움','부모 자리가 두 종류(관람석 · 패밀리 테이블)'],
   cons=['작은 집 · 부스가 많아 시야가 가장 많이 끊김','키오스크 운영(판매 여부)에 따라 크기 조정 필요'],
   stats=[('약 54 석','부모 14 · 어린이 40'),('4,050','관람석 ~ 오락실 사이'),('약 41 ㎡','홀 슈즈오프')])

# ---------- 시트 ----------
def plan_svg(fn):
  global g;g=[];info=fn();labels()
  body=f'<clipPath id="pc{info["code"]}"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#pc{info["code"]})">'+''.join(g)+'</g>'
  return body,info
COMMON=[('A','책 서가 문','라운지 → 히든. 노란 블록을 당기면 열림'),('B','냉장고 문','계단 발치 → 히든. 노란 바닥 띠가 문까지'),('C','꼬마 비밀 문','히든 → 이야기 굴. 700 × 1,200'),('H','히든 아지트','해치 자리 · 2단 독서 계단 · 그림 벽'),('S','계단 밑 이야기 굴','어린이 전용 낮은 굴 · 방석'),('F','계단 발치','이야기 벽 · 작은 신발 칸 · 꼬마 입구')]
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
def sheet(fn,path):
  body,s=plan_svg(fn);W,H=2480,1754;o=[]
  o.append(f'<circle cx="104" cy="86" r="38" fill="{s["col"]}"/>'+T(104,100,s['code'],38,800,'#fff','middle')+T(162,86,f'B1 상상케이브 — {s["name"]}',42,800)+T(162,124,s['sub'],21,500,'#555')+f'<path d="M70 150H{W-70}" stroke="{INK}" stroke-width="3"/>')
  o.append(f'<g transform="translate(150,190)">{body}</g>')
  y0=1060
  for i,(a,b) in enumerate(s['items']):
    c=150 if i<6 else 900;y=y0+(i%6)*33
    o.append(f'<circle cx="{c+14}" cy="{y}" r="14" fill="{INK}"/>'+T(c+14,y+5,str(i+1),14,800,'#fff','middle')+T(c+40,y+6,a,17,700)+T(c+250,y+6,b,15,500,'#555'))
  y=y0+6*33+30;o.append(T(150,y,'계단 밑 — 세 안 공통',19,800))
  for i,(k,a,b) in enumerate(COMMON):
    c=150 if i<3 else 900;q=y+36+(i%3)*33
    o.append(f'<circle cx="{c+14}" cy="{q-6}" r="14" fill="#555"/>'+T(c+14,q-1,k,14,800,'#fff','middle')+T(c+40,q,a,17,700)+T(c+250,q,b,15,500,'#555'))
  cx0=1700;o.append(T(cx0,y0-6,'구역별 색',20,800))
  for i,(cs,a,b) in enumerate(s['zones']):
    q=y0+20+i*38
    for k,c in enumerate(cs):o.append(f'<rect x="{cx0+k*26}" y="{q}" width="24" height="24" rx="5" fill="{c}" stroke="#0002"/>')
    o.append(T(cx0+90,q+17,a,16,700)+T(cx0+260,q+17,b,14,500,'#555'))
  q=y0+190;o.append(T(cx0,q,'좋은 점',18,800,'#1f8a4c'))
  for i,t in enumerate(s['pros']):o.append(T(cx0,q+30+i*28,'+ '+t,15,500,'#333'))
  q+=100;o.append(T(cx0,q,'아쉬운 점',18,800,'#b33'))
  for i,t in enumerate(s['cons']):o.append(T(cx0,q+30+i*28,'− '+t,15,500,'#333'))
  q+=110
  for i,(a,b) in enumerate(s['stats']):o.append(T(cx0+i*240,q,a,24,800,s['col'] if s['col']!=MUS else '#c98a10')+T(cx0+i*240,q+24,b,14,500,'#555'))
  o.append(T(150,H-40,'건축(벽 · 기둥 · 창 · 계단)은 서울창조산업허브_모델링.skp B1 에서 뽑음. 홀 천장고 약 3.0 m · 매달지 않음 · 바닥 파지 않음. 가구 치수는 계획 단계 추정. 분홍 점선 = 부모 시선',13,500,'#888'))
  o.append(f'<path d="M{150+X(8.6)} {190+PH+18}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(150+X(8.6),190+PH+42,'0',13)+T(150+X(13.6),190+PH+42,'5 m',13,500,INK,'middle'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}');return body,s
bodies=[sheet(f,os.path.join(outdir,f'plan_{c}.html')) for f,c in((planA,'A'),(planB,'B'),(planC,'C'))]
# 3안 비교
W,H=2480,1754;o=[T(70,90,'B1 상상케이브 — 평면 3안',44,800)+T(70,130,'PLAYFUL RETRO POP · 계단 밑 히든 · 이야기 굴 · 문 3곳은 공통, 홀 구성만 다름',21,500,'#555')+f'<path d="M70 156H{W-70}" stroke="{INK}" stroke-width="3"/>']
sc=.505;pw=PW*sc
for i,(body,s) in enumerate(bodies):
  x=70+(i%2)*(pw+80);y=200+(i//2)*(PH*sc+290)
  o.append(f'<circle cx="{x+28}" cy="{y+4}" r="26" fill="{s["col"]}"/>'+T(x+28,y+15,s['code'],28,800,'#fff','middle')+T(x+68,y+14,s['name'],30,800)+T(x+68+len(s['name'])*32,y+14,s['sub'].split(' — ')[0],17,600,'#666'))
  o.append(f'<g transform="translate({x},{y+44}) scale({sc})">{body.replace("id=\"pc","id=\"cp").replace("url(#pc","url(#cp")}</g>')
  q=y+44+PH*sc+34
  for k,t in enumerate(s['pros']):o.append(T(x,q+k*26,'+ '+t,15,500,'#2b6b45'))
  o.append(T(x,q+56,'− '+s['cons'][0],15,500,'#9b2a2a'))
  o.append(T(x,q+92,'   |   '.join(f'{a} ({b})' for a,b in s['stats']),16,700,'#333'))
x=70+pw+80;y=200+PH*sc+290
o.append(T(x,y+14,'세 안 공통',30,800))
for k,t in enumerate(['계단 밑 : 히든 아지트(문 A 책장 · B 냉장고 · C 꼬마 문) · 이야기 굴 · 계단 발치','남쪽 창가 굴 3칸 · 북쪽 앞표지 서가 · 오락기 웹툰 · 공중전화 오디오북 · 신발장','1F 레드는 입구 · 마켓에, 안으로 갈수록 색이 퍼짐(버터 · 코발트 · 핑크 · 세이지)','매달지 않음 · 바닥 파지 않음 · 모서리 둥글게 · 통로 1.2 m 이상 · 점검문 앞 비움']):o.append(T(x,y+64+k*34,'· '+t,16,500,'#333'))
svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
open(os.path.join(outdir,'plan_0.html'),'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
print('ok')
