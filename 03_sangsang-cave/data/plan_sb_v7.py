# B1 상상케이브 — THE SECRET BASE 평면 v7 (공간기획 · 디자인 검토 반영) (261216)   v6 = plan_sb_v6.py
# 사용: py data/plan_sb.py <출력 html>     데이터: data/sb6.py
import os,sys,math
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1]
src=open(os.path.join(here,'plan_b1_3.py'),encoding='utf-8').read();sys.argv=[sys.argv[0],os.path.dirname(out)]
exec(src[:src.index('# ---------- A 레트로 골목')])
sys.path.insert(0,here);import sb6
NAV='#25366e';CRM='#f4efe4';COBL='#2547b8';COBD='#1a3590';COBL2='#c9d3f0';ORR='#e8502a';TRN='#cfe3ef';FELT='#b9bcc4';FL='#fbf8f2';WC='#2a9d6a'
PLAT='#e6dfd0';BOOK='#e9a07a';BOOK2='#f7d9c4'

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
def books_h(x0,x1,z,d=.1,c=BOOK):
  x=x0;k=0
  while x<x1-.05:R(x,z,min(x+.3,x1),z+d,c if k%3==0 else BOOK2,0,'none',0,.95);x+=.34;k+=1
def books_v(x,z0,z1,d=.1,c=BOOK):
  z=z0;k=0
  while z<z1-.05:R(x,z,x+d,min(z+.3,z1),c if k%3==0 else BOOK2,0,'none',0,.95);z+=.34;k+=1
def frame(x0,z0,x1,z1,f=CRM,rx=.04):   # 공통 프레임 프로파일: 몸체 + 코발트 엣지 밴드
  R(x0,z0,x1,z1,f,rx,COBL,2.2)
def stair_sb():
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

# 바탕 · 건축
g.append(f'<rect x="0" y="0" width="{PW}" height="{PH}" fill="{FL}"/>')
R(8.6,.8,24.38,8.74,'#efebe3',0,'none',0)
R(.72,5.1,8.5,8.45,'#dfe3f1',0,'none',0);R(.72,.58,4.68,5.0,'#efeae0',0,'none',0)
BUT=ORR
arch()
RED,BUT,COB,PINK,SAGE,TER,OAK=ORR,CRM,COBL,'#f19a7c',FELT,ORR,'#e6e1d6'
stair_sb()
note(7.05,2.05,'바닥 띠 (계단 발치 → B)',ORR,9,'end',800)

# ① READING LANDSCAPE — 무단차 슈즈오프 바닥 (크림 · 그레이지 리놀륨, 경계만 코발트 0.3 띠)
FLR='#ece4d6'
pg(sb6.LS,FLR,COBL,.3*K,1)
pg(sb6.LS,'none','#ffffff',1,1)
LA,MA=sb6.lie_area(),sb6.move_area()
note(11.4,3.05,f'① READING LANDSCAPE · 슈즈오프 {sb6.ls_area():.0f} ㎡ — 누울 수 있는 바닥 {LA:.1f} ㎡ · 통로 {MA:.0f} ㎡',COBL,13,'start',800)
for a,b in((9.21,11.13),(12.11,12.93),(14.21,15.93)):L([(a,8.7),(b,8.7)],'#4aa3d8',5)
cx,cz,cr=sb6.TURN;Cc(cx,cz,cr,'none',WC,1.4,1,'4 4');note(cx,cz+.05,'휠체어 회전 ⌀1.5',WC,9,'middle',800)
x0,z0,x1,z1=sb6.RUG;R(x0,z0,x1,z1,'#fbf8f2',.3,ORR,1.6,1,'5 4');note((x0+x1)/2,(z0+z1)/2-.05,'러그 1.3 × 1.4',INK,9,'middle',800);note((x0+x1)/2,(z0+z1)/2+.2,'엎드려 읽기',INK,9,'middle',700)

# 창가 열람 월 — 플린스 띠 h0.42 하나 + 타워 H2.1 넷
W=sb6.WW
frame(*W['band'])
pg(W['family'],COBL,COBL,2.2);R(9.25,7.95,11.0,8.52,'#3c5cc9',.05,'none',0)
note(10.1,8.35,'창 01 · 가족 플랫폼 SH0.42','#fff',10,'middle',800);note(10.89,7.62,'어른','#fff',9,'middle',800)
for key in('w2seat','w3bench'):
  x0,z0,x1,z1=W[key];R(x0+.06,z0+.06,x1-.06,z1-.24,'#3c5cc9',.06,'none',0)
for x0,x1,n,kind in W['towers']:
  frame(x0,W['zt'],x1,8.66);books_h(x0+.05,x1-.05,W['zt']+.04,.1)
  if kind=='niche':R(x0+.2,W['zt']-.02,x1-.2,8.6,ORR,.12,'none',0,.9);note((x0+x1)/2,8.5,'포켓','#fff',9,'middle',800)
  if kind=='face':R((x0+x1)/2-.3,W['zt']+.02,(x0+x1)/2+.3,8.6,'#fff',.03,COBL,1.6);note((x0+x1)/2,8.5,'표지',COBL,9,'middle',800)
  note((x0+x1)/2,W['zt']-.32,n,COBD,9,'middle',800)
