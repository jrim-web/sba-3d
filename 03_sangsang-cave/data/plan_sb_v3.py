# B1 상상케이브 — THE SECRET BASE 평면 (Contemporary Playful Design) (261216)
# 사용: py data/plan_sb.py <출력 html>
import os,sys,math
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1]
src=open(os.path.join(here,'plan_b1_3.py'),encoding='utf-8').read();sys.argv=[sys.argv[0],os.path.dirname(out)]
exec(src[:src.index('# ---------- A 레트로 골목')])
NAV='#25366e';CRM='#f4efe4';COBL='#2547b8';COBL2='#c9d3f0';ORR='#e8502a';TRN='#cfe3ef';FELT='#b9bcc4';FL='#fbf8f2'

def blob(pts,f,st=INK,sw=1.4,op=1,dash=''):
  P=[(X(a),Y(b)) for a,b in pts];n=len(P);d=f'M{P[0][0]:.1f} {P[0][1]:.1f}'
  for i in range(n):
    p0=P[(i-1)%n];p1=P[i];p2=P[(i+1)%n];p3=P[(i+2)%n]
    c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6);c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
    d+=f'C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
  g.append(f'<path d="{d}Z" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {da(dash)}/>')
def pg(pts,f,st=INK,sw=1.4,op=1,dash=''):
  d='M'+'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a,b in pts)+'Z'
  g.append(f'<path d="{d}" fill="{f}" stroke="{st}" stroke-width="{sw}" fill-opacity="{op}" {da(dash)}/>')
def arrival():
  R(8.98,1.4,11.2,3.4,'#fff7e6',.05,'#c89b2a',1.4,.9,'8 5');note(10.09,2.3,'계단 도착 (비움)','#a07a1a',11,'middle',800)
def svc():
  R(18.85,.86,19.95,2.0,'none',0,'#888',1.2,1,'4 4');note(19.4,2.2,'점검문 1 앞 비움','#888',8)
  R(22.9,.86,24.3,2.05,'none',0,'#888',1.2,1,'4 4');note(23.6,2.25,'점검문 2 앞 비움','#888',8)
def doorA(label='책장 문 A'):
  R(8.62,5.15,8.95,8.3,'#e7dccb',.02,INK,1.4);
  note(8.45,7.95,label,NAV,9,'end',700)
def wc(segs,dims,lbl=(17.4,7.1)):
  for s in segs:L(s,'#2a9d6a',2.2,'3 6')
  for (a,b),t in dims:L([a,b],'#2a9d6a',1.2);note((a[0]+b[0])/2,(a[1]+b[1])/2-.08,t+' m','#2a9d6a',10,'middle',800)
def hidden(c1,t1,c2,t2):
  R(.8,.66,4.6,4.95,c1,.06,'none',0,.35);note(2.7,4.55,t1,'#222',10,'middle',800)
  R(.8,5.15,8.45,8.4,c2,.06,'none',0,.25);note(4.6,8.15,t2,'#222',10,'middle',800)
def books_h(x0,x1,z,d=.1,c='#e9a07a'):
  x=x0;k=0
  while x<x1-.05:R(x,z,min(x+.3,x1),z+d,c if k%3==0 else '#f7d9c4',0,'none',0,.95);x+=.34;k+=1

# 바탕 · 건축
g.append(f'<rect x="0" y="0" width="{PW}" height="{PH}" fill="{FL}"/>')
R(8.6,.8,24.38,8.74,'#efebe3',0,'none',0)
R(.72,5.1,8.5,8.45,'#dfe3f1',0,'none',0);R(.72,.58,4.68,5.0,'#f3ddd2',0,'none',0)
arch()
RED,BUT,COB,PINK,SAGE,TER,OAK=ORR,CRM,COBL,'#f19a7c',FELT,ORR,'#e6e1d6'
stair()

