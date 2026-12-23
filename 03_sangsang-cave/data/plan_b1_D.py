# B1 상상케이브 ALT D — A 레트로 골목 + B 열린 마당 · 부모 자리, 새로 짠 평면
import os,sys,math
src=open(os.path.join(os.path.dirname(__file__),'plan_b1_3.py'),encoding='utf-8').read()
sys.argv=[sys.argv[0],sys.argv[1]]
exec(src[:src.index('# ---------- A 레트로 골목')])
outdir=sys.argv[1]
CX,CZ=12.3,5.3      # 상상 링 중심
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'

def terrazzo(x0,z0,x1,z1,n):
  import random;r=random.Random(5)
  for _ in range(n):
    x=r.uniform(x0+.05,x1-.05);z=r.uniform(z0+.05,z1-.05);c=r.choice([RED,BUT,COB,PINK,SAGE,TER])
    g.append(f'<rect x="{X(x):.1f}" y="{Y(z):.1f}" width="{r.uniform(3,7):.1f}" height="{r.uniform(3,6):.1f}" rx="1.5" fill="{c}" fill-opacity=".55" transform="rotate({r.uniform(0,90):.0f} {X(x):.1f} {Y(z):.1f})"/>')
def ring(r0,r1,a0,a1,f,st=INK):
  # 두께 있는 고리 조각(채움 + 윤곽)
  a0,a1=math.radians(a0),math.radians(a1);P=lambda r,a:(X(CX+r*math.cos(a)),Y(CZ+r*math.sin(a)))
  big=1 if a1-a0>math.pi else 0;p1,p2,p3,p4=P(r1,a0),P(r1,a1),P(r0,a1),P(r0,a0)
  g.append(f'<path d="M{p1[0]:.1f} {p1[1]:.1f}A{r1*K:.1f} {r1*K:.1f} 0 {big} 1 {p2[0]:.1f} {p2[1]:.1f}L{p3[0]:.1f} {p3[1]:.1f}A{r0*K:.1f} {r0*K:.1f} 0 {big} 0 {p4[0]:.1f} {p4[1]:.1f}Z" fill="{f}" stroke="{st}" stroke-width="1.5" stroke-linejoin="round"/>')
def at(r,a):return (CX+r*math.cos(math.radians(a)),CZ+r*math.sin(math.radians(a)))

