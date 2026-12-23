import * as THREE from 'three';
import {phone} from './device.js';
import {rng} from './util.js';

export const wind = {value:new THREE.Vector2()}, wet = {value:0}, night = {value:0};

// The top edge is attached to a horizontal bracket. The lower hem is free.
export function flagMaterial() {
  const canvas=document.createElement('canvas');
  canvas.width=384; canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#d81038'; ctx.fillRect(0,0,384,256);
  ctx.fillStyle='#143989'; ctx.fillRect(0,64,384,128);
  ctx.fillStyle='white'; ctx.beginPath(); ctx.arc(192,128,51.2,0,Math.PI*2); ctx.fill();
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  const material=new THREE.MeshStandardMaterial({map,side:THREE.DoubleSide,roughness:.94});
  material.onBeforeCompile=s=>{
    s.uniforms.uWind=wind;
    s.vertexShader='uniform vec2 uWind;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      float hem=1.-uv.y;
      float phase=uv.x*7.+hem*3.-uWind.x*4.+instanceMatrix[3].x*.13;
      float gust=uWind.y*(.20+.13*sin(phase)+.045*sin(phase*2.4));
      float side=dot(instanceMatrix[0].xz,vec2(.94,.34));
      objectNormal.z+=hem*side*uWind.y*(.47*cos(phase)+.35*cos(phase*2.4));
      objectNormal.y-=side*gust;
    `).replace('#include <begin_vertex>',`
      #include <begin_vertex>
      transformed.x+=side*hem*gust;
      transformed.y+=hem*(gust*gust*.5+.03*sin(phase));
    `);
  };
  return material;
}

export function makeWeather(scene,trees) {
  const random=rng(541), n=phone?65:155, drops=phone?850:2200;
  const leaf=new THREE.SphereGeometry(1,6,4).scale(.085,.008,.038);
  const leaves=new THREE.InstancedMesh(leaf,new THREE.MeshStandardMaterial({roughness:.9}),n);
  const states=Array.from({length:n},(_,i)=>{
    leaves.setColorAt(i,new THREE.Color(['#c88124','#cad453','#a6ab31','#edbd61'][i%4]));
    return {life:-1,phase:random()*6.28};
  });
  const coords=new THREE.BufferAttribute(new Float32Array(drops*6),3);
  const rain=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',coords),
    new THREE.LineBasicMaterial({color:0xb2cce4,transparent:true,opacity:.33,depthWrite:false}));
  const seeds=Array.from({length:drops},()=>[random()*31,random()*15,random()*31,12+random()*6]);
  leaves.frustumCulled=rain.frustumCulled=false;
  scene.add(leaves,rain);
  const obj=new THREE.Object3D();
  let sources=[],ox=Infinity,oz=Infinity;
  const wrap=(v,w)=>v-w*Math.floor(v/w);
  return (camera,t,dt,weather)=>{
    const {x,y,z}=camera.position;
    const strength=weather==='Breeze'?.7:weather==='Wind'?1.85:1.4;
    const gust=strength*(.93+.23*Math.sin(t*1.6)+.13*Math.sin(t*3.7));
    wind.value.x+=dt*(.65+gust*.5);
    wind.value.y=gust;
    rain.visible=weather==='Rain';
    if(rain.visible){
      for(let i=0;i<drops;i++){
        const [a,b,c,speed]=seeds[i];
        const px=x+wrap(a+t*3-x,31)-15.5, py=y+wrap(b-t*speed-y,15)-5, pz=z+wrap(c+t-z,31)-15.5;
        coords.setXYZ(i*2,px,py,pz);
        coords.setXYZ(i*2+1,px-.061,py+.02*speed,pz-.02);
      }
      coords.needsUpdate=true;
    }
    leaves.visible=y<14;
    if(!leaves.visible)return;
    if(Math.hypot(x-ox,z-oz)>9){
      sources=trees.list.filter(([a,b,k])=>k!==2&&k!==4&&(a-x)**2+(b-z)**2<32**2);
      ox=x; oz=z;
    }
    for(let i=0;i<n;i++){
      const q=states[i];
      if(q.life<=0 || Math.hypot(q.x-x,q.z-z)>46){
        if(!sources.length){leaves.setMatrixAt(i,obj.matrix.makeScale(0,0,0));continue;}
        const [a,b,k,size]=sources[Math.floor(random()*sources.length)];
        const height=(k===3?3:6)*size;
        q.x=a+random()*5-2.5; q.z=b+random()*5-2.5;
        q.y=q.life===-1?random()*height:height;
        q.life=8+random()*4;
      }
      q.life-=dt;
      const angle=q.phase+t*3;
      if(q.y>.035){
        q.x+=dt*(gust*1.45+Math.sin(angle));
        q.z+=dt*(gust*.53+Math.cos(angle*.7));
        q.y=Math.max(.035,q.y-dt*(.96+.36*Math.sin(angle)));
      }
      const tilt=Math.min(1,(q.y-.035)*4);
      obj.position.set(q.x,q.y,q.z);
      obj.rotation.set(Math.sin(angle)*tilt,angle*.58,tilt*Math.sin(angle*1.47));
      obj.scale.setScalar(Math.max(0,Math.min(1,q.life,Math.hypot(q.x-x,q.z-z)*.78)));
      obj.updateMatrix(); leaves.setMatrixAt(i,obj.matrix);
    }
    leaves.instanceMatrix.needsUpdate=true;
  };
}
