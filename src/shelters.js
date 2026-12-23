import * as THREE from 'three';
import {mergeGeos,nearOnly} from './util.js';

// Small roofed waiting areas on the outer pavement of broad avenues.
export function buildShelters(scene,city,solids,near,blocked){
  const sites=[];
  for(const r of city.roads){
    if(r.k<4||r.u||r.shut)continue;
    for(let i=1;i<r.p.length;i++){
      const [x,z]=r.p[i-1],vx=r.p[i][0]-x,vz=r.p[i][1]-z,l=Math.hypot(vx,vz);
      if(l<32)continue;
      for(let d=18;d<l-12;d+=65)for(const side of [1,-1]){
        const dx=side*vx/l,dz=side*vz/l;
        const cx=x+vx*d/l-dz*(r.w/2+3.45),cz=z+vz*d/l+dx*(r.w/2+3.45);
        const at=(u,v)=>({x:cx+dx*u-dz*v,z:cz+dz*u+dx*v});
        if(sites.some(([a,b])=>Math.hypot(a-cx,b-cz)<65))continue;
        let free=true;
        for(const u of [-2,0,2])for(const v of [-1,0,1]){
          const p=at(u,v);
          if(blocked(p.x,p.z,.75)||near(p.x,p.z,q=>q.k>=2)?.d<1.4||solids.push(p,.83))free=false;
        }
        if(!free)continue;
        sites.push([cx,cz,new THREE.Matrix4().makeRotationY(Math.atan2(-dz,dx)).setPosition(cx,0,cz)]);
        const a=at(-2,.88),b=at(2,.88);
        solids.wall([a.x,a.z],[b.x,b.z]);
        for(const u of [-1.35,0,1.35])city.shelters.push(at(u,-.1));
      }
    }
  }
  const box=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const frame=mergeGeos([
    [box(4.7,.17,2.6,0,2.65,0),'#166254'],
    [box(4.65,.09,.09,0,2.55,-1.25),'#eab957'],
    [box(4.1,.3,.08,0,2.35,.88),'#165248'],
    [box(4,.45,.08,0,.5,.88),'#245a50'],
    ...[-2,0,2].map(x=>[box(.11,2.6,.11,x,1.3,.88),'#334e4e']),
    ...[1,1.23,1.46].map(y=>[box(4,.095,.07,0,y,.88),'#98714a'])
  ]);
  const mesh=new THREE.InstancedMesh(frame,new THREE.MeshStandardMaterial({vertexColors:true}),sites.length);
  mesh.castShadow=mesh.receiveShadow=true;
  scene.add(mesh);
  return nearOnly(mesh,sites,280);
}
