# B1 상상케이브 — THE SECRET BASE 평면 v5 (Contemporary Playful Design) (261216, 디자인 검토 반영)
# 사용: py data/plan_sb.py <출력 html>
import os,sys,math
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1]
src=open(os.path.join(here,'plan_b1_3.py'),encoding='utf-8').read();sys.argv=[sys.argv[0],os.path.dirname(out)]
exec(src[:src.index('# ---------- A 레트로 골목')])
NAV='#25366e';CRM='#f4efe4';COBL='#2547b8';COBD='#1a3590';COBL2='#c9d3f0';ORR='#e8502a';TRN='#cfe3ef';FELT='#b9bcc4';FL='#fbf8f2'
WC='#2a9d6a'

def pg(pts,f,st=INK,sw=1.4,op=1,dash=''):
  d='M'+'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a,b in pts)+'Z'
  g.append(f'<path d="{d}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {da(dash)}/>')
def arrival():
  R(8.98,1.4,11.2,3.4,'#fff7e6',.05,'#c89b2a',1.4,.9,'8 5');note(10.09,2.3,'계단 도착 (비움)','#a07a1a',11,'middle',800)
def svc():
  R(18.85,.86,19.95,2.0,'none',0,'#888',1.2,1,'4 4');note(19.4,2.2,'점검문 1 앞 비움','#888',9)
  R(22.9,.86,24.3,2.05,'none',0,'#888',1.2,1,'4 4');note(23.6,2.25,'점검문 2 앞 비움','#888',9)
def wc(segs,dims):
  for s in segs:L(s,WC,1.3,'3 7')
  for (a,b),t in dims:L([a,b],WC,1);note((a[0]+b[0])/2+.08,(a[1]+b[1])/2,t+' m',WC,10,'start',800)
def hidden(c1,t1,c2,t2):
  R(.8,.66,4.6,4.95,c1,.06,'none',0,.35);note(2.7,4.75,t1,'#222',10,'middle',800)
  R(.8,5.15,8.45,8.4,c2,.06,'none',0,.25);note(4.6,8.22,t2,'#222',10,'middle',800)
def books_h(x0,x1,z,d=.1,c='#e9a07a'):
  x=x0;k=0
  while x<x1-.05:R(x,z,min(x+.3,x1),z+d,c if k%3==0 else '#f7d9c4',0,'none',0,.95);x+=.34;k+=1
def stair_sb():
  # 건축 계단(회색) 위의 가구 — 원형 쿠션 대신 계단 경사를 따른 계단식 펠트 단
  R(.72,4.98,8.5,5.1,'#5a5a5e',0,'none',0)
  R(6.3,4.45,7.15,5.1,ORR,.12,INK,1.6);L([(6.42,4.6),(6.42,4.95)],'#c3c9cf',3)
  R(7.3,4.6,8.35,4.95,FELT,.05,INK,1.2)
  R(1.2,4.95,1.9,5.13,CRM,.02,COBL,2.5)
  R(.8,5.3,1.75,8.35,'#e6e1d6',.05,INK,1.4);R(1.75,5.5,2.65,8.15,CRM,.05,INK,1.4)
  g.append(f'<path d="M{X(2.65):.1f} {Y(5.5):.1f}Q{X(3.15):.1f} {Y(6.82):.1f} {X(2.65):.1f} {Y(8.15):.1f}" fill="{CRM}" stroke="{INK}" stroke-width="1.4"/>')
  for z,c in((5.9,COBL),(6.6,CRM),(7.3,ORR),(7.95,COBL)):R(1.85,z-.22,2.45,z+.22,c,.1,'none',0,.85)
  R(5.55,6.3,7.75,8.2,'#e6e1d6',.25,INK,1.4);Cc(6.65,7.25,.62,COBL2,INK,1.6);Cc(6.65,7.25,.3,'#fff','none',0)
  L([(2.9,5.2),(5.6,5.2)],COBL,6)
  R(.8,.66,2.5,.92,ORR,.03,INK,1.2)
  for (z0,z1,c,hh) in((1.15,2.35,CRM,'h0.6'),(2.35,3.55,COBL,'h0.45'),(3.55,4.55,CRM,'h0.3')):
    R(.95,z0,3.6,z1-.06,c,.08,INK,1.2);note(3.45,(z0+z1)/2+.06,hh,'#fff' if c==COBL else INK,10,'end',800)
  L([(4.7,2.3),(4.7,2.8)],ORR,7);R(4.72,2.95,4.92,4.85,ORR,.02,INK,1.2)
  for n,x,z in(('B',6.72,3.95),('C',1.55,5.55),('H',4.4,7.0),('S',4.05,1.9),('F',5.35,3.3)):tag(n,x,z,'#555')
  note(2.75,1.02,'머리 위 1.32 m · 어린이만',INK,11,'middle',700);note(3.4,5.85,'머리 위 2.67 m',COBL,11);note(6.6,5.85,'머리 위 4.02 m',COBL,11)
