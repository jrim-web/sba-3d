# B1 상상케이브 빈 평면 (건축만) 261216 — 사용: py data/plan_blank.py <출력 html>
import os,sys
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1]
src=open(os.path.join(here,'plan_b1_3.py'),encoding='utf-8').read();sys.argv=[sys.argv[0],os.path.dirname(out)]
exec(src[:src.index('# ---------- A 레트로 골목')])
g.append(f'<rect x="0" y="0" width="{PW}" height="{PH}" fill="#ffffff"/>')
# 1 m 그리드 (옅게)
for x in range(9,25):L([(x,.86),(x,8.66)],'#ececec',1)
for z in range(1,9):L([(8.6,z),(24.38,z)],'#ececec',1)
BUT='#ffffff'
arch()
labels()
note(16.5,4.9,'홀 (약 15.8 × 7.8 m)','#bbb',16,'middle',700)
note(1.5,3.2,'계단 밑 1','#bbb',13,'middle',700);note(1.5,6.6,'계단 밑 2','#bbb',13,'middle',700);note(6.6,3.0,'계단 밑 3','#bbb',13,'middle',700)
W_,H=int(PW+300),int(PH+330)
o=[f'<rect width="{W_}" height="{H}" fill="#fff"/>',T(150,80,'B1 상상케이브 — 빈 평면 (건축만)',30,800),T(150,118,'벽 · 기둥 · 창 · 출입구 · 계단만 · 회색 = 머리 위로 지나가는 계단 · 그리드 1 m',15,500,'#666')]
o.append(f'<clipPath id="pc"><rect width="{PW}" height="{PH}"/></clipPath><g transform="translate(150,190)"><g clip-path="url(#pc)">'+''.join(g)+'</g></g>')
o.append(f'<path d="M{150+X(8.6)} {190+PH+18}h{5*K}" stroke="{INK}" stroke-width="5"/>'+T(150+X(8.6),190+PH+42,'0',13)+T(150+X(13.6),190+PH+42,'5 m',13,500,INK,'middle'))
o.append(f'<path d="M{W_-90} {150}v-50m-12 16l12-16l12 16" stroke="{INK}" stroke-width="3" fill="none"/>'+T(W_-90,172,'N',18,800,INK,'middle'))
FONT='font-family="Pretendard, Malgun Gothic, sans-serif"'
open(out,'w',encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>body{{margin:0}}</style><svg width="{W_}" height="{H}" xmlns="http://www.w3.org/2000/svg" {FONT}>'+''.join(o)+'</svg>')
print(W_,H)
