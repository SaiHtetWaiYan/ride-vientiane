import * as THREE from 'three';
import {phone} from './device.js';
import {night,wet} from './weather.js';
import {rng} from './util.js';

// Mask the additive reflections to paved surfaces without a second scene render.
function asphalt(roads){
  const c=document.createElement('canvas');
  c.width=c.height=2048;
  const ctx=c.getContext('2d');
  ctx.translate(1024,1024); ctx.scale(.5,.5);
  ctx.lineJoin=ctx.lineCap='round'; ctx.strokeStyle='white';
  for(const r of roads){
    if(!r.k||r.u)continue;
    ctx.lineWidth=r.w;
    ctx.beginPath();
    for(const [x,z] of r.p)ctx.lineTo(x,z);
    ctx.stroke();
  }
  const map=new THREE.CanvasTexture(c);
  map.flipY=false;
  return map;
}

export function reflections(scene,roads,noise){
  const clock={value:0};
  const material=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{clock,noise:{value:noise},road:{value:asphalt(roads)}},
    vertexShader:`
      varying vec2 local,world;
      varying vec3 tint;
      void main(){
        vec4 pos=instanceMatrix*vec4(position,1.);
        local=uv*2.-1.; world=pos.xz; tint=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,
    fragmentShader:`
      uniform sampler2D noise,road;
      uniform float clock;
      varying vec2 local,world;
      varying vec3 tint;
      void main(){
        float mask=texture2D(road,.5+world/4096.).a;
        vec2 n=texture2D(noise,world*.59+vec2(clock*.011,0.)).rg;
        float rough=texture2D(noise,world*.13).r;
        float x=local.x+(n.x-.5)*.34+(rough-.5)*.23;
        float y=local.y;
        float falloff=pow(max(0.,1.-y*y),2.);
        float streak=exp(-abs(x)*11.)+.56*exp(-x*x*6.);
        float breakup=.22+smoothstep(.29,.76,n.y*.65+rough*.35)*1.85;
        gl_FragColor=vec4(tint*mask*streak*falloff*breakup,1.);
      }`
  });
  const mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(),material,384);
  mesh.setColorAt(0,new THREE.Color());
  mesh.count=0; mesh.frustumCulled=false; mesh.renderOrder=12;
  scene.add(mesh);
  const matrix=new THREE.Matrix4(),scale=new THREE.Vector3(),rot=new THREE.Euler(),color=new THREE.Color();
  let eye;
  return {
    begin(camera,t){
      eye=camera.position;clock.value=t;
      mesh.count=0;mesh.visible=!!wet.value&&eye.y<10;
    },
    add(x,h,z,tint,strength){
      if(!mesh.visible||mesh.count>=384)return;
      const dx=x-eye.x,dz=z-eye.z,d=Math.hypot(dx,dz);
      if(d<1.5||d>105)return;
      // Intersect the ray to the mirrored light with the street, then stretch along sight.
      const k=eye.y/(eye.y+h);
      const center=d*k;
      const span=Math.min(center*.94,(d-center)*.98);
      const a=Math.atan2(dx,dz);
      matrix.makeRotationFromEuler(rot.set(-Math.PI/2,a,0,'YXZ'));
      matrix.scale(scale.set(.54+center*.089,2*span,1));
      matrix.setPosition(eye.x+dx*k,.036,eye.z+dz*k);
      mesh.setMatrixAt(mesh.count,matrix);
      mesh.setColorAt(mesh.count++,color.set(tint).multiplyScalar(strength*(1-d/105)));
    },
    end(){mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true;}
  };
}

// Droplets keep their world position after leaving the tire, even when a car turns.
export function tireSpray(scene,cars){
  const random=rng(853),capacity=phone?700:1900;
  const particles=Array.from({length:capacity},()=>({life:0}));
  let cursor=0;
  const mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,side:THREE.DoubleSide,
    vertexShader:`
      varying vec2 p;varying vec3 tint;varying float alpha;
      void main(){
        p=uv*2.-1.;tint=instanceColor;alpha=instanceMatrix[2].z;
        vec4 center=modelViewMatrix*instanceMatrix[3];
        center.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      varying vec2 p;varying vec3 tint;varying float alpha;
      void main(){gl_FragColor=vec4(tint, alpha*pow(max(0.,1.-dot(p,p)),2.));}`
  }),capacity);
  mesh.count=0;mesh.frustumCulled=false;mesh.renderOrder=14;
  const m=new THREE.Matrix4(),color=new THREE.Color();
  mesh.setColorAt(0,color);scene.add(mesh);
  const track={pickup:.88,sedan:.80,van:.86,tuktuk:.62,rider:.07,cyclist:.035};
  return (camera,dt)=>{
    mesh.visible=!!wet.value&&camera.position.y<12;
    if(!mesh.visible){
      if(mesh.count)for(const p of particles)p.life=0;
      mesh.count=0;return;
    }
    const {x,z}=camera.position;
    for(const c of cars){
      if(!c.e||c.v<1.2||(c.x-x)**2+(c.z-z)**2>40**2)continue;
      const dx=Math.sin(c.a),dz=Math.cos(c.a),width=track[c.k];
      const count=Math.floor(random()+dt*c.v*(width<.1?11:phone?48:82));
      for(let i=0;i<count;i++){
        const p=particles[cursor++%capacity],side=random()<.5?-1:1;
        const axle=(random()<.74?-.32:.29)*c.L-c.v*dt*random();
        const lateral=side*(width+random()*.08);
        const out=side*c.v*(.09+.36*random()),back=c.v*(.08+.36*random());
        p.x=c.x+dx*axle+dz*lateral;p.z=c.z+dz*axle-dx*lateral;p.y=.045;
        p.vx=dz*out-dx*back;p.vz=-dx*out-dz*back;
        p.vy=.5+c.v*(.09+.33*random());p.life=.23+.36*random();
        p.mist=random()<.47;
        p.size=(.7+.6*random())*(width<.1?.52:1);
        if(p.mist){p.vy*=.68;p.life*=.85;}
      }
    }
    mesh.count=0;
    for(const p of particles){
      if(p.life<=0)continue;
      p.life-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;
      p.vy-=9.81*dt;p.y+=p.vy*dt;
      if(p.y<=0){p.life=0;continue;}
      const fade=Math.min(1,p.life*6);
      const r=p.size*(p.mist ? .74 : .033);
      m.makeScale(r,p.mist?r*.62:r*2.1,fade*(p.mist?.079:.49)).setPosition(p.x,p.y,p.z);
      mesh.setMatrixAt(mesh.count,m);
      mesh.setColorAt(mesh.count++,color.set(night.value?0xb3c7de:0xe2f5ff));
    }
    mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true;
  };
}