def ribbon(C,Wd,zones,n=90):
  # 캣멀롬 중심선 + 굵기 → 높이 구간별 색으로 칠한 띠
  def cr(p0,p1,p2,p3,t):return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3)
  m=len(C)-1;S=[]
  q=lambda arr,j:arr[max(0,min(m,j))]
  for i in range(n+1):
    u=i/n*m;k=min(int(u),m-1);t=u-k
    x=cr(q(C,k-1)[0],q(C,k)[0],q(C,k+1)[0],q(C,k+2)[0],t);z=cr(q(C,k-1)[1],q(C,k)[1],q(C,k+1)[1],q(C,k+2)[1],t)
    w=cr(q(Wd,k-1),q(Wd,k),q(Wd,k+1),q(Wd,k+2),t);S.append((i/n,x,z,w))
  P=[];Q=[]
  for i,(t,x,z,w) in enumerate(S):
    a=S[max(i-1,0)];b=S[min(i+1,n)];dx,dz=b[1]-a[1],b[2]-a[2];l=math.hypot(dx,dz);nx,nz=-dz/l,dx/l
    P.append((x+nx*w/2,z+nz*w/2));Q.append((x-nx*w/2,z-nz*w/2))
  for i in range(n):
    t=S[i][0];c=next(cc for t0,t1,cc,_ in zones if t0<=t<t1+1e-9)
    pg([P[i],P[i+1],Q[i+1],Q[i]],c,c,.6)
  pg(P+Q[::-1],'none',INK,1.6)
  return S,P,Q

# 바탕 · 건축
g.append(f'<rect x="0" y="0" width="{PW}" height="{PH}" fill="{FL}"/>')
R(8.6,.8,24.38,8.74,'#efebe3',0,'none',0)
R(.72,5.1,8.5,8.45,'#dfe3f1',0,'none',0);R(.72,.58,4.68,5.0,'#efeae0',0,'none',0)
BUT=ORR   # arch() 의 바닥 띠(계단 발치 → 냉장고 문) = 오렌지레드 리놀륨 인레이
arch()
RED,BUT,COB,PINK,SAGE,TER,OAK=ORR,CRM,COBL,'#f19a7c',FELT,ORR,'#e6e1d6'
stair_sb()
note(7.05,2.05,'바닥 띠 (계단 발치 → B)',ORR,9,'end',800)

