import json,struct,io,numpy as np
from PIL import Image
CT={5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32};N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
class G:
    def __init__(s,f):
        b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];s.j=json.loads(b[20:20+n]);s.b=b[28+n:]
    def acc(s,i):
        a=s.j['accessors'][i];v=s.j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);k=N[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride',0) or t.itemsize*k
        r=np.frombuffer(s.b,np.uint8,count=st*(a['count']-1)+t.itemsize*k,offset=o);ix=(np.arange(a['count'])[:,None]*st+np.arange(t.itemsize*k)).ravel();return r[ix].view(t).reshape(-1,k)
    def img(s,tex):
        im=s.j['images'][s.j['textures'][tex]['source']];v=s.j['bufferViews'][im['bufferView']];return Image.open(io.BytesIO(s.b[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
    def prims(s):
        out=[]
        def mat(n):
            if 'matrix' in n:return np.array(n['matrix'],float).reshape(4,4).T
            m=np.eye(4);x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]);m[:3,:3]=R*np.array(n.get('scale',[1,1,1]));m[:3,3]=n.get('translation',[0,0,0]);return m
        def walk(i,M):
            n=s.j['nodes'][i];M=M@mat(n)
            if 'mesh' in n:
                for p in s.j['meshes'][n['mesh']]['primitives']:
                    if p.get('mode',4)!=4: continue
                    a=p['attributes'];P=s.acc(a['POSITION'])@M[:3,:3].T+M[:3,3];Nn=s.acc(a['NORMAL'])@np.linalg.inv(M[:3,:3]) if 'NORMAL' in a else np.zeros_like(P);Nn=Nn/np.maximum(np.linalg.norm(Nn,axis=1,keepdims=True),1e-9)
                    I=s.acc(p['indices']).ravel().astype(int) if 'indices' in p else np.arange(len(P))
                    if np.linalg.det(M[:3,:3])<0: I=I.reshape(-1,3)[:,::-1].ravel()
                    out.append(dict(name=n.get('name'),P=P,N=Nn,UV=s.acc(a['TEXCOORD_0']) if 'TEXCOORD_0' in a else np.zeros((len(P),2)),I=I,m=p.get('material',0)))
            for c in n.get('children',[]):walk(c,M)
        for r in s.j['scenes'][0]['nodes']:walk(r,np.eye(4))
        return out
