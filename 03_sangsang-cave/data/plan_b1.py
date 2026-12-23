# B1 상상케이브 재구성 평면 v1 — PLAYFUL RETRO POP
# 좌표: m, 1F 컬처고멧과 같은 원점(북서 유리 모서리), x 동쪽 · z 남쪽. 건축은 서울창조산업허브_모델링.skp B1(FL -5.4) 에서 뽑음
import json,math,sys
sys.stdout.reconfigure(encoding='utf-8')
A=json.load(open('data/arch.json'))
out=sys.argv[1]
RED='#d9291c';BUT='#f5c84a';COB='#2f4fbf';SKY='#a9cfea';PINK='#f3a7b5';SAGE='#9fc18f';TER='#e07a3f';CR='#f6efe3';CH='#c3c9cf';INK='#1d1d1f';OAK='#d9b98a';MUS='#e3a92c'
K=84;OX,OY=150,215
X=lambda x:OX+(x+.6)*K;Y=lambda z:OY+(z+.3)*K
g=[]
def esc(t):return t.replace('&','&amp;').replace('<','&lt;')
def T(x,y,s,z=15,w=500,c=INK,an='start',extra=''):return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{z}" font-weight="{w}" fill="{c}" text-anchor="{an}" {extra}>{esc(s)}</text>'
def R(x0,z0,x1,z1,f,rx=.04,st=INK,sw=1.4,op=1,dash=''):
  g.append(f'<rect x="{X(x0):.1f}" y="{Y(z0):.1f}" width="{(x1-x0)*K:.1f}" height="{(z1-z0)*K:.1f}" rx="{rx*K:.1f}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {f"stroke-dasharray=\"{dash}\"" if dash else ""}/>')
def Cc(x,z,r,f,st=INK,sw=1.4,op=1,dash=''):
  g.append(f'<circle cx="{X(x):.1f}" cy="{Y(z):.1f}" r="{r*K:.1f}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {f"stroke-dasharray=\"{dash}\"" if dash else ""}/>')
def L(pts,c=INK,w=1.4,dash='',cap='round'):
  d='M'+'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a,b in pts)
  g.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="{cap}" {f"stroke-dasharray=\"{dash}\"" if dash else ""}/>')
def arc(cx,cz,r,a0,a1,c,w):
  p0=(cx+r*math.cos(a0),cz+r*math.sin(a0));p1=(cx+r*math.cos(a1),cz+r*math.sin(a1));big=1 if (a1-a0)%(2*math.pi)>math.pi else 0
  g.append(f'<path d="M{X(p0[0]):.1f} {Y(p0[1]):.1f}A{r*K:.1f} {r*K:.1f} 0 {big} 1 {X(p1[0]):.1f} {Y(p1[1]):.1f}" fill="none" stroke="{c}" stroke-width="{w*K:.1f}" stroke-linecap="round"/>')
def tag(n,x,z,c=INK):g.append(f'<circle cx="{X(x):.1f}" cy="{Y(z):.1f}" r="15" fill="{c}" stroke="#fff" stroke-width="2.5"/>'+T(X(x),Y(z)+5.5,str(n),15,800,'#fff','middle'))
def note(x,z,s,c='#555',z2=13,an='middle',w=600):g.append(T(X(x),Y(z),s,z2,w,c,an))
def poly(tris,f,st='none'):
  for t in tris:g.append(f'<path d="M{X(t[0][0]):.1f} {Y(t[0][1]):.1f}L{X(t[1][0]):.1f} {Y(t[1][1]):.1f}L{X(t[2][0]):.1f} {Y(t[2][1]):.1f}Z" fill="{f}" stroke="{st if st!="none" else f}" stroke-width=".6"/>')

# ---------- 바닥 구역 ----------
g.append(f'<clipPath id="pc"><rect x="{X(-.6)}" y="{Y(-.3)}" width="{25.8*K}" height="{9.6*K}"/></clipPath><g clip-path="url(#pc)"><rect x="{X(-.6)}" y="{Y(-.3)}" width="{25.8*K}" height="{9.6*K}" fill="#fbf8f2"/>')
# 홀 바탕
R(8.6,.8,24.38,8.74,'#efe9de',0,'none',0)
# 입구 체커 (레드 · 크림)
s=.35
for i in range(int((20.5-16.35)/s)):
  for j in range(int((8.74-6.3)/s)+1):
    if (i+j)%2==0:R(16.35+i*s,8.74-(j+1)*s,16.35+(i+1)*s,8.74-j*s,'#f2b7ad',0,'none',0)
