# B1 상상케이브 ALT D 디벨롭 — 중앙 슈즈오프 가구 3안(D-1 물결 · D-2 블록 · D-3 섬) + 이어진 골목
import os,sys,math,random
src=open(os.path.join(os.path.dirname(__file__),'plan_b1_3.py'),encoding='utf-8').read()
sys.argv=[sys.argv[0],sys.argv[1]]
exec(src[:src.index('# ---------- A 레트로 골목')])
outdir=sys.argv[1]
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
LBUT='#fbe3a0';LRED='#f6b3a8'

def smooth(pts):
  d=f'M{X(pts[0][0]):.1f} {Y(pts[0][1]):.1f}'
  for i in range(len(pts)-1):
    p0=pts[max(i-1,0)];p1=pts[i];p2=pts[i+1];p3=pts[min(i+2,len(pts)-1)]
    c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6);c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
    d+=f'C{X(c1[0]):.1f} {Y(c1[1]):.1f} {X(c2[0]):.1f} {Y(c2[1]):.1f} {X(p2[0]):.1f} {Y(p2[1]):.1f}'
  return d
def ribbon(pts,w,f,st=INK,sw=1.6,dash=''):
  d=smooth(pts)
  if st:g.append(f'<path d="{d}" fill="none" stroke="{st}" stroke-width="{w*K+2*sw:.1f}" stroke-linecap="round" stroke-linejoin="round"/>')
  g.append(f'<path d="{d}" fill="none" stroke="{f}" stroke-width="{w*K:.1f}" stroke-linecap="round" stroke-linejoin="round" {da(dash)}/>')
def blob(cx,cz,rx,rz,rot,f,st=INK,sw=1.6,dash=''):
  g.append(f'<ellipse cx="{X(cx):.1f}" cy="{Y(cz):.1f}" rx="{rx*K:.1f}" ry="{rz*K:.1f}" transform="rotate({rot} {X(cx):.1f} {Y(cz):.1f})" fill="{f}" stroke="{st}" stroke-width="{sw}" {da(dash)}/>')
def hlabel(x,z,t,c='#333'):g.append(T(X(x),Y(z),t,12,700,c,'middle'))

def chipcol(x,z):
  if x>20.0 and z<4.8:return [COB,COB,'#8fa6e6',BUT]
  if x>19.0 and z>4.8:return [RED,RED,PINK,CR]
  if x<17.4:return [BUT,BUT,TER,RED]
  return [RED,BUT,COB,PINK,SAGE]
def terrazzo(x0,z0,x1,z1,n,seed=5):
  r=random.Random(seed)
  for _ in range(n):
    x=r.uniform(x0+.05,x1-.05);z=r.uniform(z0+.05,z1-.05);c=r.choice(chipcol(x,z))
    g.append(f'<rect x="{X(x):.1f}" y="{Y(z):.1f}" width="{r.uniform(3,7):.1f}" height="{r.uniform(3,6):.1f}" rx="1.5" fill="{c}" fill-opacity=".55" transform="rotate({r.uniform(0,90):.0f} {X(x):.1f} {Y(z):.1f})"/>')

