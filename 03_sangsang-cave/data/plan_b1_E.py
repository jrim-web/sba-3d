# B1 상상케이브 ALT E — 평면 · 단면 · 경험 시나리오 시트 3장 + 매스 스터디 시트 3장 + 비교 1장
# 사용: py data/plan_b1_E.py <출력 폴더> <매스 컷 폴더>
import os,sys,math
here=os.path.dirname(os.path.abspath(__file__))
outdir,massdir=sys.argv[1],os.path.abspath(sys.argv[2]);os.makedirs(outdir,exist_ok=True)
src=open(os.path.join(here,'plan_b1_3.py'),encoding='utf-8').read()
sys.argv=[sys.argv[0],outdir]
exec(src[:src.index('# ---------- A 레트로 골목')])
sys.path.insert(0,here);from alts_E import ALTS
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
PINKH='#ff3d7f'
def dark(c,k=.7):
  c=c.lstrip('#');r,g_,b=(int(c[i:i+2],16) for i in(0,2,4));return '#%02x%02x%02x'%(int(r*k),int(g_*k),int(b*k))
def halo(x,y,s,z=14,w=800,c=INK,an='middle'):g.append(T(x,y,s,z,w,'#fff',an,'stroke="#fff" stroke-width="5" stroke-linejoin="round"')+T(x,y,s,z,w,c,an))
def star(x,z,s):
  cx,cy=X(x),Y(z);pts=[]
  for i in range(10):a=-math.pi/2+i*math.pi/5;r=11 if i%2==0 else 5;pts.append(f'{cx+r*math.cos(a):.1f},{cy+r*math.sin(a):.1f}')
  g.append(f'<polygon points="{" ".join(pts)}" fill="{PINKH}" stroke="#fff" stroke-width="1.5"/>');g.append(T(cx+14,cy+4,s,11,700,PINKH,'start','stroke="#fff" stroke-width="3" paint-order="stroke"'))
def arrow(pts,c,w=3,dash='9 7'):
  L(pts,c,w,dash);(a,b),(p,q)=pts[-2],pts[-1];ang=math.atan2(Y(q)-Y(b),X(p)-X(a));tx,ty=X(p),Y(q)
  g.append(f'<path d="M{tx:.1f} {ty:.1f}L{tx-14*math.cos(ang-.45):.1f} {ty-14*math.sin(ang-.45):.1f}L{tx-14*math.cos(ang+.45):.1f} {ty-14*math.sin(ang+.45):.1f}Z" fill="{c}"/>')