# 오락실 픽셀 타일
s=.3
for i in range(int((24.35-20.55)/s)+1):
  for j in range(int((5.5-.85)/s)+1):
    x0=20.55+i*s;z0=.85+j*s
    if x0>=24.35 or z0>=5.5:continue
    f=[COB,'#8fa6e6','#d8e2fa'][(i*7+j*3)%5%3]
    R(x0,z0,min(x0+s,24.35),min(z0+s,5.5),f,0,'none',0,.55)
# 숍 바닥
R(20.55,5.62,24.36,8.74,CR,0,'none',0)
# 슈즈오프 라운지 바닥 (스카이 블루 + 흰 코트 선)
R(8.72,2.9,15.55,8.72,SKY,.35,'#5d8fbd',2)
R(9.0,3.15,15.3,7.75,'none',.25,'#fff',2.2)
# 히든 · 이야기 굴 바닥
R(.72,5.1,8.5,8.45,'#f7c9d1',0,'none',0)
R(.72,.58,4.68,5.0,'#f5c9a6',0,'none',0)
# ---------- 계단(건축) ----------
def area(t):return abs((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[2][0]-t[0][0])*(t[1][1]-t[0][1]))/2
for t,h in A['S']:
  if area(t)<.5 and not any(abs(h-q)<.04 for q in(1.32,1.53,2.33,2.67,2.88,3.68,4.02,4.23,5.03,5.4,6.2)):
    v=int(232-h*10);poly([t],f'rgb({v},{v},{v+4})','#9a9aa0')
# 위 계단참 테두리(점선)
for x0,z0,x1,z1 in((.6,.5,4.7,5.0),(.6,5.0,4.7,8.5),(4.7,.5,8.55,8.5)):R(x0,z0,x1,z1,'none',0,'#8a8a92',1.2,1,'3 5')
# 노란 바닥 띠 : 계단 발치 → 냉장고 문
L([(8.4,1.6),(7.2,2.6),(6.7,3.6),(6.7,4.35)],BUT,.28*K,'', 'round')
# ---------- 건축 벽 · 기둥 · 창 · 문 ----------
poly(A['W'],'#3a3a3c');poly(A['C'],'#111')
poly(A['G'],'#7fc3ea','#4aa3d6');poly(A['D'],'#9aa','none')

# ---------- 가구 ----------
# 11 북쪽 마켓 서가 (앞표지 진열, 칸마다 색)
bays=[RED,BUT,COB,PINK,SAGE,TER,RED]
for i,c in enumerate(bays):
  x0=9.05+i*.98;R(x0,.78,x0+.98,1.18,c,.02,INK,1.2)
  for q in(.2,.45,.7):L([(x0+q,.84),(x0+q+.18,.84)],'#fff',2)
# 10 창가 굴 — 남쪽 창마다 색이 다른 독서 니치
R(8.95,7.95,15.5,8.72,CR,.06,INK,1.4)
for x0,x1,c in((9.35,10.95,RED),(11.85,13.15,BUT),(14.1,15.35,COB)):
  R(x0,8.05,x1,8.66,c,.25,INK,1.4);R(x0+.15,8.12,x1-.15,8.6,'#fff',.2,'none',0,.35)
for x0,x1 in((9.0,9.3),(11.0,11.8),(13.2,14.05)):
  for k in range(int((x1-x0)/.16)):L([(x0+.05+k*.16,8.0),(x0+.05+k*.16,8.2)],'#8c6b4a',1)