# ① READING LANDSCAPE — 창 3곳 + 중앙을 잇는 하나의 무단차 바닥(연코발트 리놀륨, 슈즈오프)
LS=[(9.0,8.66),(16.95,8.66),(16.95,4.4),(16.4,3.75),(9.0,3.75)]
pg(LS,COBL2,COBL,2.4,1)
note(11.4,3.38,'① READING LANDSCAPE · 무단차 슈즈오프 바닥 (연코발트 리놀륨) · 약 39 ㎡ · 약 30석',COBL,13,'start',800)
for a,b in((9.21,11.13),(12.11,12.93),(14.21,15.93)):L([(a,8.7),(b,8.7)],'#4aa3d8',5)
# 슈즈오프 경계 = FRAME 엣지: 양면 서가 겸 걸터앉는 턱 · 가운데 1.2 m 낮춤(h0.45) · 반투명 창
R(10.55,3.75,11.95,4.15,FELT,.04,INK,1.3)
for k in range(1,5):L([(10.55+k*.28,3.75),(10.55+k*.28,4.15)],'#555',1)
note(11.25,3.62,'서측 신발장 (약 18켤레)',INK,9,'middle',800)
g.append(f'<path d="M{X(12.0)} {Y(3.75)}L{X(16.4)} {Y(3.75)}L{X(16.95)} {Y(4.4)}" fill="none" stroke="{CRM}" stroke-width="{.4*K}" stroke-linejoin="round"/>')
g.append(f'<path d="M{X(12.0)} {Y(3.55)}L{X(16.4)} {Y(3.55)}L{X(16.95)} {Y(4.2)}M{X(12.0)} {Y(3.95)}L{X(16.4)} {Y(3.95)}" fill="none" stroke="{INK}" stroke-width="1.2"/>')
books_h(12.1,13.55,3.58,.1);books_h(12.1,13.55,3.84,.1,'#c9d3f0');books_h(14.8,16.3,3.58,.1);books_h(14.8,16.3,3.84,.1,'#c9d3f0')
R(13.6,3.57,14.8,3.93,'#fff',.03,ORR,1.6,1,'5 3');note(14.2,3.81,'h0.45 낮춤',ORR,9,'middle',800)
R(15.3,3.57,15.9,3.93,TRN,.02,'#6a9ab8',1.4)
note(14.2,4.28,'FRAME 엣지 — 양면 서가 + 걸터앉는 턱 · 반투명 창 0.6 (북측에서 들여다봄)',INK,10,'middle',700)
# 서측 게이트 → 책장 문 A 까지 1.5 m 직선 통로
R(9.0,3.75,10.5,6.0,'none',0,WC,1.2,1,'4 4');note(9.75,4.9,'서측 게이트',INK,10,'middle',800);note(9.75,5.17,'통로 1.5 m',INK,9,'middle',700)
# 창 01 가족석: 낮은 L 플랫폼(코발트 펠트), 동쪽 끝 SH0.42 성인석
pg([(9.15,8.62),(11.35,8.62),(11.35,7.2),(10.75,7.2),(10.75,7.85),(9.15,7.85)],COBL,INK,1.5)
R(9.25,7.95,10.65,8.52,'#3c5cc9',.05,'none',0)
note(9.95,8.35,'창 01 · 가족석 (L 플랫폼)','#fff',10,'middle',800);note(11.05,7.55,'SH0.42','#fff',9,'middle',800)
# 책장 문 A 앞: 비움 + 바닥 인레이 「화살표 프레임」 단서
R(9.0,6.0,10.6,7.8,'none',.05,'#c9211b',1.4,1,'7 5')
Cc(9.85,6.95,.72,'none',ORR,3,1,'10 6')
g.append(f'<path d="M{X(10.35)} {Y(6.95)}L{X(9.55)} {Y(6.95)}m{.22*K} {-.18*K}L{X(9.55)} {Y(6.95)}l{.22*K} {.18*K}" stroke="{ORR}" stroke-width="3" fill="none"/>')
note(9.8,6.14,'문 앞 비움 · 바닥 인레이 ⌀1.6',ORR,9,'middle',800)
# 창 02 개인석: 크기 · 형태 · 높이가 다른 포드 2 (사각 프레임 0.8×1.0 / 원형 ⌀0.9 h0.3 들어 올림)
R(11.5,7.62,12.3,8.62,CRM,.06,INK,1.6);R(11.6,7.72,12.2,8.52,ORR,.05,'none',0,.9)
Cc(12.85,8.12,.45,CRM,INK,1.6);Cc(12.85,8.12,.33,COBL,'none',0);note(12.85,8.17,'h0.3','#fff',9,'middle',800)
note(12.35,7.42,'창 02 · 개인 포드 (사각 · 원형)',INK,10,'middle',800)
# 창 03 공유석: SH0.42 벤치 끝이 R0.5 로 말려 올라가 남측 기둥을 감싸는 등받이 · 서가 포켓
g.append(f'<path d="M{X(14.05)} {Y(8.39)}H{X(16.1)}A{.5*K} {.5*K} 0 0 0 {X(16.6)} {Y(7.89)}V{Y(7.45)}" fill="none" stroke="{INK}" stroke-width="{.47*K+3}" stroke-linecap="butt"/>')
g.append(f'<path d="M{X(14.05)+1.5} {Y(8.39)}H{X(16.1)}A{.5*K} {.5*K} 0 0 0 {X(16.6)} {Y(7.89)}V{Y(7.45)+1.5}" fill="none" stroke="{CRM}" stroke-width="{.47*K}" stroke-linecap="butt"/>')
books_h(14.15,16.0,8.47);R(16.42,7.6,16.78,8.1,ORR,.03,'none',0,.9)
R(14.3,7.45,15.5,7.9,'#fff',.2,INK,1.3)
note(14.9,7.28,'창 03 · 공유석 (SH0.42 · T0.65)',INK,10,'middle',800);note(16.0,7.15,'기둥 감싸는 곡선 등받이',INK,9,'middle',700)
# 북 테라스(2단, 대비색 모서리)
pg([(10.6,4.5),(11.95,4.4),(12.1,5.2),(11.9,6.0),(10.6,6.0)],CRM,INK,1.6)
pg([(10.6,5.15),(11.5,5.1),(11.7,5.6),(11.55,6.0),(10.6,6.0)],'#e6dfd0',INK,1)
L([(10.62,6.0),(11.9,6.0)],ORR,3);note(11.3,4.92,'북 테라스 h0.2/0.4',INK,9,'middle',800);note(11.1,5.7,'좌식 열람',INK,9,'middle',700)
# ★ 히어로: 리본 가구 — 길이 약 5 m, 폭 0.6~1.2, 높이 0.2 → 0.42 → 0.65(상판) → 0.9(서가 등) → 0.42 → 0.2
C=[(13.3,6.45),(13.75,5.3),(14.5,5.5),(15.3,5.95),(15.95,5.05)];Wd=[.5,1.0,.65,1.0,.5]
zones=[(0,.12,'#5c78d6','0.2'),(.12,.38,COBL,'0.42'),(.38,.5,ORR,'0.65'),(.5,.62,COBD,'0.9'),(.62,.88,COBL,'0.42'),(.88,1,'#5c78d6','0.2')]
S,P,Q=ribbon(C,Wd,zones)
def at(t):return min(S,key=lambda s:abs(s[0]-t))
for t,r,cen in((.25,.5,(13.75,6.8)),(.75,.6,(15.3,4.4))):
  _,x,z,w=at(t);i=S.index(at(t));a,b=P[i],Q[i]
  pin=a if math.hypot(a[0]-cen[0],a[1]-cen[1])<math.hypot(b[0]-cen[0],b[1]-cen[1]) else b
  cx,cz=x+(pin[0]-x)*1.05,z+(pin[1]-z)*1.05
  Cc(cx,cz,r,COBL2,INK,1.3);Cc(cx,cz,r-.12,'none',ORR,2.5,1,'6 4');note(cx,cz+.06,f'포켓 ⌀{2*r:.1f}',INK,9,'middle',800)