x0,z0,x1,z1=W['p3end'];g.append(f'<path d="M{X(x0)} {Y(z0)}H{X(x1-.3)}A{.3*K} {.3*K} 0 0 1 {X(x1)} {Y(z0+.3)}V{Y(z1)}H{X(x0)}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.2"/>')
R(16.31,8.28,16.61,8.58,'#111',0,'none',0)
note(12.52,8.2,'창 02','#fff',9,'middle',800);note(15.07,8.2,'창 03 · 벤치','#fff',9,'middle',800)
note(13.3,7.72,'① 창가 열람 월 — 플린스 h0.42 하나 + 타워 H2.1',COBD,10,'middle',800)

# FRAME 엣지 — A · C: 낮은 양면 서가 + 안쪽 어린이 단 / B: 남향 보호자 벤치 + 신발 신은 발판 + 아이 단
F=sb6.FR
a0,a1=F['segA'];b0,b1=F['segB'];c0,c1=F['segC']
frame(a0,F['zo'],a1,F['zm']);frame(c0,F['zo'],c1,F['zm'])
cx_,cz_=16.1,4.6
g.append(f'<path d="M{X(c1)} {Y(F["zo"])}A{1.1*K} {1.1*K} 0 0 1 {X(cx_+1.1)} {Y(cz_)}L{X(cx_+.65)} {Y(cz_)}A{.65*K} {.65*K} 0 0 0 {X(c1)} {Y(F["zm"])}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.2"/>')
books_h(a0+.05,a1-.05,F['zo']+.03,.1);books_h(a0+.05,a1-.05,F['zm']-.13,.1,'#c9d3f0')
R(F['trn'][0],F['zo']+.03,F['trn'][1],F['zm']-.03,TRN,.02,'#6a9ab8',1.4)
R(10.9,F['zm'],a1,F['zi'],'#fff',.04,COBL,1.4);R(c0,F['zm'],c1,F['zi'],'#fff',.04,COBL,1.4)
R(b0,F['bk'][0],b1,F['bk'][1],CRM,0,COBL,1.6);R(b0,F['seat'][0],b1,F['seat'][1],COBL,.04,COBL,1.6)
R(b0,F['foot'][0],b1,F['foot'][1],'#d9d4cb',0,'none',0);R(b0,F['kid'][0],b1,F['kid'][1],'#fff',.04,COBL,1.4)
g.append(f'<path d="M{X(15.05)} {Y(3.6)}v{.3*K}m-6 -8l6 8l6 -8" stroke="#fff" stroke-width="2" fill="none"/>')
note(14.55,3.63,'보호자 벤치 · 남향','#fff',9,'middle',800);note((b0+b1)/2,4.05,'신발 신은 발판 0.45',INK,8,'middle',700)
note(12.0,4.2,'안쪽 어린이 단 h0.3 · 북빈',COBD,9,'middle',800)
note(14.0,4.85,'FRAME 엣지 — 안: 어린이 열람 · 바깥: 보호자',INK,10,'middle',800)
x0,z0,x1,z1=sb6.SHOE_W;R(x0,z0,x1,z1,FELT,.04,INK,1.3)
for k in range(1,5):L([(x0,z0+k*.27),(x1,z0+k*.27)],'#555',1)
note(9.75,5.4,'옆 착화 벤치 · 신발칸 18',INK,8,'middle',800)
R(9.0,3.75,10.5,5.9,'none',0,WC,1.2,1,'4 4');note(9.75,4.6,'서측 게이트',INK,10,'middle',800);note(9.75,4.87,'통로 1.5 m',INK,9,'middle',700)
# 책장 문 A 앞: 문 열림 구역(사선) — 쿠션 · 러그 금지
R(9.0,5.9,10.6,7.8,'none',.05,'#c9211b',1.4,1,'7 5')
for k in range(1,12):
  t=k*.3;L([(9.0+min(t,1.6),5.9+max(0,t-1.6)),(9.0+max(0,t-1.9),5.9+min(t,1.9))],'#e7b3a8',1.2)
g.append(f'<path d="M{X(8.98)} {Y(5.95)}A{1.0*K} {1.0*K} 0 0 1 {X(9.98)} {Y(6.95)}" fill="none" stroke="{WC}" stroke-width="1.6" stroke-dasharray="5 4"/>')
note(9.8,7.45,'문 열림 구역',ORR,9,'middle',800);note(9.8,7.68,'쿠션 · 러그 금지',ORR,8,'middle',700)

