import * as THREE from 'three';
import {peopleSet, vehicleSet} from './models.js';

const smooth = (t, start, end) => THREE.MathUtils.smoothstep(t, start, end);

// Cut the moving panel from the vehicle's textured surface in model space.
// Both passes use the same mask, so the opening follows the door outline.
function doorPass(batch, panel, side) {
  for (const material of [batch.im.material, batch.im.customDepthMaterial]) {
    const compile = material.onBeforeCompile;
    const originalKey = material.customProgramCacheKey();
    material.onBeforeCompile = shader => {
      compile(shader);
      shader.uniforms.entrySide = side;
      shader.vertexShader = 'varying vec3 doorPoint;\n' + shader.vertexShader.replace('#include <project_vertex>', 'doorPoint = position.xyz;\n#include <project_vertex>');
      shader.fragmentShader = 'varying vec3 doorPoint; uniform vec4 entrySide;\n' + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        vec3 p = doorPoint * entrySide.w;
        float y = p.y / entrySide.z;
        float z = p.z / entrySide.y;
        bool door = p.x * entrySide.x > 0.32 && y > .20 && y < .90 &&
          z > -.085 && z < .205 - .13 * smoothstep(.58,.94,y);
        if (${panel ? '!door' : 'door'}) discard;`);
    };
    material.customProgramCacheKey = () => originalKey + (panel ? '-panel' : '-opening');
  }
}

export function makeBoarding(scene, models) {
  const avatar = peopleSet(scene, models, 'Male_Adult_08', 1, true);
  // Lift the far leg over the saddle while the near foot supports the rider.
  const swing = {value:0}, mountingSide = {value:1};
  for (const material of [avatar.im.material, avatar.im.customDepthMaterial]) {
    const compile = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.onBeforeCompile = shader => {
      compile(shader);
      shader.uniforms.legSwing = swing;
      shader.uniforms.mountingSide = mountingSide;
      shader.vertexShader = 'uniform float legSwing, mountingSide;\n' + shader.vertexShader.replace('#include <project_vertex>', `
        float leg = smoothstep(.01,.12,-position.x*2.2*mountingSide) * (1.-smoothstep(.35,.89,position.y*2.2));
        transformed.y += leg * legSwing * .63;
        transformed.z -= leg * legSwing * .34;
        #include <project_vertex>`);
    };
    material.customProgramCacheKey = () => key + '-mount';
  }
  const clips = models.clips;
  const matrix = new THREE.Matrix4(), local = new THREE.Matrix4(), pivot = new THREE.Matrix4();
  const world = new THREE.Matrix4(), cameraPos = new THREE.Vector3(), target = new THREE.Vector3();
  const sets = new Map(), tint = [.66,.88,.82], trousers = [.13,.18,.19];
  let action = null;
  function drawPerson(pose, blend, frame, stand = clips.idle[0]) {
    avatar.begin();
    avatar.add(pose, [stand,frame,blend], tint, trousers);
    avatar.end();
  }
  return {
    get active() { return !!action; },
    start(pose, pedestrian, model, name, paint, entering, finish) {
      world.makeRotationY(pose.a).setPosition(pose.x,0,pose.z);
      const foot = new THREE.Vector3(pedestrian.x,0,pedestrian.z).applyMatrix4(matrix.copy(world).invert());
      const side = Math.sign(foot.x) || 1;
      const [width,height,length] = models.vehicles[name].size;
      const hasDoor = name !== 'scooter' && name !== 'tuktuk';
      let panels;
      if (hasDoor) {
        if (!sets.has(name)) {
          const uniform = {value:new THREE.Vector4()};
          const body = vehicleSet(scene, models, name, 1), door = vehicleSet(scene, models, name, 1);
          doorPass(body, false, uniform);
          doorPass(door, true, uniform);
          sets.set(name, {body,door,uniform});
        }
        panels = sets.get(name);
        panels.uniform.value.set(side,length,height,models.vehicles[name].s);
        model.im.visible = false;
      }
      action = {foot,side,width,height,length,name,model,panels,paint,entering,finish,time:0};
    },
    update(dt,camera,ridePose,onMotorbike) {
      if (!action) {
        if (onMotorbike) drawPerson(matrix.makeRotationY(ridePose.a).setPosition(ridePose.x,0,ridePose.z),1,clips.scoot[0]);
        else if (avatar.im.count) { avatar.begin(); avatar.end(); }
        return;
      }
      const a = action;
      a.time += dt;
      const progress = Math.min(1,a.time / 1.65);
      const t = a.entering ? progress : 1-progress;
      const mount = smooth(t,.24,.79), approach = smooth(t,0,.31);
      const moto = a.name === 'scooter', side = a.side;
      mountingSide.value = side;
      swing.value = moto ? Math.sin(Math.PI*mount) : 0;
      const beside = side * (a.width/2 + (moto ? .2 : .44));
      const x = THREE.MathUtils.lerp(THREE.MathUtils.lerp(a.foot.x,beside,approach),moto ? 0 : side*.31,mount);
      const z = THREE.MathUtils.lerp(THREE.MathUtils.lerp(a.foot.z,-.25,approach),0,mount);
      local.makeRotationY(-side * .9 * (1-mount)).setPosition(x, moto ? .12*Math.sin(Math.PI*mount) : 0,z);
      drawPerson(matrix.multiplyMatrices(world,local),mount,moto ? clips.scoot[0] : clips.drive[0],clips.walk[0]+Math.round(approach*18));
      if (a.panels) {
        const opening = smooth(t,.07,.35)*(1-smooth(t,.74,.99));
        const hx = side*a.width*.45, hz = a.length*.205;
        local.makeTranslation(hx,0,hz).multiply(pivot.makeRotationY(-side*opening*1.08)).multiply(pivot.makeTranslation(-hx,0,-hz));
        for (const [part,pose] of [[a.panels.body,world],[a.panels.door,matrix.multiplyMatrices(world,local)]]) {
          part.begin(); part.add(pose,a.paint); part.end();
        }
      }
      camera.position.copy(cameraPos.set(side*(moto?2.9:3.8),1.85,-2.8).applyMatrix4(world));
      camera.lookAt(target.set(side*.25,.92,0).applyMatrix4(world));
      if (progress === 1) {
        if (a.panels) for (const part of [a.panels.body,a.panels.door]) { part.begin(); part.end(); }
        a.model.im.visible = true;
        action = null;
        a.finish();
      }
    }
  };
}
