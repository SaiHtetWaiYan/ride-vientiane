import test from 'node:test';
import assert from 'node:assert/strict';
import {junctions,phase,advanceSignal} from '../src/junctions.js';
import {makeWalks,canCross,sidewalk,release} from '../src/pedestrians.js';

function fixture(){
  const roads=[
    {k:4,w:10,p:[[-50,0],[-4,0],[0,0],[50,0]]},
    {k:3,w:7,p:[[0,-40],[0,0],[0,40]]}
  ];
  const city={roads,junctions:junctions(roads),shelters:[{x:-24,z:7}]};
  const {edges,target}=makeWalks(city,{cars:[]},()=>null,{push:()=>0},()=>false);
  const e=edges.find(e=>e.a[0]===-50);
  const w={e,s:e.end,top:1.4,side:1,lane:0,delay:.2,seeksCover:true,...sidewalk(e,1,e.end)};
  release(w);
  return {city,w,target,c:e.crossing};
}

test('approach on a split street waits, crosses on the stripes and clears before green',()=>{
  const {w,target,c}=fixture();
  const ctrl=c.controller;
  ctrl.time=0;
  const tick=()=>target(w,.05,false);
  tick();
  Object.assign(w,w.journey.start);
  assert.equal(tick().speed,0);
  assert.equal(w.journey.stage,'wait');
  assert.ok(ctrl.requested);
  for(let i=0;i<275;i++)advanceSignal(ctrl,.05);
  assert.ok(ctrl.remaining>9);
  const p=tick();
  assert.equal(w.journey.stage,'cross');
  assert.ok(p.speed>0);
  assert.ok(p.x>=Math.min(c.a[0],c.b[0])&&p.x<=Math.max(c.a[0],c.b[0]));
  assert.equal(p.x,w.x);
  for(let i=0;i<260;i++){
    advanceSignal(ctrl,.05);
    tick();
    for(const axis of [0,1])assert.equal(phase(ctrl.time,0,axis),'red');
  }
  w.x=p.x;w.z=p.z;tick();
  assert.equal(w.journey,null);
  for(let i=0;i<30;i++)advanceSignal(ctrl,.05);
  assert.equal(ctrl.remaining,0);
  assert.equal(phase(ctrl.time,0,1),'green');
});

test('do not step in front of clearing traffic or start late',()=>{
  const {w,c}=fixture();
  c.controller.remaining=11;
  assert.equal(canCross(c,[{e:{},x:w.x,z:0,L:4,v:1,a:0}]),false);
  c.controller.remaining=6;
  assert.equal(canCross(c,[]),false);
});

test('rain runners reserve cover, wait there and release it when dry',()=>{
  const {city,w,target}=fixture();
  w.x=-31;w.s=19;
  const p=target(w,.3,true);
  assert.ok(p.speed>w.top);
  assert.equal(w.shelter,city.shelters[0]);
  w.x=p.x;w.z=p.z;
  assert.equal(target(w,.05,true).speed,0);
  assert.ok(w.sheltered);
  assert.equal(target(w,.05,false).x,-31);
  assert.equal(city.shelters[0].owner,null);
});

test('umbrella walkers keep waiting through rain, then put the umbrella away',()=>{
  const {w,target}=fixture();
  w.seeksCover=false;
  target(w,.3,true);
  Object.assign(w,w.journey.start);
  assert.equal(target(w,.1,true).speed,0);
  assert.ok(w.umbrella);
  target(w,.1,false);
  assert.equal(w.umbrella,false);
});

test('opposite queues wait apart, advance in order and cross in separate lanes',()=>{
  const {w,target,c}=fixture();
  const people=[];
  for(const side of [1,-1])for(let i=0;i<5;i++){
    const b={...w,side,id:people.length};
    b.seeksCover=false;
    target(b,.3,true);
    const spot=target(b,.05,true);
    b.x=spot.x;b.z=spot.z;
    assert.equal(target(b,.05,true).speed,0);
    assert.equal(b.journey.rank,i);
    for(const other of people)assert.ok(Math.hypot(b.x-other.x,b.z-other.z)>1.5);
    people.push(b);
  }
  c.controller.remaining=12;
  const first=target(people[0],.05,true),opposite=target(people[5],.05,true);
  assert.ok(Math.abs(first.x-opposite.x)>1.5);
  assert.equal(people[0].journey.stage,'cross');
  assert.equal(people[5].journey.stage,'cross');
  const following=target(people[1],.05,true);
  assert.equal(people[1].journey.rank,0);
  assert.equal(people[1].journey.stage,'approach');
  assert.ok(following.speed>0);
  release(people[1]);
  target(people[2],.05,true);
  assert.equal(people[2].journey.rank,0);
});