# 9 원형 마당 — 둥근 책섬 + 버터 튜브 벤치 + 방석
cx,cz=12.4,5.3
arc(cx,cz,1.75,math.radians(15),math.radians(285),BUT,.42)
arc(cx,cz,1.75,math.radians(15),math.radians(285),'none',0)
Cc(cx,cz,.62,CR,RED,3);Cc(cx,cz,.36,'#fff',RED,1.2)
for a in range(8):L([(cx+.38*math.cos(a*.785),cz+.38*math.sin(a*.785)),(cx+.6*math.cos(a*.785),cz+.6*math.sin(a*.785))],'#8c6b4a',1)
for (x,z,c) in((11.2,4.55,PINK),(13.55,4.3,RED),(13.75,6.1,COB),(11.05,6.2,SAGE),(12.4,6.55,TER)):Cc(x,z,.24,c,INK,1.2)
# 신발 벗는 선 · 8 신발 보관함 겸 걸터앉는 단(h 400)
L([(15.55,2.95),(15.55,5.3)],'#fff',4,'10 7')
R(15.55,5.42,15.97,8.05,SAGE,.06,INK,1.4)
for k in range(1,9):L([(15.55,5.42+k*.29),(15.97,5.42+k*.29)],'#4d6b45',1)
# 7 부모 아일랜드 — 레드 폴 조명 + 머스터드 등맞댄 소파
R(17.4,2.95,18.8,5.5,MUS,.7,INK,1.6)
R(18.03,3.25,18.17,5.2,'#b9801a',.07,'none',0)
for z in(3.25,4.22,5.2):Cc(18.1,z,.33,'none',RED,2.2,1,'5 4');Cc(18.1,z,.06,RED,RED,1)
# 6 지하철 벤치(부모) + 코발트 핀 스크린
R(20.75,4.92,22.95,5.36,SAGE,.12,INK,1.4)
for x in(20.75,22.95):Cc(x,4.86,.05,CH,INK,1)
for k in range(15):x=20.65+k*.23;R(x,5.44,x+.08,5.66,COB,.01,RED,1.1)
# 4 오락기(웹툰) — 동쪽 벽, 마지막 한 대는 어린이 높이
for i,z in enumerate((1.45,2.45,3.45,4.45)):
  R(23.6,z-.36,24.33,z+.36,COB if i<3 else BUT,.08,INK,1.4);R(23.6,z-.25,23.78,z+.25,'#111',.03,'none',0);Cc(23.15,z,.17,RED if i!=1 else PINK,INK,1.1)
# 5 공중전화(오디오북) — 북쪽 벽, 점검문 앞은 비움
for x in(20.95,21.75,22.55):R(x-.25,.86,x+.25,1.24,RED,.05,INK,1.4);Cc(x,1.05,.07,'#111','none',0)
for x0,x1 in((18.88,19.62),(23.18,23.92)):R(x0,.86,x1,1.45,'none',0,'#888',1.2,1,'4 3')
# 2 안내 · 대출 카운터 + 책 소독기
R(20.65,6.0,21.15,7.35,RED,.1,INK,1.6);L([(20.68,6.05),(20.68,7.3)],CH,3)
R(20.65,7.5,21.15,8.15,CH,.05,INK,1.4)
# 3 마켓 숍 — PICK ME UP 냉장고 진열, 매대, 굿즈 벽(줄무늬 차양), 창가 진열
for x0 in(22.15,23.05):R(x0,5.74,x0+.86,6.2,'#eaf4fb',.04,INK,1.4);L([(x0+.08,6.13),(x0+.78,6.13)],'#7fc3ea',3)
R(21.95,6.95,23.05,7.85,BUT,.35,INK,1.4)
R(23.97,6.35,24.33,8.35,CR,.02,INK,1.4)
for k in range(10):R(23.97,6.35+k*.2,24.33,6.45+k*.2,RED,0,'none',0)
R(21.35,8.46,22.85,8.7,OAK,.02,INK,1)

