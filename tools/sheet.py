import sys,glob
from PIL import Image
n=sys.argv[1];f=sorted(glob.glob(f'assets/{n}_[0-9].png'));I=[Image.open(p).convert('RGB') for p in f];w,h=I[0].size
S=Image.new('RGB',(w*2,h*((len(I)+1)//2)))
for i,a in enumerate(I): S.paste(a,(i%2*w,i//2*h))
S.save(f'assets/{n}_sheet.jpg',quality=88)