# ★ 중앙 복합 가구 = 낮은 섬: 공통 받침 h0.2(NW · SE 끝 R0.6) + 구멍 뚫린 남북 스파인 H0.9
I=sb6.ISL
x0,z0,x1,z1=I['plinth'];r=.6
g.append(f'<path d="M{X(x0+r)} {Y(z0)}H{X(x1)}V{Y(z1-r)}A{r*K} {r*K} 0 0 1 {X(x1-r)} {Y(z1)}H{X(x0)}V{Y(z0+r)}A{r*K} {r*K} 0 0 1 {X(x0+r)} {Y(z0)}Z" fill="#3c5cc9" stroke="{CRM}" stroke-width="5"/>')
g.append(f'<path d="M{X(x0+r)} {Y(z0)}H{X(x1)}V{Y(z1-r)}A{r*K} {r*K} 0 0 1 {X(x1-r)} {Y(z1)}H{X(x0)}V{Y(z0+r)}A{r*K} {r*K} 0 0 1 {X(x0+r)} {Y(z0)}Z" fill="none" stroke="{INK}" stroke-width="1"/>')
for cz_ in(5.95,6.6):Cc(13.62,cz_,.2,CRM,'none',0)
note(13.6,6.32,'좌식','#fff',9,'middle',800);note(13.6,6.82,'누울 수 있음','#fff',8,'middle',700)
x0,z0,x1,z1=I['daybed'];R(x0+.05,z0+.05,x1-.02,z1-.6,COBD,.12,CRM,1.4);note((x0+x1)/2,6.2,'데이베드','#fff',9,'middle',800);note((x0+x1)/2,6.42,'h0.35','#fff',8,'middle',700)
x0,z0,x1,z1=I['spine']
g.append(f'<path d="M{X(x0)} {Y(z0+.2)}A{.2*K} {.2*K} 0 0 1 {X(x0+.2)} {Y(z0)}H{X(x1-.2)}A{.2*K} {.2*K} 0 0 1 {X(x1)} {Y(z0+.2)}V{Y(z1)}H{X(x0)}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/>')
books_v(x0+.03,z0+.25,I['hole'][0]-.05);books_v(x1-.13,z0+.25,I['hole'][0]-.05);books_v(x0+.03,I['hole'][1]+.05,I['pocket'][0]-.05)
R(x0+.05,I['hole'][0],x1-.05,I['hole'][1],ORR,.06,'none',0);note((x0+x1)/2,6.26,'창','#fff',8,'middle',800)
R(x0+.05,I['pocket'][0],x1-.05,z1-.03,ORR,.12,'none',0,.75);note((x0+x1)/2,6.95,'포켓','#fff',8,'middle',800)
note(14.3,5.3,'★ 낮은 섬 — 받침 h0.2 + 구멍 뚫린 스파인 H0.9',COBD,10,'middle',800)

# 동쪽 게이트 = FRAME 포털 + 2단 신발칸 · 신발 갈아신는 자리 · 유모차는 입구 옆
x0,z0,x1,z1=sb6.SHOE_E;R(x0,z0,x1,z1,FELT,.04,INK,1.3)
for k in range(1,6):L([(x0,z0+k*.25),(x1,z0+k*.25)],'#555',1)
R(17.35,4.65,18.25,6.1,'none',0,'#888',1,1,'3 4');note(17.8,5.15,'신발 갈아',INK,8,'middle',700);note(17.8,5.37,'신는 자리',INK,8,'middle',700)
note(17.45,4.45,'착화 벤치 · 신발칸 30',INK,9,'start',800)
for z0,z1 in((6.1,6.3),(7.9,8.1)):R(16.8,z0,17.1,z1,ORR,.02,INK,1.6);R(16.85,z0+.04,17.05,z1-.04,TRN,.01,'none',0)
L([(16.95,6.3),(16.95,7.9)],ORR,2,'2 5')
R(17.1,8.1,17.5,8.35,'none',.02,ORR,2.2);note(17.55,8.3,'아이 프레임 H0.9',ORR,9,'start',800)
note(17.2,6.85,'동쪽 게이트 · FRAME 포털',ORR,10,'start',800);note(17.2,7.12,'개구 1.6 · 휠 커버 비치',ORR,9,'start',700)
x0,z0,x1,z1=sb6.STROLLER
for za,zb in((z0,(z0+z1)/2-.05),((z0+z1)/2+.05,z1)):R(x0,za,x1,zb,'none',.08,'#888',1.2,1,'4 3')
note((x0+x1)/2,(z0+z1)/2+.06,'유모차 2',INK,9,'middle',800)

arrival()
# ② DISCOVERY WALL — G 일반 장서(조용한 케이스 · 0.9 리딩 레지 · 표지 창 1베이) / C 큐레이션(형태는 여기서만)
def dshape(a,b,z0,dp,f):
  rr=min(.45,dp,(b-a)/2);z1=z0+dp
  g.append(f'<path d="M{X(a)} {Y(z0)}V{Y(z1-rr)}A{rr*K} {rr*K} 0 0 0 {X(a+rr)} {Y(z1)}H{X(b-rr)}A{rr*K} {rr*K} 0 0 0 {X(b)} {Y(z1-rr)}V{Y(z0)}Z" fill="{f}" stroke="{COBL}" stroke-width="2.2"/>')
