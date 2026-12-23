import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pts} from '../src/util.js';
import {junctions,phase,edgeKey,signalLimit,advanceSignal} from '../src/junctions.js';

const roads=JSON.parse(readFileSync(new URL('../public/city.json',import.meta.url))).roads.map(r=>({...r,w:r.w/10,p:pts(r.p)}));
const {heads,crossings,stops}=junctions(roads);

test('the divided Saylom junction has four synchronized approaches with crosswalks',()=>{
  const nearby=heads.filter(h=>Math.hypot(h.x-500,h.z+440)<35);
  assert.equal(nearby.length,4);
  assert.equal(new Set(nearby.map(h=>h.offset)).size,1);
  assert.equal(nearby.filter(h=>h.axis===1).length,2);
  assert.equal(crossings.filter(c=>c.signal).length,heads.length);
  for(const h of nearby){
    assert.ok(crossings.some(c=>Math.hypot(c.a[0]-h.x,c.a[1]-h.z)<1));
  }
});

test('cross traffic stays red through green, amber and clearance',()=>{
  for(let i=0;i<280;i++){
    const a=phase(i/10,0,0),b=phase(i/10,0,1);
    assert.ok(a==='red'||b==='red');
  }
  assert.equal(phase(11,0,0),'amber');
  assert.equal(phase(13,0,0),'red');
  assert.equal(phase(13,0,1),'red');
  assert.equal(phase(14,0,1),'green');
});

test('Lane Xang traffic stops before the stripe and starts again on green',()=>{
  const rule=stops.get(edgeKey([532.5,-470.2],[502.8,-442.2]));
  assert.ok(rule);
  const head={state:'red'};
  const c={L:4.4,e:{stop:{...rule,head},l:40.82},s:0,v:11};
  for(let i=0;i<200;i++){
    c.v+=Math.max(-.35,Math.min(.11,Math.min(11,signalLimit(c))-c.v));
    c.s+=c.v*.05;
  }
  const gap=c.e.l-c.s-rule.back-c.L/2;
  assert.ok(gap>=0&&gap<1);
  assert.ok(c.v<.01);
  head.state='green';assert.equal(signalLimit(c),Infinity);
});

test('a waiting queue leaves a vehicle phase between pedestrian phases',()=>{
  const controller={time:13.45,requested:true,remaining:0};
  advanceSignal(controller,.05);
  assert.equal(controller.remaining,12);
  for(let i=0;i<260;i++){
    controller.requested=true;
    advanceSignal(controller,.05);
  }
  assert.equal(controller.remaining,0);
  assert.equal(phase(controller.time,0,1),'green');
});