note(14.55,4.55,'★ 리본 가구 — 하나로 이어진 낮은 조형 가구 · 바깥면 서가',COBD,11,'middle',800)
note(12.75,7.05,'0.9 m 이상',ORR,9,'middle',800)
# 동쪽 게이트 = 두꺼운 FRAME 포털(개구 1.6 · H2.4 · 두께 0.3) + 아이용 작은 프레임 H0.9
R(16.95,4.4,17.35,6.1,FELT,.04,INK,1.3)
for k in range(1,6):L([(16.95,4.4+k*.28),(17.35,4.4+k*.28)],'#555',1)
note(17.45,4.7,'착화 벤치 · 신발장',INK,9,'start',800);note(17.45,4.97,'(약 26켤레)',INK,9,'start',700)
for z0,z1 in((6.1,6.3),(7.9,8.1)):R(16.8,z0,17.1,z1,ORR,.02,INK,1.6);R(16.85,z0+.04,17.05,z1-.04,TRN,.01,'none',0)
L([(16.95,6.3),(16.95,7.9)],ORR,2,'2 5')
R(17.1,8.1,17.5,8.35,'none',.02,ORR,2.2);note(17.55,8.3,'아이 프레임 H0.9',ORR,9,'start',800)
note(17.2,6.85,'동쪽 게이트 · FRAME 포털',ORR,10,'start',800);note(17.2,7.12,'개구 1.6 · H2.4 · 두께 0.3',ORR,9,'start',700)
R(17.45,5.2,18.05,6.0,'none',.05,'#888',1.2,1,'4 3');note(17.75,5.65,'유모차',INK,9,'middle',700)

# ② DISCOVERY WALL — 깊이 · 높이 · 형태가 다른 모듈 (3곳은 1.0~1.1 m 튀어나옴, 곡면 2)
mods=[(9.05,9.9,.45,CRM,1.6),(9.9,10.5,.5,COBL,2.4),(10.5,11.6,.4,CRM,.9),(11.6,12.35,.6,ORR,1.6),(12.35,13.55,1.05,'CURVE',.9),
      (13.55,14.15,.75,'NICHE',1.6),(14.15,15.2,.4,CRM,2.4),(15.2,16.0,1.1,COBL,.9),(16.9,17.6,1.0,'CURVE2',1.6),(17.6,18.75,.7,'NICHE',2.4)]