PARENT='#14915f';SHOEC='#c98a00'
def draw(A):
  base();arch();stair()
  for c in(19.24,23.54):R(c-.75,.9,c+.75,2.4,'#ffffff',0,'#888',1.2,.5,'5 4');halo(X(c),Y(2.2),'점검문 앞 비움',10,700,'#777')
  for p in A['prims']:
    if p['t']=='floor':x0,z0,x1,z1=p['r'];R(x0,z0,x1,z1,p['c'],0,'none',0,.55)
  for p in A['prims']:
    t=p['t']
    if t=='room':
      x0,z0,x1,z1=p['r'];c=p['c'];G=p['gaps'];Wn=p.get('win',[]);R(x0,z0,x1,z1,c,0,'none',0,.22)
      if p.get('roof'):R(x0,z0,x1,z1,'none',0,dark(p['roof']),1.2,1,'2 5')
      def run(a0,a1,gs,f):
        s=a0
        for g0,g1 in sorted(gs or []):
          if g0>s:f(s,min(g0,a1))
          s=max(s,g1)
        if s<a1:f(s,a1)
      def seg(sd,a,b):
        rr={'n':(a,z0,b,z0+.12),'s':(a,z1-.12,b,z1),'w':(x0,a,x0+.12,b),'e':(x1-.12,a,x1,b)}[sd]
        if sd in Wn and b-a>.8:R(*rr,'#cfe6f6',0,dark(c),1.6)
        else:R(*rr,dark(c),0,'none',0)
      run(x0,x1,G.get('n'),lambda a,b:seg('n',a,b));run(x0,x1,G.get('s'),lambda a,b:seg('s',a,b))
      run(z0,z1,G.get('w'),lambda a,b:seg('w',a,b));run(z0,z1,G.get('e'),lambda a,b:seg('e',a,b))
    elif t=='box':
      x0,z0,x1,z1=p['r'];R(x0,z0,x1,z1,p['c'],.02,INK if not p.get('sign') else 'none',1.1,.92 if p['y']<.5 else .75)
    elif t=='gable':
      x0,z0,x1,z1=p['r'];L([(x0,(z0+z1)/2),(x1,(z0+z1)/2)],dark(p['c']),2,'10 5')
  for p in A['prims']:
    if p['t']=='shoe':
      L(p['p'],SHOEC,5,'12 6');ln=sum(math.dist(p['p'][i],p['p'][i+1]) for i in range(len(p['p'])-1));a,b=p['p'][-1]
      halo(X(a)+6,Y(b)-14,f'신발 벗는 선 {ln:.1f} m',11,800,SHOEC,'start')
  for p in A['prims']:
    if p['t']=='flow':arrow(p['p'],'#1d1d1f',2.6)
  for p in A['prims']:
    if p['t']=='sight':
      c=PARENT if p.get('parent') else PINKH;L(p['p'],c,2.4,'2 6');(a,b)=p['p'][0];Cc(a,b,.1,'#fff',c,2.6)
  for p in A['prims']:
    if p['t']=='hid':star(p['x'],p['z'],p['s'])
  for p in A['prims']:
    t=p['t'];lab=p.get('lab')
    if t=='room':
      x0,z0,x1,z1=p['r'];cx,cz=(x0+x1)/2,(z0+z1)/2
      if lab:halo(X(cx),Y(cz)+5,lab,15)
      halo(X(x0)+10,Y(z1)-12,f'벽 {p["h"]} m'+(' · 지붕' if p.get('roof') else ' · 위 열림')+(' · 앞면 창' if p.get('win') else ''),11,700,dark(p['c'],.55),'start')
    elif t=='box' and lab:
      x0,z0,x1,z1=p['r'];halo(X((x0+x1)/2),Y((z0+z1)/2)+4,lab,11,700,'#333')
    elif t=='floor' and lab:
      x0,z0,x1,z1=p['r'];halo(X((x0+x1)/2),Y((z0+z1)/2)+5,lab,13,700,'#666')
  z=A['sec'];L([(8.3,z),(24.6,z)],'#1769c2',1.6,'14 6');g.append(T(X(24.62),Y(z)+5,'단면 1',12,800,'#1769c2'))
  x=A['xsec'];L([(x,.5),(x,9.0)],'#1769c2',1.6,'14 6');g.append(T(X(x)+4,Y(.55),'단면 2',12,800,'#1769c2'))
  halo(X(18.9),Y(8.72)+30,'주출입구',14,800,INK);halo(X(8.2),Y(2.0),'계단 도착',13,800,INK)