# ---------- 공통: 건축 · 계단 밑 · 골목 ----------
def common():
  base()
  R(17.35,.85,20.45,8.74,'#e8e2d8',0,'none',0);R(8.6,1.18,17.35,2.88,'#e8e2d8',0,'none',0)
  terrazzo(17.35,.9,20.4,8.7,170);terrazzo(9.0,1.2,17.3,2.85,110,7)
  R(8.72,2.9,16.0,8.72,'#f4ead8',.35,'#c9a56a',2)
  pixel(20.6,.85,24.36,4.72);R(20.6,4.85,24.36,8.74,CR,0,'none',0)
  arch()
  # 계단 밑(D안 그대로)
  R(.72,4.98,8.5,5.1,'#5a5a5e',0,'none',0)
  R(8.6,5.15,8.98,8.3,BUT,.03,INK,1.4)
  for k in range(1,16):L([(8.6,5.15+k*.2),(8.98,5.15+k*.2)],'#a07a1c',1)
  R(8.6,5.2,8.98,6.35,'#ffd84d',.03,RED,3)
  g.append(f'<path d="M{X(8.55):.1f} {Y(6.35):.1f}A{1.15*K:.1f} {1.15*K:.1f} 0 0 1 {X(7.4):.1f} {Y(5.2):.1f}" fill="none" stroke="{RED}" stroke-width="1.6" stroke-dasharray="6 4"/>');L([(8.55,6.35),(7.4,6.35)],RED,1.6,'6 4')
  for z in(7.0,7.75):R(8.66,z-.18,8.92,z+.18,'#fff',.02,COB,2)
  R(6.3,4.45,7.15,5.1,RED,.12,INK,1.6);L([(6.42,4.6),(6.42,4.95)],CH,3)
  R(5.45,5.18,6.2,5.95,SAGE,.04,INK,1.2)
  for k in range(1,4):L([(5.45,5.18+k*.19),(6.2,5.18+k*.19)],'#4d6b45',1)
  R(1.2,4.95,1.9,5.13,PINK,.02,COB,2.5)
  R(.8,5.3,1.75,8.35,OAK,.05,INK,1.4);R(1.75,5.5,2.65,8.15,'#e8cfa6',.05,INK,1.4)
  g.append(f'<path d="M{X(2.65):.1f} {Y(5.5):.1f}Q{X(3.15):.1f} {Y(6.82):.1f} {X(2.65):.1f} {Y(8.15):.1f}" fill="#e8cfa6" stroke="{INK}" stroke-width="1.4"/>')
  for z,c in((5.9,COB),(6.6,BUT),(7.3,RED),(7.95,COB)):R(1.85,z-.22,2.45,z+.22,c,.1,'none',0,.85)
  R(5.55,6.3,7.75,8.2,'#e7d0aa',.25,INK,1.4);Cc(6.65,7.25,.62,PINK,INK,1.6);Cc(6.65,7.25,.3,'#f8d5dc','none',0)
  L([(2.9,5.2),(5.0,5.2)],COB,6)
  R(.8,.66,2.5,.92,TER,.03,INK,1.2)
  for (x,z,c) in((1.4,1.9,BUT),(2.3,2.6,COB),(1.3,3.3,PINK),(2.2,4.15,RED),(1.25,4.4,SAGE),(3.6,1.6,BUT)):Cc(x,z,.27,c,INK,1.1)
  Cc(4.7,2.5,.16,'#fff',TER,3);R(4.72,2.95,4.92,4.85,TER,.02,INK,1.2)
  niches();inspect()
  # --- 이어진 골목: 하나의 띠(허리 높이 컬러 띠 + 2.3 m 빛 띠)가 벽 · 사물 · 앞면을 한 줄로 잇는다
  bays=[RED,BUT,COB,PINK,SAGE,TER,RED]
  for i in range(7):
    x0=9.05+i*.98;R(x0,.78,x0+.98,1.18,bays[i],.02,INK,1.2)
    if i%2:
      for a in range(4):R(x0+.07+a*.22,.83,x0+.25+a*.22,1.12,'#fff',.02,INK,.8)
    else:
      for q in(.2,.45,.7):L([(x0+q,.84),(x0+q+.18,.84)],'#fff',2)
  R(16.9,.86,20.4,1.24,'#f3d9b0',.04,INK,1.2)                       # 북쪽 골목 벽: 공중전화 · 자판기를 띠 안에 끼움
  phones((17.15,17.7,18.25),w=.45);R(19.75,.86,20.4,1.5,'#eaf4fb',.05,INK,1.6);Cc(20.07,1.2,.13,RED,INK,1)
  stripes(20.2,.9,20.55,3.45,12,COB,'#fff')
  for z in(1.4,2.2,3.0):Cc(20.25,z,.27,'#fff',INK,2);Cc(20.25,z,.17,'#9cc7e8','none',0)
  stripes(20.2,4.85,20.55,6.55,9,RED,'#fff');R(20.55,4.72,24.36,4.85,'#5a5a5e',0,'none',0)
  # 빛 띠(2.3 m, 차양 끝 · 벽 위) — 노란 점선
  L([(9.05,1.25),(16.9,1.25),(20.15,1.3),(20.15,3.45)],BUT,3.2,'2 6');L([(20.15,4.85),(20.15,6.55)],BUT,3.2,'2 6')
  # 골목 프레임 두 개(바닥에서 세운 크롬 문틀 + 번지 간판 + 빛)
  for z in(3.0,7.35):
    L([(17.4,z),(20.15,z)],RED,6);Cc(17.4,z,.08,CH,INK,1.4);Cc(20.15,z,.08,CH,INK,1.4);R(18.4,z-.1,19.15,z+.1,'#fff',.03,RED,1.6)
  for z in(5.25,6.3):Cc(19.6,z,.33,CR,INK,1.4);Cc(19.05,z,.15,BUT,INK,1);Cc(19.6,z+.48,.15,COB,INK,1)
  arcades((1.35,2.3,3.25,4.15),kid=3);R(21.0,4.15,22.5,4.6,SAGE,.12,INK,1.4)
  R(20.6,4.95,21.1,6.45,RED,.1,INK,1.6);R(20.62,7.9,21.1,8.5,CH,.05,INK,1.4)
  for x0 in(21.9,22.8):R(x0,4.92,x0+.86,5.36,'#eaf4fb',.04,INK,1.4)
  R(22.0,6.6,23.1,7.6,BUT,.35,INK,1.4);stripes(23.97,5.0,24.33,8.35,16);R(21.35,8.46,22.85,8.7,OAK,.02,INK,1)
  # 평상
  R(16.0,3.85,17.35,7.6,OAK,.12,INK,1.8)
  for z in(4.2,4.8,5.4,6.0,6.6,7.2):R(17.17,z-.24,17.33,z+.24,'#8c6b4a',.02,'none',0)
  R(16.25,5.25,16.85,5.95,CR,.06,INK,1.2)
  for x,z,c in((16.4,4.35,COB),(16.75,4.6,BUT),(16.45,6.6,PINK),(16.75,7.05,SAGE)):Cc(x,z,.2,c,INK,1)
  poles(((16.6,4.95),(16.6,6.95)))
  L([(16.0,2.95),(17.35,2.95)],'#fff',4,'10 7');R(16.05,3.05,17.3,3.75,'#d9cdb8',.05,'none',0,.8)
  for n,x,z in(('A',9.35,6.85),('B',6.72,3.95),('C',1.55,5.55),('H',4.4,7.0),('S',2.9,1.9),('F',5.35,3.3)):tag(n,x,z,'#555')
  for n,x,z in((7,16.65,3.4),(8,18.75,3.0),(9,18.0,1.7),(10,19.85,2.55),(11,20.85,5.7),(12,19.0,5.8),(13,12.5,8.35),(14,12.5,1.6),(15,8.75,7.45)):tag(n,x,z)
  note(3.35,1.3,'머리 위 1.32 m · 어린이만',"#b25a1f",12);note(3.4,5.85,'머리 위 2.67 m',COB,12);note(6.6,5.85,'머리 위 4.02 m',COB,12)
