import numpy as np,sys,os,glob
from PIL import Image,ImageFilter
OUT=sys.argv[1]+'/';S=Image.new('RGB',(8*200,420))
def lin(a):return a
for i,d in enumerate(sorted(glob.glob('models/people/*'))):
    n=os.path.basename(d);b=Image.open(glob.glob(d+'/*body_color.tga')[0]);h=Image.open(glob.glob(d+'/*head_color.tga')[0]);o=Image.open(glob.glob(d+'/*opacity_color.tga')[0]);print(n,b.size,b.mode,h.size,o.size,o.mode,end=' ')
    b=b.convert('RGB').resize((1024,1024),Image.LANCZOS);h=h.convert('RGB').resize((512,512),Image.LANCZOS);o=o.convert('RGBA').resize((512,512),Image.LANCZOS)
    A=np.zeros((1024,1536,4));A[:,:1024,:3]=np.asarray(b)/255.;A[:512,1024:,:3]=np.asarray(h)/255.;A[512:,1024:]=np.asarray(o)/255.
    # skin test on body and head
    sk=np.zeros((1024,1536));r,g,bl=A[...,0],A[...,1],A[...,2];hs=np.asarray(h)[200:300,200:312].reshape(-1,3).mean(0)/255.
    mx=np.maximum(A[...,:3].max(2),1e-3);ch=(r-g)/mx;cb=(g-bl)/mx;t=((hs[0]-hs[1])/hs.max(),(hs[1]-hs[2])/hs.max())
    dd=np.hypot(ch-t[0],cb-t[1]);sk=np.clip(1.6-dd/.075,0,1)*(mx>.33);sk[512:,1024:]=0
    m=Image.fromarray((sk*255).astype('uint8')).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(2));sk=np.asarray(m)/255.;sk[:512,1024:]=np.maximum(sk[:512,1024:],0)
    tone=np.array([.92,.85,.78]) if hs.mean()>.45 else np.array([.92,.88,.84]);A[...,:3]*=1+(tone-1)*sk[...,None]
    al=A[...,3];al[:,:1024]=1-sk[:,:1024]*.99;al[:512,1024:]=1/255. # body alpha 1 = cloth (tintable), head never tinted
    print('skin tone',hs.round(2),'opac mean',A[512:,1024:,3].mean().round(2));A[...,3]=.5+.5*al
    Image.fromarray((np.clip(A,0,1)*255).astype('uint8'),'RGBA').save(OUT+n+'.webp',quality=80,exact=True,alpha_quality=80);print(os.path.getsize(OUT+n+'.webp')//1024,'KB')
    S.paste(Image.fromarray((A[...,:3]*255).clip(0,255).astype('uint8')).resize((200,133)),(i*200,0));S.paste(Image.fromarray((sk*255).astype('uint8')).resize((200,133)),(i*200,140))
S.save('look/ptex.png')
