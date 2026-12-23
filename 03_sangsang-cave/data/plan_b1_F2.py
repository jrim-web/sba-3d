# B1 상상케이브 ALT E — 평면 · 단면 · 경험 시나리오 시트 3장 + 매스 스터디 시트 3장 + 비교 1장
# 사용: py data/plan_b1_E.py <출력 폴더> <매스 컷 폴더>
import os,sys,math
here=os.path.dirname(os.path.abspath(__file__))
outdir,massdir=sys.argv[1],os.path.abspath(sys.argv[2]);os.makedirs(outdir,exist_ok=True)
src=open(os.path.join(here,'plan_b1_3.py'),encoding='utf-8').read()
sys.argv=[sys.argv[0],outdir]
src=src.replace("Cc(6.65,7.25,.62,PINK,INK,1.6);Cc(6.65,7.25,.3,'#f8d5dc','none',0)","R(5.9,6.7,7.4,7.8,'#e9dcc6',.08,'#b9a58a',1.2);R(6.0,7.85,7.3,8.1,'#c9a97a',.03,INK,1)")
src=src.replace("for (x,z,c) in((1.4,1.9,BUT),(2.3,2.6,COB),(1.3,3.3,PINK),(2.2,4.15,RED),(1.25,4.4,SAGE),(3.6,1.6,BUT)):Cc(x,z,.27,c,INK,1.1)","for (x,z,c) in((1.4,1.9,'#d8c29a'),(2.3,2.6,'#b9c6d6'),(1.3,3.3,'#d9b3a6'),(2.2,4.15,'#d8c29a'),(1.25,4.4,'#b9c6d6'),(3.6,1.6,'#d9b3a6')):R(x-.27,z-.2,x+.27,z+.2,c,.08,'#8a8478',1)")
exec(src[:src.index('# ---------- A 레트로 골목')])
sys.path.insert(0,here);from alts_F2 import ALTS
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
    if p['t']=='floor':
      x0,z0,x1,z1=p['r']
      if p['c']=='#2b3a8c':R(x0,z0,x1,z1,'#f3ead8',0,'none',0);checker(x0,z0,x1,z1,.6,'#2b3a8c',.85)
      else:R(x0,z0,x1,z1,p['c'],0,'none',0,.55)
      if 'red border' in (p.get('lab') or '') or '레드 테두리' in (p.get('lab') or ''):R(x0+.15,z0+.15,x1-.15,z1-.15,'none',0,'#d8382b',3)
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
      if p.get('band'):continue
      x0,z0,x1,z1=p['r']
      if p.get('deck'):R(x0,z0,x1,z1,p['c'],.08,INK,1.6,.8);R(x0+.2,z0+.2,x1-.2,z1-.2,'none',.05,'#ffffff',3.2);continue
      R(x0,z0,x1,z1,p['c'],.02,INK if not p.get('sign') else 'none',1.1,.92 if p['y']<.5 else .75)
    elif t=='gable':
      x0,z0,x1,z1=p['r'];L([(x0,(z0+z1)/2),(x1,(z0+z1)/2)],dark(p['c']),2,'10 5')
  for p in A['prims']:
    if p['t']=='lamp':x0,z0,x1,z1=p['r'];R(x0,z0,x1,z1,'none',.03,'#e0a800',1.6,1,'2 3')
    if p['t']=='post':Cc(p['x'],p['z'],.07,'#2b3a8c','#fff',1.5);R(p['x']-.35,p['z']-.06,p['x']+.35,p['z']+.06,p['c'],.02,INK,1);halo(X(p['x']),Y(p['z'])-14,p['s']+' (기둥 사인)',11,800,'#2b3a8c')
    if p['t']=='cyl':Cc(p['x'],p['z'],p['rad'],p['c'],INK if p['h']>.2 else 'none',1.2,.92)
    if p['t']=='note':
      for k,c in enumerate(['#d8382b','#f2c33c','#2b3a8c','#8fbfe3']):Cc(p['x']-.45+k*.13,p['z']-.12,.045,c,'none',0)
      halo(X(p['x'])-14,Y(p['z'])+12,p['s'],10,600,'#777','start')
  for p in A['prims']:
    if p['t']=='frame':
      L(p['p'],p['rail'],4.5 if p.get('posts',1) else 3)
      if p.get('posts',1):
        for q in p['p']:Cc(q[0],q[1],.07,p['post'],'#fff',1.5)
      if p.get('sign'):
        t,i=p['sign'];(ax,az),(bx,bz)=p['p'][i],p['p'][i+1];mx,mz=(ax+bx)/2,(az+bz)/2;vert=abs(bx-ax)<abs(bz-az)
        g.append(f'<g transform="translate({X(mx):.1f},{Y(mz):.1f}) rotate({90 if vert else 0})"><rect x="-62" y="-12" width="124" height="20" rx="3" fill="{p["rail"]}"/>'+''.join(f'<circle cx="{-55+k*13.75:.1f}" cy="8" r="6.9" fill="{p["rail"]}"/>' for k in range(9))+T(0,3,t,12,800,'#fff','middle')+'</g>')
  for p in A['prims']:
    if p['t']=='glamp':Cc(p['x'],p['z'],.17,'#ffe9a3','#e0a800',2.2,.95);Cc(p['x'],p['z'],.05,'#e0a800','none',0)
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
    elif t=='cyl' and lab:
      halo(X(p['x']),Y(p['z'])+p['rad']*K+16,lab,11,700,'#333')
    elif t=='frame' and lab:
      q=p['p'][-1];halo(X(q[0])-6,Y(q[1])-12,lab,10,700,p['rail'],'end')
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
  head(A,o,f'B1 상상케이브 — ALT {A["code"]}  {A["name"]} · 평면 디벨롭 (F-2)')
  o.append(f'<g transform="translate(150,186)"><clipPath id="pc"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#pc)">{body}</g></g>')
  o.append(f'<path d="M{150+X(19.4)} {186+PH+16}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(150+X(19.4),186+PH+40,'0',13)+T(150+X(24.4),186+PH+40,'5 m',13,500,INK,'middle'))
  o.append(T(150+X(-.4),186+PH+54,'★ 숨은 콘텐츠   ⟶ 동선   분홍 ○··· 공간 시선   초록 ○··· 보호자 시선   노란 굵은 점선 = 마루 진입(신발 벗는 곳)',14,600,'#444')+T(150+X(-.4),186+PH+76,'붉은 · 네이비 선 = 슬림 메탈 프레임 · 레일(기둥 ●) · 물결 = 차양 사인   노란 ◎ = 조형 조명(플로어 · 테이블 · 벽)   흰 선 = 마루 테두리   회색 점선 = 점검문 앞 비움',14,600,'#444'))
  o.append(T(150+X(-.4),186+PH+30,'계단 밑(기존 히든 공간 · 마루에서 맨발로 이어짐)  A 책장 문 → 히든 · B 냉장고 문 → 히든 · C 꼬마 비밀 문 · H 히든 방 · S 계단 밑 아지트(머리 위 1.32 m) · F 계단 발치(이야기 벽 · 작은 신발 칸)',13,600,'#555'))
  y0=1100;o.append(T(150,y0,'공간 경험 시나리오',20,800))
  for i,(a,b) in enumerate(A['story']):
    y=y0+36+i*34;o.append(f'<circle cx="164" cy="{y-5}" r="13" fill="{A["col"]}"/>'+T(164,y,str(i+1),13,800,INK,'middle')+T(186,y,a,16,800)+T(250,y,b,15,500,'#333'))
  q=y0+230;o.append(T(150,q,'좋은 점',17,800,'#1f8a4c'))
  for i,t in enumerate(A['pros']):o.append(T(150,q+27+i*25,'+ '+t,14,500,'#333'))
  q+=112;o.append(T(150,q,'검토할 점',17,800,'#b33'))
  for i,t in enumerate(A['cons']):o.append(T(150,q+27+i*25,'− '+t,14,500,'#333'))
  if A.get('lib'):
    q+=112;tot=sum(l*n for _,l,n,_ in A['lib']);vol=sum(l*n*(30*(1-f)+8*f) for _,l,n,f in A['lib'])
    o.append(T(150,q,f'도서관 — 서가 {sum(l for _,l,_,_ in A["lib"]):.0f} m · 선반 {tot:.0f} m · 약 {round(vol,-2):,.0f}권',17,800,'#2b3a8c'))
    for i,(n,l,k,f) in enumerate(A['lib']):o.append(T(150+(i%3)*250,q+26+(i//3)*21,f'{n}  {l:g} m × {k}단',11.5,500,'#333'))
    o.append(T(150,q+26+((len(A['lib'])+2)//3)*21+2,'추정: 책등 30권/m · 앞표지 8권/m, 단 수 · 앞표지 비율로 계산(계획 단계)',11,500,'#888'))
  sx=930;o.append(T(sx,y0,'단면 — 높이 · 볼륨 · 개방감 (숫자 = 높이 m)',20,800))
  o.append(section(A,sx,y0+195,700,'x'))
  o.append(section(A,sx,y0+440,700*8.4/16.2,'z'))
  op=A['open'];o.append(T(sx+480,y0+300,'홀 바닥 기준',14,800)+T(sx+480,y0+326,f'열린 바닥 {op["open"]}%',15,700,'#1f8a4c')+T(sx+480,y0+350,f'낮은 덩어리(1.5 m 이하 · 창) {op["low"]}%',15,700,'#c98a00')+T(sx+480,y0+374,f'막힌 박스 {op["closed"]}%',15,700,'#b33'))
  tx=1780;o.append(T(tx,y0,'영역별 컬러 · 분위기',20,800))
  for i,(n,c,m,r,ar) in enumerate(A['zones']):
    y=y0+38+i*44;o.append(f'<rect x="{tx}" y="{y-20}" width="30" height="30" rx="6" fill="{c}" stroke="{INK}" stroke-width="1"/>'+T(tx+42,y-1,n+(f'  {ar:.0f} m²' if isinstance(ar,(int,float)) else f'  {ar}'),15,800)+T(tx+42,y+17,m,12,500,'#444'))
    if r!='—':o.append(T(W-80,y-1,'ref · '+r,11,600,'#888','end'))
  o.append(T(150,H-34,'건축 · 계단은 서울창조산업허브_모델링.skp B1 그대로. 유지: 비밀 책장 문 A · 냉장고 문 B · 계단 밑 아지트 S · 히든 방 · 웹툰 오락기 4 · 공중전화 오디오북 3 · 슈즈오프 + 신발장. 새 벽 · 박스 없음 · 서 있는 프레임 없음(차양은 소파 · 카운터에서 솟음) · 천장등 · 설비는 기본 건축 마감(조명은 가구 · 벽 · 프레임에).',14,500,'#666'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}');return body
def mass_sheet(A,i,path):
  o=[];head(A,o,f'ALT {A["code"]}  {A["name"]} — 3D 매스 스터디 (F-2)')
  cap=[('axo','남동에서 본 조감 (건물 벽 1.4 m 컷)'),('fam','마루 — 결합 가구 · 가족 소파 · 콘텐츠 월'),('wall','북쪽 콘텐츠 월 — 서가 · 책 굴 · 전화 부스 (눈높이 1.2)'),('ent','주출입구에서 — 마켓 카운터 차양 · 마루 (눈높이 1.55)')]
  w,h=1080,608
  for j,(v,c) in enumerate(cap):
    x=150+(j%2)*(w+40);y=196+(j//2)*(h+70)
    o.append(f'<image href="file:///{massdir.replace(chr(92),"/")}/F2_{i+1}_{v}.png" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="{INK}" stroke-width="1.5"/>')
    o.append(T(x,y+h+30,c,18,700))
  o.append(T(150,H-34,'매스 스터디: 덩어리 · 높이 · 열림만 표현(색은 영역 구분용). 분홍 마름모 = 숨은 콘텐츠 입구. 히든 공간은 기존 그대로(바닥 · 쿠션 · 러그만 정리). 3D 파일에서 시점 · 대안 전환, 끌어서 회전.',14,500,'#666'))
  svg=f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" {FONT}><rect width="{W}" height="{H}" fill="#f5f1ea"/>'+''.join(o)+'</svg>'
  open(path,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style>{svg}')
bodies=[]
for i,AL in enumerate(ALTS):
  bodies.append(plan_sheet(AL,os.path.join(outdir,'F2_plan.html')));mass_sheet(AL,i,os.path.join(outdir,'F2_mass.html'))
print('sheets ok')