def planD():
  base()
  # 골목 바닥 — 도로 선 대신 색 칩 테라조
  R(17.35,.85,20.45,8.74,'#e8e2d8',0,'none',0);R(8.6,1.18,17.35,2.88,'#e8e2d8',0,'none',0)
  terrazzo(17.35,.9,20.4,8.7,150);terrazzo(9.0,1.2,17.3,2.85,110)
  # 슈즈오프 마당 바닥
  R(8.72,2.9,16.0,8.72,'#f4ead8',.35,'#c9a56a',2)
  Cc(CX,CZ,1.55,SKY,'#5d8fbd',1.6);Cc(CX,CZ,1.3,'none','#fff',2.2);Cc(CX,CZ,.22,'#fff',RED,2)
  pixel(20.6,.85,24.36,4.72);R(20.6,4.85,24.36,8.74,CR,0,'none',0)
  arch()
  # --- 계단 밑(공통, 문 A 자리만 링 축에 맞춰 남쪽으로 내림) ---
  R(.72,4.98,8.5,5.1,'#5a5a5e',0,'none',0)
  R(8.6,5.15,8.98,8.3,BUT,.03,INK,1.4)
  for k in range(1,16):L([(8.6,5.15+k*.2),(8.98,5.15+k*.2)],'#a07a1c',1)
  R(8.6,5.2,8.98,6.35,'#ffd84d',.03,RED,3)
  g.append(f'<path d="M{X(8.55):.1f} {Y(6.35):.1f}A{1.15*K:.1f} {1.15*K:.1f} 0 0 1 {X(7.4):.1f} {Y(5.2):.1f}" fill="none" stroke="{RED}" stroke-width="1.6" stroke-dasharray="6 4"/>');L([(8.55,6.35),(7.4,6.35)],RED,1.6,'6 4')
  for z in(7.0,7.75):R(8.66,z-.18,8.92,z+.18,'#fff',.02,COB,2)          # 책장 틈 엿보기 창
  R(6.3,4.45,7.15,5.1,RED,.12,INK,1.6);L([(6.42,4.6),(6.42,4.95)],CH,3)
  R(5.45,5.18,6.2,5.95,SAGE,.04,INK,1.2)                                      # 냉장고 안 신발 칸
  for k in range(1,4):L([(5.45,5.18+k*.19),(6.2,5.18+k*.19)],'#4d6b45',1)
  R(1.2,4.95,1.9,5.13,PINK,.02,COB,2.5)
  R(.8,5.3,1.75,8.35,OAK,.05,INK,1.4);R(1.75,5.5,2.65,8.15,'#e8cfa6',.05,INK,1.4)
  g.append(f'<path d="M{X(2.65):.1f} {Y(5.5):.1f}Q{X(3.15):.1f} {Y(6.82):.1f} {X(2.65):.1f} {Y(8.15):.1f}" fill="#e8cfa6" stroke="{INK}" stroke-width="1.4"/>')
  for z,c in((5.9,COB),(6.6,BUT),(7.3,RED),(7.95,COB)):R(1.85,z-.22,2.45,z+.22,c,.1,'none',0,.85)
  R(5.55,6.3,7.75,8.2,'#e7d0aa',.25,INK,1.4);Cc(6.65,7.25,.62,PINK,INK,1.6);Cc(6.65,7.25,.3,'#f8d5dc','none',0)
  L([(2.9,5.2),(5.0,5.2)],COB,6)
  R(.8,.66,2.5,.92,TER,.03,INK,1.2)
  for (x,z,c) in((1.4,1.9,BUT),(2.3,2.6,COB),(1.3,3.3,PINK),(2.2,4.15,RED),(1.25,4.4,SAGE),(3.6,1.6,BUT)):Cc(x,z,.27,c,INK,1.1)
  Cc(4.7,2.5,.16,'#fff',TER,3)                                                # 이야기 굴 둥근 창(계단 발치에서 들여다봄)
  R(4.72,2.95,4.92,4.85,TER,.02,INK,1.2)
  niches();inspect()
  # 우편함 서가(북쪽 벽) — 앞표지 진열 + 작은 우편함 문
  bays=[RED,BUT,COB,PINK,SAGE,TER,RED]
  for i in range(7):
    x0=9.05+i*.98;R(x0,.78,x0+.98,1.18,bays[i],.02,INK,1.2)
    if i%2:
      for a in range(4):R(x0+.07+a*.22,.83,x0+.25+a*.22,1.12,'#fff',.02,INK,.8)
    else:
      for q in(.2,.45,.7):L([(x0+q,.84),(x0+q+.18,.84)],'#fff',2)
  # 상상 링 — 두 언덕(북 · 남)이 마당을 감싸고 동 · 서로 열림
  for a0,a1,seat,step in((205,335,BUT,'#fbe3a0'),(25,155,RED,'#f6b3a8')):
    ring(2.0,2.55,a0,a1,seat);ring(1.55,2.0,a0,a1,step)
    for k in range(1,9):a=a0+(a1-a0)*k/9;p,q=at(2.42,a),at(2.55,a);L([p,q],'#fff',1.6)
  for a,c in((0,RED),(180,COB)):                                              # 입구 아치 두 개
    p,q=at(2.3,a-27),at(2.3,a+27);L([p,q],c,7,'2 9');Cc(*p,.11,c,INK,1.2);Cc(*q,.11,c,INK,1.2)
  # 평상 — 신발 벗는 경계 + 가족 자리 + 아래 신발 서랍
  R(16.0,3.85,17.35,7.6,OAK,.12,INK,1.8)
  for z in(4.2,4.8,5.4,6.0,6.6,7.2):R(17.17,z-.24,17.33,z+.24,'#8c6b4a',.02,'none',0)
  R(16.25,5.25,16.85,5.95,CR,.06,INK,1.2)
  for x,z,c in((16.4,4.35,COB),(16.75,4.6,BUT),(16.45,6.6,PINK),(16.75,7.05,SAGE)):Cc(x,z,.2,c,INK,1)
  poles(((16.6,4.95),(16.6,6.95)))
  L([(16.0,2.95),(17.35,2.95)],'#fff',4,'10 7');R(16.05,3.05,17.3,3.75,'#d9cdb8',.05,'none',0,.8)
  # 골목의 숨은 사물들
  phones((17.15,17.7,18.25),w=.45)
  R(19.75,.86,20.4,1.5,'#eaf4fb',.05,INK,1.6);Cc(20.07,1.2,.13,RED,INK,1)        # 책 뽑기 자판기
  stripes(20.2,.9,20.55,3.45,12,COB,'#fff')
  for z in(1.4,2.2,3.0):Cc(20.25,z,.27,'#fff',INK,2);Cc(20.25,z,.17,'#9cc7e8','none',0)   # 빨래방 둥근 창
  stripes(20.2,4.85,20.55,6.55,9,RED,'#fff');R(20.55,4.72,24.36,4.85,'#5a5a5e',0,'none',0)
  for z in(5.25,6.3):Cc(19.6,z,.33,CR,INK,1.4);Cc(19.05,z,.15,BUT,INK,1);Cc(19.6,z+.48,.15,COB,INK,1)  # 가게 앞 테이블
  # 오락실 · 마켓
  arcades((1.35,2.3,3.25,4.15),kid=3);R(21.0,4.15,22.5,4.6,SAGE,.12,INK,1.4)
  R(20.6,4.95,21.1,6.45,RED,.1,INK,1.6);R(20.62,7.9,21.1,8.5,CH,.05,INK,1.4)
  for x0 in(21.9,22.8):R(x0,4.92,x0+.86,5.36,'#eaf4fb',.04,INK,1.4)
  R(22.0,6.6,23.1,7.6,BUT,.35,INK,1.4);stripes(23.97,5.0,24.33,8.35,16);R(21.35,8.46,22.85,8.7,OAK,.02,INK,1)
  # 부모 시선
  sight((16.55,5.6),((CX,CZ),(9.0,5.8),(18.9,8.6),(21.0,4.05)));sight((19.6,5.75),((20.6,7.4),(18.9,8.6)))
  dim(13.3,1.18,13.3,2.78,'1,600',26,5);dim(17.35,7.9,20.2,7.9,'2,850');dim(CX-1.55,CZ,CX+1.55,CZ,'3,100',0,-20);dim(16.0,7.9,17.35,7.9,'1,350',0,22)
  for n,x,z in((1,18.9,8.25),(2,20.85,5.7),(3,22.5,7.1),(4,22.6,2.0),(5,17.7,1.75),(6,20.05,1.85),(7,19.85,2.55),(8,19.0,5.8),(9,17.0,4.4),(10,CX,CZ-1.0),(11,CX,CZ+1.0),(12,12.5,7.65),(13,12.5,1.6),(14,16.65,3.4),(15,8.75,7.4)):tag(n,x,z)
  for n,x,z in(('A',9.45,5.75),('B',6.72,3.95),('C',1.55,5.55),('H',4.4,7.0),('S',2.9,1.9),('F',5.35,3.3)):tag(n,x,z,'#555')
  note(3.35,1.3,'머리 위 1.32 m · 어린이만',"#b25a1f",12);note(3.4,5.85,'머리 위 2.67 m',COB,12);note(6.6,5.85,'머리 위 4.02 m',COB,12)
  note(CX,2.62,'상상 링 · 신발 벗음',RED,16,'middle',800)
  return dict(code='D',name='ALT D — 상상 골목과 링',sub='A 골목의 발견을 살리고, 가운데는 부모와 아이가 함께 앉는 조형 마당으로',col=INK,
   items=[('주출입구','골목이 시작되는 곳. 도로 선 대신 색 칩 테라조 바닥'),('마켓 창구','가게 앞면의 창구 = 안내 · 대출 · 계산. 옆에 책 소독기'),('마켓','반쯤 내린 줄무늬 셔터 · 굿즈 벽 · 냉장고 진열 · 매대'),('오락실','웹툰 오락기 4대(1대 어린이 높이) · 대기 의자'),('공중전화','오디오북 3대, 골목 북쪽 끝'),('책 뽑기 자판기','버튼을 누르면 오늘의 책 카드가 나옴'),('빨래방 둥근 창','오락실 앞면의 세탁기 창 3개 = 웹툰 · 영상 화면'),('가게 앞 테이블','부모 · 아이 둥근 테이블 2조, 마켓과 입구를 봄'),('평상','신발 벗는 경계이자 가족 자리. 아래는 신발 서랍, 레드 폴 조명'),('상상 링 — 북쪽 언덕','버터 2단(높이 200 · 420), 안쪽 면은 책 칸'),('상상 링 — 남쪽 언덕','레드 2단, 남쪽 창가 굴과 이어짐'),('창가 굴 3칸','언덕 뒤 창마다 다른 색 니치'),('우편함 서가','앞표지 진열 + 열어 보는 작은 우편함 문'),('신발 벗는 현관','평상 북쪽 끝, 맨발로 링에 들어서는 입구'),('책장 틈 창','히든 안에서 마당을 엿보는 작은 창 2개')],
   pros=[],cons=[],stats=[('약 60 석','부모 · 가족 24 · 어린이 36'),('2,850','골목 폭(테이블 앞 1,900)'),('Ø 3,100','링 안 마당')])