for a,b,dp,c,hh in mods:
  if c=='NICHE':R(a,.86,b,.86+dp,CRM,.03,INK,1.3);R(a+.08,.9,b-.08,.86+dp-.04,ORR,.06,'none',0,.8);note((a+b)/2,.86+dp+.25,'앉는 니치',ORR,9,'middle',800)
  elif c.startswith('CURVE'):
    f=CRM if c=='CURVE' else TRN;e=.86+dp*1.33
    g.append(f'<path d="M{X(a)} {Y(.86)}C{X(a)} {Y(e)} {X(b)} {Y(e)} {X(b)} {Y(.86)}Z" fill="{f}" stroke="{INK}" stroke-width="1.4"/>')
    note((a+b)/2,.86+dp+.22,'곡면 진열' if c=='CURVE' else '반투명 곡면',INK,9,'middle',800)
  else:R(a,.86,b,.86+dp,c,.03,INK,1.3)
  if dp>=.95 and c==COBL:note((a+b)/2,.86+dp+.22,'튀어나온 블록',COBL,9,'middle',800)
for a,b,dp,c,hh in mods:
  if c==CRM:books_h(a+.05,b-.05,.86+dp-.14)
books_h(12.5,13.4,1.3,.1);books_h(12.6,13.3,1.5,.1,'#c9d3f0')
g.append(f'<path d="M{X(11.67)} {Y(1.46)}V{Y(1.25)}A{.33*K} {.2*K} 0 0 1 {X(12.33)} {Y(1.25)}V{Y(1.46)}Z" fill="#fff" stroke="{INK}" stroke-width="1.4"/>')
arrival();note(12.3,1.72,'숨은 아치 해치 0.7×0.9',ORR,9,'end',800)
for z0,z1,dp,c in((3.55,4.3,.4,CRM),(4.3,5.1,.4,COBL)):R(8.6,z0,8.6+dp,z1,c,.03,INK,1.3)
note(11.45,2.65,'② DISCOVERY WALL — 깊이 0.4~1.1 · 높이 0.9/1.6/2.4 m (아래 입면)',COBL,12,'start',800)


# ③ STORY STATION — 동북 미디어 라이브러리 (점검문 앞 비움)
R(20.05,.86,22.95,5.0,'#e3e9f8',.05,'none',0)
# 폰 부스 2 — 벽에서 0.5 m 띄운 독립 오브제, 어른 키(H1.9) · 아이 키(H1.2)
R(20.15,1.36,20.95,2.11,ORR,.12,INK,1.8);Cc(20.55,1.73,.15,'#fff',INK,1)
R(21.15,1.46,21.75,2.06,ORR,.1,INK,1.8);Cc(21.45,1.76,.11,'#fff',INK,1)
note(20.55,1.25,'H1.9',ORR,9,'middle',800);note(21.45,1.35,'H1.2',ORR,9,'middle',800)
R(20.15,2.15,21.85,3.1,'none',0,'#888',1,1,'3 4');note(21.0,2.7,'부스 앞 1 m 비움','#888',9,'middle',700)
# 웹툰 테이블 = 사각 + 원이 맞물린 FRAME+CURVE 복합 테이블 (약 2.4 × 1.1)
R(20.3,3.25,21.7,4.1,CRM,.04,INK,1.5);Cc(22.0,3.68,.55,COBL,INK,1.5);R(21.55,3.4,21.75,3.95,CRM,0,'none',0)
for x,z in((20.65,4.35),(21.35,4.35),(22.15,4.45)):Cc(x,z,.18,ORR if x<22 else CRM,INK,1)
note(21.0,3.72,'웹툰 · 디지털 도서',INK,9,'middle',800);note(22.0,3.73,'원탁','#fff',9,'middle',800)
# 게임 3 — 높이가 다른 프레임 포켓 0.7 / 1.0 / 1.3
for z,hh,wz in((2.6,'0.7',.3),(3.45,'1.0',.38),(4.3,'1.3',.45)):
  R(23.8,z-wz,24.32,z+wz,COBL,.06,INK,1.4);R(23.8,z-wz+.1,23.95,z+wz-.1,'#111',.02,'none',0);note(23.7,z+.07,'h'+hh,COBL,9,'end',800)
note(23.55,4.95,'게임 3 (프레임 포켓)',COBL,9,'middle',800)
R(21.95,.86,22.85,1.3,COBL,.08,INK,1.4);R(22.05,.9,22.75,1.0,'#111',.02,'none',0);note(22.4,1.55,'웹툰 스크린',COBL,9,'middle',800)
note(22.2,.62,'③ STORY STATION',COBL,13,'middle',800)
svc()