for k,a,b,dp,hh,n in sb6.DW:
  z1=.86+dp
  if k=='G':
    R(a,.86,b,z1,CRM,.02,COBL,2.2);books_h(a+.05,b-.05,z1-.14,.1)
    x=a+.6
    while x<b-.1:L([(x,.86),(x,z1)],'#c9c1b2',1);x+=.6
    m=a+round((b-a)/.6/2)*.6-.6;R(m,.88,m+.6,z1-.02,'#fff',.02,COBL,1.4)
    L([(a,z1+.04),(b,z1+.04)],COBL,2.4)
    note((a+b)/2,z1+.3,n+' · 표지 창',COBD,9,'middle',800)
  elif k=='Cg':
    R(a,.86,b,z1,CRM,.02,COBL,2.2)
    for j in range(int((b-a)/.3)):R(a+.04+j*.3,.88,a+.26+j*.3,z1-.03,COBL if j%2 else '#3c5cc9',0,'none',0,.55)
    note((a+b)/2,z1+.62,'표지 그래픽 벽 (얕음 0.2)',COBD,9,'middle',800)
  elif k=='Ch':
    R(a,.86,b,z1,CRM,.03,COBL,2.2)
    g.append(f'<path d="M{X(a+.03)} {Y(z1)}V{Y(z1-.2)}A{.34*K} {.2*K} 0 0 1 {X(b-.03)} {Y(z1-.2)}V{Y(z1)}Z" fill="#fff" stroke="{ORR}" stroke-width="2.4"/>')
    note((a+b)/2,z1+.62,'숨은 아치 해치',ORR,9,'middle',800)
  elif k in('Cc','Ct'):
    dshape(a,b,.86,dp,CRM if k=='Cc' else TRN);note((a+b)/2,z1+.22,n,INK,9,'middle',800)
  elif k=='Cn':
    frame(a,.86,b,z1);R(a+.08,.9,b-.08,z1-.04,ORR,.12,'none',0,.85);note((a+b)/2,z1+.22,'앉는 니치',ORR,9,'middle',800)
k,a,b,dp,hh,n=sb6.DWW;R(8.6,a,8.6+dp,b,CRM,.02,COBL,2.2);books_v(8.6+dp-.13,a+.05,b-.05)
note(12.0,2.62,'② DISCOVERY WALL — G 일반 장서 · C 큐레이션',COBL,12,'start',800)

# ③ STORY STATION — 0.6 모듈 · 필 프레임(크림 몸체 · 코발트 테 · 오렌지 안쪽)
S=sb6.ST
R(20.05,.86,24.32,5.0,'#f6f0e6',.05,'none',0)
for key,lab in(('boothA','부스 A 1.2 · 휠체어 정면'),('boothB','부스 B · 아이')):
  x0,z0,x1,z1,hh=S[key];R(x0,z0,x1,z1,CRM,.15,COBL,2.4);R(x0+.1,z0+.04,x1-.1,z1-.12,ORR,.12,'none',0)
  Cc((x0+x1)/2,(z0+z1)/2-.05,.1,'#fff',INK,1);note((x0+x1)/2,z1+.2,lab,ORR,9,'middle',800)
x0,z0,x1,z1=S['clear'];R(x0,z0,x1,z1,'none',0,'#888',1,1,'3 4');note((x0+x1)/2,2.5,'부스 앞 1.2 m 비움','#888',9,'middle',700)
x0,z0,x1,z1=S['screen'];R(x0,z0,x1,z1,CRM,.12,COBL,2.2);R(x0+.08,z0+.04,x1-.08,z0+.14,'#111',.02,'none',0);note((x0+x1)/2,1.48,'웹툰',COBL,9,'middle',800)
x0,z0,x1,z1=S['table'];tx,tz,tr=S['tround']
g.append(f'<path d="M{X(x0+.2)} {Y(z0)}H{X(x1)}A{tr*K} {tr*K} 0 0 1 {X(x1)} {Y(z1)}H{X(x0+.2)}A{.2*K} {.2*K} 0 0 1 {X(x0)} {Y(z1-.2)}V{Y(z0+.2)}A{.2*K} {.2*K} 0 0 1 {X(x0+.2)} {Y(z0)}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/>')
for x in(20.45,20.9,21.35):R(x,z0+.08,x+.32,z0+.3,'#222',.03,'none',0)
note(21.0,3.75,'웹툰 · 디지털 도서 T0.65',INK,9,'middle',800);note(22.0,3.65,'T0.75',COBD,9,'middle',800)
for x,z in S['stools']:Cc(x,z,.18,ORR,INK,1)
wx,wz=S['wheel'];R(wx-.38,wz-.12,wx+.38,wz+.62,'none',.05,WC,1.4,1,'4 3');note(wx,wz+.32,'휠체어석',WC,9,'middle',800)
for z,hh,t in S['games']:
  R(24.02,z-.3,24.32,z+.3,CRM,.1,COBL,2.2);R(24.18,z-.22,24.3,z+.22,'#111',.02,'none',0);note(23.95,z+.07,'h'+hh,COBL,9,'end',800)
