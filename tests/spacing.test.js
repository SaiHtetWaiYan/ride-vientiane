import test from 'node:test';
import assert from 'node:assert/strict';
import {personalSpace,steer,separate} from '../src/spacing.js';
import {Solids} from '../src/util.js';
import {makeWalks,release,sidewalk} from '../src/pedestrians.js';
import {junctions} from '../src/junctions.js';

for(const rain of [false,true])test('walkers pass head-on without touching in '+(rain?'rain':'dry weather'),()=>{
  const roads=[{k:3,w:6,p:[[-20,0],[20,0]]}];
  const solids=new Solids();
  const {edges,target}=makeWalks({roads,junctions:junctions(roads),shelters:[]},{cars:[]},()=>null,solids,()=>false);
  const people=edges.map((e,i)=>{
    const w={e,s:16,side:i?-1:1,v:1.3,top:1.3,size:1.04,delay:0,k:'monk',...sidewalk(e,i?-1:1,16)};
    release(w);return w;
  });
  const [a,b]=people;
  for(let t=0;t<240;t++){
    for(const w of people){
      const p=target(w,.05,rain);
      const d=Math.hypot(p.x-w.x,p.z-w.z)||1;
      w.dirX=(p.x-w.x)/d;w.dirZ=(p.z-w.z)/d;
      w.radius=personalSpace(w);w.go=p.speed;
    }
    for(const w of people){
      steer(w,people,.05);
      w.x+=w.dirX*w.go*.05;w.z+=w.dirZ*w.go*.05;
    }
    separate(people,solids);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>=a.radius+b.radius-.001);
    assert.ok(a.z>=3.39&&b.z>=3.39);
  }
  assert.ok(a.x>2&&b.x< -2,JSON.stringify([a.x,a.z,b.x,b.z]));
});

test('opening umbrellas separates stationary walkers on unrelated paths',()=>{
  const people=Array.from({length:4},(_,id)=>({id,x:id*.72,z:0,e:{r:{k:0},dx:1,dz:0},size:1,umbrella:true}));
  for(const w of people)w.radius=personalSpace(w);
  separate(people,new Solids());
  for(let i=1;i<people.length;i++)assert.ok(people[i].x-people[i-1].x>=1.38);
});
