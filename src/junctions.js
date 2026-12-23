import * as THREE from 'three';
import {mergeGeos} from './util.js';

export const edgeKey=(a,b)=>a+'>'+b;

// Two 14 second phases. Amber lasts two seconds, then both sides wait a second.
export function phase(time,offset,axis){
  const t=(time+offset+axis*14)%28;
  return t<11?'green':t<13?'amber':'red';
}

// Hold the all-red interval for pedestrians only when someone asks to cross.
export function advanceSignal(controller,dt){
  if(controller.remaining>0){
    controller.remaining=Math.max(0,controller.remaining-dt);
    if(controller.occupied&&controller.remaining<.5)controller.remaining=.5;
  }else{
    controller.time+=dt;
    // A long queue cannot claim the same all-red interval twice.
    const cycle=Math.floor(controller.time/14);
    if(controller.requested&&controller.time%14>=13.5&&controller.served!==cycle){
      controller.served=cycle;
      controller.remaining=12;
      controller.requested=false;
    }
  }
  controller.occupied=false;
}

export function junctions(roads){
  const nodes=new Map(), heads=[], crossings=[], stops=new Map(), cuts=new Map(), controllers=[];
  function node(p){
    if(!nodes.has(String(p)))nodes.set(String(p),{p,arms:[]});
    return nodes.get(String(p));
  }
  for(const r of roads){
    if(r.k<2||r.u||r.shut)continue;
    for(let i=1;i<r.p.length;i++){
      const a=node(r.p[i-1]), b=node(r.p[i]);
      const x=b.p[0]-a.p[0],z=b.p[1]-a.p[1],l=Math.hypot(x,z);
      if(!l)continue;
      a.arms.push({to:b,r,l,dx:x/l,dz:z/l,incoming:!r.o});
      b.arms.push({to:a,r,l,dx:-x/l,dz:-z/l,incoming:true});
    }
  }
  // Merge the closely spaced nodes of divided roads into one signal cycle.
  for(const root of nodes.values()){
    if(root.arms.length<3||root.group)continue;
    const group=new Set([root]);
    for(const n of group){
      n.group=group;
      for(const a of n.arms){
        if(a.l<21&&!a.to.group&&a.to.arms.length>=3)group.add(a.to);
      }
    }
  }
  function trace(n,arm){
    let distance=0;
    const edges=[];
    while(distance<40){
      edges.push({n,arm,distance});
      distance+=arm.l;
      const next=arm.to;
      if(next.arms.length!==2)break;
      const other=next.arms.find(a=>a.to!==n);
      if(!other||other.dx*arm.dx+other.dz*arm.dz<.87)break;
      arm=other;n=next;
    }
    return {edges,distance};
  }
  for(const root of nodes.values()){
    const group=root.group;
    if(!group||group.values().next().value!==root)continue;
    const arms=[];
    for(const n of group)for(const arm of n.arms){
      if(group.has(arm.to)){
        cuts.set(edgeKey(n.p,arm.to.p),{skip:true});
        continue;
      }
      const path=trace(n,arm);
      if(path.distance<15)continue;
      arms.push({n,arm,path});
    }
    if(arms.length<3)continue;
    arms.sort((a,b)=>b.arm.r.k-a.arm.r.k);
    const main=arms[0].arm;
    const axis=a=>Math.abs(a.dx*main.dx+a.dz*main.dz)<.70?1:0;
    const controlled=main.r.k>=3&&[0,1].every(k=>arms.some(({arm})=>arm.incoming&&axis(arm)===k));
    const offset=Math.abs(Math.floor(root.p[0]+root.p[1]))%28;
    const controller=controlled?{time:offset,remaining:0,requested:false,occupied:false}:null;
    if(controller)controllers.push(controller);
    for(const {n,arm,path} of arms){
      const {dx,dz,r}=arm;
      const setback=Math.max(...n.arms.map(a=>a.r.w))/2+1.6;
      const at=d=>[n.p[0]+dx*d,n.p[1]+dz*d];
      const stop=setback+4.5;
      const signal=controlled&&arm.incoming;
      const crossing={a:at(setback),b:at(setback+3.2),line:at(stop),dx,dz,w:r.w,oneWay:r.o,signal,controller};
      crossings.push(crossing);
      // A single approach may be split over several short map segments.
      for(const e of path.edges){
        const key=edgeKey(e.arm.to.p,e.n.p),trim=setback+1.6-e.distance;
        if(trim>=e.arm.l){cuts.set(key,{skip:true});continue;}
        cuts.set(key,{trim,crossing});
        break;
      }
      if(!signal)continue;
      const [x,z]=at(setback-.55);
      const head={x,z,dx,dz,w:r.w,axis:axis(arm),offset,controller,state:phase(0,offset,axis(arm))};
      heads.push(head);
      for(const e of path.edges){
        if(!e.arm.incoming)break;
        stops.set(edgeKey(e.arm.to.p,e.n.p),{head,back:stop-e.distance});
      }
    }
  }
  return {heads,crossings,stops,cuts,controllers};
}