x0,z0,x1,z1=S['gzone'];R(x0,z0,x1,z1,'none',0,'#888',1,1,'3 4');note((x0+x1)/2,4.85,'게임 3 · 앞 1.2 비움',COBL,9,'middle',800)
note(22.2,.62,'③ STORY STATION',COBL,13,'middle',800)
svc()

# 숍 · 안내
R(20.3,6.35,21.95,6.85,ORR,.08,INK,1.5);R(20.3,6.85,20.75,7.9,ORR,.08,INK,1.5);note(21.15,6.15,'안내 · 숍 카운터',ORR,10,'middle',800)
R(23.8,5.6,24.32,8.55,CRM,.03,INK,1.4);books_h(23.85,24.3,5.7)
for z in(5.9,6.7,7.5):R(23.85,z,24.28,z+.55,TRN,.03,'#6a9ab8',1)
note(23.05,7.1,'IP · 굿즈 = 동측 벽',INK,9,'middle',700);R(22.3,5.6,23.8,8.55,'none',0,'#888',1,1,'3 4');note(23.05,8.3,'벽 앞 1.5 m 비움',INK,9,'middle',700)

# ④ SECRET CHAMBER — 책장 문 A: 실제 문 1.0(유효 0.9 이상) 피난 방향 + 회전 책장 고정 연출
R(8.62,5.15,8.95,8.3,'#e7dccb',.02,INK,1.4)
R(8.6,5.95,8.98,6.95,'#fff',.02,WC,2.2);L([(8.62,6.2),(8.62,6.7)],'#4aa3d8',4)
R(8.6,7.0,8.98,7.8,ORR,.02,INK,1.6)
for k in range(1,4):L([(8.6,7.0+k*.2),(8.98,7.0+k*.2)],'#fff',1.2)
tag('A',9.3,5.6,'#555')
note(8.5,6.4,'실제 문 1.0 · 피난 방향 · 잠금 없음',WC,9,'end',800);note(8.5,6.62,'비전창 0.6–1.5 · 손끼임 방지',WC,8,'end',700)
note(8.5,7.45,'회전 책장 = 고정 연출',ORR,9,'end',800);note(8.5,7.95,'책장 문 A',NAV,10,'end',800)
hidden('#e9e3d6','④ 계단 밑 이야기 굴 — 계단식 펠트 단 · 새 문 · 천장 없음','#9fb0e6','④ 기존 히든룸 — 천장 개방 · 방염 패브릭')

# 휠체어 동선(공용) — 북측 최소 폭
wc([[(18.9,8.6),(18.9,2.9),(9.6,2.9)],[(18.9,5.4),(22.9,5.4)],[(9.75,3.0),(9.75,5.9)]],[(((15.2,1.21),(15.2,3.25)),'2.04'),(((18.05,7.3),(20.3,7.3)),'2.25')])
labels()

I6=sb6.inventory();N6=sb6.count(I6);NK=sb6.count(I6,'아이');N5=sb6.count(sb6.inventory_v5());S6=sum(s[1] for s in sb6.SEATS);SS=sum(s[1] for s in sb6.SEATS_ST)
TITLE='THE SECRET BASE v7 — 공간 자체가 하나의 독서 가구'
SUB='v5 구성 · 건축 조건 유지 · 네 요소를 같은 조형 언어로(직선 프레임 + 끝에만 R · 포켓 안쪽만 오렌지 · 코발트는 앉는 면) · 좌석 수보다 열린 바닥'
items=[('① 창가 열람 월','플린스 띠 h0.42 하나(가족 플랫폼 · 창가석 · 벤치 = 같은 띠, 쿠션 색만 다름) + 창 사이 타워 4(H2.1 · P1 포켓 · P2 표지)'),
 ('① 중앙 복합 가구','★ 낮은 섬: 공통 받침 h0.2(코발트 리놀륨) 위에 구멍 뚫린 스파인 H0.9 · 좌식 · 데이베드 · 포켓석 — 모두 H0.9 이하'),
 ('① FRAME 엣지','A · C 낮은 양면 서가 H0.6(안 북빈 · 바깥 표지) + 어린이 단 / B 남향 보호자 벤치 + 신발 신은 발판 + 아이 단'),
 ('② DISCOVERY WALL','G 일반 장서(조용한 케이스 · 0.9 리딩 레지 · 표지 창 1베이) · C 큐레이션(그래픽 벽 · 아치 해치 · 니치 · D형) — 형태는 C에서만'),
 ('③ STORY STATION','0.6 모듈 필 프레임: 부스 A 1.2(휠체어 정면) · B 0.6(아이) · 웹툰 · 테이블(직선 + 끝 R, T0.65 / T0.75) · 게임 h0.7/1.0/1.3 앞 1.2'),
 ('④ SECRET CHAMBER','책장 문 A(실제 문 1.0 피난 방향 + 고정 연출) · B 냉장고 문 · C 꼬마 문 · H 히든룸 · S 계단 밑 이야기 굴 유지'),
 ('숍 · 신발 · BF','신발칸 48(서 18 · 동 30) + 피크 때 보조 바구니 · 갈아신는 자리 · 유모차 2(입구 옆) · 휠 커버 · 회전 ⌀1.5 · 녹색 점선 = 휠체어 동선')]
