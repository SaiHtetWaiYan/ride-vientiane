import sys;sys.path.insert(0,'.')
from glb import *
from look3 import raster
OUT=sys.argv[1]+'/';import os;os.makedirs(OUT,exist_ok=True)
Man={}
def cluster(P,N,UV,K,I,h):
    key=np.floor(P/h).astype(np.int64);key=np.c_[key,K,np.round(UV*1024).astype(int),(N@np.array([[1.,0,0],[0,1,0],[0,0,1]])>0).astype(int)] # keep opposite sides apart
    _,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel();n=inv.max()+1;c=np.bincount(inv,minlength=n)[:,None]
    f=lambda A:np.stack([np.bincount(inv,A[:,i],n) for i in range(A.shape[1])],1)/c
    P2,N2=f(P),f(N);first=np.zeros(n,int);first[inv[::-1]]=np.arange(len(inv))[::-1]
    J=inv[I].reshape(-1,3);J=J[(J[:,0]!=J[:,1])&(J[:,1]!=J[:,2])&(J[:,0]!=J[:,2])];s=np.sort(J,1);_,u=np.unique(s,axis=0,return_index=True)
    return P2,N2/np.maximum(np.linalg.norm(N2,axis=1,keepdims=True),1e-9),UV[first],K[first],J[u].ravel()
