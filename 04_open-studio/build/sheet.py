import sys
from PIL import Image
o=sys.argv[1];L=sys.argv[2:];W=1100;H=619;s=Image.new('RGB',(W*2,H*((len(L)+1)//2)))
for i,n in enumerate(L):s.paste(Image.open(n).convert('RGB').resize((W,H)),(i%2*W,i//2*H))
s.save(o,quality=90)