# ---------- 계단 밑 : 히든 · 이야기 굴 · 계단 발치 ----------
# 히든 칸막이(북) · 서가 벽(동)
R(.72,4.98,8.5,5.1,'#5a5a5e',0,'none',0)
R(8.6,5.15,8.98,8.3,BUT,.03,INK,1.4)
for k in range(1,16):L([(8.6,5.15+k*.2),(8.98,5.15+k*.2)],'#a07a1c',1)
# 12 책 서가 문 A (1,150, 안으로 열림)
R(8.6,6.2,8.98,7.35,'#ffd84d',.03,RED,3)
g.append(f'<path d="M{X(8.55):.1f} {Y(6.2):.1f}A{1.15*K:.1f} {1.15*K:.1f} 0 0 0 {X(7.4):.1f} {Y(7.35):.1f}" fill="none" stroke="{RED}" stroke-width="1.6" stroke-dasharray="6 4"/>')
L([(8.55,6.2),(7.4,6.2)],RED,1.6,'6 4')
# 14 냉장고 문 B
R(6.3,4.45,7.15,5.1,RED,.12,INK,1.6);L([(6.42,4.6),(6.42,4.95)],CH,3)
g.append(f'<path d="M{X(6.3):.1f} {Y(5.1):.1f}A{.85*K:.1f} {.85*K:.1f} 0 0 0 {X(7.15):.1f} {Y(5.95):.1f}" fill="none" stroke="{RED}" stroke-width="1.4" stroke-dasharray="5 4"/>')
# 작은 신발 칸(냉장고 옆)
R(7.3,4.6,8.35,4.95,SAGE,.05,INK,1.2)
# 15 꼬마 비밀 문 C
R(1.2,4.95,1.9,5.13,PINK,.02,COB,2.5)
# 13 히든 아지트 : 2단 독서 계단 · 해치 조형 단 · 그림 벽
R(.8,5.3,1.75,8.35,OAK,.05,INK,1.4);R(1.75,5.5,2.65,8.15,'#e8cfa6',.05,INK,1.4)
g.append(f'<path d="M{X(2.65):.1f} {Y(5.5):.1f}Q{X(3.15):.1f} {Y(6.82):.1f} {X(2.65):.1f} {Y(8.15):.1f}" fill="#e8cfa6" stroke="{INK}" stroke-width="1.4"/>')
for z,c in((5.9,COB),(6.6,BUT),(7.3,RED),(7.95,COB)):R(1.85,z-.22,2.45,z+.22,c,.1,'none',0,.85)
R(5.55,6.3,7.75,8.2,'#e7d0aa',.25,INK,1.4);Cc(6.65,7.25,.62,PINK,INK,1.6);Cc(6.65,7.25,.3,'#f8d5dc','none',0)
L([(2.9,5.2),(5.6,5.2)],COB,6)
# 16 이야기 굴 : 방석 · 낮은 책 칸
R(.8,.66,2.5,.92,TER,.03,INK,1.2)
for (x,z,c) in((1.4,1.9,BUT),(2.3,2.6,COB),(1.3,3.3,PINK),(2.2,4.15,RED),(1.25,4.4,SAGE),(3.6,1.6,BUT)):Cc(x,z,.27,c,INK,1.1)
Cc(1.85,3.05,.35,'none','#b25a1f',1.4,1,'4 3')
# 꼬마 입구 (계단 발치 → 이야기 굴)
L([(4.7,2.3),(4.7,2.8)],TER,7)
# 17 이야기 벽
R(4.72,2.95,4.92,4.85,TER,.02,INK,1.2)

# ---------- 부모 시선 ----------
for p in((13.9,5.3),(9.0,6.8),(23.4,2.5),(18.9,8.6)):L([(18.1,4.22),p],'#e0409a',1.6,'7 5')

# ---------- 치수 ----------
def dim(xa,za,xb,zb,q,dx=0,dy=-7):
  L([(xa,za),(xb,zb)],'#1769c2',1.8);Cc(xa,za,.04,'#1769c2','none');Cc(xb,zb,.04,'#1769c2','none')
  g.append(T((X(xa)+X(xb))/2+dx,(Y(za)+Y(zb))/2+dy,q,14,700,'#1769c2','middle'))
dim(13.3,1.18,13.3,2.9,'1,700',26,5);dim(15.97,3.6,17.4,3.6,'1,450');dim(18.8,3.6,20.55,3.6,'1,750');dim(17.0,5.5,17.0,8.74,'3,250',-28,5);dim(8.98,6.0,10.65,6.0,'1,650')

# ---------- 이름표 ----------
for n,x,z in((1,18.9,7.85),(2,20.4,6.65),(3,22.5,7.4),(4,22.75,2.0),(5,21.75,1.65),(6,21.85,4.55),(7,17.7,2.55),(8,16.35,6.6),(9,12.4,5.3),(10,12.5,7.65),(11,12.5,1.6),(12,9.45,6.75),(13,4.4,7.0),(14,6.72,3.95),(15,1.55,5.55),(16,2.9,1.9),(17,5.35,3.3),(18,7.55,1.55)):tag(n,x,z)
note(12.0,2.62,'슈즈오프 라운지',RED,16,'middle',800)
note(4.0,8.75,'',)
note(3.4,5.85,'머리 위 2.67 m',COB,12);note(6.6,5.85,'머리 위 4.02 m',COB,12);note(3.35,1.3,'머리 위 1.32 m · 어린이만',"#b25a1f",12);note(2.6,9.15,'회색 계단 = 머리 위로 지나가는 계단','#777',12)
note(18.9,9.2,'주출입구',INK,15,'middle',800);g.append(f'<path d="M{X(18.9)} {Y(9.12)-18}v-22m-7 9l7-9l7 9" stroke="{INK}" stroke-width="2.4" fill="none"/>')
note(7.5,.25,'1F 로 오르는 계단 ↑',"#666",13)
note(19.25,.62,'점검문',"#888",11);note(23.55,.62,'점검문',"#888",11)
note(-.35,4.6,'서쪽 유리','#4aa3d6',12,'middle');g[-1]=g[-1].replace('<text ',f'<text transform="rotate(-90 {X(-.35):.1f} {Y(4.6):.1f})" ')
note(12.5,9.15,'남쪽 창 (복도 쪽)','#4aa3d6',13)

