# THE SECRET BASE v7 — 네 요소 디자인 스터디 시트 (공통 조형 언어 + 창가 열람 월 · 중앙 복합 가구 · DISCOVERY WALL · STORY STATION)
# 사용: py data/study_sb.py <출력 html>   (먼저 plan_sb.py 를 돌려 plan_sb_body.svgfrag 를 만든다)
import os,sys,math
REACH=1.4
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1];sys.path.insert(0,here);import sb6
INK='#1d1d1f';CRM='#f4efe4';COBL='#2547b8';COBD='#1a3590';COBL2='#c9d3f0';ORR='#e8502a';TRN='#cfe3ef';PLAT='#e6dfd0';BOOK='#e9a07a';BOOK2='#f7d9c4';WC='#2a9d6a';GL='#d6ecf8'
body=open(os.path.join(os.path.dirname(out),'plan_sb_body.svgfrag'),encoding='utf-8').read()
o=[];W,H=2480,1754
def esc(t):return t.replace('&','&amp;').replace('<','&lt;')
def T(x,y,s,z=15,w=500,c=INK,an='start'):o.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{z}" font-weight="{w}" fill="{c}" text-anchor="{an}">{esc(s)}</text>')
def Rr(x,y,w,h,f,st='none',sw=1.4,rx=0,dash='',op=1):o.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {"stroke-dasharray=%s" % chr(34)+dash+chr(34) if dash else ""}/>')
def Ln(x1,y1,x2,y2,c=INK,w=1.4,dash=''):o.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}" {"stroke-dasharray=%s" % chr(34)+dash+chr(34) if dash else ""}/>')
def crop(px,py,sc,x0,z0,x1,z1):   # v6 평면을 벡터 그대로 확대
  K=84;vx,vy=(x0+.6)*K,(z0+.3)*K
  o.append(f'<svg x="{px}" y="{py}" width="{(x1-x0)*sc:.0f}" height="{(z1-z0)*sc:.0f}" viewBox="{vx:.1f} {vy:.1f} {(x1-x0)*K:.1f} {(z1-z0)*K:.1f}">{body}</svg>')
  Rr(px,py,(x1-x0)*sc,(z1-z0)*sc,'none','#999',1)
def bullets(x,y,lines,wd=None,z=14,gap=27):
  for i,s in enumerate(lines):
    o.append(f'<circle cx="{x+6}" cy="{y+i*gap-5}" r="4" fill="{COBL}"/>');T(x+18,y+i*gap,s,z,600,'#333')
def panel(x,y,w,h,no,title,sub):
  Rr(x,y,w,h,'#fbf8f2','#d8cfbf',1.2,10);o.append(f'<circle cx="{x+34}" cy="{y+38}" r="20" fill="{COBL}"/>');T(x+34,y+45,no,18,800,'#fff','middle')
  T(x+66,y+46,title,24,800);T(x+66+len(title)*0+0,y+74,sub,14,500,'#555')
def tag(x,y,s,c=COBD,an='middle',z=12):T(x,y,s,z,800,c,an)

o.append(f'<rect width="{W}" height="{H}" fill="#f5f1ea"/>')
T(60,78,'B1 상상케이브 — THE SECRET BASE v7 · 네 요소 디자인 스터디',36,800)
T(60,112,'3D 전에 창가 열람 월 · 중앙 복합 가구 · DISCOVERY WALL · STORY STATION을 같은 조형 언어로 맞춤. 새 콘셉트 없이 v5의 기능과 완성도를 올리는 방향.',16,500,'#444')