# ① READING LANDSCAPE — 창 3곳 + 중앙을 잇는 하나의 무단차 코발트 리놀륨 바닥(슈즈오프)
LS=[(9.1,8.66),(16.95,8.66),(16.95,5.9),(16.6,4.4),(15.6,3.75),(13.2,3.7),(11.6,3.85),(10.4,3.75),(9.1,3.75)]
pg(LS,COBL2,COBL,2.4,1)
note(14.6,3.45,'① READING LANDSCAPE · 무단차 슈즈오프 바닥 (코발트 리놀륨) · 약 48 ㎡',COBL,13,'middle',800)
# 창 3곳
for a,b in((9.21,11.13),(12.11,12.93),(14.21,15.93)):L([(a,8.7),(b,8.7)],'#4aa3d8',5)
# 창 01 가족석: 낮은 L자 플랫폼 소파(코발트 펠트) + 측면 서가
pg([(9.15,8.62),(11.35,8.62),(11.35,7.2),(10.75,7.2),(10.75,7.85),(9.15,7.85)],COBL,INK,1.5)
R(9.25,7.95,10.65,8.52,'#3c5cc9',.05,'none',0);books_h(10.82,11.28,7.3,.12,'#f4efe4')
note(9.95,8.35,'창 01 · 가족석 (L 플랫폼)','#fff',10,'middle',800)
R(9.0,6.0,10.6,7.8,'none',.05,'#c9211b',1.6,1,'7 5');note(9.8,6.6,'책장 문 A 앞 비움',ORR,9,'middle',800);note(9.8,6.85,'1.6 × 1.8 m (휠체어 회전)',ORR,8,'middle',700)
# 창 02 개인석: 프레임 포드 2 (크림 + 오렌지레드 안감)
for x0 in(11.85,12.55):R(x0,7.85,x0+.62,8.62,CRM,.08,INK,1.4);R(x0+.08,7.95,x0+.54,8.55,ORR,.06,'none',0,.85)
note(12.5,7.62,'창 02 · 개인석 (프레임 포드)',INK,10,'middle',800)
# 창 03 공유석: 긴 벤치 + 테이블, 하부 서가
R(14.05,8.15,16.1,8.62,CRM,.05,INK,1.4);books_h(14.1,16.05,8.5);R(14.5,7.5,15.7,7.95,'#fff',.2,INK,1.3)
note(15.1,7.3,'창 03 · 공유석',INK,10,'middle',800)
# 중앙 — 낮고 조형적인 복합 열람 가구, 비대칭
pg([(9.3,4.3),(10.9,4.15),(11.65,4.9),(11.35,5.85),(9.3,5.85)],CRM,INK,1.6)          # 북 테라스(2단)
pg([(9.3,5.05),(10.6,4.95),(11.0,5.45),(10.85,5.85),(9.3,5.85)],'#e6dfd0',INK,1)
L([(9.35,4.35),(10.85,4.2)],ORR,4);note(10.4,4.75,'북 테라스 h0.2/0.4',INK,9,'middle',700);note(10.1,5.55,'자유 열람 · 좌식',INK,9,'middle',700)
g.append(f'<path d="M{X(12.15)} {Y(5.95)}A{1.05*K} {1.05*K} 0 1 1 {X(14.05)} {Y(5.95)}" fill="none" stroke="{COBL}" stroke-width="{.5*K}" stroke-linecap="round"/>')   # 코발트 곡선 소파-서가
note(13.1,5.6,'곡선 소파 + 바깥면 서가',INK,9,'middle',700)
Cc(14.6,6.35,.42,ORR,INK,1.4);Cc(12.15,6.85,.28,COBL,INK,1.2);Cc(13.35,7.0,.22,FELT,INK,1)
pg([(15.0,4.15),(16.45,4.45),(16.6,5.6),(15.3,5.3)],CRM,INK,1.5);L([(15.0,4.15),(16.45,4.45)],TRN,5)   # 진열 아일랜드
note(15.75,5.85,'도서 진열 아일랜드 (반투명 패널)',INK,9,'middle',700)
g.append(f'<path d="M{X(11.75)} {Y(3.95)}Q{X(12.6)} {Y(4.35)} {X(12.2)} {Y(5.0)}" fill="none" stroke="#8fb6cf" stroke-width="5"/>');note(12.3,4.1,'반투명 스크린','#4f86a8',8,'start',700)
# 신발 벗는 곳 2 (동 · 북서)
R(16.95,4.6,17.35,5.8,FELT,.04,INK,1.3)
for k in range(1,4):L([(16.95,4.6+k*.3),(17.35,4.6+k*.3)],'#555',1)
note(17.45,5.2,'착화 벤치 · 신발장',INK,9,'start',800)
R(11.3,3.72,12.0,3.98,FELT,.03,INK,1.2);note(11.65,3.6,'신발장 (서측 진입)',INK,8,'middle',700)
# 보호자 휴게 — 랜드스케이프 동쪽 가장자리, 신발 신은 채 아이가 보이는 자리
R(17.05,6.2,17.85,8.1,ORR,.08,INK,1.4,.9);R(17.9,6.7,18.3,7.6,'#fff',.15,INK,1.1)
note(17.45,8.45,'보호자 휴게',ORR,10,'middle',800)