COMMON_ITEMS=[('신발 벗는 현관 · 평상','평상 아래 신발 서랍, 위는 가족 자리 + 레드 폴 조명'),('골목 프레임 2개','바닥에서 세운 크롬 문틀 · 번지 간판 · 빛 띠의 시작과 끝'),('북쪽 골목 벽','우편함 서가 → 공중전화 → 책 뽑기 자판기를 한 띠에 끼움'),('오락실 앞면','코발트 줄무늬 차양 + 빨래방 둥근 창 3개(웹툰 화면)'),('마켓 앞면','반쯤 내린 레드 셔터 + 창구(안내 · 대출 · 계산)'),('가게 앞 테이블','부모 · 아이 둥근 테이블 2조'),('창가 굴 3칸','남쪽 창마다 다른 색 니치'),('우편함 서가','앞표지 진열 + 열어 보는 작은 문'),('책장 틈 창','히든 안에서 마당을 엿봄')]

# ---------- D-1 물결 ----------
def d1():
  common()
  # 한 줄로 이어지는 물결 소파: 높이 · 등받이가 구간마다 바뀜
  P=[(15.35,4.25),(14.1,3.55),(12.6,3.75),(11.75,4.85),(12.35,6.2),(13.75,6.55),(14.75,7.35)]
  ribbon(P,.78,MUS);ribbon(P,.4,LBUT,None)
  L([(14.3,3.2),(13.2,3.17),(12.2,3.35)],'#a8740f',7)                     # 등받이(부모 구간)
  L([(13.3,6.95),(14.2,7.28)],'#a8740f',7)
  Cc(15.35,4.25,.48,RED,INK,1.6);Cc(15.35,4.25,.25,LRED,'none',0)        # 망루 끝(높이 650)
  ribbon([(11.75,4.9),(10.6,5.5),(9.45,5.78)],.62,COB);ribbon([(11.75,4.9),(10.6,5.5),(9.45,5.78)],.3,'#8fa6e6',None,0,'6 5')  # 책장 문으로 가는 낮은 터널 다리
  Cc(13.15,4.95,.42,CR,INK,1.4);poles(((13.15,4.95),));Cc(12.95,5.6,.24,PINK,INK,1);Cc(13.65,5.5,.24,BUT,INK,1)
  Cc(10.45,3.85,.48,CR,RED,3);Cc(10.45,3.85,.28,'#fff',RED,1.2)
  for x,z,c in((12.6,7.3,SAGE),(11.2,6.6,TER),(15.0,5.6,COB)):Cc(x,z,.24,c,INK,1.1)
  sight((16.55,5.6),((13.0,4.9),(9.4,5.8),(18.9,8.6),(21.0,4.05)))
  for n,x,z in((1,13.2,3.35),(2,15.35,4.25),(3,11.7,5.25),(4,10.55,5.45),(5,13.15,4.95),(6,10.45,3.85)):tag(n,x,z,RED)
  hlabel(13.4,2.98,'420 + 등받이');hlabel(15.35,3.62,'650');hlabel(11.3,4.75,'200');hlabel(10.3,5.05,'터널 900');hlabel(14.15,6.2,'420')
  return dict(code='D-1',name='물결 소파',col=MUS,sub='한 줄로 굽이치는 소파가 마당을 나누고, 끝은 책장 문 앞 터널이 된다',
   items=[('물결 소파 — 부모 구간','높이 420 + 등받이. 평상 쪽을 바라보고 깊게 앉음'),('망루 끝','높이 650 둥근 끝, 아이가 올라앉아 골목을 내려다봄'),('눕는 골','물결이 가장 낮은 곳(200), 엎드려 읽기'),('터널 다리','물결이 가지를 쳐 책장 문 A 앞까지 — 높이 900 아치 밑을 기어 감'),('둥근 테이블 + 레드 폴','물결 안쪽 오목한 자리, 가족이 둘러앉음'),('책 나무','낮은 원형 책장, 위는 그림책 진열')],
   elev=[('망루',.65,.8,'perch'),('부모 구간',.42,1.6,'adult'),('눕는 골',.2,1.0,'lie'),('터널',.9,1.0,'crawl'),('물결 남쪽',.42,1.4,'sit')],
   pros=['하나의 선이 공간 전체를 엮어 가장 조형적, 사진 한 장의 인상이 강함','소파 끝이 그대로 비밀 책장 문으로 이어져 발견의 흐름이 자연스러움'],
   cons=['곡선 맞춤 제작이라 제작비 · 기간이 가장 큼','소파가 길어 마당 안 동선이 두 갈래로 나뉨'])