# ---------------------------------------------------------------- 공통 조형 언어
bx,by=60,140;Rr(bx,by,2360,300,'#fff','#d8cfbf',1.2,10);T(bx+24,by+38,'공통 조형 언어 — 네 요소가 같은 부품으로 만들어진다',20,800,COBD)
cw=385;cards=[('FRAME','0.6 m 베이 · 바깥 테두리만 코발트 엣지'),('POCKET','파낸 자리 R0.3 · 안쪽만 오렌지'),('CURVE','끝 · 모서리 R0.2~0.6 · D형'),('높이 사다리','6단만 씀'),('색 역할','바닥 그레이지 · 앉는 면만 코발트'),('G / C','양은 G, 형태는 C')]
for i,(t,s) in enumerate(cards):
  cx=bx+24+i*cw;cy=by+60;T(cx,cy+22,t,17,800);T(cx,cy+44,s,12,600,'#555')
  gx,gy=cx+10,cy+66
  if i==0:
    for k in range(4):Rr(gx+k*60,gy,60,140,CRM,COBL,2.4,3)
    for k in range(1,5):Ln(gx,gy+k*28,gx+240,gy+k*28,'#c9c1b2',1)
    tag(gx+30,gy+156,'0.6',COBD)
  if i==1:
    Rr(gx,gy,240,140,CRM,COBL,2.4,4);Rr(gx+40,gy+30,90,95,ORR,'none',0,26);Rr(gx+160,gy+30,50,50,ORR,'none',0,25)
    tag(gx+85,gy+156,'앉는 포켓',ORR);tag(gx+185,gy+156,'해치 · 손 포켓',ORR)
  if i==2:
    o.append(f'<path d="M{gx} {gy+40}H{gx+190}A40 40 0 0 1 {gx+230} {gy+80}V{gy+140}H{gx+180}V{gy+90}H{gx}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/>')
    tag(gx+120,gy+156,'직선 프레임이 끝나는 자리에서만 휜다')
  if i==3:
    for k,(h,n) in enumerate(sb6.LADDER):
      bh=h/2.1*140;Rr(gx+k*42,gy+140-bh,32,bh,[PLAT,COBL,CRM,CRM,TRN,CRM][k],COBL,1.6,3);tag(gx+k*42+16,gy+136-bh,f'{h:g}',COBD,'middle',11)
    tag(gx+125,gy+156,'중앙 ≤ 0.9 · 벽 ≤ 2.1')
  if i==4:
    for k,(c,p,n) in enumerate(((CRM,45,'크림 — 몸체 · 서가'),('#ece4d6',20,'그레이지 — 슈즈오프 바닥'),(COBL,25,'코발트 — 앉는 면 · 테'),(ORR,10,'오렌지 — 안쪽만'))):
      Rr(gx,gy+k*36,46,28,c,INK,1,3);T(gx+56,gy+k*36+19,n,12,700,'#333')
  if i==5:
    Rr(gx,gy,110,140,CRM,COBL,2.4,3)
    for k in range(1,5):Ln(gx,gy+k*28,gx+110,gy+k*28,'#c9c1b2',1)
    o.append(f'<path d="M{gx+130} {gy+140}V{gy+60}C{gx+130} {gy+10} {gx+240} {gy+10} {gx+240} {gy+60}V{gy+140}Z" fill="{TRN}" stroke="{COBL}" stroke-width="2.4"/>')
    Rr(gx+160,gy+70,50,50,ORR,'none',0,18);tag(gx+55,gy+156,'G 일반 장서');tag(gx+185,gy+156,'C 큐레이션',ORR)

# ---------------------------------------------------------------- 패널 4개
PW,PH=1160,605;P=[(60,470),(1260,470),(60,1110),(1260,1110)]
I=sb6.inventory();byel={}
for el,n,L_,t,m,w_ in I:byel[el]=byel.get(el,0)+L_*t*sb6.RATE[m]
gsum=sum(L_*t*sb6.RATE[m] for el,n,L_,t,m,w_ in I if '일반 장서' in n)

# ① 창가 열람 월
x,y=P[0];panel(x,y,PW,PH,'1','창가 열람 월',f'창 3 + 창 사이 타워 3 = 하나의 플린스와 프레임 · 장서 약 {byel["창가 열람 월"]:.0f}권')
crop(x+24,y+92,128,9.0,7.15,16.98,8.78)
s=88;ex=lambda X_:x+24+(16.95-X_)*s;fy=y+330+2.4*s;ey=lambda h:fy-h*s
Ln(ex(16.95),fy,ex(9.0),fy,INK,2.4)
for a,b,n in sb6.WIN:Rr(ex(b),ey(2.4),(b-a)*s,1.75*s,GL,'#4aa3d8',1.4,0,'5 4');tag((ex(a)+ex(b))/2,ey(2.4)+16,n,'#4aa3d8','middle',11)
Rr(ex(16.95),ey(.42),(16.95-9.0)*s,.42*s,CRM,COBL,2.2)
for a,b,t in((9.15,11.13,'가족 플랫폼'),(12.11,12.93,'창가석'),(14.21,15.93,'벤치')):
  xx=ex(b)+4
  while xx<ex(a)-8:Rr(xx,ey(.36),10,.26*s,BOOK if int(xx)%3==0 else BOOK2);xx+=14
  tag((ex(a)+ex(b))/2,ey(.42)-6,t+' · 밑 수납',COBD,'middle',11)
