import {reflections,tireSpray} from './rain.js';
import * as THREE from 'three';
import {night,wet} from './weather.js';

// Two batches for the whole street, independent of the number of cars.
function batch(scene, billboard) {
  const mat=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{wet},
    vertexShader:`
      varying vec2 p; varying vec3 tint;
      void main(){
        p=uv*2.-1.;
        vec4 pos=modelViewMatrix*instanceMatrix*vec4(position,1.);
        ${billboard?`
          pos=modelViewMatrix*instanceMatrix[3];
          pos.xy+=position.xy*length(instanceMatrix[0].xyz);
        `:''}
        tint=instanceColor*(1.-smoothstep(95.,250.,-pos.z));
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader:`
      varying vec2 p; varying vec3 tint; uniform float wet;
      void main(){
        float r=dot(p,p);
        ${billboard?`
          float a=5.*exp(-r*210.)+.52*exp(-r*19.)+.085*exp(-r*4.);
        `:`
          float a=pow(max(0.,1.-r),3.)*(1.+wet*.28);
        `}
        gl_FragColor=vec4(tint*a,1.);
      }`
  });
  const mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(),mat,1024);
  // Allocate instanceColor before the renderer precompiles this material.
  mesh.setColorAt(0,new THREE.Color());
  mesh.count=0;
  mesh.frustumCulled=false;
  mesh.renderOrder=billboard?13:11;
  scene.add(mesh);
  const matrix=new THREE.Matrix4(),color=new THREE.Color(),scale=new THREE.Vector3();
  return {
    begin(){mesh.count=0;mesh.visible=!!night.value||!!wet.value;},
    add(x,y,z,width,length,a,tint,intensity){
      if(mesh.count>=1024)return;
      matrix.makeRotationFromEuler(rotation.set(-Math.PI/2,a,0,'YXZ'));
      matrix.scale(scale.set(width,length,1)).setPosition(x,y,z);
      mesh.setColorAt(mesh.count,color.set(tint).multiplyScalar(intensity));
      mesh.setMatrixAt(mesh.count++,matrix);
    },
    flush(){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
  };
}
const rotation=new THREE.Euler();
export function makeLights(scene,street,roads,noise) {
  const mirror=reflections(scene,roads,noise), spray=tireSpray(scene,street.cars);
  const bulbs=batch(scene,true),pools=batch(scene,false);
  const fixtures=street.lampsAt.map(([x,z,a])=>[x+2.3*Math.sin(a),8.08,z+2.3*Math.cos(a)]);
  for(const [x,z] of street.poles)fixtures.push([x,6.53,z]);
  const lamp=new THREE.SpotLight(0xfff0cb,0,29,.39,.75,1.55);
  // Reuse one real light for the nearest fixture, fading before switching poles.
  const spill=new THREE.PointLight(0xffce88,0,24,2);
  scene.add(lamp,lamp.target,spill);
  const offsets={pickup:[.72,.84],sedan:[.61,.62],van:[.69,.76],tuktuk:[.42,.58],rider:[0,.91]};
  return (camera,s,riding,dt,headlight=true)=>{
    spray(camera,dt);
    mirror.begin(camera,s.t);
    const {x,z}=camera.position;
    bulbs.begin(); pools.begin();
    lamp.intensity=night.value&&riding&&headlight?92:0;
    spill.intensity=0;
    if(wet.value)for(const h of street.heads){
      if((x-h.lx)*h.dx+(z-h.lz)*h.dz<0)continue;
      const green=h.state==='green';
      mirror.add(h.lx,green?4.52:h.state==='red'?5.48:5,h.lz,green?0x25ff99:h.state==='red'?0xff1506:0xffac05,.65);
    }
    if(!night.value&&!wet.value)return;
    let closest=17;
    const a=s.a+s.st,dx=Math.sin(a),dz=Math.cos(a);
    lamp.position.set(s.x+dx,1.14,s.z+dz);
    lamp.target.position.set(s.x+dx*9,0,s.z+dz*9);
    lamp.updateMatrixWorld();lamp.target.updateMatrixWorld();
    if(night.value)for(const [u,h,v] of fixtures){
      if((u-x)**2+(v-z)**2>225**2)continue;
      const d=Math.hypot(x-u,z-v);
      if(d<closest){
        closest=d;
        spill.position.set(u,h-.45,v);
        spill.intensity=105*(1-THREE.MathUtils.smoothstep(d,6,17));
      }
      mirror.add(u,h,v,0xffb95b,.59);
      bulbs.add(u,h,v,4,4,0,0xffc670,3);
      pools.add(u,.024,v,25,22,0,0xffc377,.133);
    }
    if(!riding&&night.value){
      spill.position.set(824,11,-742);
      spill.distance=62;
      spill.intensity=1050;
    }else spill.distance=24;
    spill.updateMatrixWorld();
    for(const c of street.cars){
      if(!c.e||!offsets[c.k]||(c.x-x)**2+(c.z-z)**2>190**2)continue;
      const [width,h]=offsets[c.k], dx=Math.sin(c.a),dz=Math.cos(c.a);
      const along=(x-c.x)*dx+(z-c.z)*dz;
      const facing=along>0;
      const brightness=.14+.86*Math.abs(along)/Math.max(1,Math.hypot(x-c.x,z-c.z));
      for(const side of width?[-width,width]:[0]){
        const u=c.x+dz*side,v=c.z-dx*side;
        const off=(c.L/2+.045)*(facing?1:-1);
        mirror.add(u+dx*off,h,v+dz*off,facing?0xfff7d6:0xff170b,brightness*(facing?1.24:.83));
        bulbs.add(u+dx*off,h,v+dz*off,facing?2.25:1.44,1,c.a,facing?0xfff5d8:0xff2011,brightness*(facing?2.4:1.6));
        pools.add(u+dx*7,.027,v+dz*7,4.8,14,c.a,0xfff2cd,.21);
        pools.add(u-dx*(c.L*.5+.65),.027,v-dz*(c.L*.5+.65),1.8,3,c.a,0xff1b08,.085);
      }
    }
    bulbs.flush(); pools.flush(); mirror.end();
  };
}