# ---------- D-2 블록 ----------
def d2():
  common()
  blk=[(13.6,4.0,14.9,5.25,COB,'1100','high'),(14.9,4.5,15.75,5.5,RED,'750',''),(12.3,4.5,13.6,5.9,BUT,'450',''),(11.6,5.9,13.5,6.9,PINK,'200',''),(14.0,6.2,15.7,7.5,SAGE,'420 + 등받이','')]
  for x0,z0,x1,z1,c,h,_ in blk:R(x0,z0,x1,z1,c,.18,INK,1.8)
  R(13.75,4.15,14.75,5.1,'none',.12,'#fff',2,1,'6 4')                       # 높은 블록 밑 숨는 굴
  L([(14.0,7.42),(15.62,7.42),(15.62,6.3)],'#5f7e52',7)                    # 등받이
  g.append(f'<path d="M{X(13.6):.1f} {Y(3.3):.1f}L{X(15.2):.1f} {Y(3.3):.1f}L{X(15.2):.1f} {Y(4.5):.1f}L{X(13.6):.1f} {Y(4.0):.1f}Z" fill="{SKY}" stroke="{INK}" stroke-width="1.6"/>')  # 완만한 경사판
  for i in range(4):L([(13.8+i*.35,3.4),(13.8+i*.35,3.7+i*.12)],'#fff',1.6)
  for x,z,s in((11.0,5.55,.42),(10.3,5.75,.38),(9.6,5.8,.34)):R(x-s/2,z-s/2,x+s/2,z+s/2,[TER,BUT,RED][int(x)%3],.06,INK,1.4)   # 징검다리 블록
  for x0,z0,x1,z1,*_ in blk[:3]:
    for k in range(1,int((x1-x0)/.2)):L([(x0+k*.2,z1-.08),(x0+k*.2,z1-.22)],'#fff',1.2)
  Cc(10.4,3.85,.5,CR,INK,1.4);poles(((10.4,3.85),))
  for a in(0,120,240):Cc(10.4+.75*math.cos(math.radians(a)),3.85+.75*math.sin(math.radians(a)),.17,[RED,COB,BUT][a//120],INK,1)
  sight((16.55,5.6),((14.2,4.6),(9.6,5.8),(18.9,8.6),(21.0,4.05)))
  for n,x,z in((1,14.85,6.85),(2,14.25,4.6),(3,12.95,5.2),(4,12.55,6.4),(5,14.4,3.7),(6,10.3,5.75),(7,10.4,3.85)):tag(n if n<7 else 16,x,z,RED)
  for x0,z0,x1,z1,c,h,_ in blk:hlabel((x0+x1)/2,z0-.06,h)
  hlabel(14.4,3.22,'0 → 750 경사')
  return dict(code='D-2',name='블록 언덕',col=COB,sub='높이가 다른 색 블록을 비껴 쌓은 작은 언덕 — 오르고 숨고 기대어 눕는다',
   items=[('부모 라운지 블록','높이 420 + ㄱ자 등받이, 평상과 마주 봄'),('높은 블록 + 숨는 굴','1,100 블록 밑으로 아이가 기어 들어가는 굴'),('앉는 블록','450, 책 칸이 앞면에 박힘'),('눕는 단','200, 넓게 누워 읽기'),('경사판','0 → 750 완만한 경사, 미끄럼 · 오르기'),('징검다리 블록','책장 문 A 까지 높이가 다른 세 블록')]+[('가족 둥근 테이블','레드 폴 조명 + 둘러앉는 스툴 3')],
   elev=[('경사판',.75,1.4,'kid'),('높은 블록 · 굴',1.1,1.3,'crawl'),('750',.75,.85,'perch'),('앉는 블록',.45,1.3,'sit'),('눕는 단',.2,1.9,'lie'),('부모 블록',.42,1.7,'adult')],
   pros=['높낮이 차이가 가장 커서 놀이 · 독서 · 휴식이 확실히 나뉨','직선 블록이라 제작 · 교체가 쉽고, 색 블로킹이 레퍼런스와 가장 가까움'],
   cons=['1,100 블록은 모서리 · 낙상 대비(쿠션 바닥 · 둥근 모서리)가 필요','형태가 단단해 부드러운 휴식감은 덜함'])

# ---------- D-3 섬 ----------
def d3():
  common()
  blob(13.95,6.6,1.35,.72,-14,MUS);g.append(f'<path d="{smooth([(12.75,7.0),(13.6,7.35),(14.7,7.15),(15.2,6.6)])}" fill="none" stroke="#a8740f" stroke-width="7" stroke-linecap="round"/>')
  blob(11.35,6.55,1.0,.6,10,PINK);blob(12.55,4.45,.95,.72,-8,COB);blob(12.55,4.45,.38,.3,-8,'#1a2f7a',INK,1.2,'5 3')
  ribbon([(11.75,4.75),(10.85,5.25),(10.0,5.7),(9.3,5.78)],.55,BUT);ribbon([(11.75,4.75),(10.85,5.25),(10.0,5.7),(9.3,5.78)],.26,'#ffe9a8',None,0,'5 5')  # 튜브 굴
  Cc(14.65,4.15,.48,CR,RED,3);Cc(14.65,4.15,.26,'#fff',RED,1.2);arc(14.65,4.15,.92,math.radians(100),math.radians(330),BUT,.32);poles(((14.65,4.15),))
  for x,z,c in((10.6,3.7,TER),(11.3,3.95,SAGE),(15.3,5.4,RED),(10.2,7.2,COB)):Cc(x,z,.24,c,INK,1.1)
  sight((16.55,5.6),((13.9,6.5),(12.5,4.4),(9.4,5.8),(18.9,8.6),(21.0,4.05)))
  for n,x,z in((1,13.6,6.35),(2,11.35,6.55),(3,12.55,4.45),(4,10.4,5.5),(5,14.65,4.15)):tag(n,x,z,RED)
  hlabel(13.95,5.75,'420 + 등받이');hlabel(11.35,5.85,'200');hlabel(12.55,3.62,'600 · 굴');hlabel(10.0,5.15,'튜브 550');hlabel(14.65,3.1,'책 나무 + 링 벤치')
  return dict(code='D-3',name='섬과 튜브',col=PINK,sub='크기 · 높이가 다른 자갈 모양 섬들 사이로 노란 튜브 굴이 책장 문까지 흐른다',
   items=[('가족 소파 섬','강낭콩 모양 420 + 등받이, 부모와 아이가 함께 기대앉음'),('눕는 섬','200 매트 섬, 누워서 그림책'),('구멍 언덕','600 둥근 언덕 + 관통 굴, 오르고 숨기'),('튜브 굴','지름 550 노란 튜브, 위는 앉고 안은 기어서 책장 문 A 까지'),('책 나무 + 링 벤치','원형 책장 · 레드 폴 조명, 둘레에 버터 튜브 벤치')],
   elev=[('책 나무',1.1,.9,'kid'),('링 벤치',.4,.9,'sit'),('구멍 언덕',.6,1.9,'crawl'),('튜브',.55,1.0,'perch'),('눕는 섬',.2,2.0,'lie'),('소파 섬',.42,2.6,'adult')],
   pros=['비대칭으로 흩어져 가장 개방적, 어느 방향에서도 들어올 수 있음','튜브 굴이 비밀 책장으로 가는 「길」 자체가 되어 발견 동선이 분명함'],
   cons=['조각이 여럿이라 한 장의 강한 인상은 D-1 보다 약함','섬 사이 바닥이 넓어 정리 · 운영 규칙 필요(방석 보관)'])

# ---------- 높이 · 자세 그림 ----------
def elev(o,x0,y0,parts,k=60):
  k=min(92,860/sum(p[2] for p in parts));u=[f'<path d="M{x0} {y0}h{sum(p[2] for p in parts)*k+40}" stroke="{INK}" stroke-width="2.5"/>'];x=x0+10
  cols=[RED,MUS,COB,PINK,SAGE,BUT]
  for i,(n,h,w,pose) in enumerate(parts):
    u.append(f'<rect x="{x:.1f}" y="{y0-h*k:.1f}" width="{w*k:.1f}" height="{h*k:.1f}" rx="7" fill="{cols[i%6]}" fill-opacity=".85" stroke="{INK}" stroke-width="1.4"/>')
    if pose=='crawl':u.append(f'<path d="M{x+w*k*.2:.1f} {y0}v{-h*k*.62:.1f}a{w*k*.3:.1f} {w*k*.3:.1f} 0 0 1 {w*k*.6:.1f} 0v{h*k*.62:.1f}z" fill="#f5f1ea" stroke="{INK}" stroke-width="1"/>')
    mx=x+w*k/2;c='#5b5b60'
    if pose=='adult':u.append(f'<circle cx="{mx}" cy="{y0-(h+.78)*k}" r="{.11*k}" fill="{c}"/><rect x="{mx-.15*k}" y="{y0-(h+.66)*k}" width="{.3*k}" height="{.62*k}" rx="7" fill="{c}"/><rect x="{mx}" y="{y0-(h+.06)*k}" width="{.42*k}" height="{.12*k}" rx="4" fill="{c}"/>')
    if pose=='sit':u.append(f'<circle cx="{mx}" cy="{y0-(h+.55)*k}" r="{.09*k}" fill="{c}"/><rect x="{mx-.11*k}" y="{y0-(h+.45)*k}" width="{.22*k}" height="{.43*k}" rx="6" fill="{c}"/>')
    if pose=='perch':u.append(f'<circle cx="{mx}" cy="{y0-(h+.55)*k}" r="{.09*k}" fill="{c}"/><rect x="{mx-.11*k}" y="{y0-(h+.45)*k}" width="{.22*k}" height="{.43*k}" rx="6" fill="{c}"/><rect x="{mx+.05*k}" y="{y0-h*k}" width="{.1*k}" height="{.35*k}" rx="3" fill="{c}"/>')
    if pose=='lie':u.append(f'<circle cx="{x+.2*k}" cy="{y0-(h+.1)*k}" r="{.09*k}" fill="{c}"/><rect x="{x+.3*k}" y="{y0-(h+.17)*k}" width="{.8*k}" height="{.16*k}" rx="6" fill="{c}"/>')
    if pose=='kid':u.append(f'<circle cx="{mx}" cy="{y0-(h+.98)*k}" r="{.09*k}" fill="{c}"/><rect x="{mx-.11*k}" y="{y0-(h+.88)*k}" width="{.22*k}" height="{.86*k}" rx="6" fill="{c}"/>')
    if pose=='crawl':u.append(f'<circle cx="{mx-.15*k}" cy="{y0-.3*k}" r="{.08*k}" fill="{c}"/><rect x="{mx-.1*k}" y="{y0-.32*k}" width="{.4*k}" height="{.16*k}" rx="6" fill="{c}"/>')
    u.append(T(mx,y0+22,n,14,700,'#444','middle')+T(mx,y0+40,f'높이 {int(h*1000)}',12,600,'#888','middle'))
    x+=w*k+6
  o.append(''.join(u))

def sheet(fn,path):
  global g;g=[];s=fn();labels()
  cid=s['code'].replace('-','')
  body=f'<clipPath id="p{cid}"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#p{cid})">'+''.join(g)+'</g>'
  W,H=2480,1754;o=[]
  o.append(f'<rect x="66" y="48" width="96" height="76" rx="38" fill="{s["col"]}"/>'+T(114,100,s['code'],32,800,'#fff' if s['col']!=PINK else INK,'middle')+T(184,86,f'B1 상상케이브 — ALT {s["code"]}  {s["name"]}',42,800)+T(184,124,s['sub'],21,500,'#555')+f'<path d="M70 150H{W-70}" stroke="{INK}" stroke-width="3"/>')
  o.append(f'<g transform="translate(150,190)">{body}</g>')
  o.append(f'<path d="M{150+X(8.6)} {190+PH+18}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(150+X(8.6),190+PH+42,'0',13)+T(150+X(13.6),190+PH+42,'5 m',13,500,INK,'middle'))
  y0=1080;o.append(T(150,y0,'중앙 슈즈오프 가구',20,800,RED))
  for i,(a,b) in enumerate(s['items']):
    y=y0+34+i*31;n=i+1 if i<6 else 16
    o.append(f'<circle cx="164" cy="{y}" r="13" fill="{RED}"/>'+T(164,y+5,str(n),13,800,'#fff','middle')+T(186,y+5,a,16,700)+T(390,y+5,b,14,500,'#555'))
  y=y0+34+7*31+14;o.append(T(150,y,'이어진 골목 · 공통',18,800))
  for i,(a,b) in enumerate(COMMON_ITEMS):
    c=150 if i<5 else 790;q=y+30+(i%5)*29
    o.append(f'<circle cx="{c+14}" cy="{q-5}" r="12" fill="{INK}"/>'+T(c+14,q,str(i+7),12,800,'#fff','middle')+T(c+34,q,a,15,700)+T(c+190,q,b,13,500,'#555'))
  rx=1480;o.append(T(rx,y0,'높이 · 자세 — 기대기 · 앉기 · 걸터앉기 · 눕기 · 기어가기',18,800))
  elev(o,rx,y0+225,s['elev'])
  q=y0+318;o.append(T(rx,q,'좋은 점',18,800,'#1f8a4c'))
  for i,t in enumerate(s['pros']):o.append(T(rx,q+28+i*26,'+ '+t,15,500,'#333'))
  q+=100;o.append(T(rx,q,'아쉬운 점',18,800,'#b33'))
  for i,t in enumerate(s['cons']):o.append(T(rx,q+28+i*26,'− '+t,15,500,'#333'))
  q+=100;o.append(T(rx,q,'골목 — 하나로 이어진 입체 띠',18,800))
  for i,t in enumerate(['허리 높이 컬러 띠가 우편함 서가 → 공중전화 → 자판기 → 오락실 · 마켓 앞면을 한 줄로 감쌈','2.3 m 빛 띠(차양 끝 · 벽 위)와 바닥에서 세운 골목 프레임 2개가 위쪽 선을 이음','바닥 테라조 칩 색이 가게마다 바뀜 — 오락실 앞 코발트 · 마켓 앞 레드 · 마당 쪽 버터','도로 선 · 표지판 없이, 사물에 붙은 번지 간판으로 길을 찾음']):o.append(T(rx,q+28+i*25,'· '+t,14,500,'#444'))
  o.append(T(150,H-36,'건축은 서울창조산업허브_모델링.skp B1. 매달지 않음 · 바닥 파지 않음 · 모서리 둥글게 · 통로 1.2 m 이상. 분홍 점선 = 부모 시선. 가구 치수는 계획 단계 추정. 주출입구 · 오락실 · 마켓 · 계단 밑은 D안 그대로',13,500,'#888'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
  return body,s

res=[sheet(f,os.path.join(outdir,f'planD{i+1}.html')) for i,f in enumerate((d1,d2,d3))]
# 비교: 중앙 확대 3개 + 골목 확대
W,H=2480,1754;o=[T(70,90,'B1 상상케이브 — ALT D 중앙 가구 3안',44,800)+T(70,130,'D안 배치 · 골목 · 계단 밑은 그대로, 슈즈오프 마당의 시그니처 가구만 세 가지로',21,500,'#555')+f'<path d="M70 156H{W-70}" stroke="{INK}" stroke-width="3"/>']
vx,vz,vw,vh=X(8.35),Y(2.45),X(17.6)-X(8.35),Y(8.85)-Y(2.45);bw=760;bh=bw*vh/vw
for i,(body,s) in enumerate(res):
  x=70+i*(bw+35);y=200
  o.append(f'<rect x="{x-6}" y="{y-6}" width="{bw+12}" height="{bh+150}" rx="16" fill="#fff" stroke="#e2dbcf"/>')
  o.append(f'<svg x="{x}" y="{y+56}" width="{bw}" height="{bh}" viewBox="{vx} {vz} {vw} {vh}">{body.replace("clip-path=","data-c=")}</svg>')
  o.append(f'<rect x="{x+6}" y="{y+6}" width="76" height="40" rx="20" fill="{s["col"]}"/>'+T(x+44,y+33,s['code'],20,800,'#fff' if s['col']!=PINK else INK,'middle')+T(x+96,y+35,s['name'],26,800))
  q=y+56+bh+30
  for k,t in enumerate(s['pros'][:2]):o.append(T(x+8,q+k*25,'+ '+t,14,500,'#2b6b45'))
  o.append(T(x+8,q+52,'− '+s['cons'][0],14,500,'#9b2a2a'))
ys=200+bh+190;o.append(T(70,ys,'공통 — 이어진 골목',26,800))
ax,az,aw,ah=X(15.7),Y(.4),X(24.5)-X(15.7),Y(8.95)-Y(.4);abw=640;abh=abw*ah/aw
o.append(f'<svg x="70" y="{ys+20}" width="{abw}" height="{abh}" viewBox="{ax} {az} {aw} {ah}">{res[0][0].replace("clip-path=","data-c=")}</svg>')
tx=760
for k,(a,b) in enumerate([('하나의 띠','허리 높이 컬러 띠가 북쪽 벽(우편함 서가 · 공중전화 · 자판기)에서 오락실 · 마켓 앞면까지 끊기지 않고 감쌈. 사물은 띠 안에 끼워 넣어 낱개로 서 있지 않음'),('위쪽 선','2.3 m 빛 띠가 차양 끝과 벽 위를 따라 흐르고, 바닥에서 세운 크롬 골목 프레임 2개(입구 · 꺾이는 곳)가 처음과 끝을 잡음 — 천장에 달지 않음'),('바닥','도로 선 대신 색 칩 테라조. 칩 색이 가게마다 달라짐 — 오락실 앞 코발트, 마켓 앞 레드, 마당 쪽 버터'),('그래픽','표지판 대신 「상상동 ○번지」 번지 간판이 각 사물에 붙어 길잡이가 됨'),('부모 자리','평상 · 가게 앞 테이블 · 오락실 대기 의자가 골목을 따라 흩어져 있어 어디서든 아이가 보임')]):
  q=ys+60+k*92;o.append(T(tx,q,a,20,800,RED))
  words=b;lines=[];cur=''
  for w in words.split(' '):
    if len(cur)+len(w)>58:lines.append(cur);cur=w
    else:cur=(cur+' '+w).strip()
  lines.append(cur)
  for j,l in enumerate(lines):o.append(T(tx,q+28+j*24,l,16,500,'#444'))
svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
open(os.path.join(outdir,'planD0.html'),'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
print('ok')
