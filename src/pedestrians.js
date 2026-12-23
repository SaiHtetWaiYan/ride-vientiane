import {edgeKey} from './junctions.js';

const distance=(w,p)=>Math.hypot(w.x-p.x,w.z-p.z);
const offset=e=>e.r.k?e.r.w/2+1.25:0;

export function sidewalk(e,side,s){
  return {x:e.a[0]+e.dx*s-e.dz*side*offset(e),z:e.a[1]+e.dz*s+e.dx*side*offset(e)};
}

// Both directions share the same curb endpoints, including divided junctions.
export function pavements(city){
  const edges=[],from=new Map(),cuts=city.junctions.cuts;
  for(const r of city.roads){
    if(r.u||r.k===1)continue;
    for(let i=1;i<r.p.length;i++){
      const a=r.p[i-1],b=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const start=cuts.get(edgeKey(b,a)),end=cuts.get(edgeKey(a,b));
      if(start?.skip||end?.skip||l<(start?.trim||0)+(end?.trim||0)+.1)continue;
      function add(a,b,left,right){
        const e={a,b,r,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l,
          start:left?.trim||0,end:l-(right?.trim||0),crossing:right?.crossing};
        edges.push(e);
        if(!from.has(String(a)))from.set(String(a),[]);
        from.get(String(a)).push(e);
        return e;
      }
      const f=add(a,b,start,end),back=add(b,a,end,start);
      f.reverse=back;back.reverse=f;
    }
  }
  return {edges,from};
}

export function canCross(c,cars){
  if(c.controller&&c.controller.remaining<9)return false;
  const x=(c.a[0]+c.b[0])/2,z=(c.a[1]+c.b[1])/2;
  for(const car of cars){
    if(!car.e)continue;
    const dx=car.x-x,dz=car.z-z;
    if(Math.abs(dx*c.dz-dz*c.dx)>c.w/2+1)continue;
    const along=dx*c.dx+dz*c.dz;
    if(Math.abs(along)<car.L/2+1.5)return false;
    const toward=Math.sin(car.a)*c.dx+Math.cos(car.a)*c.dz;
    if(along*toward<0&&Math.abs(along)<car.L/2+1.5+car.v*2.5)return false;
  }
  return true;
}

function leaveQueue(w){
  const queue=w.journey?.queue;
  if(!queue)return;
  const index=queue.indexOf(w);
  if(index>=0)queue.splice(index,1);
  w.journey.queue=null;
}

function curb(c,side,lane,depth){
  const d=side*(c.w/2+depth);
  return {x:(c.a[0]+c.b[0])/2+lane*c.dx+c.dz*d,
          z:(c.a[1]+c.b[1])/2+lane*c.dz-c.dx*d};
}

// Keep a distinct lane per direction. The line extends back along the pavement,
// leaving a strip beside the curb for people coming off the crossing.
function joinQueue(w,c,queue){
  const lane=w.side*.82;
  w.lane=lane;
  queue.push(w);
  w.journey={stage:'approach',queue,start:curb(c,w.side,lane,2.03),
    finish:curb(c,-w.side,lane,.54)};
}

export function release(w){
  leaveQueue(w);
  if(w.shelter)w.shelter.owner=null;
  w.shelter=null;w.sheltered=false;w.umbrella=false;
  w.returnTo=null;w.departure=null;w.journey=null;w.rainTime=0;w.running=false;w.retry=0;
}