pts=[f'장서 약 {N6:,.0f}권(운영 기준) — 아이 손 높이 {NK:,.0f} · 1.4 m 위 {N6-NK:,.0f} / v5 같은 기준 약 {N5:,.0f}',f'누울 · 엎드릴 바닥 {LA:.1f} ㎡(좌식 · 러그 · 데이베드) · 통로 {MA:.0f} ㎡ · 정원 약 {S6} + 스테이션 {SS}',
 '공용 동선 최소 2.0 m (휠체어 1.5 m) · 슈즈오프 안 통로 0.9 m 이상','보호자 벤치는 남향(아이 쪽) — 앉은 눈 1.15에서 창까지 막힘 없음',
 '책장 문 A 1.0 피난 방향 · 문 열림 구역에 쿠션 · 러그 금지 · 계단 밑 스프링클러 증설 = 설계 조건','계단 도착부 앞은 얕은 표지 벽(0.2)만 · 점검문 앞 비움 · 평천장 도색만']
body=''.join(g);W_,H=2480,1754;o=[]
open(os.path.join(os.path.dirname(out),'plan_sb_body.svgfrag'),'w',encoding='utf-8').write(body)
o.append(f'<rect width="{W_}" height="{H}" fill="#f5f1ea"/>')
o.append(T(150,90,'B1 상상케이브 — '+TITLE,38,800)+T(150,130,SUB,18,500,'#444'))
cx0,cy0,cx1,cy1=X(-.2),Y(-.25),X(24.75),Y(9.3)
o.append(f'<defs><clipPath id="pc"><rect x="{cx0}" y="{cy0}" width="{cx1-cx0}" height="{cy1-cy0}"/></clipPath></defs>')
o.append(f'<g transform="translate(150,170)"><g clip-path="url(#pc)">{body}</g></g>')
bx,by=150+X(20.6),170+Y(9.25)
o.append(f'<line x1="{bx}" y1="{by}" x2="{bx+3*K}" y2="{by}" stroke="{INK}" stroke-width="2"/>')
for k in range(4):o.append(f'<line x1="{bx+k*K}" y1="{by-6}" x2="{bx+k*K}" y2="{by+6}" stroke="{INK}" stroke-width="2"/>'+T(bx+k*K,by+24,f'{k}',12,700,INK,'middle'))
o.append(T(bx+3*K+12,by+5,'m',12,700,INK))
nx,ny=150+X(25.0),170+Y(.4)
o.append(f'<path d="M{nx} {ny-30}l-14 36l14-9l14 9z" fill="{INK}"/>'+T(nx,ny+28,'N',16,800,INK,'middle'))
lx,ly=150,1000;o.append(T(lx,ly,'공간 구성',22,800))
for i,(n,d) in enumerate(items):
  y=ly+38+i*32;o.append(f'<circle cx="{lx+10}" cy="{y-6}" r="8" fill="{COBL if i<5 else ORR}"/>'+T(lx+28,y,n,15,800)+T(lx+250,y,d,13,500,'#444'))
hx,hy=1480,1000;o.append(T(hx,hy,'계획 포인트',22,800))
for i,s in enumerate(pts):o.append(T(hx,hy+38+i*29,'· '+s,14,600,'#333'))
cy=hy+232;o.append(T(hx,cy,'컬러 비중 (목표)',17,800));x=hx;bw=820
for c,p,t in((CRM,55,'크림 화이트 55'),(COBL,25,'코발트 블루 25'),(ORR,10,'오렌지 10'),('#cfe3ef',10,'반투명 · 펠트 10')):
  w=bw*p/100;o.append(f'<rect x="{x}" y="{cy+12}" width="{w}" height="26" fill="{c}" stroke="#333" stroke-width="1"/>'+T(x+8,cy+56,t,12,700,'#333'));x+=w