def section(o,x0,y0,k):
  # 단면 z = 4.0 (서 → 동): 이야기 굴 · 계단 발치 · 링 · 평상 · 골목 · 오락실
  sx=lambda x:x0+x*k;sy=lambda h:y0-h*k;u=[]
  u.append(f'<path d="M{sx(0)} {y0}H{sx(24.4)}" stroke="{INK}" stroke-width="3"/>')
  def box(a,b,h0,h1,f,st='none',op=1,rx=3):u.append(f'<rect x="{sx(a):.1f}" y="{sy(h1):.1f}" width="{(b-a)*k:.1f}" height="{(h1-h0)*k:.1f}" rx="{rx}" fill="{f}" stroke="{st}" fill-opacity="{op}"/>')
  box(.6,4.7,1.32,1.6,'#b9b9c0');box(4.7,8.56,4.02,4.3,'#b9b9c0');box(8.56,24.4,3.0,3.08,'#d8d4cc')
  box(.7,4.7,0,1.32,'#f5c9a6',op=.7,rx=0);box(4.7,8.56,0,4.02,'#efe9de',op=.7,rx=0)
  box(4.72,4.92,0,2.0,TER);u.append(f'<circle cx="{sx(4.7)}" cy="{sy(.6)}" r="{.16*k}" fill="#fff" stroke="{TER}" stroke-width="3"/>')
  c=CX;d=math.sqrt
  for s in(-1,1):
    a1,a2,a3=d(2.55**2-1.69),d(2.0**2-1.69),d(1.55**2-1.69)
    xs=sorted([c+s*a1,c+s*a2]);box(xs[0],xs[1],0,.42,BUT,INK);xs=sorted([c+s*a2,c+s*a3]);box(xs[0],xs[1],0,.2,'#fbe3a0',INK)
  box(c-.9,c+.9,0,.02,SKY)
  box(16.0,17.35,0,.42,OAK,INK);u.append(f'<path d="M{sx(16.6)} {sy(.42)}V{sy(2.3)}" stroke="{RED}" stroke-width="5"/><ellipse cx="{sx(16.6)}" cy="{sy(2.3)}" rx="{.33*k}" ry="5" fill="{RED}"/>')
  box(20.2,20.55,2.15,2.5,COB,INK);box(23.6,24.33,0,1.7,COB,INK);box(21.0,22.5,0,.45,SAGE,INK)
  def man(x,h,col):u.append(f'<circle cx="{sx(x)}" cy="{sy(h-.11)}" r="{.11*k}" fill="{col}"/><rect x="{sx(x)-.15*k}" y="{sy(h-.25)}" width="{.3*k}" height="{(h-.25)*k}" rx="6" fill="{col}"/>')
  man(2.4,1.05,'#c98a10');man(6.0,1.7,'#8d979c');man(c+2.25,1.2,'#8d979c');man(c-.3,1.05,'#c98a10');man(16.9,1.25,'#e0409a');man(18.8,1.7,'#8d979c');man(23.0,1.3,'#c98a10')
  u.append(f'<path d="M{sx(16.9)} {sy(1.15)}L{sx(c)} {sy(.6)}M{sx(16.9)} {sy(1.15)}L{sx(23.6)} {sy(1.3)}" stroke="#e0409a" stroke-width="1.6" stroke-dasharray="6 4"/>')
  for x,t in((2.7,'이야기 굴 1.32'),(6.6,'계단 발치 4.02'),(c,'상상 링'),(16.7,'평상'),(18.9,'골목'),(22.5,'오락실')):u.append(T(sx(x),y0+22,t,13,700,'#444','middle'))
  u.append(T(sx(24.4),sy(3.08)-6,'홀 천장 3.0 (매달지 않음)',12,600,'#888','end'))
  o.append(''.join(u))