for a,b,n,kind in sb6.WW['towers']:
  Rr(ex(b),ey(2.1),(b-a)*s,2.1*s,CRM,COBL,2.4,3)
  for r in range(5):Ln(ex(b),fy-(r+1)*.35*s,ex(a),fy-(r+1)*.35*s,'#c9c1b2',1)
  Ln(ex(b),ey(REACH),ex(a),ey(REACH),ORR,1,'3 3')
  if kind=='niche':Rr(ex(b-.2),ey(1.2),(b-a-.4)*s,.78*s,ORR,'none',0,16);tag((ex(a)+ex(b))/2,ey(.8),'포켓','#fff','middle',11)
  if kind=='face':Rr(ex((a+b)/2+.3),ey(1.75),.6*s,1.3*s,'#fff',ORR,1.8);tag((ex(a)+ex(b))/2,ey(1.1),'표지',ORR,'middle',11)
  tag((ex(a)+ex(b))/2,ey(2.1)-6,n+' H2.1',COBD,'middle',11)
Rr(ex(16.95),ey(2.1),(16.95-16.61)*s,2.1*s,'#3a3a3c');Ln(ex(16.95),ey(2.1),ex(9.0),ey(2.1),COBL,1.6,'8 6')
T(ex(9.0)+8,ey(.42)+12,'0.42',12,800,COBD);T(ex(9.0)+8,ey(2.1)+5,'2.1',12,800,COBD)
bullets(x+760,y+380,['플린스 h0.42 하나가 창 3곳 아래를 잇는다','가족 플랫폼 · 창가석 · 벤치 = 같은 높이 · 같은 코발트 좌판','창 사이 벽 = 타워 H2.1, 크림 케이스 · 바깥 테만 코발트','타워마다 한 역할: P1 포켓 · P2 표지 · P3 끝 기둥','1.4(주황 점선) 아래 4단 = 아이 손, 5단 = 보호자','창 위 연결 띠(점선)는 창 높이 실측 뒤 — 천장에 안 매닮'],z=13,gap=30)

# ② 중앙 복합 가구 — 평면 + 남북 단면(시선)
x,y=P[1];panel(x,y,PW,PH,'2','중앙 복합 가구',f'소파 대신 낮은 서가 스파인 + 데이베드 · 좌식 단 · 개인석 · 장서 약 {byel["중앙 복합 가구"]:.0f}권')
crop(x+24,y+92,82,12.0,3.2,16.98,7.3)
s=118;zz0=3.2;ex=lambda z:x+470+(z-zz0)*s;fy=y+PH-40;ey=lambda h:fy-h*s*1.0
T(x+470,y+310,'단면 A — 스파인 축(x14.3), 북 보호자 벤치 → 남 창, 같은 축척',15,800,COBD)
Ln(ex(3.2),fy,ex(8.66),fy,INK,2.4)
Rr(ex(3.25),ey(.75),.1*s,.75*s,CRM,COBL,1.6,2);Rr(ex(3.35),ey(.42),.4*s,.42*s,COBL,INK,1.2,4);tag(ex(3.55),ey(.75)-6,'보호자 벤치 · 남향',COBD,'middle',11)
Rr(ex(3.75),fy-4,.45*s,4,'#d9d4cb');tag(ex(3.97),fy+16,'신발 발판','#777','middle',10)
Rr(ex(4.2),ey(.3),.35*s,.3*s,'#fff',COBL,1.6,3);tag(ex(4.37),ey(.3)-6,'아이 단 0.3',COBD,'middle',11)
Rr(ex(5.45),ey(.2),1.7*s,.2*s,COBL,INK,1.2,3);tag(ex(5.0),ey(.2)-6,'받침 0.2',COBD,'middle',11)
o.append(f'<path d="M{ex(5.45)} {ey(.2)}V{ey(.9)+.2*s}A{.2*s} {.2*s} 0 0 1 {ex(5.45)+.2*s} {ey(.9)}H{ex(6.6)}V{ey(.2)}Z" fill="{CRM}" stroke="{COBL}" stroke-width="2.4"/>')
Rr(ex(5.9),ey(.8),.6*s,.45*s,ORR,'none',0,10);tag(ex(6.2),ey(.57)+4,'관통 창','#fff','middle',11)
Rr(ex(6.6),ey(.42),.55*s,.22*s,COBL,INK,1.2,4);tag(ex(6.88),ey(.42)-6,'포켓석',COBD,'middle',11);tag(ex(6.0),ey(.9)-8,'스파인 H0.9 · 깊이 0.55',COBD,'middle',11)
Rr(ex(8.06),ey(.42),.6*s,.42*s,COBL,INK,1.2);Rr(ex(8.6),ey(2.0),.06*s,1.4*s,GL,'#4aa3d8',1.2);tag(ex(8.2),ey(.42)-6,'창 03 벤치',COBD,'middle',11)
ex_,ey_=ex(3.55),ey(1.15);ex2_,ey2_=ex(8.6),ey(1.0)
Ln(ex_,ey_,ex2_,ey2_,ORR,2,'7 5');o.append(f'<circle cx="{ex_}" cy="{ey_}" r="6" fill="{ORR}"/>');T(ex_+10,ey_-12,'앉은 보호자 눈 1.15 → 아이 · 창까지 막힘 없음',12,800,ORR)
bullets(x+470,y+120,['한 덩어리 소파 대신 받침 h0.2 하나 위에 쓰임 넷','서 좌식(누울 수 있음) · 가운데 스파인 · 동 데이베드 h0.35',f'스파인 H0.9 · 깊이 0.55 · 관통 창 · 남쪽 끝 포켓석',f'누울 수 있는 바닥 {sb6.lie_area():.1f} ㎡(좌식 · 데이베드 · 러그) / 통로 {sb6.move_area():.0f} ㎡ 따로','모두 H0.9 이하 — 남향 보호자 벤치에서 시야 열림','곡면은 받침 북서 · 남동 끝 R0.6 뿐'],z=13,gap=28)

