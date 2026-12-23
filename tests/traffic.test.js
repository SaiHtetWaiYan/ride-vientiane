import test from 'node:test';
import assert from 'node:assert/strict';
import {lanePose,planTraffic,touching} from '../src/traffic.js';
import {canCross} from '../src/pedestrians.js';

function vehicle(id,z,bike=false){
  return {id,k:bike?'rider':'sedan',i:0,x:bike ? .7 : 0,z,a:0,L:bike?1.8:4.4,W:bike ? .76 : 1.75,
    e:{l:100},s:z,v:8,top:8};
}
function step(cars,people=[]){
  planTraffic(cars,people,200,200,.05);
  for(const c of cars){
    c.v=c.nextSpeed;
    c.s+=c.v*.05;
    c.x+=Math.sin(c.a)*c.v*.05;
    c.z+=Math.cos(c.a)*c.v*.05;
    for(const o of cars)if(o!==c)assert.ok(!touching(c,o));
  }
}

test('mixed queues hold behind the line and pull away in sequence',()=>{
  const head={state:'red'},cars=[vehicle(0,65),vehicle(1,54,true),vehicle(2,43)];
  for(const c of cars)c.e.stop={head,back:10};
  const order=[...cars].reverse();
  for(let i=0;i<300;i++)step(order);
  const [a,b,c]=cars;
  assert.ok(cars.every(c=>c.v===0));
  assert.ok(a.s+2.2<90&&a.s+2.2>89);
  assert.ok(a.s-b.s>4&&a.s-b.s<4.3);
  assert.ok(b.s-c.s>4.6&&b.s-c.s<4.9);
  head.state='green';
  const crossing={a:[0,91.3],b:[0,94.5],dx:0,dz:-1,w:10,signal:true};
  const walker={x:4,z:93,e:{crossing},journey:{stage:'cross'}};
  for(let i=0;i<40;i++)step(order,[walker]);
  assert.ok(cars.every(c=>c.v===0));
  const starts=[];
  for(let i=0;i<80;i++){
    step(order);
    for(const c of cars)if(c.v>0)starts[c.id]??=i;
  }
  assert.ok(starts[0]===0&&starts[1]>5&&starts[2]>starts[1]+5);
});

test('drivers yield across the full zebra and let a waiting walker enter',()=>{
  const crossing={a:[0,18.4],b:[0,21.6],dx:0,dz:-1,w:10};
  const w={x:-6,z:20,e:{crossing},journey:{stage:'wait',rank:0}};
  const cars=[vehicle(0,0),vehicle(1,-10,true)];
  assert.equal(canCross(crossing,cars),false);
  for(let i=0;i<180;i++)step(cars,[w]);
  assert.ok(canCross(crossing,cars));
  assert.ok(cars[0].z>14&&cars[0].z<15);
  w.journey.stage='cross';
  crossing.controller={remaining:0};
  for(let i=0;i<120;i++){
    w.x+=.1;
    step(cars,[w]);
    assert.equal(cars[0].v,0);
  }
  step(cars);
  assert.ok(cars[0].v>0);
});

test('a controlled curb queue leaves moving traffic clear',()=>{
  const w={x:6,z:20,e:{crossing:{controller:{remaining:0}}},journey:{stage:'wait',rank:0}};
  const car=vehicle(0,0);
  step([car],[w]);
  assert.equal(car.v,8);
});

test('cross traffic gives way and resumes after the conflict clears',()=>{
  const a=vehicle(0,-18),b=vehicle(1,0,true);
  b.x=-18;b.a=Math.PI/2;
  for(let i=0;i<180;i++)step([a,b]);
  assert.ok(a.z>20&&b.x>15);
});

test('vehicles in separate lanes can pass independently',()=>{
  const a=vehicle(0,0),b=vehicle(1,4,true);
  for(const c of [a,b]){
    c.i=c.id;
    c.e={a:[0,0],b:[0,100],l:100,r:{o:true,w:9}};
    Object.assign(c,lanePose(c));
  }
  b.v=b.top=0;
  for(let i=0;i<30;i++)step([a,b]);
  assert.equal(a.v,8);
});