def section(A,ox,oy,wpx,axis='x'):
  if axis=='x':lo,hi,cut=8.4,24.6,A['sec']
  else:lo,hi,cut=.6,9.0,A['xsec']
  k=wpx/(hi-lo);u=[];X2=lambda v:ox+(v-lo)*k;Y2=lambda y:oy-y*k
  u.append(f'<rect x="{X2(lo)}" y="{Y2(3.25)}" width="{wpx}" height="{3.4*k}" fill="#fff"/>')
  def rect(a0,a1,y0,y1,f,op=1,st=INK,sw=1):u.append(f'<rect x="{X2(a0):.1f}" y="{Y2(y1):.1f}" width="{(a1-a0)*k:.1f}" height="{(y1-y0)*k:.1f}" fill="{f}" fill-opacity="{op}" stroke="{st}" stroke-width="{sw}"/>')
  tops=[]
  for p in A['prims']:
    t=p['t']
    if t not in('box','room','gable'):continue
    x0,z0,x1,z1=p['r']
    if axis=='x':
      if not(z0<=cut<=z1):continue
      a0,a1,b0,b1,sA,sB=x0,x1,z0,z1,'w','e'
    else:
      if not(x0<=cut<=x1):continue
      a0,a1,b0,b1,sA,sB=z0,z1,x0,x1,'n','s'
    if t=='box':rect(a0,a1,p['y'],p['y']+p['h'],p['c'],.95);tops.append(((a0+a1)/2,p['y']+p['h']))
    elif t=='room':
      G=p['gaps'];h=p['h'];rect(a0,a1,0,h,p['c'],.16,'none',0)
      inw=lambda gs:any(a<=cut<=b for a,b in (gs or []))
      for sd,e0 in((sA,a0),(sB,a1-.12)):
        if not inw(G.get(sd)):
          if sd in p.get('win',[]):rect(e0,e0+.12,0,.9,dark(p['c']));rect(e0,e0+.12,2.1,h,dark(p['c']));rect(e0,e0+.12,.9,2.1,'#cfe6f6')
          else:rect(e0,e0+.12,0,h,dark(p['c']))
        elif not any(b-a>3 for a,b in G.get(sd,[])):rect(e0,e0+.12,2.1,h,dark(p['c']))
      if p.get('roof'):rect(a0,a1,h,h+.1,p['roof'])
      tops.append(((a0+a1)/2,h+(.1 if p.get('roof') else 0)))
    else:
      if axis=='x':
        zm=(z0+z1)/2;f=1-abs(cut-zm)/((z1-z0)/2);yy=p['y']+(p['ridge']-p['y'])*f;rect(a0,a1,p['y'],yy,p['c'],.9)
      else:
        zm=(z0+z1)/2;u.append(f'<path d="M{X2(z0):.1f} {Y2(p["y"]):.1f}L{X2(zm):.1f} {Y2(p["ridge"]):.1f}L{X2(z1):.1f} {Y2(p["y"]):.1f}Z" fill="{p["c"]}" stroke="{INK}"/>');tops.append((zm,p['ridge']))
  seen=[]
  for a,y in sorted(tops,key=lambda q:-q[1]):
    if y<.25 or any(abs(a-s)<.7 for s in seen):continue
    seen.append(a);u.append(T(X2(a),Y2(y)-4,f'{y:.1f}',11,800,'#1769c2','middle'))
  u.append(f'<path d="M{X2(lo)} {Y2(3.0)}H{X2(hi)}" stroke="{INK}" stroke-width="2.4"/><path d="M{X2(lo)} {Y2(0)}H{X2(hi)}" stroke="{INK}" stroke-width="3"/>')
  u.append(f'<path d="M{X2(lo)} {Y2(1.5)}H{X2(hi)}" stroke="{PINKH}" stroke-width="1.2" stroke-dasharray="3 5"/>')
  u.append(T(X2(hi)+8,Y2(3.0)+5,'천장 3.0',12,700)+T(X2(hi)+8,Y2(1.5)+5,'눈높이 1.5',12,700,PINKH))
  if axis=='x':
    u.append(T(X2(lo),Y2(0)+22,f'단면 1 · z={cut} m  (서 ← → 동)',13,800,'#1769c2'))
    u.append(f'<rect x="{X2(8.45)}" y="{Y2(2.1)}" width="{.1*k}" height="{2.1*k}" fill="{RED}"/>'+T(X2(8.6)+4,Y2(2.1)-4,'책장 문 A',11,700,RED))
  else:
    u.append(T(X2(lo),Y2(0)+22,f'단면 2 · x={cut} m  (북 ← → 남)',13,800,'#1769c2'))
  return ''.join(u)
W,H=2480,1754
def head(A,o,title):
  o.append(f'<rect x="66" y="44" width="110" height="76" rx="38" fill="{A["col"]}"/>'+T(121,96,A['code'],30,800,INK,'middle')+T(196,84,title,40,800)+T(196,120,A['sub'],20,500,'#444'))
  x=196
  for k in A['keys']:
    w=len(k)*17+30;o.append(f'<rect x="{x}" y="134" width="{w}" height="30" rx="15" fill="#fff" stroke="{INK}" stroke-width="1.2"/>'+T(x+w/2,154,k,15,700,INK,'middle'));x+=w+10