# ③ DISCOVERY WALL — 입면 + 평면 띠
x,y=P[2];panel(x,y,PW,PH,'3','DISCOVERY WALL',f'G 일반 장서 약 {gsum:.0f}권(양) · C 디자인 큐레이션(형태) — 구분해서 장서 보완')
s=106;ex=lambda X_:x+30+(X_-8.6)*s;fy=y+380;ey=lambda h:fy-h*s
Ln(ex(8.6),fy,ex(18.85),fy,INK,2.4);Rr(ex(16.06),ey(2.6),.8*s,2.6*s,'#3a3a3c')
for k,a,b,dp,hh,n in sb6.DW:
  if k=='G':
    Rr(ex(a),fy-.1*s,(b-a)*s,.1*s,'#cfc6b6');Rr(ex(a),ey(hh),(b-a)*s,(hh-.1)*s,CRM,COBL,2.4,3)
    for r in range(5):
      yy=fy-.1*s-(r+1)*.35*s;Ln(ex(a),yy,ex(b),yy,'#c9c1b2',1);xx=ex(a)+4
      while xx<ex(b)-6:Rr(xx,yy+4,3,.35*s-7,BOOK,'none',0,0,'',.6);xx+=6
    xx=a+.6
    while xx<b-.1:Ln(ex(xx),ey(hh),ex(xx),fy-.1*s,'#c9c1b2',1.4);xx+=.6
    m=(a+b)/2;Rr(ex(m-.3),ey(1.45),.6*s,.7*s,'#fff',COBL,1.6);tag(ex(m),ey(1.1)+4,'표지 창','#666','middle',10)
    Ln(ex(a),ey(.9),ex(b),ey(.9),COBL,4)
    tag((ex(a)+ex(b))/2,ey(hh)-8,f'G · {n}',COBD,'middle',12)
  else:
    f={'Ch':CRM,'Cc':CRM,'Cn':CRM,'Ct':TRN,'Cg':CRM}[k];rx=4
    Rr(ex(a),ey(hh),(b-a)*s,hh*s,f,COBL,2.4,rx)
    if k=='Cn':Rr(ex(a)+7,ey(.95),(b-a)*s-14,.55*s,ORR,'none',0,16)
    if k=='Ch':
      ax0,ax1=ex(a+.03),ex(b-.03);o.append(f'<path d="M{ax0} {fy}V{ey(.6)}A{(ax1-ax0)/2} {.3*s} 0 0 1 {ax1} {ey(.6)}V{fy}Z" fill="#fff" stroke="{ORR}" stroke-width="2.4"/>')
    rows_=int((hh-1.0)/.3) if k in('Cn','Ch') else int(hh/.3)
    if k=='Cg':rows_=6
    for r in range(rows_):
      yy=ey(hh)+6+r*.33*s
      for j in range(int((b-a)/.25)):Rr(ex(a+.04+j*.25),yy,.18*s,.24*s,ORR if (k!='Cg' and (j+r)%3==0) else (COBL if k=='Cg' and (j+r)%4==0 else COBL2))
    tag((ex(a)+ex(b))/2,ey(hh)-8,'C · '+n,ORR,'middle',12)
