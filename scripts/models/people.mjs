import fs from 'fs'; import * as THREE from 'three'; import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js';
globalThis.document={createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(v){}})}; globalThis.window=globalThis; globalThis.self=globalThis;
const [,,M,OUT]=process.argv; const load=f=>{const b=fs.readFileSync(f);return new FBXLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')};
const V=(x,y,z)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion();
const KEEP=['Pelvis','Spine','Spine1','Spine2','Neck','Head',...['L','R'].flatMap(s=>['Clavicle','UpperArm','Forearm','Hand','Thigh','Calf','Foot','Toe0'].map(b=>s+'_'+b))].map(b=>'Bip01_'+b);
const C=new THREE.Matrix4().makeScale(.01,.01,.01), Ci=C.clone().invert(); // cm -> m; already y-up facing +z
const clips={}; for(const f of fs.readdirSync(M+'/anim')){const o=load(M+'/anim/'+f);const c=o.animations[0];const k=f[0]+'_'+f.match(/walk|idle|wave|sit/)[0];clips[k]={dur:c.duration,t:Object.fromEntries(c.tracks.map(t=>[t.name,t]))};}
const interp={}; const samp=(tr,t)=>{const i=(interp[tr.uuid||tr.name+tr.times.length+tr.values[5]]??=null)||tr.createInterpolant();return i.evaluate(t)};
const RIDE=JSON.parse(fs.readFileSync(new URL('./ride.json',import.meta.url)));
const man={bones:KEEP.length,clips:{},people:{}};
const plan=[['walk',30],['idle',24],['wave',40],['sit',32],['cycle',20],['scoot',1],['drive',1]]; {let o=0;for(const [k,n] of plan){man.clips[k]=[o,n];o+=n} man.frames=o;}
const jobs=fs.readdirSync(M+'/people').filter(a=>/^[FM]/.test(a)).map(a=>[a,a,null]); jobs.push(['Female_Adult_02','sinh2','sinh'],['Female_Adult_05','sinh5','sinh'],['Male_Adult_08','monk','monk']);
for(const [a,out,extra] of jobs){
  const g0=a[0].toLowerCase(), o=load(`${M}/people/${a}/${a}.fbx`); let mesh; o.traverse(c=>{if(c.isSkinnedMesh)mesh=c}); o.updateMatrixWorld(true);
  const root=mesh.skeleton.bones.find(b=>b.name==='Bip01')||o.getObjectByName('Bip01'), bones=mesh.skeleton.bones, by=Object.fromEntries(bones.map(b=>[b.name,b])), inv=Object.fromEntries(bones.map((b,i)=>[b.name,mesh.skeleton.boneInverses[i]]));
  const B=KEEP.map(n=>by[n]), red=bones.map(b=>{let q=b;while(q&&!KEEP.includes(q.name))q=q.parent;return q&&KEEP.includes(q.name)?KEEP.indexOf(q.name):0});
  const rest=new Map(); o.traverse(c=>{if(c.isBone)rest.set(c,[c.position.clone(),c.quaternion.clone()])}); const reset=()=>rest.forEach(([p,q],b)=>{b.position.copy(p);b.quaternion.copy(q)});
  const wp=b=>new THREE.Vector3().setFromMatrixPosition(b.matrixWorld).applyMatrix4(C), wq=b=>b.getWorldQuaternion(Q());
  const pelvisH=wp(by.Bip01_Pelvis).y;
  const apply=(k,t)=>{const c=clips[g0+'_'+k];reset();for(const b of rest.keys()){const tr=c.t[b.name+'.quaternion'];if(tr){const v=samp(tr,t);b.quaternion.set(v[0],v[1],v[2],v[3])}}const p=c.t['Bip01.position'],v=samp(p,t),f=samp(p,0).slice(),l=samp(p,c.dur).slice(),k2=t/c.dur;const v2=samp(p,t); const base=k==='walk'?[f[0]+(l[0]-f[0])*k2,f[2]+(l[2]-f[2])*k2]:[f[0],f[2]];root.position.set(v2[0]-base[0],v2[1],v2[2]-base[1]);root.scale.set(1,1,1);o.updateMatrixWorld(true)};
  const spin=(b,q)=>{const pw=b.parent.getWorldQuaternion(Q()),w=wq(b);b.quaternion.copy(pw.invert().multiply(q).multiply(w));b.updateMatrixWorld(true)};
  const CQ=new THREE.Quaternion().identity(), src=v=>v.clone().applyQuaternion(CQ.clone().invert()); // final-space direction -> source space
  const aim=(b,child,to)=>{const d0=src(wp(child).sub(wp(b)).normalize()),d1=src(to.clone().sub(wp(b)).normalize());spin(b,Q().setFromUnitVectors(d0,d1))};
  const ik=(A,B2,E,T,pole)=>{const a0=wp(A),l1=a0.distanceTo(wp(B2)),l2=wp(B2).distanceTo(wp(E));let d=T.clone().sub(a0),L=Math.min(d.length(),(l1+l2)*.995);d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();const K=a0.clone().addScaledVector(d,x).addScaledVector(p,h);aim(A,B2,K);aim(B2,E,a0.clone().addScaledVector(d,L))};
  const ride=(R,ph)=>{apply('idle',0);const hipDrop=V(0,R.seat[1]+.09,R.seat[2]).sub(wp(by.Bip01_Pelvis));root.position.add(src(hipDrop).multiplyScalar(100));o.updateMatrixWorld(true);
    const footQ={};for(const s of 'LR')footQ[s]=wq(by[`Bip01_${s}_Foot`]);
    const lean=Q().setFromAxisAngle(src(V(1,0,0)),R.lean);spin(by.Bip01_Spine,lean);spin(by.Bip01_Neck,Q().setFromAxisAngle(src(V(1,0,0)),-R.lean*.8));
    for(const s of 'LR'){const sg=Math.sign(wp(by[`Bip01_${s}_Thigh`]).x),f=(ph||0)+(sg>0?0:Math.PI);const T=R.crank?V(sg*.12,R.crank[1]+Math.sin(f)*R.r+.1,R.crank[2]+Math.cos(f)*R.r-.1):V(sg*R.foot[0],R.foot[1]+.09,R.foot[2]-.08);
      ik(by[`Bip01_${s}_Thigh`],by[`Bip01_${s}_Calf`],by[`Bip01_${s}_Foot`],T,V(sg*.18,.35,1));const ft=by[`Bip01_${s}_Foot`];spin(ft,footQ[s].clone().multiply(wq(ft).invert()));
      const hand=by[`Bip01_${s}_Hand`];ik(by[`Bip01_${s}_UpperArm`],by[`Bip01_${s}_Forearm`],hand,V(sg*R.grip[0],R.grip[1]+.03,R.grip[2]-.07),V(sg*.7,-1,-.35));const tip=by[`Bip01_${s}_Finger2`];if(tip)aim(hand,tip,wp(hand).add(V(sg*.02,-.25,.9)));}};
  // geometry
  const ge=mesh.geometry,P=ge.attributes.position,N=ge.attributes.normal,UV=ge.attributes.uv,SI=ge.attributes.skinIndex,SW=ge.attributes.skinWeight,mats=[].concat(mesh.material),reg=new Uint8Array(P.count);
  for(const gr of ge.groups){const n=mats[gr.materialIndex].name.toLowerCase();for(let i=gr.start;i<gr.start+gr.count;i++)reg[i]=n.includes('opac')?2:n.includes('head')?1:0}
  const verts=[];const bind=mesh.bindMatrix,nm=new THREE.Matrix3().getNormalMatrix(bind);
  let uvout=0;
  for(let i=0;i<P.count;i++){const p=V().fromBufferAttribute(P,i).applyMatrix4(bind).applyMatrix4(C),n=V().fromBufferAttribute(N,i).applyMatrix3(nm).normalize().applyQuaternion(CQ);let u=UV.getX(i),v=1-UV.getY(i);if(u<-.01||u>1.01||v<-.01||v>1.01)uvout++;u=u-Math.floor(Math.min(u,.99999));v=v-Math.floor(Math.min(v,.99999));const r=reg[i];
    const U=r===0?[u*1024/1536,v]:[(1024+u*512)/1536,(r===2?.5:0)+v*.5];const w=new Map();for(let k=0;k<4;k++){const x=SW.getComponent(i,k);if(x>0){const j=red[SI.getComponent(i,k)];w.set(j,(w.get(j)||0)+x)}}
    verts.push({p:[p.x,p.y,p.z],n:[n.x,n.y,n.z],uv:U,w:[...w].sort((a,b)=>b[1]-a[1]).slice(0,4),r})}
  // clothing made for Laos: sinh skirt / monk robe, lofted around the body and skinned to pelvis and legs
  if(extra){const K=n=>KEEP.indexOf('Bip01_'+n),lx=Math.sign(wp(by.Bip01_L_Thigh).x),hip=wp(by.Bip01_Pelvis).y,kn=wp(by.Bip01_L_Calf).y,an=wp(by.Bip01_L_Foot).y;
    const body=verts.filter(v=>v.r===0&&Math.abs(v.w[0][0]-K('L_UpperArm'))>3&&![...'LR'].some(s=>['UpperArm','Forearm','Hand','Clavicle'].some(b=>K(s+'_'+b)===v.w[0][0])));
    const ring=(y,h,min)=>{let sx=min,zf=min*.8,zb=-min*.8;for(const v of body)if(Math.abs(v.p[1]-y)<h){sx=Math.max(sx,Math.abs(v.p[0]));zf=Math.max(zf,v.p[2]);zb=Math.min(zb,v.p[2])}return[sx,zf,zb]};
    const monk=extra==='monk',top=monk?wp(by.Bip01_Neck).y-.055:hip+.075,bot=monk?an+.13:an+.14,rows=monk?26:18,seg=36,G=[];
    let run=null;for(let r=0;r<=rows;r++){const t=r/rows,y=top+(bot-top)*t;let [sx,zf,zb]=ring(y,.035,.09);const e=monk?.028:.014;sx+=e;zf+=e;zb-=e;if(y<hip-.04){run=run?[Math.max(sx,run[0]*(monk?.996:.988)),Math.max(zf,run[1]*.985),Math.min(zb,run[2]*.985)]:[sx,zf,zb];[sx,zf,zb]=run}if(monk&&t<.12){const k=t/.12;sx=sx*(.55+.45*k);}G.push([y,sx,zf,zb])}
    const at=(r,s)=>{const [y,sx,zf,zb]=G[r],a=s/seg*Math.PI*2,cz=(zf+zb)/2,rz=(zf-zb)/2,c=Math.cos(a),sn=Math.sin(a),pw=.86,fold=monk?1+.03*Math.sin(a*9+y*7)*Math.min(1,r/6):1+(r/rows)*.012*Math.sin(a*7);return V(Math.sign(sn)*Math.abs(sn)**pw*sx*fold,y,cz+Math.sign(c)*Math.abs(c)**pw*rz*fold)};
    const wt=p=>{const w=[];if(p.y>hip-.02){const S=[['Pelvis',hip],['Spine',wp(by.Bip01_Spine).y+.03],['Spine1',wp(by.Bip01_Spine1).y+.03],['Spine2',wp(by.Bip01_Spine2).y+.05]];let i=0;while(i<3&&p.y>S[i+1][1])i++;if(i===3)return[[K('Spine2'),1]];const f=THREE.MathUtils.clamp((p.y-S[i][1])/(S[i+1][1]-S[i][1]),0,1);return[[K(S[i][0]),1-f],[K(S[i+1][0]),f]]}
      const d=THREE.MathUtils.clamp((hip-.02-p.y)/.16,0,1),L=THREE.MathUtils.smoothstep(p.x*lx,-.085,.085),c=THREE.MathUtils.clamp((kn+.06-p.y)/.14,0,1)*.8;w.push([K('Pelvis'),1-d],[K('L_Thigh'),d*L*(1-c)],[K('R_Thigh'),d*(1-L)*(1-c)],[K('L_Calf'),d*L*c],[K('R_Calf'),d*(1-L)*c]);return w.sort((a,b)=>b[1]-a[1]).slice(0,4)};
    // hide trousers/skirt beneath and anything of the shirt that pokes through
    const mk=(r,s)=>{const p=at(r,s),pu=at(r,s+1).sub(at(r,s-1)),pv=at(Math.min(rows,r+1),s).sub(at(Math.max(0,r-1),s)),n=pv.cross(pu).normalize();return{p:p.toArray(),n:n.toArray(),uv:[s/seg,r/rows],w:wt(p),r:3}};
    for(let r=0;r<rows;r++)for(let s=0;s<seg;s++){const q=[mk(r,s),mk(r+1,s),mk(r+1,s+1),mk(r,s+1)];verts.push(q[0],q[1],q[2],q[0],q[2],q[3])}
    const lo=monk?bot+.02:bot+.03,hi=monk?top-.03:top-.03;for(let i=0;i<verts.length;i+=3){const t=verts.slice(i,i+3);if(t[0].r===0&&t.every(v=>v.p[1]>lo&&v.p[1]<hi&&body.includes(v)===true)&&t.every(v=>/Pelvis|Thigh|Calf|Spine/.test(KEEP[v.w[0][0]])))t[0].cut=true}
    for(let i=verts.length-3;i>=0;i-=3)if(verts[i].cut)verts.splice(i,3);
    for(const v of verts)if(v.r===0&&v.p[1]<bot+.06&&v.p[1]>(monk?.075:.085)&&/Calf|Foot/.test(KEEP[v.w[0][0]]))v.r=4; // bare ankles
    if(monk){for(let i=verts.length-3;i>=0;i-=3)if(verts[i].r===2)verts.splice(i,3);const bg=new THREE.SphereGeometry(.125,16,10).scale(1,.85,1).translate(lx*.27,hip+.02,.06).toNonIndexed(),bp=bg.attributes.position,bn=bg.attributes.normal;for(let i=0;i<bp.count;i++)verts.push({p:[bp.getX(i),bp.getY(i),bp.getZ(i)],n:[bn.getX(i),bn.getY(i),bn.getZ(i)],uv:[0,0],w:[[K('Pelvis'),1]],r:5})}
  }
  // index
  const map=new Map(),idx=[],u=[];for(const v of verts){const k=v.p.map(x=>Math.round(x*5000))+'|'+v.n.map(x=>Math.round(x*20))+'|'+v.uv.map(x=>Math.round(x*4096))+'|'+v.r;let i=map.get(k);if(i===undefined){i=u.length;map.set(k,i);u.push(v)}idx.push(i)}
  const n=u.length,S=2.2,buf=Buffer.alloc(n*(8+4+4+4+4)+idx.length*2);let O=0;for(const v of u){for(const x of v.p){buf.writeInt16LE(Math.round(THREE.MathUtils.clamp(x/S,-1,1)*32767),O);O+=2}buf.writeInt16LE(v.r,O);O+=2}
  for(const v of u){for(const x of v.n){buf.writeInt8(Math.round(x*127),O++)}O++} for(const v of u){for(const x of v.uv){buf.writeUInt16LE(Math.round(THREE.MathUtils.clamp(x,0,1)*65535),O);O+=2}}
  for(const v of u)for(let k=0;k<4;k++)buf.writeUInt8(v.w[k]?.[0]??0,O++); for(const v of u){const s=v.w.reduce((a,b)=>a+b[1],0);let left=255;const W=v.w.map(x=>Math.round(x[1]/s*255));W[0]+=255-W.reduce((a,b)=>a+b,0);for(let k=0;k<4;k++)buf.writeUInt8(W[k]??0,O++)} for(const i of idx){buf.writeUInt16LE(i,O);O+=2}
  // poses
  const F=new Uint16Array(man.frames*KEEP.length*12);let fo=0;const chk={};const m4=new THREE.Matrix4();
  for(const [k,cnt] of plan)for(let f=0;f<cnt;f++){const c=clips[g0+'_'+k];if(c){const pp=k==='sit'?(f<cnt/2?f/(cnt/2):2-f/(cnt/2))*Math.min(4,c.dur*.45):k==='wave'?c.dur*.12+f/(cnt-1)*c.dur*.7:f/cnt*c.dur;apply(k,pp)}else ride(RIDE[k],f/cnt*Math.PI*2);
    let mn=9;const ms=B.map(b=>m4.clone().multiplyMatrices(C,b.matrixWorld).multiply(inv[b.name]).multiply(Ci));
    for(let i=0;i<u.length;i+=7){const v=u[i];if(v.r!==0)continue;const p=V(...v.p),q=V(0,0,0);for(const [j,w] of v.w)q.addScaledVector(p.clone().applyMatrix4(ms[j]),w);mn=Math.min(mn,q.y)}
    (chk[k]??=[]).push(mn); const lift=c&&k!=='sit'?-mn+.002:0; for(const m of ms){const e=m.elements;e[13]+=lift;for(const r of [0,1,2])for(const j of [0,4,8,12])F[fo++]=THREE.DataUtils.toHalfFloat(e[r+j])}
    if(k==='sit'&&f===0){chk.sitPelvis=wp(by.Bip01_Pelvis).toArray().map(x=>+x.toFixed(2))}}
  fs.writeFileSync(`${OUT}/${out}.bin`,Buffer.concat([buf,Buffer.from(F.buffer)]));
  man.people[out]={tex:a,v:n,i:idx.length,h:+Math.max(...u.map(v=>v.p[1])).toFixed(3)};
  // stride length, to match walking speed
  {const p=clips[g0+'_walk'].t['Bip01.position'].values;man.people[out].stride=+((p[p.length-1]-p[2])/100).toFixed(2)}
  console.log(out,idx.length/3,'tris uvout',uvout,JSON.stringify(man.people[out]),Object.entries(chk).map(([k,v])=>k+':'+(k==='sitPelvis'?v:Math.min(...v).toFixed(2)+'..'+Math.max(...v).toFixed(2))).join(' '));
}
fs.writeFileSync(OUT+'/people.json',JSON.stringify(man));