g.append('</g>')
# ---------- 머리 · 범례 ----------
W,H=2480,1754
head=f'<circle cx="104" cy="86" r="38" fill="{RED}"/>'+T(104,101,'B1',34,800,'#fff','middle')+T(162,86,'상상케이브 재구성 평면 v1',42,800)+T(162,124,'PLAYFUL RETRO POP — 다채로운 상상이 펼쳐지는 비밀 아지트',21,500,'#555')+f'<path d="M70 150H{W-70}" stroke="{INK}" stroke-width="3"/>'
# 색 띠: 1F 레드 → 계단 필름 → B1 확장
cy=86;x=W-760;head+=T(x,cy-28,'층을 잇는 색',15,700,'#555')
for i,(c,n) in enumerate(((RED,'1F 레드'),('url(#film)','계단 필름'),('url(#b1)','B1 확장'))):
  head+=f'<rect x="{x+i*235}" y="{cy-14}" width="215" height="34" rx="17" fill="{c}"/>'+T(x+i*235+107,cy+50,n,14,700,'#444','middle')
defs=f'<defs><linearGradient id="film"><stop offset="0" stop-color="{RED}"/><stop offset=".35" stop-color="{PINK}"/><stop offset=".7" stop-color="{BUT}"/><stop offset="1" stop-color="{SKY}"/></linearGradient><linearGradient id="b1"><stop offset="0" stop-color="{RED}"/><stop offset=".2" stop-color="{BUT}"/><stop offset=".4" stop-color="{SKY}"/><stop offset=".6" stop-color="{COB}"/><stop offset=".8" stop-color="{PINK}"/><stop offset="1" stop-color="{SAGE}"/></linearGradient></defs>'
items=[('주출입구','레드 · 크림 체커 바닥, 들어서면 부모 아일랜드와 라운지가 한눈에'),('안내 · 대출 카운터','책 소독기를 바로 옆에. 입구 쪽을 봄'),('마켓 숍','줄무늬 차양 굿즈 벽 · 둥근 매대 · 냉장고 진열(PICK ME UP)'),('오락실 웹툰','오락기 4대를 동쪽 벽에. 한 대는 어린이 높이'),('공중전화 오디오북','레드 공중전화 3대, 북쪽 벽. 점검문 앞은 비움'),('지하철 벤치','부모 대기석. 뒤는 코발트 · 레드 핀 스크린(시선은 통함)'),('부모 아일랜드','머스터드 등맞댄 소파 + 바닥에서 서는 레드 폴 조명'),('신발장 겸 걸터앉는 단','높이 400, 앉아서 벗고 바로 넣음'),('원형 마당','둥근 책섬 + 버터 튜브 벤치 + 방석'),('창가 굴 3칸','남쪽 창마다 레드 · 버터 · 코발트 니치'),('북쪽 마켓 서가','앞표지 진열, 칸마다 다른 색 뒤판'),('책 서가 문 A','라운지 → 히든. 노란 블록을 당기면 열림'),('히든 아지트','해치 조형 단 · 2단 독서 계단 · 그림 남기는 벽'),('냉장고 문 B','계단 발치 → 히든. 노란 바닥 띠가 문까지'),('꼬마 비밀 문 C','히든 → 이야기 굴. 700 × 1,200'),('계단 밑 이야기 굴','어린이 전용 낮은 굴, 방석 · 낮은 책 칸'),('계단 발치','이야기 벽 · 작은 신발 칸 · 꼬마 입구'),('1F 연결 계단','내려오면 노란 띠가 냉장고 문으로 이끎')]
leg=''
y0=1115;col=[150,950];rh=33
for i,(a,b) in enumerate(items):
  c=col[i//9];y=y0+(i%9)*rh
  leg+=f'<circle cx="{c+14}" cy="{y}" r="14" fill="{INK}"/>'+T(c+14,y+5,str(i+1),14,800,'#fff','middle')+T(c+40,y+6,a,17,700)+T(c+250,y+6,b,15,500,'#555')
# 색 구역
cx0=1760;leg+=T(cx0,y0-8,'구역별 색',20,800)
zones=[((RED,CR,CH),'입구 · 숍','1F 레드를 이어받음'),((SKY,BUT,RED),'슈즈오프 라운지','하늘 바닥 · 버터 · 레드'),((RED,MUS),'부모 아일랜드','레드 폴 · 머스터드'),((COB,RED,'#8fa6e6'),'오락실','코발트 · 레드 엣지 · 픽셀 타일'),((COB,PINK),'히든 아지트','코발트 벽 · 핑크 바닥'),((TER,BUT),'이야기 굴','테라코타 · 버터')]
for i,(cs,a,b) in enumerate(zones):
  y=y0+22+i*40
  for k,c in enumerate(cs):leg+=f'<rect x="{cx0+k*26}" y="{y}" width="24" height="24" rx="5" fill="{c}" stroke="#0002"/>'
  leg+=T(cx0+90,y+17,a,16,700)+T(cx0+250,y+17,b,14,500,'#555')
# 바뀐 점
y=1430;leg+=T(150,y,'기존 평면에서 바뀐 점',22,800)
chg=[('구역 자리는 그대로','라운지 가운데 · 히든과 이야기 굴은 계단 밑 · 디지털 북동 · 숍 남동 · 문 3곳 유지'),('신발 경계를 분명하게','노란 곡선 띠 대신 하늘색 슈즈오프 바닥 + 신발장 겸 단. 히든 · 이야기 굴도 신발을 벗고 들어감'),('부모 자리를 새로','레드 폴 아일랜드에서 라운지 · 오락실 · 입구가 한눈에(분홍 점선), 오락실 앞에는 지하철 벤치'),('일상 사물로 위트','냉장고 문 · 공중전화 · 오락기에 마켓 진열대 · 냉장고 진열장 · 지하철 의자 · 줄무늬 차양을 더함'),('색은 큰 면 단위로','구역마다 2~3색만, 레드는 입구 · 숍 · 포인트에 남겨 1F 와 이어짐'),('안전','매달지 않음 · 바닥 파지 않음 · 모서리 둥글게 · 통로 1.2 m 이상 · 낮은 굴은 들여다보는 둥근 창')]
for i,(a,b) in enumerate(chg):
  q=y+36+i*34;leg+=f'<circle cx="156" cy="{q-6}" r="5" fill="{RED}"/>'+T(172,q,a,17,700)+T(400,q,b,15,500,'#555')
# 숫자
seats=7+5+6+8+3+4+8+6
leg+=T(1760,1430,'숫자',22,800)
for i,(a,b) in enumerate((('약 190 ㎡','전체(홀 125 + 계단 밑 65)'),(f'약 {seats} 석','부모 11 · 어린이 36 (방석 포함)'),('약 70 ㎡','신발 벗는 넓이(라운지 · 히든 · 굴)'),('7 m × 4 단','북쪽 앞표지 서가'))):
  q=1470+i*42;leg+=T(1760,q,a,22,800,RED)+T(1930,q,b,15,500,'#555')
foot=T(150,H-40,'건축(벽 · 기둥 · 창 · 계단)은 서울창조산업허브_모델링.skp B1 에서 뽑음. 천장고 홀 약 3.0 m. 가구 치수는 계획 단계 추정. 스케일 1 칸 = 1 m',13,500,'#888')
# 스케일
sc=f'<path d="M{X(8.6)} {Y(9.6)+16}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(X(8.6),Y(9.6)+40,'0',13)+T(X(13.6),Y(9.6)+40,'5 m',13,500,INK,'middle')+f'<path d="M{X(-.3)} {Y(1.2)}l8 -32l8 32l-8 -8z" fill="{INK}"/>'+T(X(-.3)+8,Y(1.2)+20,'N',14,800,INK,'middle')
svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" font-family="Pretendard, Malgun Gothic, sans-serif">{defs}<rect width="{W}" height="{H}" fill="#f5f1ea"/>'+head+''.join(g)+sc+leg+foot+'</svg>'
open(out,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
print('ok',seats)