for h in(.9,1.6,2.1):T(ex(18.75)+8,ey(h)+4,f'{h:g}',12,800,COBD)
Ln(ex(8.6),ey(1.4),ex(18.75),ey(1.4),ORR,1,'3 5');T(ex(18.75)+8,ey(1.4)+16,'1.4↑ 보호자',11,700,ORR)
crop(x+30,fy+10,s,8.6,.86,18.85,2.0)
bullets(x+30,fy+150,['G: 0.6 베이 · 책등 4단(아이 손) + 5단 · 표지 띠(보호자) · 0.9 코발트 레지 · 표지 창 1베이 · 그림자 걸레받이 — 오렌지 없음','C: 그래픽 벽 · 아치 해치 · 니치 · D형 — 형태 변화와 오렌지는 C에서만','배열 Cg–Ch–G–Cn–G–(기둥)–Ct–Cc · 계단 도착부 앞은 얕은 그래픽 벽 0.2, 서측 벽에 G 하나 더'],z=13,gap=24)

# ④ STORY STATION — 평면 + 필 프레임 패밀리
x,y=P[3];panel(x,y,PW,PH,'4','STORY STATION','공중전화 오디오북 2 · 웹툰 · 디지털 도서 · 게임 — 하나의 「필 프레임」으로')
crop(x+24,y+92,112,20.0,.8,24.4,5.1)
S=sb6.ST;s=78;gx=x+540;fy=y+330;ey=lambda h:fy-h*s
T(gx,y+120,'필 프레임 패밀리 — 크림 몸체 · 코발트 테 R0.15 · 오렌지 안쪽 · 0.6 모듈',15,800,COBD)
cur=gx
def pill(w,h,lab,sub,inner=True,base=0):
  global cur
  Rr(cur,ey(base+h),w*s,h*s,CRM,COBL,2.4,.15*s)
  if inner:Rr(cur+6,ey(base+h)+6,w*s-12,(h-.4)*s if h>.6 else h*s-12,ORR,'none',0,.12*s)
  tag(cur+w*s/2,fy+18,lab,COBD,'middle',11);tag(cur+w*s/2,fy+33,sub,'#666','middle',10);cur+=w*s+18
Ln(gx-6,fy,gx+600,fy,INK,2.2)
pill(1.2,1.9,'부스 A','1.2 · 휠체어 정면');pill(.6,1.2,'부스 B','H1.2 · 아이')
Rr(cur,ey(1.7),.9*s,.62*s,CRM,COBL,2.4,.15*s);Rr(cur+6,ey(1.7)+6,.9*s-12,.62*s-12,'#111');tag(cur+.45*s,fy+18,'웹툰 스크린',COBD,'middle',11);tag(cur+.45*s,fy+33,'중심 1.4','#666','middle',10);cur+=.9*s+18
Rr(cur,ey(.65),1.2*s,.06*s,CRM,COBL,2);Ln(cur+.15*s,ey(.6),cur+.15*s,fy,COBL,3);Ln(cur+1.05*s,ey(.6),cur+1.05*s,fy,COBL,3)
Rr(cur+1.25*s,ey(.75),.8*s,.06*s,CRM,COBL,2,4);Ln(cur+1.65*s,ey(.7),cur+1.65*s,fy,COBL,4);tag(cur+.6*s,fy+18,'테이블 T0.65',COBD,'middle',11);tag(cur+1.65*s,fy+18,'원형 T0.75',COBD,'middle',11);tag(cur+1.65*s,fy+33,'휠체어 무릎','#666','middle',10);cur+=2.1*s+18
for hh in(.7,1.0,1.3):
  Rr(cur,ey(hh+.3),.6*s,.6*s,CRM,COBL,2.4,.15*s);Rr(cur+7,ey(hh+.3)+7,.6*s-14,.6*s-14,'#111');tag(cur+.3*s,fy+18,f'게임 {hh:.1f}',COBD,'middle',11);cur+=.6*s+8
bullets(x+540,y+420,['부스 둘 다 북벽에 붙임 — 뒤 틈 없음 · 앞 1.2 m 비움','부스 A 폭 1.2 · 휠체어 정면 진입 · 수화기 0.9~1.2 · 접이 의자','부스 B 아이용 H1.2 · 수화기 0.7','테이블 직선 + 반원 끝 · 반원 끝 T0.75 = 휠체어석','게임 0.6 프레임 h0.7 · 1.0 · 1.3 · 앞 1.2 m 비움','같은 아이콘 표지 · 헤드폰 걸이 · 음량 상한 · 유모차는 포털 옆'],z=13,gap=28)

T(60,H-22,'스터디 평면은 v7 평면을 그대로 확대한 것. 치수는 계획 단계 추정 — 실시 전 실측 확인. 사람 · 실존 브랜드 없음.',13,500,'#666')
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
open(out,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style><svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}>'+''.join(o)+'</svg>')
print('ok', {k:round(v) for k,v in byel.items()}, round(gsum))
