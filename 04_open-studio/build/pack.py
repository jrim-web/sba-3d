import json,gzip,base64,io,os,sys
from PIL import Image
out='out';b=lambda x:base64.b64encode(x).decode()
def load(n):
    m=json.load(open(f'{out}/{n}.json'));im=Image.frombytes('RGB',(m['w'],m['h']),open(f'{out}/{n}.rgb','rb').read());s=io.BytesIO();im.save(s,'WEBP',lossless=True,quality=60,method=4)
    return dict(meta=m,bin=b(gzip.compress(open(f'{out}/{n}.bin','rb').read(),9)),lm=b(s.getvalue()))
D=dict(mats=json.load(open(f'{out}/mats.json',encoding='utf8')),ctx=load('ctx'),modes={m:load(m) for m in('lounge','closed','openshoot') if os.path.exists(f'{out}/{m}.json')},spawn=[9.5,1.7],
 piers=[[x-.4,x+.4,-7.75,-6.95] for x in(-7.35,.55,8.45,16.35)]+[[-7.8,-6.9,4,5]])
D['piers']=json.load(open('data/piers.json')) if os.path.exists('data/piers.json') else D['piers']
h=open('src/viewer.html',encoding='utf8').read().replace('/*DATA*/null',json.dumps(D,ensure_ascii=False,separators=(',',':'))).replace('/*EXP*/1',sys.argv[2] if len(sys.argv)>2 else '1')
open(sys.argv[1],'w',encoding='utf8').write(h);print(sys.argv[1],round(len(h)/1e6,1),'MB')