# ② DISCOVERY WALL — 북측 벽 + 서측으로 꺾여 책장 문 A까지. 크기 · 깊이 · 소재가 다른 모듈
mods=[(9.05,9.9,.45,CRM),(9.9,10.5,.5,COBL),(10.5,11.6,.4,CRM),(11.6,12.2,.6,ORR),(12.2,13.5,.45,CRM),(13.5,14.1,.75,TRN),(14.1,15.2,.4,CRM),(15.2,16.0,.6,COBL),
      (16.9,17.6,.45,CRM),(17.6,18.75,.65,COBL)]
for a,b,dp,c in mods:R(a,.86,b,.86+dp,c,.03,INK,1.3)
for a,b,dp,c in mods:
  if c==CRM:books_h(a+.05,b-.05,.86+dp-.14)
Cc(13.8,1.4,.12,'#fff',INK,1);note(13.8,1.85,'숨은 해치',ORR,8,'middle',700)
for z0,z1,dp,c in((3.55,4.3,.5,CRM),(4.3,5.1,.7,COBL)):R(8.6,z0,8.6+dp,z1,c,.03,INK,1.3)
note(11.45,2.05,'② DISCOVERY WALL — 깊이 0.4~0.75 m 모듈 · 전면 진열 · IP · 숨은 해치 · 반투명 진열함',COBL,12,'start',800)
note(9.35,4.0,'벽 모듈 → 책장 문 A',COBL,8,'start',700)
arrival()

# ③ STORY STATION — 동북 미디어 라이브러리 (점검문 앞 비움)
R(20.05,.86,22.95,5.0,'#e3e9f8',.05,'none',0)
for x0 in(20.2,21.1):R(x0,.86,x0+.75,1.6,ORR,.12,INK,1.6);Cc(x0+.37,1.23,.13,'#fff',INK,1)
note(20.95,1.95,'오디오북 폰 부스 2',ORR,9,'middle',800)
pg([(20.3,2.5),(22.6,2.35),(22.75,3.55),(20.4,3.75)],CRM,INK,1.5)
for x,z in((20.8,3.95),(21.6,3.95),(22.3,3.85),(21.0,2.2),(21.9,2.15)):Cc(x,z,.2,COBL,INK,1)
note(21.5,3.15,'디지털 도서 · 웹툰 테이블',INK,9,'middle',700)
for z in(2.6,3.45,4.3):R(23.75,z-.35,24.32,z+.35,COBL,.06,INK,1.4);R(23.75,z-.25,23.9,z+.25,'#111',.02,'none',0)
note(23.3,5.0,'게임 3',COBL,9,'middle',800)
R(20.3,4.55,22.6,4.95,COBL,.15,INK,1.3);note(21.45,5.25,'웹툰 스크린 벤치',INK,9,'middle',700)
note(22.2,.62,'③ STORY STATION',COBL,13,'middle',800)
svc()

# 숍 · 안내 — 입구 오른쪽
R(20.3,6.35,21.95,6.85,ORR,.08,INK,1.5);R(20.3,6.85,20.75,7.9,ORR,.08,INK,1.5);note(21.15,6.15,'안내 · 숍 카운터',ORR,10,'middle',800)
R(23.8,5.6,24.32,8.55,CRM,.03,INK,1.4);books_h(23.85,24.3,5.7)
for z in(5.9,6.7,7.5):R(23.85,z,24.28,z+.55,TRN,.03,'#6a9ab8',1)
pg([(22.0,7.2),(23.3,7.05),(23.4,7.95),(22.1,8.05)],CRM,INK,1.4);note(22.7,8.35,'IP · 굿즈 진열',INK,9,'middle',700)

# ④ SECRET CHAMBER
doorA('책장 문 A (연출 = 회전 책장 · 출입 = 옆 일반문 겸용)')
hidden('#f3b8a5','④ 계단 하부 이야기 굴','#9fb0e6','④ 기존 히든룸 (코발트 · 오렌지)')

