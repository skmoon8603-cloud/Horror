import sys
from PIL import Image
names=sys.argv[1].split(','); out=sys.argv[2]
ims=[Image.open(f'/tmp/pv_{n}.jpg') for n in names]
W=sum(i.width for i in ims); H=max(i.height for i in ims)
g=Image.new('RGB',(W,H)); x=0
for i in ims: g.paste(i,(x,0)); x+=i.width
s=float(sys.argv[3]) if len(sys.argv)>3 else 0.5
g=g.resize((int(W*s),int(H*s))); g.save(out)