def sheetD(path):
  global g;g=[];s=planD();labels()
  body=f'<clipPath id="pcD"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#pcD)">'+''.join(g)+'</g>'
  W,H=2480,1754;o=[]
  o.append(f'<circle cx="104" cy="86" r="38" fill="{INK}"/>'+T(104,100,'D',38,800,'#fff','middle')+T(162,86,'B1 상상케이브 — ALT D  상상 골목과 링',42,800)+T(162,124,s['sub'],21,500,'#555')+f'<path d="M70 150H{W-70}" stroke="{INK}" stroke-width="3"/>')
  o.append(f'<g transform="translate(150,190)">{body}</g>')
  o.append(f'<path d="M{150+X(8.6)} {190+PH+18}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(150+X(8.6),190+PH+42,'0',13)+T(150+X(13.6),190+PH+42,'5 m',13,500,INK,'middle'))
  y0=1075
  for i,(a,b) in enumerate(s['items']):
    c=150 if i<8 else 790;y=y0+(i%8)*31
    o.append(f'<circle cx="{c+14}" cy="{y}" r="13" fill="{INK}"/>'+T(c+14,y+5,str(i+1),13,800,'#fff','middle')+T(c+36,y+5,a,16,700)+T(c+215,y+5,b,14,500,'#555'))
  y=y0+8*31+22;o.append(T(150,y,'계단 밑 (기존 콘텐츠 유지)',18,800))
  for i,(k,a,b) in enumerate([('A','책 서가 문','링 서쪽 아치와 한 축. 노란 블록을 당기면 열림'),('B','냉장고 문','계단 발치 → 히든. 문 안쪽 선반이 신발 칸'),('C','꼬마 비밀 문','히든 → 이야기 굴 700 × 1,200'),('H','히든 아지트','해치 자리 · 2단 독서 계단 · 그림 벽'),('S','이야기 굴','맨발 구역. 계단 발치에서 둥근 창으로 들여다봄'),('F','계단 발치','노란 바닥 띠가 냉장고 문까지')]):
    c=150 if i<3 else 790;q=y+30+(i%3)*31
    o.append(f'<circle cx="{c+14}" cy="{q-5}" r="13" fill="#555"/>'+T(c+14,q,k,13,800,'#fff','middle')+T(c+36,q,a,16,700)+T(c+215,q,b,14,500,'#555'))
  # 오른쪽: 단면 + 답
  rx=1480;o.append(T(rx,y0-8,'단면 — 서쪽 굴에서 동쪽 오락실까지 높이가 바뀌는 길',18,800))
  section(o,rx-10,y0+190,38)
  q=y0+250;o.append(T(rx,q,'아쉬웠던 점 → D안의 답',18,800))
  ans=[('중앙의 임팩트','두 언덕이 감싼 「상상 링」 — 아이는 오르고, 부모는 같은 단에 나란히 앉음'),('부모 자리','평상(신발 경계 겸 가족 자리) · 가게 앞 테이블 · 링 윗단 · 오락실 의자 — 네 종류'),('골목이 통로로만','도로 선 대신 우편함 · 자판기 · 빨래방 창 · 셔터 — 열고 누르고 들여다보는 사물'),('연결 · 입체감','링 서쪽 아치 → 책장 문 → 히든 → 꼬마 문 → 굴이 맨발로 한 줄. 엿보는 창 3곳')]
  for i,(a,b) in enumerate(ans):o.append(T(rx,q+32+i*50,a,16,700,RED)+T(rx,q+54+i*50,b,14,500,'#444'))
  q+=250
  for i,(a,b) in enumerate(s['stats']):o.append(T(rx+i*300,q,a,24,800,RED)+T(rx+i*300,q+24,b,14,500,'#555'))
  o.append(T(150,H-36,'건축(벽 · 기둥 · 창 · 계단)은 서울창조산업허브_모델링.skp B1. 매달지 않음 · 바닥 파지 않음 · 링 최고 높이 420 · 모서리 둥글게 · 통로 1.2 m 이상. 분홍 점선 = 부모 시선. 가구 치수는 계획 단계 추정',13,500,'#888'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
sheetD(os.path.join(outdir,'plan_D.html'));print('ok')
