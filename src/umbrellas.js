import {canopyRadius} from './spacing.js';
import * as THREE from 'three';
import {mergeGeos} from './util.js';
import {wind} from './weather.js';

export function makeUmbrellas(scene,walkers){
  // Scalloped fabric stretched across eight ribs.
  const panels=[],ribs=[];
  for(let i=0;i<8;i++){
    const panel=new THREE.SphereGeometry(canopyRadius,5,6,i*Math.PI/4,Math.PI/4,0,1.39);
    const p=panel.attributes.position;
    for(let j=0;j<p.count;j++){
      const scallop=Math.sin((j%6)*Math.PI/5)*.052;
      p.setY(j,p.getY(j)*.52+1.77+scallop*(1-p.getY(j)/canopyRadius));
    }
    panel.computeVertexNormals();
    panels.push([panel,i%2?'#ffffff':'#dadada']);
    const points=[];
    for(let j=0;j<=6;j++)points.push(new THREE.Vector3().fromBufferAttribute(p,j*6));
    ribs.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),6,.004,4), '#49444a']);
  }
  ribs.push([new THREE.CylinderGeometry(.011,.011,1.18,7).translate(0,1.52,0),'#b5b8ba'],
    [new THREE.CylinderGeometry(.023,.023,.19,8).translate(0,.99,0),'#342e29'],
    [new THREE.SphereGeometry(.025,8,6).translate(0,2.09,0),'#35312a']);
  const meshes=[panels,ribs].map(parts=>{
    const mesh=new THREE.InstancedMesh(mergeGeos(parts),new THREE.MeshStandardMaterial({
      vertexColors:true,roughness:.57,side:THREE.DoubleSide}),walkers.length);
    mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;
    mesh.count=0;scene.add(mesh);return mesh;
  });
  const palette=['#fa5345','#24bba3','#fbbb34','#4287db','#f778a5','#8f71c8','#eff1d6','#26374e'].map(c=>new THREE.Color(c));
  meshes[0].setColorAt(0,palette[0]);
  const obj=new THREE.Object3D();
  return (x,z)=>{
    let n=0;
    for(const w of walkers){
      if(!w.e||!w.umbrella||w.sheltered||Math.hypot(x-w.x,z-w.z)>95)continue;
      const bob=Math.sin(2*w.ph)*.014*w.amp;
      obj.position.set(w.x+w.size*(.22*Math.cos(w.a)+.23*Math.sin(w.a)),bob,w.z+w.size*(-.22*Math.sin(w.a)+.23*Math.cos(w.a)));
      obj.rotation.set(-.30,w.a,.29+.013*wind.value.y*Math.sin(w.ph),'YXZ');
      obj.scale.setScalar(w.size);
      obj.translateY(-1.1*w.size);obj.position.y+=1.1*w.size;obj.updateMatrix();
      for(const mesh of meshes)mesh.setMatrixAt(n,obj.matrix);
      meshes[0].setColorAt(n++,palette[w.id%palette.length]);
    }
    for(const mesh of meshes){mesh.count=n;mesh.instanceMatrix.needsUpdate=true;}
    meshes[0].instanceColor.needsUpdate=true;
  };
}