# 숍 · 안내 — 입구 오른쪽
R(20.3,6.35,21.95,6.85,ORR,.08,INK,1.5);R(20.3,6.85,20.75,7.9,ORR,.08,INK,1.5);note(21.15,6.15,'안내 · 숍 카운터',ORR,10,'middle',800)
R(23.8,5.6,24.32,8.55,CRM,.03,INK,1.4);books_h(23.85,24.3,5.7)
for z in(5.9,6.7,7.5):R(23.85,z,24.28,z+.55,TRN,.03,'#6a9ab8',1)
note(23.0,7.1,'IP · 굿즈 = 동측 벽 + 카운터 앞면',INK,9,'middle',700);R(22.3,5.6,23.8,8.55,'none',0,'#888',1,1,'3 4');note(23.05,8.3,'벽 앞 1.5 m 비움',INK,9,'middle',700)

# ④ SECRET CHAMBER — 책장 문 A: 실제 문 + 회전 책장 연출(회전 궤적 · 책 칸)
R(8.62,5.15,8.95,8.3,'#e7dccb',.02,INK,1.4)
R(8.6,6.0,8.98,6.95,'#fff',.02,WC,2.2);L([(8.62,6.3),(8.62,6.65)],'#4aa3d8',4)
R(8.6,7.0,8.98,7.8,ORR,.02,INK,1.6)
for k in range(1,4):L([(8.6,7.0+k*.2),(8.98,7.0+k*.2)],'#fff',1.2)
g.append(f'<path d="M{X(8.98)} {Y(7.8)}A{.8*K} {.8*K} 0 0 0 {X(9.78)} {Y(7.0)}" fill="none" stroke="{ORR}" stroke-width="1.6" stroke-dasharray="6 4"/>')
tag('A',9.3,5.7,'#555')
note(8.5,6.45,'실제 문 0.9 m · 잠금 없음 · 비전창',WC,9,'end',800);note(8.5,7.45,'회전 책장 = 연출',ORR,9,'end',800);note(8.5,7.95,'책장 문 A',NAV,10,'end',800)
hidden('#e9e3d6','④ 계단 밑 포켓 — 계단식 펠트 단 · 새 문 · 천장 없음','#9fb0e6','④ 기존 히든룸 — 천장 개방 · 방염 패브릭')

# 휠체어 동선(공용, 신발 신은 영역)
wc([[(18.9,8.6),(18.9,2.9),(9.6,2.9)],[(18.9,5.4),(22.9,5.4)],[(9.75,3.0),(9.75,6.0)]],[(((15.6,1.96),(15.6,3.55)),'1.6'),(((18.05,3.2),(20.05,3.2)),'2.0'),(((18.05,7.3),(20.3,7.3)),'2.25')])
labels()
# 축척

TITLE='THE SECRET BASE — 공간 자체가 하나의 독서 가구'
SUB='Contemporary Playful Design · 창 3곳 + 중앙 = 하나의 무단차 슈즈오프 바닥 · 히어로 = 하나로 이어진 낮은 리본 가구 · 벽과 가구가 모두 서가'
items=[('① READING LANDSCAPE','리본 가구(포켓 2 · 상판 · 서가 등) · 창 01 가족석 · 창 02 사각/원형 포드 · 창 03 곡선 벤치 · 북 테라스. 보호자도 같은 자리(SH0.42)'),
 ('FRAME 엣지 · 게이트','슈즈오프 경계 = 양면 서가 겸 턱(가운데 h0.45 · 반투명 창). 출입은 서측 게이트 · 동쪽 FRAME 포털(개구 1.6, 아이 프레임 H0.9)'),
 ('② DISCOVERY WALL','북측 벽 + 서측 벽. 깊이 0.4~1.1 · 높이 0.9/1.6/2.4 m · 곡면 2 · 앉는 니치 2 · 숨은 아치 해치 0.7×0.9'),
 ('③ STORY STATION','폰 부스 2(어른 H1.9 · 아이 H1.2, 벽에서 띄움) · 사각+원 복합 테이블 · 웹툰 스크린 · 게임 프레임 포켓 3'),
 ('④ SECRET CHAMBER','책장 문 A = 실제 문 0.9 m(잠금 없음) + 회전 책장 연출, 바닥 인레이 단서. B 냉장고 문 · C 꼬마 문 · H 히든 · S 계단 밑 포켓 · F 계단 발치'),
 ('숍 · 안내','입구 오른쪽 L 카운터. IP · 굿즈는 동측 벽과 카운터 앞면, 벽 앞 1.5 m 비움'),
 ('슈즈오프 · 신발','신발장 약 44켤레(동 26 · 서 18) · 유모차 자리 · 공용 동선은 바깥 평바닥 · 녹색 점선 = 휠체어 동선')]