export function makeWalks(city,street,near,solids,blocked){
  const {edges,from}=pavements(city);
  const shelters=new Map(),key=(x,z)=>Math.floor(x/24)+','+Math.floor(z/24);
  for(const p of city.shelters){
    if(blocked(p.x,p.z,.39)||solids.push({...p},.38))continue;
    const k=key(p.x,p.z);
    if(!shelters.has(k))shelters.set(k,[]);
    shelters.get(k).push(p);
  }
  function clear(w,p){
    const n=Math.ceil(distance(w,p)/.75);
    for(let i=1;i<=n;i++){
      const x=w.x+(p.x-w.x)*i/n,z=w.z+(p.z-w.z)*i/n;
      const road=near(x,z,r=>r.k>=2);
      if(road&&road.d<.18||blocked(x,z,.32)||solids.push({x,z},.33))return false;
    }
    return true;
  }
  function findShelter(w){
    const choices=[];
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      for(const p of shelters.get(key(w.x+i*24,w.z+j*24))||[]){
        if(!p.owner&&distance(w,p)<22)choices.push(p);
      }
    }
    const p=choices.sort((a,b)=>distance(w,a)-distance(w,b)).find(p=>clear(w,p));
    if(p){p.owner=w;w.shelter=p;w.returnTo={x:w.x,z:w.z};}
  }
  function weather(w,dt,rain){
    w.running=false;
    if(!rain){
      if(w.rainTime){
        if(w.shelter){w.shelter.owner=null;w.shelter=null;}
        w.sheltered=w.umbrella=false;w.rainTime=w.retry=0;
      }
      if(w.returnTo){
        if(distance(w,w.returnTo)>.2&&w.stuck<2)return {...w.returnTo,speed:w.top};
        w.returnTo=null;
      }
      return;
    }
    if(w.returnTo&&!w.shelter)w.returnTo=null;
    w.rainTime+=dt;
    if(w.rainTime<w.delay)return;
    if(w.seeksCover&&!w.journey&&!w.shelter&&w.rainTime<9&&(w.retry-=dt)<=0){
      w.retry=2;findShelter(w);
    }
    if(w.shelter){
      if(distance(w,w.shelter)<.24)w.sheltered=true;
      if(w.sheltered){
        const turn=Math.atan2(w.returnTo.x-w.x,w.returnTo.z-w.z)-w.a;
        w.a+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*4);
        return {...w.shelter,speed:0};
      }
      if(w.stuck>1.5){w.shelter.owner=null;w.shelter=null;w.rainTime=10;}
      else{w.running=true;w.umbrella=false;return {...w.shelter,speed:w.top*2.35};}
    }
    w.running=w.seeksCover&&w.rainTime<4;
    w.umbrella=!w.running;
  }

  function target(w,dt,rain){
    const cover=weather(w,dt,rain);
    if(cover)return cover;
    const e=w.e,speed=w.top*(w.running?2.1:w.umbrella?1.1:1);
    if(w.journey){
      const j=w.journey,c=e.crossing,control=c.controller;
      if(j.queue){
        const rank=j.queue.indexOf(w);
        if(rank!==j.rank){
          j.rank=rank;
          j.start=curb(c,w.side,rank ? .82+rank*1.62 : w.lane,2.03);
          // A tree or a parked scooter can occupy a nominal waiting spot.
          for(const depth of [2.03,2.5,1.56,1.1]){
            const spot=curb(c,w.side,rank ? .82+rank*1.62 : w.lane,depth);
            if(!solids.push({...spot},.4)){j.start=spot;break;}
          }
          j.stage='approach';
        }
        if(distance(w,j.start)>(j.stage==='wait' ? .38 : .22)){
          j.stage='approach';
          return {...j.start,speed};
        }
        j.stage='wait';
        w.a=Math.atan2(j.finish.x-w.x,j.finish.z-w.z);
        if(rank>0||!canCross(c,street.cars)){
          if(!rank&&control&&!control.remaining)control.requested=true;
          return {...j.start,speed:0};
        }
        leaveQueue(w);
        j.stage='cross';
      }
      if(control)control.occupied=true;
      if(distance(w,j.finish)>.26)return {...j.finish,speed:Math.max(1.95,speed)};
      w.journey=null;
      w.e=e.reverse;w.s=w.e.start;
      w.departure=c;
      return {...j.finish,speed};
    }
    if(!rain&&w.rest>0){w.rest-=dt;return {x:w.x,z:w.z,speed:0};}
    if(!rain&&w.k!=='monk'&&Math.random()<dt*.012)w.rest=2+Math.random()*7;
    const p=sidewalk(e,w.side,w.s);
    if(w.departure){
      const c=w.departure;
      const opposite=w.side>0?c.rightQueue:c.leftQueue;
      if(!opposite?.length||w.s-e.start>2.6+1.62*opposite.length)w.departure=null;
      else{
        // Pass the queue in the clear strip between the waiting line and the curb.
        p.x+=w.side*e.dz*.78;
        p.z-=w.side*e.dx*.78;
      }
    }
    const ahead=(p.x-w.x)*e.dx+(p.z-w.z)*e.dz;
    if(ahead<.65)w.s=Math.min(e.end,w.s+dt*(speed+.55));
    if(e.crossing){
      const c=e.crossing;
      const queue=w.side>0?(c.leftQueue??=[]):(c.rightQueue??=[]);
      if(e.end-w.s<2.3+queue.length*1.62)joinQueue(w,c,queue);
    }else if(w.s>=e.end&&distance(w,p)<.5){
        w.departure=null;
        const options=(from.get(String(e.b))||[]).filter(f=>f!==e.reverse&&!f.start&&
          f.dx*e.dx+f.dz*e.dz>.35&&distance(w,sidewalk(f,w.side,0))<3.2);
        w.e=options[Math.floor(Math.random()*options.length)]||e.reverse;
        if(w.e===e.reverse)w.side*=-1;
        w.s=w.e.start;
    }
    return {...p,speed};
  }
  return {edges,target};
}