# 북측 입면 — DISCOVERY WALL (72 px/m)
s=72;ex=lambda x:150+(x-8.6)*s;fy=1665;ey=lambda h:fy-h*s
o.append(T(150,1352,'북측 입면 — ② DISCOVERY WALL (G 일반 장서 · C 큐레이션) · ③ STORY STATION',17,800))
o.append(f'<line x1="{ex(8.6)}" y1="{fy}" x2="{ex(24.38)}" y2="{fy}" stroke="{INK}" stroke-width="2.5"/><line x1="{ex(8.6)}" y1="{ey(3)}" x2="{ex(24.38)}" y2="{ey(3)}" stroke="#888" stroke-width="1.2" stroke-dasharray="6 5"/>')
o.append(T(ex(24.38)+8,ey(3)+5,'천장 3.0',11,700,'#888'))
o.append(f'<rect x="{ex(16.06)}" y="{ey(3)}" width="{.8*s}" height="{3*s}" fill="#3a3a3c"/>')
def elev_G(a,b,hh):   # 조용한 케이스: 바깥 테두리만 코발트 · 0.9 리딩 레지 · 걸레받이 그림자 · 표지 창 1베이 · 맨 위 띠는 크림/코발트만
  o.append(f'<rect x="{ex(a)+1}" y="{ey(hh)}" width="{(b-a)*s-2}" height="{hh*s}" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/>')
  o.append(f'<rect x="{ex(a)+3}" y="{fy-.1*s}" width="{(b-a)*s-6}" height="{.1*s}" fill="#5a5a5e"/>')
  m=a+round((b-a)/.6/2)*.6-.6
  for r in range(5):
    yy=fy-.1*s-(r+1)*.33*s;o.append(f'<line x1="{ex(a)+2}" y1="{yy}" x2="{ex(b)-2}" y2="{yy}" stroke="#cfc6b6" stroke-width="1"/>')
    xx=ex(a)+4
    while xx<ex(b)-6:
      if not(ex(m)-2<xx<ex(m+.6)+2 and r in(2,3)):o.append(f'<rect x="{xx}" y="{yy+4}" width="3" height="{.33*s-6}" fill="{BOOK}" opacity=".7"/>')
      xx+=5
  for xx in range(1,int((b-a)/.6)+1):
    if a+xx*.6<b-.1:o.append(f'<line x1="{ex(a+xx*.6)}" y1="{ey(hh)+2}" x2="{ex(a+xx*.6)}" y2="{fy-.1*s}" stroke="#cfc6b6" stroke-width="1.2"/>')
  o.append(f'<rect x="{ex(m)+3}" y="{ey(1.75)}" width="{.6*s-6}" height="{.6*s}" fill="#fff" stroke="{COBL}" stroke-width="1.4"/><rect x="{ex(m)+8}" y="{ey(1.7)}" width="{.22*s}" height="{.3*s}" fill="{COBL2}"/><rect x="{ex(m)+.3*s+4}" y="{ey(1.7)}" width="{.22*s}" height="{.3*s}" fill="{ORR}"/>')
  o.append(f'<rect x="{ex(a)-2}" y="{ey(.9)-3}" width="{(b-a)*s+4}" height="6" fill="{COBL}"/>')
  for xx in range(int((b-a)/.3)):o.append(f'<rect x="{ex(a+xx*.3)+5}" y="{ey(hh)+4}" width="{.3*s-10}" height="{.24*s}" fill="{COBL2 if xx%2 else CRM}" stroke="#cfc6b6" stroke-width=".8"/>')
for k,a,b,dp,hh,n in sb6.DW:
  if k=='G':elev_G(a,b,hh)
  else:
    rx=.45*s if k in('Cc','Ct') else 3
    f={'Ch':CRM,'Cc':CRM,'Cn':CRM,'Ct':TRN,'Cg':CRM}[k]
    o.append(f'<rect x="{ex(a)+1}" y="{ey(hh)}" width="{(b-a)*s-2}" height="{hh*s}" rx="{rx}" fill="{f}" stroke="{COBL}" stroke-width="2"/>')
    if k=='Cn':o.append(f'<rect x="{ex(a)+6}" y="{ey(.95)}" width="{(b-a)*s-12}" height="{.55*s}" rx="12" fill="{ORR}"/>')
    if k=='Ch':
      ax0,ax1=ex(a+.03),ex(b-.03);o.append(f'<path d="M{ax0} {fy}V{ey(.6)}A{(ax1-ax0)/2} {.3*s} 0 0 1 {ax1} {ey(.6)}V{fy}Z" fill="{ORR}" stroke="{INK}" stroke-width="1.4"/>')
    rows=int((hh-1.0)/.3) if k in('Cn','Ch') else (6 if k=='Cg' else int(hh/.3))
    for r in range(rows):
      yy=ey(hh)+6+r*.3*s
      for xx in range(int((b-a)/.25)):o.append(f'<rect x="{ex(a+.04+xx*.25)}" y="{yy}" width="{.18*s}" height="{.22*s}" fill="{COBL if (xx+r)%4==0 else COBL2}" opacity=".9"/>')
  o.append(T((ex(a)+ex(b))/2,ey(hh)-6,('G ' if k=='G' else 'C ')+f'{hh:g}',11,800,COBD if k=='G' else ORR,'middle'))
for a,b in((18.88,19.62),(23.18,23.92)):o.append(f'<rect x="{ex(a)}" y="{ey(2.1)}" width="{(b-a)*s}" height="{2.1*s}" fill="none" stroke="#888" stroke-width="1.2" stroke-dasharray="4 3"/>'+T((ex(a)+ex(b))/2,ey(2.1)-6,'점검문',10,700,'#888','middle'))
for key in('boothA','boothB'):
  a,_,b,_,hh=S[key];o.append(f'<rect x="{ex(a)}" y="{ey(hh)}" width="{(b-a)*s}" height="{hh*s}" rx="{.15*s}" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/><rect x="{ex(a)+6}" y="{ey(hh)+6}" width="{(b-a)*s-12}" height="{(hh-.45)*s}" rx="{.12*s}" fill="{ORR}"/>'+T((ex(a)+ex(b))/2,ey(hh)-6,f'부스 {hh:g}',10,800,ORR,'middle'))
