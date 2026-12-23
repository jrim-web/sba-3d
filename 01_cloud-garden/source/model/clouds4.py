# RF 「구름 언덕」(12-22 4차) — 아치 대신, 리라초 가림 + 포토 배경을 하나로 묶은 층층 구름 언덕
# 뒤(난간 쪽) 능선 h 2.4~3.3 (포토 스팟에서 리라초 시선 가림) → 가운데 낮은 구름 1.2~1.7 → 앞 앉는 구름 0.45
# 원점 = 장면 (43.0, RF, -23.0). 로컬 x = 장면 x - 43, z = 장면 z + 23. 범위 x -2.1~+1.5 (장면 40.9~44.5), z -6.6~+6.4
import bpy, sys, os, random
out = sys.argv[sys.argv.index('--') + 1]
src = open(os.path.join(os.path.dirname(__file__), 'clouds3.py'), encoding='utf8').read()
exec(src[src.index('def build'):src.index('arch = [')])
random.seed(11)
J = lambda a: (random.random() * 2 - 1) * a
L = []
# 봉우리 4개(크기 · 높이 대비): (로컬 z 중심, 꼭대기 h, 핵 반지름, 퍼짐)
#  A 남 · 높음 3.3 / B 타워 축 · 낮고 넓음 2.45 / C 북 · 중간 2.9 / D 북 끝 · 낮음 2.4
mounds = [(-4.4, 3.3, 1.3, 2.1), (-0.7, 2.45, 0.95, 1.9), (2.7, 2.9, 1.15, 1.7), (5.4, 2.4, 0.85, 1.1)]
for zc, h, rc, sp in mounds:
    L.append((0.75, h - rc, zc, rc))                                     # 핵
    for dz, dx, rr, yy in [(-sp, 0.35, 0.72, 0.72), (sp, 0.3, 0.7, 0.7), (-sp * 0.5, -0.45, 0.8, 0.8), (sp * 0.5, -0.4, 0.78, 0.78), (0, 0.95, 0.75, 0.8)]:
        L.append((0.75 + dx + J(0.08), yy, zc + dz + J(0.12), rr + J(0.06)))   # 밑 덩어리
    for dz, dx, rr, dy in [(-rc * 0.75, -0.25, rc * 0.62, -0.55), (rc * 0.8, 0.1, rc * 0.58, -0.6), (-rc * 0.3, -0.7, rc * 0.5, -0.9)]:
        L.append((0.75 + dx, h - rc + dy * rc + 0.25, zc + dz, rr))      # 어깨 혹
    L.append((0.6, h - 0.28, zc + 0.35, 0.36))                           # 꼭대기 작은 혹
# 봉우리 사이 골(높이 ≈2.35 — 포토 스팟에서 리라초 가림 최소)
for zc in [-2.55, 1.05, 4.15]:
    L.append((0.85, 2.35 - 0.7, zc, 0.7)); L.append((0.85, 0.75, zc, 0.8))
# 앞 낮은 구름 1.2~1.6(띄엄띄엄)
for z, h, r in [(-4.9, 1.55, 0.7), (-2.0, 1.2, 0.6), (2.0, 1.45, 0.66)]:
    L.append((-0.35, h - r, z, r * 1.1, r, r * 1.15))
build('cloud_ridge', L, voxel=0.03, smooth=(0.6, 6), faces=90000)