pts=['중앙 거대 조형물 없음 — 리본 가구는 높이 0.9 m 이하 (카운터에서 책장 문 A까지 시선)','입구에서 왼쪽 FRAME 포털 너머로 리본 가구와 창 3곳이 한 번에 보임',
 '오렌지레드 포인트: 포털 · 부스 · 니치 · 카운터 · 포드 · 리본 상판 · 바닥 띠','공용 동선 북 1.6 · 동 2.0 · 숍 2.25 m, 안쪽 통로 0.9 m 이상 (휠체어 1.5 m)',
 '좌석 약 43 (랜드스케이프 30 · 스테이션 13) · 장서 약 1,800권 (추정)','계단 도착부 · 점검문 앞 비움 · 평천장 도색만 · 계단 밑은 새 문 · 천장 없이 (스프링클러 없음)',
 '소재: 컬러 리놀륨 · 패브릭 · 펠트 · 반투명 패널 (우드 중심 지양)']
body=''.join(g);W,H=2480,1754;o=[]
o.append(f'<rect width="{W}" height="{H}" fill="#f5f1ea"/>')
o.append(T(150,90,'B1 상상케이브 — '+TITLE,38,800)+T(150,130,SUB,18,500,'#444'))
cx0,cy0,cx1,cy1=X(-.2),Y(-.25),X(24.75),Y(9.3)
o.append(f'<defs><clipPath id="pc"><rect x="{cx0}" y="{cy0}" width="{cx1-cx0}" height="{cy1-cy0}"/></clipPath></defs>')
o.append(f'<g transform="translate(150,170)"><g clip-path="url(#pc)">{body}</g></g>')
# 방위 · 축척
bx,by=150+X(20.6),170+Y(9.25)
o.append(f'<line x1="{bx}" y1="{by}" x2="{bx+3*K}" y2="{by}" stroke="{INK}" stroke-width="2"/>')
for k in range(4):o.append(f'<line x1="{bx+k*K}" y1="{by-6}" x2="{bx+k*K}" y2="{by+6}" stroke="{INK}" stroke-width="2"/>'+T(bx+k*K,by+24,f'{k}',12,700,INK,'middle'))
o.append(T(bx+3*K+12,by+5,'m',12,700,INK))
nx,ny=150+X(25.0),170+Y(.4)
o.append(f'<path d="M{nx} {ny-30}l-14 36l14-9l14 9z" fill="{INK}"/>'+T(nx,ny+28,'N',16,800,INK,'middle'))
lx,ly=150,1000;o.append(T(lx,ly,'공간 구성',22,800))
for i,(n,d) in enumerate(items):
  y=ly+38+i*32;o.append(f'<circle cx="{lx+10}" cy="{y-6}" r="8" fill="{COBL if i<4 else ORR}"/>'+T(lx+28,y,n,15,800)+T(lx+250,y,d,13,500,'#444'))
hx,hy=1480,1000;o.append(T(hx,hy,'계획 포인트',22,800))
for i,s in enumerate(pts):o.append(T(hx,hy+38+i*29,'· '+s,14,600,'#333'))
cy=hy+262;o.append(T(hx,cy,'컬러 비중 (목표)',17,800));x=hx;bw=820
for c,p,t in((CRM,55,'크림 화이트 55'),(COBL,25,'코발트 블루 25'),(ORR,10,'오렌지레드 10'),('#b9c3cc',10,'기타 소재 10')):
  w=bw*p/100;o.append(f'<rect x="{x}" y="{cy+12}" width="{w}" height="26" fill="{c}" stroke="#333" stroke-width="1"/>'+T(x+8,cy+56,t,12,700,'#333'));x+=w