a,_,b,_=S['screen'];o.append(f'<rect x="{ex(a)}" y="{ey(1.7)}" width="{(b-a)*s}" height="{.62*s}" rx="{.12*s}" fill="{CRM}" stroke="{COBL}" stroke-width="2"/><rect x="{ex(a)+6}" y="{ey(1.7)+6}" width="{(b-a)*s-12}" height="{.62*s-12}" fill="#111"/>')
o.append(T(150,fy+24,'G = 조용한 케이스 · 0.9 코발트 리딩 레지 · 표지 창 1베이 · 1.4 m 위는 보호자 · C = 그래픽 벽 · 아치 해치 · 니치 · D형 — 형태는 C에서만',12,600,'#444'))

# 남측 입면 — 창가 열람 월 (72 px/m), 안에서 남쪽을 봄 → 서쪽이 오른쪽
sx=1480;ex2=lambda x:sx+(16.95-x)*s
o.append(T(sx,1352,'남측 입면 — ① 창가 열람 월 (안에서 창 쪽으로 봄)',17,800))
o.append(f'<line x1="{ex2(16.95)}" y1="{fy}" x2="{ex2(9.0)}" y2="{fy}" stroke="{INK}" stroke-width="2.5"/><line x1="{ex2(16.95)}" y1="{ey(3)}" x2="{ex2(9.0)}" y2="{ey(3)}" stroke="#888" stroke-width="1.2" stroke-dasharray="6 5"/>')
for a,b,n in sb6.WIN:
  o.append(f'<rect x="{ex2(b)}" y="{ey(2.4)}" width="{(b-a)*s}" height="{1.75*s}" fill="#d6ecf8" stroke="#4aa3d8" stroke-width="1.6" stroke-dasharray="5 4"/>'+T((ex2(a)+ex2(b))/2,ey(2.4)+18,n+' (높이 실측)',10,700,'#4aa3d8','middle'))
o.append(f'<rect x="{ex2(16.95)}" y="{ey(.42)}" width="{(16.95-9.0)*s}" height="{.42*s}" fill="{CRM}" stroke="{COBL}" stroke-width="2"/>')
for x in(9.5,12.2,14.4):
  pass
for a,b,n,kind in W['towers']:
  o.append(f'<rect x="{ex2(b)}" y="{ey(2.1)}" width="{(b-a)*s}" height="{2.1*s}" rx="3" fill="{CRM}" stroke="{COBL}" stroke-width="2"/>')
  for r in range(5):
    yy=fy-(r+1)*.35*s;o.append(f'<line x1="{ex2(b)}" y1="{yy}" x2="{ex2(a)}" y2="{yy}" stroke="{COBL}" stroke-width="1"/>')
  o.append(f'<rect x="{ex2(b)+3}" y="{ey(2.1)+3}" width="{(b-a)*s-6}" height="{.3*s}" fill="{COBL2}"/>')
  if kind=='niche':o.append(f'<rect x="{ex2(b-.2)}" y="{ey(1.2)}" width="{(b-a-.4)*s}" height="{.78*s}" rx="{.2*s}" fill="{ORR}"/>')
  if kind=='face':o.append(f'<rect x="{ex2((a+b)/2+.3)}" y="{ey(1.75)}" width="{.6*s}" height="{1.3*s}" fill="#fff" stroke="{ORR}" stroke-width="1.6"/>')
  o.append(T((ex2(a)+ex2(b))/2,ey(2.1)-6,n,11,800,COBD,'middle'))
o.append(f'<rect x="{ex2(16.95)}" y="{ey(2.1)}" width="{(16.95-16.61)*s}" height="{2.1*s}" fill="#3a3a3c"/>')
for a,b,t in((9.15,11.13,'가족 플랫폼'),(12.11,12.93,'창가석'),(14.21,15.93,'벤치 · 북빈')):o.append(T((ex2(a)+ex2(b))/2,fy-8,t,10,700,COBD,'middle'))
o.append(f'<line x1="{ex2(16.95)}" y1="{ey(2.1)}" x2="{ex2(9.0)}" y2="{ey(2.1)}" stroke="{COBL}" stroke-width="1.6" stroke-dasharray="8 6"/>')
o.append(T(sx,fy+24,'플린스 h0.42 하나가 창 3곳을 잇고, 타워 4는 같은 H2.1 프레임 · 창 위 연결 띠(점선)는 창 높이 실측 후 결정',12,600,'#444'))
o.append(T(150,H-28,'건축 · 기둥 · 창 · 출입구 · 계단 · 평천장 유지. 창밖은 실내 복도. 치수는 계획 단계 추정 — 실시 전 실측 확인.',13,500,'#666'))
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
open(out,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style><svg width="{W_}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}>'+''.join(o)+'</svg>')
print('ok',round(N6),round(NK),round(N5),round(LA,1),round(MA,1),S6,SS)