# 휠체어 동선(공용, 신발 신은 영역)
wc([[(18.9,8.6),(18.9,2.6),(9.6,2.6)],[(18.9,5.4),(22.9,5.4)]],[(((14.0,1.65),(14.0,3.7)),'2.0'),(((16.95,3.0),(20.05,3.0)),'3.1'),(((18.3,7.3),(20.3,7.3)),'2.0')])
labels()

TITLE='THE SECRET BASE — 공간 자체가 하나의 독서 가구'
SUB='Contemporary Playful Design · 창 3곳 + 중앙 = 하나의 무단차 슈즈오프 바닥 · 낮은 조형 가구를 비대칭으로 · 벽과 가구가 모두 서가'
items=[('① READING LANDSCAPE','책장 문 A 앞 1.6×1.8 m 비움 · 창 01 가족석(L 플랫폼) · 창 02 개인석(프레임 포드) · 창 03 공유석 · 중앙 북 테라스 · 곡선 소파-서가 · 진열 아일랜드'),
 ('② DISCOVERY WALL','북측 벽 전체 + 서측 벽 → 책장 문 A. 깊이 0.4~0.75 m 모듈, 전면 진열 · IP · 숨은 해치 · 반투명 진열함'),
 ('③ STORY STATION','기존 아케이드 자리(동북) = 미디어 라이브러리: 디지털 도서 · 웹툰 테이블, 게임 3, 오디오북 폰 부스 2'),
 ('④ SECRET CHAMBER','책장 문 A · 냉장고 문 · 히든룸 · 계단 하부 굴 유지. 문 연출과 실제 출입(옆 일반문 · 상시 개방) 분리'),
 ('숍 · 안내','입구 오른쪽 L 카운터 + 동측 벽 진열 + IP 진열대'),
 ('보호자 휴게','랜드스케이프 동쪽 가장자리, 신발 신은 채 아이가 보이는 소파'),
 ('슈즈오프','동쪽 착화 벤치 · 신발장 + 서측 진입 신발장. 공용 동선은 바깥 평바닥')]
pts=['중앙 거대 조형물 없음 — 크기 · 높이가 다른 낮은 가구 6~7개를 비대칭으로','바닥 하나(코발트 리놀륨)가 창 3곳과 중앙을 묶음 → 공간이 곧 가구',
 '공용 동선 북 2.0 m · 동 3.1 m · 입구 2.0 m (휠체어 1.5 m 이상)','계단 도착부 · 점검문 앞 비움 · 평천장 도색만, 매다는 것 없음',
 '소재: 컬러 리놀륨 · 패브릭 · 펠트 · 반투명 패널 (우드 중심 지양)']
body=''.join(g);W,H=2480,1754;o=[]
o.append(f'<rect width="{W}" height="{H}" fill="#f5f1ea"/>')
o.append(T(150,90,'B1 상상케이브 — '+TITLE,38,800)+T(150,130,SUB,18,500,'#444'))
o.append(f'<g transform="translate(150,170)">{body}</g>')
lx,ly=150,1000;o.append(T(lx,ly,'공간 구성',22,800))
for i,(n,d) in enumerate(items):
  y=ly+38+i*34;o.append(f'<circle cx="{lx+10}" cy="{y-6}" r="8" fill="{COBL if i<4 else ORR}"/>'+T(lx+28,y,n,15,800)+T(lx+250,y,d,13,500,'#444'))
hx,hy=1480,1000;o.append(T(hx,hy,'계획 포인트',22,800))
for i,s in enumerate(pts):o.append(T(hx,hy+38+i*30,'· '+s,14,600,'#333'))
# 컬러 비중 막대
cy=hy+230;o.append(T(hx,cy,'컬러 비중',18,800));x=hx;bw=820
for c,p,t in((CRM,55,'크림 화이트 55'),(COBL,25,'코발트 블루 25'),(ORR,10,'오렌지레드 10'),('#b9c3cc',10,'기타 소재 10')):
  w=bw*p/100;o.append(f'<rect x="{x}" y="{cy+14}" width="{w}" height="34" fill="{c}" stroke="#333" stroke-width="1"/>'+T(x+8,cy+70,t,12,700,'#333'));x+=w
o.append(T(150,H-36,'건축 · 기둥 · 창 · 출입구 · 계단 · 평천장 유지. 창밖은 실내 복도. 치수는 계획 단계 추정 — 실시 전 실측 확인.',14,500,'#666'))
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
open(out,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style><svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}>'+''.join(o)+'</svg>')
print('ok')
