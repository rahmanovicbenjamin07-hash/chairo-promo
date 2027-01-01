"""sheet4.py out.jpg cols width name… : stills of snaps/key side by side"""
import sys,glob
from PIL import Image,ImageDraw
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); f=[x for n in sys.argv[4:] for x in sorted(glob.glob("snaps/key/%s*.jpg"%n))]; h=w*16//9; im=Image.new("RGB",(c*(w+4),-(-len(f)//c)*(h+4)),"white"); d=ImageDraw.Draw(im)
for i,x in enumerate(f): p=(i%c*(w+4),i//c*(h+4)); im.paste(Image.open(x).resize((w,h),Image.LANCZOS),p); d.text((p[0]+4,p[1]+3),x.split("/")[-1],fill=(200,0,0))
im.save(o,quality=88)