def plan_sheet(A,path):
  global g;g=[];draw(A);body=''.join(g);o=[]
  head(A,o,f'B1 상상케이브 — ALT {A["code"]}  {A["name"]}')
  o.append(f'<g transform="translate(150,186)"><clipPath id="pc"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#pc)">{body}</g></g>')
  o.append(f'<path d="M{150+X(19.4)} {186+PH+16}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(150+X(19.4),186+PH+40,'0',13)+T(150+X(24.4),186+PH+40,'5 m',13,500,INK,'middle'))
  o.append(T(150+X(-.4),186+PH+54,'★ 숨은 콘텐츠   ⟶ 동선   분홍 ○··· 공간 시선   초록 ○··· 부모 시선   노란 굵은 점선 = 신발 벗는 선',14,600,'#444')+T(150+X(-.4),186+PH+76,'굵은 선 = 벽 · 하늘색 선 = 앞면 창(0.9–2.1 m)   점선 사각 = 지붕 있는 박스   회색 점선 = 점검문 앞 1.5 m 비움',14,600,'#444'))
  o.append(T(150+X(-.4),186+PH+30,'계단 밑(3안 공통)  A 책장 문 → 히든 · B 냉장고 문 → 히든 · C 꼬마 비밀 문 · H 히든 방 · S 계단 밑 아지트(머리 위 1.32 m) · F 계단 발치(이야기 벽 · 작은 신발 칸)',13,600,'#555'))
  y0=1100;o.append(T(150,y0,'공간 경험 시나리오',20,800))
  for i,(a,b) in enumerate(A['story']):
    y=y0+36+i*34;o.append(f'<circle cx="164" cy="{y-5}" r="13" fill="{A["col"]}"/>'+T(164,y,str(i+1),13,800,INK,'middle')+T(186,y,a,16,800)+T(250,y,b,15,500,'#333'))
  q=y0+230;o.append(T(150,q,'좋은 점',17,800,'#1f8a4c'))
  for i,t in enumerate(A['pros']):o.append(T(150,q+27+i*25,'+ '+t,14,500,'#333'))
  q+=112;o.append(T(150,q,'검토할 점',17,800,'#b33'))
  for i,t in enumerate(A['cons']):o.append(T(150,q+27+i*25,'− '+t,14,500,'#333'))
  sx=930;o.append(T(sx,y0,'단면 — 높이 · 볼륨 · 개방감 (숫자 = 높이 m)',20,800))
  o.append(section(A,sx,y0+195,700,'x'))
  o.append(section(A,sx,y0+440,700*8.4/16.2,'z'))
  op=A['open'];o.append(T(sx+480,y0+300,'홀 바닥 기준',14,800)+T(sx+480,y0+326,f'열린 바닥 {op["open"]}%',15,700,'#1f8a4c')+T(sx+480,y0+350,f'낮은 덩어리(1.5 m 이하 · 창) {op["low"]}%',15,700,'#c98a00')+T(sx+480,y0+374,f'막힌 박스 {op["closed"]}%',15,700,'#b33'))
  tx=1780;o.append(T(tx,y0,'영역별 컬러 · 분위기',20,800))
  for i,(n,c,m,r,ar) in enumerate(A['zones']):
    y=y0+38+i*44;o.append(f'<rect x="{tx}" y="{y-20}" width="30" height="30" rx="6" fill="{c}" stroke="{INK}" stroke-width="1"/>'+T(tx+42,y-1,n+f'  {ar:.0f} m²',15,800)+T(tx+42,y+17,m,12,500,'#444'))
    if r!='—':o.append(T(W-80,y-1,'ref · '+r,11,600,'#888','end'))
  o.append(T(150,H-34,'건축 · 계단은 서울창조산업허브_모델링.skp B1 그대로. 유지: 비밀 책장 문 A · 냉장고 문 B · 계단 밑 아지트 S · 히든 방 · 웹툰 오락기 4 · 공중전화 오디오북 3 · 슈즈오프 + 신발장. 매달지 않음 · 통로 1.2 m 이상. 집기 형태는 다음 단계.',14,500,'#666'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}');return body
def mass_sheet(A,i,path):
  o=[];head(A,o,f'ALT {A["code"]}  {A["name"]} — 3D 매스 스터디')
  cap=[('axo','남동에서 본 조감 (건물 벽 1.4 m 컷)'),('nw','북서 · 계단 쪽에서 본 조감'),('stair','계단을 내려와 홀을 볼 때 (눈높이 1.55)'),('ent','주출입구에서 들어서며 (눈높이 1.55)')]
  w,h=1080,608
  for j,(v,c) in enumerate(cap):
    x=150+(j%2)*(w+40);y=196+(j//2)*(h+70)
    o.append(f'<image href="file:///{massdir.replace(chr(92),"/")}/E{i+1}_{v}.png" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="{INK}" stroke-width="1.5"/>')
    o.append(T(x,y+h+30,c,18,700))
  o.append(T(150,H-34,'매스 스터디: 덩어리 · 높이 · 열림만 표현(색은 영역 구분용). 분홍 마름모 = 숨은 콘텐츠 위치. 3D 파일에서 시점 · 대안 전환, 끌어서 회전.',14,500,'#666'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
bodies=[]
for i,AL in enumerate(ALTS):
  bodies.append(plan_sheet(AL,os.path.join(outdir,f'E{i+1}_plan.html')));mass_sheet(AL,i,os.path.join(outdir,f'E{i+1}_mass.html'))
# 비교
o=[T(80,96,'B1 상상케이브 — ALT E 평면 대안 비교 · 공간을 경험하는 방식이 다른 3안',40,800),T(80,134,'중앙 라운지 + 외곽 집기 나열 구조를 버리고, 평면부터 다시. 유지: 비밀 책장 · 냉장고 문 · 계단 밑 아지트 · 웹툰 오락기 · 공중전화 · 슈즈오프',20,500,'#444')]
s=760/PW
rows=[('경험 방식',['거리를 걸으며 가게 창을 들여다본다','신발 벗은 집 — 큰 열린 방에서 낮은 방들로','오르고 · 내려다보고 · 협곡과 동굴 방에 숨는다']),
      ('공간 구조',['곧은 거리 2.5 m + 가게 박스 6 (앞면 창 · 지붕)','열린 방(거실+부엌) + 1.5 m 낮은 방 2 + 2.4 m 서재','서쪽 0.3/0.6/0.9 m 지형 + 동쪽 광장과 가게 박스']),
      ('숨은 콘텐츠',['가게 속 일상 사물 — 공중전화 · 세탁기 창 · 우편함','집안 물건 — 신발장 · 욕조 · 세탁기 · 냉장고 · 다락 밑','지형 속 — 협곡 서가 벽 · 동굴 방 · 전화국']),
      ('부모 자리',['광장 계단 벤치 → 거리 · 가게 창','소파 · 아일랜드 → 낮은 벽 너머 모든 방','언덕 단 → 광장 · 가게 · 협곡 · 동굴 창']),
      ('개방감 (홀 바닥)',[f'열린 {ALTS[0]["open"]["open"]}% · 낮은 {ALTS[0]["open"]["low"]}% · 막힘 {ALTS[0]["open"]["closed"]}%',f'열린 {ALTS[1]["open"]["open"]}% · 낮은 {ALTS[1]["open"]["low"]}% · 막힘 {ALTS[1]["open"]["closed"]}%',f'열린 {ALTS[2]["open"]["open"]}% · 낮은 {ALTS[2]["open"]["low"]}% · 막힘 {ALTS[2]["open"]["closed"]}%']),
      ('슈즈오프',['마루 집 한 곳','B1 전체 — 현관 · 뒷현관 2선','언덕 전체 — 경계 약 13 m, 신발 서랍 2'])]
for i,AL in enumerate(ALTS):
  x=80+i*800;o.append(f'<g transform="translate({x},180) scale({s})"><clipPath id="c{i}"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#c{i})">{bodies[i]}</g></g>')
  o.append(f'<rect x="{x}" y="{180+PH*s+20}" width="96" height="44" rx="22" fill="{AL["col"]}"/>'+T(x+48,180+PH*s+50,AL['code'],20,800,INK,'middle')+T(x+110,180+PH*s+52,AL['name'],26,800))
  o.append(f'<image href="file:///{massdir.replace(chr(92),"/")}/E{i+1}_axo.png" x="{x}" y="{180+PH*s+86}" width="760" height="428" preserveAspectRatio="xMidYMid slice"/><rect x="{x}" y="{180+PH*s+86}" width="760" height="428" fill="none" stroke="{INK}"/>')
y=180+PH*s+560
for r,(k,vals) in enumerate(rows):
  yy=y+r*58;o.append(f'<rect x="60" y="{yy-30}" width="{W-120}" height="54" fill="{"#fff" if r%2==0 else "#f9f6f0"}"/>')
  for i,v in enumerate(vals):o.append(T(80+i*800,yy+8,v,17,600,'#222'))
  o.append(T(80,yy-12,k,12,800,'#999'))
svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
open(os.path.join(outdir,'E0_compare.html'),'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
print('sheets ok')
