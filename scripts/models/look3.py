import sys;sys.path.insert(0,'.')
from glb import *
def raster(pr,g,view,W=420,H=300,texs={}):
    P=np.concatenate([p['P'] for p in pr]);lo,hi=P.min(0),P.max(0);c=(lo+hi)/2
    a,e=view;f=np.array([np.sin(a)*np.cos(e),np.sin(e),np.cos(a)*np.cos(e)]);r=np.array([np.cos(a),0,-np.sin(a)]);u=np.cross(f,r);sc=min(W,H*1.35)*.85/np.linalg.norm(hi-lo)
    Z=np.full((H,W),-1e9);C=np.full((H,W,3),60,np.uint8)
    for p in pr:
        m=g.j['materials'][p['m']];pb=m.get('pbrMetallicRoughness',{});fc=np.array(pb.get('baseColorFactor',[1,1,1,1])[:3])**(1/2.2)
        T=None
        if 'baseColorTexture' in pb:
            k=pb['baseColorTexture']['index']
            if k not in texs:texs[k]=np.asarray(g.img(k).convert('RGB').resize((256,256)))
            T=texs[k]
        Q=p['P']-c;x=Q@r*sc+W/2;y=H/2-Q@u*sc;z=Q@f*sc;t=p['I'].reshape(-1,3)
        # sample points over triangles
        A=np.abs((x[t[:,1]]-x[t[:,0]])*(y[t[:,2]]-y[t[:,0]])-(x[t[:,2]]-x[t[:,0]])*(y[t[:,1]]-y[t[:,0]]));n=np.clip((A*1.6+2).astype(int),2,4000);ti=np.repeat(np.arange(len(t)),n);rng=np.random.default_rng(1);b=rng.random((len(ti),2));fl=b.sum(1)>1;b[fl]=1-b[fl];w=np.c_[1-b.sum(1),b];tt=t[ti]
        s=lambda V:(V[tt]*(w[...,None] if V.ndim>1 else w)).sum(1)
        X,Y,ZZ=s(x).astype(int),s(y).astype(int),s(z);nn=s(p['N']);col=np.tile(fc*255,(len(X),1))
        if T is not None:
            uv=s(p['UV'])%1;col=T[(uv[:,1]*255).astype(int),(uv[:,0]*255).astype(int)]*fc
        col=col*(.45+.55*np.clip(nn@np.array([.4,.8,.45]),0,1))[:,None]
        ok=(X>=0)&(X<W)&(Y>=0)&(Y<H);X,Y,ZZ,col=X[ok],Y[ok],ZZ[ok],col[ok];o=np.argsort(ZZ);X,Y,ZZ,col=X[o],Y[o],ZZ[o],col[o];q=ZZ>Z[Y,X];C[Y[q],X[q]]=col[q];Z[Y[q],X[q]]=ZZ[q]
    return Image.fromarray(C),lo,hi
if __name__=='__main__':
    S=Image.new('RGB',(1680,1200));i=0
    for n in ['hilux','scooter','bicycle','cart']:
        g=G(f'models/vehicles/{n}.glb');pr=g.prims()
        im,lo,hi=raster(pr,g,(.6,.35),texs={});S.paste(im,(i%4*420,i//4*300));i+=1;print(n,lo.round(2),hi.round(2))
    g=G('models/vehicles/cars.glb');pr=g.prims();tx={}
    for b in sorted({p['name'].lower().split(' body')[0] for p in pr if ' body' in p['name'].lower()}):
        q=[p for p in pr if p['name'].lower().startswith(b.lower()+' body')];P=np.concatenate([p['P'] for p in q]);c=P.mean(0);r=np.abs(P-c).max()
        w=[p for p in pr if 'wheel' in p['name'].lower() and np.linalg.norm(p['P'].mean(0)-c)<r*1.05]
        im,lo,hi=raster(q+w,g,(.6,.35),texs=tx);S.paste(im,(i%4*420,i//4*300));i+=1;print(b,len(w),'wheels',sum(len(p['I'])//3 for p in q+w),'tris',lo.round(2),hi.round(2),[(p['name'],p['m'])for p in q])
    S.save('look/raw.png')
