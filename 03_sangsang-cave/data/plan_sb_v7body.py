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
note(13.3,7.85,'① 창가 열람 월 — 플린스 h0.42 하나 + 타워 H2.1 넷',COBD,10,'middle',800)

# FRAME 엣지 — A · C: 낮은 양면 서가 + 안쪽 어린이 단 / B: 남향 보호자 벤치 + 신발 신은 발판 + 아이 단
F=sb6.FR
a0,a1=F['segA'];b0,b1=F['segB'];c0,c1=F['segC']
frame(a0,F['zo'],a1,F['zm']);frame(c0,F['zo'],c1,F['zm'])
cx_,cz_=16.35,4.35
g.append(f'<path d="M{X(c1)} {Y(F["zo"])}A{.85*K} {.85*K} 0 0 1 {X(cx_+.85)} {Y(cz_)}L{X(cx_+.4)} {Y(cz_)}A{.4*K} {.4*K} 0 0 0 {X(c1)} {Y(F["zm"])}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.2"/>')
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
note(x1+.05,5.15,'착화 벤치 · 신발칸 18',INK,8,'start',800)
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
note(13.6,6.32,'좌식','#fff',9,'middle',800);note(13.6,6.55,'누울 수 있음','#fff',8,'middle',700)
x0,z0,x1,z1=I['daybed'];R(x0+.05,z0+.05,x1-.02,z1-.6,COBD,.12,CRM,1.4);note((x0+x1)/2,6.2,'데이베드','#fff',9,'middle',800);note((x0+x1)/2,6.42,'h0.35','#fff',8,'middle',700)
x0,z0,x1,z1=I['spine']
g.append(f'<path d="M{X(x0)} {Y(z0+.2)}A{.2*K} {.2*K} 0 0 1 {X(x0+.2)} {Y(z0)}H{X(x1-.2)}A{.2*K} {.2*K} 0 0 1 {X(x1)} {Y(z0+.2)}V{Y(z1)}H{X(x0)}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/>')
books_v(x0+.03,z0+.25,I['hole'][0]-.05);books_v(x1-.13,z0+.25,I['hole'][0]-.05);books_v(x0+.03,I['hole'][1]+.05,I['pocket'][0]-.05)
R(x0+.05,I['hole'][0],x1-.05,I['hole'][1],ORR,.06,'none',0);note((x0+x1)/2,6.26,'창','#fff',8,'middle',800)
R(x0+.05,I['pocket'][0],x1-.05,z1-.03,ORR,.12,'none',0,.75);note((x0+x1)/2,6.95,'포켓','#fff',8,'middle',800)
note(14.3,5.3,'★ 낮은 섬 — 받침 h0.2 + 구멍 뚫린 스파인 H0.9',COBD,10,'middle',800)

# 동쪽 게이트 = FRAME 포털 + 2단 신발칸 · 신발 갈아신는 자리 · 유모차는 입구 옆
x0,z0,x1,z1=sb6.SHOE_E;R(x0,z0,x1,z1,FELT,.04,INK,1.3)
for k in range(1,7):L([(x0,z0+k*.25),(x1,z0+k*.25)],'#555',1)
R(17.35,4.35,18.25,6.1,'none',0,'#888',1,1,'3 4');note(17.8,5.15,'신발 갈아',INK,8,'middle',700);note(17.8,5.37,'신는 자리',INK,8,'middle',700)
note(17.45,4.2,'착화 벤치 · 2단 신발칸 34',INK,9,'start',800)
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
note(23.0,7.1,'IP · 굿즈 = 동측 벽 + 카운터 앞면',INK,9,'middle',700);R(22.3,5.6,23.8,8.55,'none',0,'#888',1,1,'3 4');note(23.05,8.3,'벽 앞 1.5 m 비움',INK,9,'middle',700)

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
