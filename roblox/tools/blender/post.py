from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np, random
FONT="/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc"
def grade(im, strength=0.55, grain=9, seed=1):
    a=np.asarray(im.convert("RGB")).astype(np.float32)
    h,w,_=a.shape
    yy,xx=np.mgrid[0:h,0:w]; d=np.sqrt(((xx-w/2)/(w/2))**2+((yy-h/2)/(h/2))**2)
    a*= (1-strength*np.clip(d-0.35,0,1)**1.5)[...,None]
    rng=np.random.default_rng(seed); a+=rng.normal(0,grain,(h,w,1))
    a[...,0]*=1.06; a[...,1]*=0.95; a[...,2]*=0.95
    return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
def title(im, text, size, xy, glitch=4):
    f=ImageFont.truetype(FONT,size,index=1) if False else ImageFont.truetype(FONT,size)
    lay=Image.new("RGBA",im.size,(0,0,0,0)); d=ImageDraw.Draw(lay)
    d.text((xy[0]-glitch,xy[1]),text,font=f,fill=(0,255,255,110))
    d.text((xy[0]+glitch,xy[1]),text,font=f,fill=(255,0,0,160))
    d.text(xy,text,font=f,fill=(235,235,225,255),stroke_width=max(2,size//28),stroke_fill=(10,0,0,255))
    sh=lay.filter(ImageFilter.GaussianBlur(size//14))
    im=im.convert("RGBA"); im=Image.alpha_composite(im,sh); return Image.alpha_composite(im,lay).convert("RGB")
t=grade(Image.open("thumb1.png"))
t=title(t,"뒤틀린 학교",92,(48,500))
d=ImageDraw.Draw(t); f=ImageFont.truetype(FONT,36)
d.text((54,618),"수업 종이 울리면, 교실로 도망쳐.",font=ImageFont.truetype(FONT,30),fill=(205,45,45),stroke_width=2,stroke_fill=(0,0,0))
t.save("thumbnail_final.png")
i=grade(Image.open("icon2.png").resize((512,512),Image.LANCZOS),0.5,7,2)
i=title(i,"뒤틀린",62,(18,376),3)
i=title(i,"학교",62,(18,438),3)
i.save("icon_final.png")