# 북측 입면 — DISCOVERY WALL (축척 72 px/m)
s=72;ex=lambda x:150+(x-8.6)*s;fy=1665;ey=lambda h:fy-h*s
o.append(T(150,1352,'북측 입면 — ② DISCOVERY WALL · ③ STORY STATION (천장 3.0 m 평천장 유지)',17,800))
o.append(f'<line x1="{ex(8.6)}" y1="{fy}" x2="{ex(24.38)}" y2="{fy}" stroke="{INK}" stroke-width="2.5"/><line x1="{ex(8.6)}" y1="{ey(3)}" x2="{ex(24.38)}" y2="{ey(3)}" stroke="#888" stroke-width="1.2" stroke-dasharray="6 5"/>')
o.append(T(ex(24.38)+8,ey(3)+5,'천장 3.0',11,700,'#888'))
o.append(f'<rect x="{ex(16.06)}" y="{ey(3)}" width="{.8*s}" height="{3*s}" fill="#3a3a3c"/>')
for a,b,dp,c,hh in mods:
  f={'CURVE':CRM,'CURVE2':TRN,'NICHE':CRM}.get(c,c);rx=14 if c.startswith('CURVE') else 3
  o.append(f'<rect x="{ex(a)+1}" y="{ey(hh)}" width="{(b-a)*s-2}" height="{hh*s}" rx="{rx}" fill="{f}" stroke="{INK}" stroke-width="1.3"/>')
  if c=='NICHE':o.append(f'<rect x="{ex(a)+6}" y="{ey(.95)}" width="{(b-a)*s-12}" height="{.55*s}" rx="10" fill="{ORR}"/>')
  if f==CRM:
    for r in range(int(hh/.35)):
      yy=ey(hh)+8+r*.35*s
      if c=='NICHE' and yy>ey(1.0):continue
      o.append(f'<rect x="{ex(a)+5}" y="{yy}" width="{(b-a)*s-10}" height="{.18*s}" fill="#e9a07a" opacity=".55"/>')
  o.append(T((ex(a)+ex(b))/2,ey(hh)-6,f'{hh:g}',11,800,COBD,'middle'))
ax0,ax1=ex(11.67),ex(12.33);o.append(f'<path d="M{ax0} {fy}V{ey(.6)}A{(ax1-ax0)/2} {.3*s} 0 0 1 {ax1} {ey(.6)}V{fy}Z" fill="#fff" stroke="{INK}" stroke-width="1.4"/>')
for a,b in((18.88,19.62),(23.18,23.92)):o.append(f'<rect x="{ex(a)}" y="{ey(2.1)}" width="{(b-a)*s}" height="{2.1*s}" fill="none" stroke="#888" stroke-width="1.2" stroke-dasharray="4 3"/>'+T((ex(a)+ex(b))/2,ey(2.1)-6,'점검문',10,700,'#888','middle'))
for a,b,hh in((20.15,20.95,1.9),(21.15,21.75,1.2)):o.append(f'<rect x="{ex(a)}" y="{ey(hh)}" width="{(b-a)*s}" height="{hh*s}" rx="10" fill="{ORR}" stroke="{INK}" stroke-width="1.4"/>'+T((ex(a)+ex(b))/2,ey(hh)-6,f'부스 {hh:g}',10,800,ORR,'middle'))
o.append(f'<rect x="{ex(21.95)}" y="{ey(1.6)}" width="{.9*s}" height="{.5*s}" fill="#111" stroke="{INK}"/>')

# 리본 가구 펼친 단면 (축척 150 px/m)
L_=sum(math.hypot(S[i+1][1]-S[i][1],S[i+1][2]-S[i][2]) for i in range(len(S)-1));ss=150;sx=1480;sy=1665
o.append(T(sx,1352,f'★ 리본 가구 펼친 단면 — 길이 약 {L_:.1f} m · 높이가 오르내리는 하나의 가구',17,800))
o.append(f'<line x1="{sx}" y1="{sy}" x2="{sx+L_*ss}" y2="{sy}" stroke="{INK}" stroke-width="2.5"/>')
use={'0.2':'발판 · 아이 단','0.42':'좌석 (포켓)','0.65':'상판','0.9':'서가 등'}
for t0,t1,c,hh in zones:
  h=float(hh);x0=sx+t0*L_*ss;w=(t1-t0)*L_*ss
  o.append(f'<rect x="{x0}" y="{sy-h*ss}" width="{w}" height="{h*ss}" fill="{c}" stroke="{INK}" stroke-width="1.2"/>')
  o.append(T(x0+w/2,sy-h*ss-24,hh,12,800,COBD,'middle')+T(x0+w/2,sy-h*ss-8,use[hh],11,700,'#444','middle'))
o.append(T(sx,sy+26,'바깥면 = 전면 진열 서가 · 안쪽 = 앉는 포켓 2 (⌀1.0 · ⌀1.2) · 소재: 코발트 펠트 + 오렌지레드 리놀륨 상판',12,600,'#444'))
o.append(T(150,H-28,'건축 · 기둥 · 창 · 출입구 · 계단 · 평천장 유지. 창밖은 실내 복도. 치수는 계획 단계 추정 — 실시 전 실측 확인.',13,500,'#666'))
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
open(out,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style><svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}>'+''.join(o)+'</svg>')
print('ok',round(L_,2))
