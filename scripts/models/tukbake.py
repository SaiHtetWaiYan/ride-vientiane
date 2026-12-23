def tuktuk(g):
    """Thai-style tuk-tuk -> Vientiane jumbo: longer back with a side bench, boarding on the right, Lao signs, plain chrome rails."""
    import re
    from PIL import ImageDraw,ImageFont
    pr=g.prims();P=np.concatenate([p['P'] for p in pr]);s=3.05/np.ptp(P[:,0]);y0=P[:,1].min();xc=(P[:,0].max()+P[:,0].min())/2;ADD=.75
    drop=re.compile(r'typeMesh|Flazhok|Verevka|^pCube25_|Steklo|^polySurface36_|^pCylinder6[38]_Rez|^polySurface11[136]_|^polySurface10[58]_|^pCube2[013]_|Gvozdi|^pCube4[68]_|^pCylinder13[12]_|^pCube49|^pCube50|^polySurface5[12]_|^pCube5[356]_|^Rectangle00|^Circle010|^Line020');nm=[m['name'] for m in g.j['materials']]
    #         paint, darker paint, yellow, white trim, floor, chrome, seat, seat stripe, rubber, dark grey, lamp, red lamp, amber lamp
    SW[6:]=[(.8,.8,.8,1),(.52,.52,.52,1),(.86,.66,.12,0),(.88,.87,.82,0),(.13,.13,.135,0),(.75,.76,.77,2),(.80,.75,.62,0),(.50,.10,.09,0),(.035,.035,.038,0),(.2,.2,.21,0),(.95,.92,.8,0),(.55,.06,.05,0),(.85,.4,.06,0)]
    k0=dict(paint=6,dark=7,yellow=8,trim=9,floor=10,chrome=11,seat=12,stripe=13,rubber=14,grey=15,lamp=16,red=17,amber=18)
    M=dict(Tent='paint',Blue='paint',Blue_light='paint',Blue_darker='dark',Pink='trim',Pink_truby='chrome',Pink_dark='floor',Yellow='yellow',Yellow_light='yellow',Yellow_2='yellow',Chrome='chrome',Chrome_2='chrome',Gvozdi='chrome',Zerkalo='chrome',Pedal='grey',Divan_1='seat',Divan_3='seat',Divan_2='stripe',Divan_4='stripe',Fary_yellow='lamp',Knopka_3='red',Knopka_4='amber',Rezina='rubber',Shina='rubber',Black='rubber')
    st=lambda z:np.where(z<-.5,z-ADD,np.where(z<-.18,-.18+(z+.18)*(.32+ADD)/.32,z))
    out=[]
    for p in pr:
        if drop.search(p['name']) or nm[p['m']] in('Steklo',):continue
        q=p['P'];z=st(-(q[:,0]-xc)*s);x=-q[:,2]*s # x negated: mirrored, so passengers board on the right
        # source forward is -x: game right-handed x would be +z of the source; negating swaps the winding
        out.append(dict(name=p['name'],P=np.c_[x,(q[:,1]-y0)*s,z],N=np.c_[-p['N'][:,2],p['N'][:,1],-p['N'][:,0]],UV=p['UV'],I=p['I'].reshape(-1,3)[:,::-1].ravel(),m=0,k=k0[M.get(nm[p['m']],'grey')]))
    def box(c,sz,k):
        c,sz=np.array(c,float),np.array(sz,float)/2;V,N,I=[],[],[]
        for a in range(3):
            for d in(-1,1):
                u,w=(a+1)%3,(a+2)%3;o=len(V)
                for i,j in((-1,-1),(1,-1),(1,1),(-1,1)):
                    v=c.copy();v[a]+=d*sz[a];v[u]+=i*sz[u];v[w]+=j*sz[w];n=np.zeros(3);n[a]=d;V.append(v);N.append(n)
                I+=[o,o+1,o+2,o,o+2,o+3] if d>0 else [o,o+2,o+1,o,o+3,o+2]
        out.append(dict(name='own',P=np.array(V),N=np.array(N),UV=np.zeros((len(V),2)),I=np.array(I),m=0,k=k0[k]))
    r=.022;zb=-1.415-ADD
    def rail(a,b,n):
        a,b=np.array(a,float),np.array(b,float)
        for y in(1.19,1.03):box([(a[0]+b[0])/2,y,(a[1]+b[1])/2],[abs(a[0]-b[0])+r,r,abs(a[1]-b[1])+r],'chrome')
        for i in range(n+1):
            q=a+(b-a)*i/n;box([q[0],1.06,q[1]],[r*.8,.27,r*.8],'chrome')
    rail((-.56,zb),(.56,zb),9);rail((-.56,-.115),(.56,-.115),9)
    full,half=(.575,-.585);rail((full,-.13),(full,-1.33-ADD),14);rail((half,-.67-ADD),(half,-1.33-ADD),5)
    box([.40,.87,-.72],[.32,.13,1.12],'seat');box([.40,.94,-.72],[.32,.03,1.12],'stripe');box([.545,1.2,-.72],[.05,.34,1.12],'seat');box([.54,1.38,-.72],[.07,.05,1.12],'stripe')
    im=Image.new('RGB',(256,256),(236,188,40));d=ImageDraw.Draw(im)
    for i,tx in enumerate(['ວຽງຈັນ','ສະບາຍດີ']):
        im.paste([(236,188,40),(238,236,228)][i],(0,i*128,256,i*128+128));z=20
        while True:
            f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Lao Sangam MN.ttf',z+1);b=d.textbbox((0,0),tx,font=f)
            if b[2]-b[0]>226 or b[3]-b[1]>100:break
            z+=1
        d.text(((256-b[2]-b[0])/2,i*128+(128-b[1]-b[3])/2),tx,font=f,fill=(120,16,20),stroke_width=1,stroke_fill=(120,16,20))
    im.save('look/sign.png')
    def sign(x,ya,za,yb,zb_,v,f): # f=1 faces forward: text reads from the viewer's left, which is +x... seen from ahead
        X=np.array([[ x*f*-1,ya,za],[x*f,ya,za],[x*f,yb,zb_],[-x*f,yb,zb_]]);U=np.array([[0,v+.5],[1,v+.5],[1,v],[0,v]])*.98+.01
        n=np.cross(X[1]-X[0],X[2]-X[0]);n/=np.linalg.norm(n);out.append(dict(name='sign',P=X,N=np.tile(n,(4,1)),UV=U,I=np.array([0,1,2,0,2,3]),m=1,k=-1))
    sign(.2,1.13,1.142,1.28,1.098,0,1);sign(.235,.765,-1.432-ADD,.905,-1.432-ADD,.5,-1)
    class T:pass
    t=T();t.j={'materials':[{'name':'plain'},{'name':'sign','pbrMetallicRoughness':{'baseColorTexture':{'index':0}}}]};t.img=lambda i:im
    return bake('tuktuk',t,out,[0,0,1],0,3.8,None,(),.024,tex=256,fixup=lambda p,c,n:None if p['k']<0 else np.full(len(c),p['k']))