SW=[(.6,.6,.6,1),(.035,.035,.038,0),(.32,.33,.34,0),(.03,.028,.027,0),(.9,.9,.85,0),(.1,.1,.105,0)]
def bake(name,g,pr,ax,flip,L,paint=None,glass=(),grid=0,by='z',tex=512,fixup=None,q=82):
    # ax: unit forward direction in source space
    P=np.concatenate([p['P'] for p in pr]);f=np.array(ax,float);f/=np.linalg.norm(f)
    if flip:f=-f
    R=np.stack([np.array([f[2],0,-f[0]]),np.array([0,1.,0]),f]) # rows: right... x = up x f
    mats=sorted({p['m'] for p in pr});tiles={};x=y=rowh=0;W=1024
    for m in sorted(mats,key=lambda m:-1 if 'baseColorTexture' in g.j['materials'][m].get('pbrMetallicRoughness',{}) else 1):
        M=g.j['materials'][m];pb=M.get('pbrMetallicRoughness',{});fc=np.array(pb.get('baseColorFactor',[1,1,1,1]))[:3]
        if 'baseColorTexture' in pb and m not in glass:
            im=g.img(pb['baseColorTexture']['index']).convert('RGB');s=min(tex,im.size[0]);n=M.get('name','').lower();s=256 if ('optic' in n or 'whee' in n) else s;im=im.resize((s,s),Image.LANCZOS)
            a=np.asarray(im)/255.;a=a*fc**(1/2.2)
        else:s=16;a=np.ones((16,16,3))*fc**(1/2.2)
        al=np.zeros(a.shape[:2])
        if paint and m in paint:
            dom=np.array(paint[m][0])/255.;tol=paint[m][1]
            if dom.max()-dom.min()>.12: # coloured paint: by hue direction
                v=a/np.maximum(np.linalg.norm(a,axis=2,keepdims=True),1e-6);d=dom/np.linalg.norm(dom);cs=v@d;al=np.clip((cs-(1-tol))/(tol*.5),0,1)*(a.max(2)>.12);lum=a.max(2)/dom.max()
            else: al=np.clip(1-(np.abs(a-dom).max(2)-tol)/(tol*.6),0,1);lum=(a.mean(2)+.12)/(dom.mean()+.12)
            a=a*(1-al[...,None])+np.clip(lum*{'minivan':1.15,'sedan':.95}.get(name,.8),0,1)[...,None]*al[...,None]
        if x+s>W:x=0;y+=rowh;rowh=0
        tiles[m]=(x,y,s,a,al);x+=s;rowh=max(rowh,s)
    if fixup:
        for i,c in enumerate(SW):tiles[f's{i}']=(i*16,y+rowh,16,np.ones((16,16,3))*np.array(c[:3]),np.full((16,16),float(c[3]==1)))
        rowh+=16
    H=int(np.ceil((y+rowh)/(64 if fixup else 256))*(64 if fixup else 256));A=np.zeros((H,W,4))
    for (x,y,s,a,al) in tiles.values():A[y:y+s,x:x+s,:3]=a;A[y:y+s,x:x+s,3]=1-al*.5 # alpha: 1 plain, .5 paint
    A[...,3]=np.maximum(A[...,3],1/255.)
    PP,NN,UU,KK,II=[],[],[],[],[];o=0
    for p in pr:
        x,y,s,_,_=tiles[p['m']];t=p['I'].reshape(-1,3);uv=p['UV'][t];uv=uv-np.floor(uv.min(1,keepdims=True)+1e-6);uv=np.clip(uv,0,1);e=.6/s;uv=uv*(1-2*e)+e
        X=x+uv[...,0]*s;Y=y+uv[...,1]*s
        if fixup:
            k=fixup(p,p['P'][t].mean(1),p['N'][t].mean(1))
        if fixup and k is not None:X=np.repeat(k[:,None]*16+8.,3,1);Y=np.full_like(X,tiles['s0'][1]+8.)
        PP.append(p['P'][t].reshape(-1,3)@R.T);NN.append(p['N'][t].reshape(-1,3)@R.T);UU.append(np.c_[X.ravel()/W,Y.ravel()/H]);KK.append(np.full(t.size,2 if fixup and p.get('k')==11 else 1 if p['m'] in glass else 0));II.append(np.arange(t.size)+o);o+=t.size
    P,N,U,K,I=map(np.concatenate,(PP,NN,UU,KK,II))
    lo,hi=P.min(0),P.max(0);sc=L/(hi-lo)[{'x':0,'y':1,'z':2}[by]];P=(P-np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]))*sc
    if grid:P,N,U,K,I=cluster(P,N,U,K,I,grid)
    q_=np.round(np.c_[P*2000,N*60,U*8192,K]).astype(int);_,first,inv=np.unique(q_,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();I=inv[I];P,N,U,K=P[first],N[first],U[first],K[first]
    # vertex order by first use, for locality
    ids,fu=np.unique(I,return_index=True);order=ids[np.argsort(fu)];rm=np.zeros(len(P),int);rm[order]=np.arange(len(order));I=rm[I];P,N,U,K=P[order],N[order],U[order],K[order]
    S=np.abs(P).max();b=(np.round(np.c_[P/S,np.zeros(len(P))]*32767).astype('<i2').tobytes()+np.round(np.c_[N,np.zeros(len(P))]*127).astype('i1').tobytes()+np.round(U*65535).astype('<u2').tobytes()+np.c_[K,K,K,K].astype('u1').tobytes()+I.astype('<u4' if len(P)>65535 else '<u2').tobytes())
    open(OUT+name+'.bin','wb').write(b);im=Image.fromarray((np.clip(A,0,1)*255).astype('uint8'),'RGBA');im.save(OUT+name+'.webp',quality=q,exact=True,alpha_quality=90)
    Man[name]=dict(v=len(P),i=len(I),s=round(float(S),5),size=[round(float(v),3) for v in (P.max(0)-P.min(0))]);print(name,len(I)//3,'tris',Man[name]['size'],len(b)//1024,'KB +',os.path.getsize(OUT+name+'.webp')//1024,'KB')
    class T: pass
    t=T();t.j={'materials':[{'pbrMetallicRoughness':{'baseColorTexture':{'index':0}}}]};rgb=A[...,:3].copy();pm=2-2*np.maximum(A[...,3:],.5);rgb=rgb*(1-pm)+rgb*np.array([.85,.3,.25])*pm;rgb=Image.fromarray((rgb*255).astype('uint8')).resize((1024,1024));t.img=lambda k:rgb
    pic=[]
    for v in [(.6,.3),(3.7,.3)]:
        tx={0:np.asarray(rgb)};import look3
        pic.append(raster([dict(P=P,N=N,UV=U*1023/255*255/1023,I=I,m=0)],t,v,texs={0:np.asarray(rgb.resize((256,256)))})[0])
    return pic
def dom(g,m,sat=True):
    a=np.asarray(g.img(g.j['materials'][m]['pbrMetallicRoughness']['baseColorTexture']['index']).convert('RGB').resize((128,128))).reshape(-1,3);a=a[a.max(1)>24] if (a.max(1)>24).mean()>.3 else a;u,c=np.unique(a//12,axis=0,return_counts=True);c=c*(.02+(u.max(1)-u.min(1))/12.)**1.5 if sat else c;return (u[c.argmax()]*12+6).tolist()
def scoot(p,c,n):
    nm=p['name'];k=np.full(len(c),2)
    for w,x in (('r12_',-5.6),('r13_',5.15)):
        if nm.startswith('pCylinde'+w): k=np.where(np.hypot(c[:,0]-x,c[:,1]-2.1)>1.3,1,2)
    if nm.startswith('polySurface'):
        k=np.zeros(len(c),int);k[(c[:,0]>.2)&(c[:,0]<6.2)&(c[:,1]>6.1)&(n[:,1]>.15)]=3;k[(c[:,0]>-3)&(c[:,0]<.8)&(c[:,1]<3.9)&(n[:,1]>.5)]=5;k[(c[:,1]>8.2)]=5
    if nm.startswith(('pCylinder2_','pCylinder3_')):k[:]=5
    if nm.startswith(('pCube','pCylinder21','pCylinder22')):k[:]=5 if 'pCube' in nm else 2
    return k
def cy(p,c,n): return None
def laosign(g): # the original boards advertise another country's snack in rupiah; repaint them "Lao food"
    from PIL import ImageDraw,ImageFont
    k=g.j['materials'][3]['pbrMetallicRoughness']['baseColorTexture']['index'];im=Image.new('RGB',(1024,1024),(38,40,42));old=g.img
    for (x0,y0,x1,y1) in [(55,40,425,450),(440,555,635,975),(700,380,950,695)]:
        w,h=y1-y0,x1-x0;t=Image.new('RGB',(w,h),(38,40,42));d=ImageDraw.Draw(t)
        for i,tx in enumerate(['ອາຫານ','ລາວ']):
            z=10
            while True:
                f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Lao Sangam MN.ttf',z+2);b=d.textbbox((0,0),tx,font=f)
                if b[2]-b[0]>w*.86 or b[3]-b[1]>h*.36:break
                z+=2
            d.text(((w-b[2]-b[0])/2,h*(.27+.46*i)-(b[1]+b[3])/2),tx,font=f,fill=(236,196,96),stroke_width=max(1,z//40),stroke_fill=(236,196,96))
        im.paste(t.transpose(Image.TRANSPOSE),(x0,y0))
    g.img=lambda t:im if t==k else old(t)
from tukbake import *
if __name__=='__main__':
    pics=[];ONLY=sys.argv[2:]==['tuktuk']
    import tukbake;tukbake.__dict__.update({k:v for k,v in globals().items() if k not in('tuktuk',)})
    if ONLY:Man.update(json.load(open(OUT+'vehicles.json')))
    pics+=tuktuk(G('models/vehicles/tuktuk.glb'))
    if ONLY:json.dump(Man,open(OUT+'vehicles.json','w'));S=Image.new('RGB',(840,300));[S.paste(p,(i*420,0)) for i,p in enumerate(pics)];S.save('look/baked.png');sys.exit()
    SW[6:]=[]
    g=G('models/vehicles/cars.glb');allp=g.prims()
    for b,L,fl in [('compact',3.6,1),('sedan',4.45,0),('minivan',4.75,1),('suv',4.9,1)]:
        q=[p for p in allp if p['name'].lower().startswith(b+' body')];C=np.concatenate([p['P'] for p in q]);lo,hi=C.min(0)-.05,C.max(0)+.05
        body=q[0]['P'];_s=set();w=[p for p in allp if 'heel' in p['name'] and (p['P'].mean(0)>lo).all() and (p['P'].mean(0)<hi).all() and not (tuple(p['P'].mean(0).round(1)) in _s or _s.add(tuple(p['P'].mean(0).round(1))))]
        c=np.array([p['P'].mean(0) for p in w])[:, [0,2]];cc=c-c.mean(0);u,s,vt=np.linalg.svd(cc);ax=[vt[0][0],0,vt[0][1]]
        gl=[p['m'] for p in q if 'Glass' in p['name']];bm=[p['m'] for p in q if p['name'].endswith('_Body_0')][0];d=dict(suv=[22,22,22],compact=[0,170,230]).get(b) or dom(g,bm);print(b,len(w),d)
        pics+=bake(b,g,q+w,ax,fl,L,{bm:(d,{'compact':.2}.get(b,.12) if max(d)-min(d)>30 else .07)},gl)
    g=G('models/vehicles/hilux.glb');pr=g.prims();print([(p['name'],p['m'],len(p['I'])//3) for p in pr]);pics+=bake('hilux',g,pr,[0,0,1],1,5.2,{1:([18,18,18],.06)},[0]);0
    g=G('models/vehicles/scooter.glb');pr=g.prims();pics+=bake('scooter',g,pr,[1,0,0],1,1.78,None,(),.016,fixup=scoot)
    g=G('models/vehicles/bicycle.glb');pics+=bake('bicycle',g,g.prims(),[1.72,0,-.36],0,1.78,{1:([255,203,99],.1)},(),.007)
    g=G('models/vehicles/cart.glb');laosign(g);pics+=bake('cart',g,g.prims(),[0,0,1],0,2.35,None,(),0,'y')
    S=Image.new('RGB',(1680,1200));[S.paste(p,(i%4*420,i//4*300)) for i,p in enumerate(pics)];S.save('look/baked.png');json.dump(Man,open(OUT+'vehicles.json','w'))
