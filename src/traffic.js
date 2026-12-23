import {signalLimit} from './junctions.js';

// Place opposing traffic on the right. Only split one-way traffic into
// separate queues when there's room for two or three full-width vehicles.
export function lanePose(c){
  const {a,b,r,l}=c.e, dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;
  const lanes=Math.min(3,Math.max(1,Math.floor(r.w/2.85)));
  const lane=r.o ? ((c.k==='cyclist'?lanes-1:c.i%lanes)+.5-lanes/2)*r.w/lanes
    : r.w*(c.k==='cyclist' ? .4 : c.k==='rider' ? .32 : .25);
  return {x:a[0]+dx*c.s-dz*lane,z:a[1]+dz*c.s+dx*lane,a:Math.atan2(dx,dz),dx,dz};
}

// Separating axes of both vehicle footprints, including during a turn.
export function touching(c,o){
  const x=o.x-c.x,z=o.z-c.z;
  if(x*x+z*z>49)return false;
  const cos=Math.abs(Math.cos(c.a-o.a)),sin=Math.abs(Math.sin(c.a-o.a));
  for(const [a,b] of [[c,o],[o,c]]){
    const u=Math.sin(a.a),v=Math.cos(a.a);
    if(2*Math.abs(x*u+z*v)>a.L+cos*b.L+sin*b.W+.18||
       2*Math.abs(x*v-z*u)>a.W+cos*b.W+sin*b.L+.18)return false;
  }
  return true;
}

function yieldDistance(w,c,u,v){
  const x=w.x-c.x,z=w.z-c.z,f=x*u+z*v,side=Math.abs(x*v-z*u);
  let gap=f>0&&side<c.W/2+.65 ? f-c.L/2-1.35 : Infinity;
  const stripe=w.e.crossing,j=w.journey;
  if(!stripe||!(j?.stage==='cross'||(j?.stage==='wait'&&!j.rank&&!stripe.controller)))return gap;
  // Reserve the whole stripe while occupied, including the opposite lane.
  const dx=(stripe.a[0]+stripe.b[0])/2-c.x,dz=(stripe.a[1]+stripe.b[1])/2-c.z;
  const along=u*stripe.dx+v*stripe.dz;
  if(Math.abs(along)<.65)return gap;
  const distance=(dx*stripe.dx+dz*stripe.dz)/along;
  const offset=(dx-u*distance)*stripe.dz-(dz-v*distance)*stripe.dx;
  if(Math.abs(offset)>stripe.w/2+c.W/2||distance<=0)return gap;
  const front=distance-c.L/2;
  // Let traffic already on the stripes clear before a waiting person steps out.
  if(j.stage==='wait'&&front<1.6)return gap;
  // Match the signal's 70 cm stand-off so green cannot cause a
  // stopped queue to creep forward while a pedestrian finishes.
  return Math.min(gap,front-(stripe.signal?3.6:2.9));
}

export function planTraffic(cars,people,px,pz,dt){
  // All drivers observe the same frame, even if a follower is updated first.
  for(const c of cars){
    if(!c.e)continue;
    const u=Math.sin(c.a),v=Math.cos(c.a),half=c.L/2;
    const limit=signalLimit(c);
    let want=Math.min(c.top,limit),room=Infinity;
    function brake(gap,speed=0){
      gap=Math.max(0,gap);
      room=Math.min(room,gap);
      // Comfortable braking, then close the last metre gradually.
      want=Math.min(want,Math.sqrt(speed*speed+6*gap),speed+gap*1.5);
    }
    const x=px-c.x,z=pz-c.z,f=x*u+z*v;
    if(f>0&&Math.abs(x*v-z*u)<c.W/2+.7)brake(f-half-2);
    for(const w of people){
      if(!w.e||Math.abs(w.x-c.x)>35||Math.abs(w.z-c.z)>35)continue;
      const gap=yieldDistance(w,c,u,v);
      if(gap<Infinity)brake(gap);
    }
    for(const o of cars){
      if(o===c||!o.e)continue;
      const x=o.x-c.x,z=o.z-c.z;
      if(Math.abs(x)>32||Math.abs(z)>32)continue;
      const ahead=x*u+z*v,side=x*v-z*u;
      const cos=Math.cos(o.a-c.a),sin=Math.sin(o.a-c.a);
      const width=(c.W+o.W*Math.abs(cos)+o.L*Math.abs(sin))/2;
      if(cos>.72&&ahead>0&&Math.abs(side)<width+.32){
        const gap=ahead-half-(o.L*cos+o.W*Math.abs(sin))/2-(c.W<1 ? .95 : 1.55);
        const speed=o.v*cos;
        brake(gap,speed);
        // About a second of headway. Wait for the leader to pull away.
        want=Math.min(want,Math.max(0,(gap+.35*speed)/1.35));
        if(c.v<.1&&gap<.22)want=0;
      }else if(Math.abs(sin)>.18){
        // Intersecting paths: yield to the earlier arrival, with a stable
        // tie break for two drivers reaching a merge at the same instant.
        const other=-side/sin,ours=ahead+cos*other;
        if(ours<=0||other < -o.L/2-c.W/2)continue;
        const clearance=(o.W+c.W*Math.abs(cos))/(2*Math.abs(sin));
        const entry=ours-half-clearance;
        const theirEntry=other-o.L/2-(c.W+o.W*Math.abs(cos))/(2*Math.abs(sin));
        if(theirEntry>0&&o.v<.2)continue;
        const t=entry/Math.max(c.v,1),ot=theirEntry/Math.max(o.v,1);
        if(ot>t+.15||Math.abs(ot-t)<=.15&&c.id<o.id)continue;
        if(other+o.L/2+clearance>Math.max(0,t-.7)*o.v)brake(entry-1);
      }
    }
    c.wait=c.v<.2&&!Number.isFinite(limit)?(c.wait||0)+dt:0;
    const speed=c.v+Math.max(-6*dt,Math.min(2.2*dt,want-c.v));
    c.nextSpeed=Math.min(speed,room/Math.max(dt,.001),limit);
    if(c.nextSpeed<.025&&want<.025)c.nextSpeed=0;
  }
}