export function signalLimit(c){
  const rule=c.e.stop;
  if(!rule||rule.head.state==='green')return Infinity;
  const gap=c.e.l-c.s-rule.back-c.L*.5;
  if(gap<-.1||rule.head.state==='amber'&&gap<c.v*c.v/10)return Infinity;
  return Math.min(Math.sqrt(9*Math.max(0,gap-.7)),Math.max(0,gap-.45)*1.7);
}

export function buildSignals(scene,heads,solids){
  const metal='#424c50', black='#121b22';
  const box=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const hardware=mergeGeos([
    [new THREE.CylinderGeometry(.067,.11,5.8,10).translate(0,2.9,0),metal],
    [box(.27,.8,.27,0,.4,0),'#f1b62e'],
    [box(3.48,.115,.13,-1.68,5.68,0),metal],
    [box(.7,1.65,.22,-3.1,5,0),'#e8b044'],
    [box(.63,1.58,.28,-3.1,5,.04),black],
    ...[4.52,5,5.48].map(y=>[box(.46,.05,.35,-3.1,y+.215,.26),black])
  ]);
  const frames=new THREE.InstancedMesh(hardware,new THREE.MeshStandardMaterial({vertexColors:true}),heads.length);
  const bulbs=new THREE.InstancedMesh(new THREE.CircleGeometry(.18,20),new THREE.MeshBasicMaterial(),heads.length*3);
  const m=new THREE.Matrix4(),col=new THREE.Color();
  for(const h of heads){
    const side=h.w/2+.52;
    const x=h.x+h.dz*side,z=h.z-h.dx*side;
    h.matrix=new THREE.Matrix4().makeRotationY(Math.atan2(h.dx,h.dz)).setPosition(x,0,z);
    solids.post(x,z,.12);
    h.lx=x-h.dz*3.1+h.dx*.2;h.lz=z+h.dx*3.1+h.dz*.2;
  }
  for(const mesh of [frames,bulbs]){mesh.frustumCulled=false;mesh.count=0;scene.add(mesh);}
  bulbs.setColorAt(0,col);
  const colors={red:[5,.035,.01],amber:[5,2,0],green:[.01,3.8,.75]};
  const names=Object.keys(colors);
  const controllers=new Set(heads.map(h=>h.controller));
  return (dt,x,z)=>{
    for(const controller of controllers)advanceSignal(controller,dt);
    let count=0;
    for(const h of heads){
      h.state=phase(h.controller.time,0,h.axis);
      if((x-h.x)**2+(z-h.z)**2>220**2)continue;
      frames.setMatrixAt(count,h.matrix);
      for(let i=0;i<3;i++){
        const name=names[i];
        m.makeTranslation(-3.1,5.48-.48*i,.19).premultiply(h.matrix);
        bulbs.setMatrixAt(count*3+i,m);
        bulbs.setColorAt(count*3+i,col.setRGB(...colors[name]).multiplyScalar(name===h.state?1:.008));
      }
      count++;
    }
    frames.count=count; bulbs.count=count*3;
    frames.instanceMatrix.needsUpdate=bulbs.instanceMatrix.needsUpdate=bulbs.instanceColor.needsUpdate=true;
  };
}
