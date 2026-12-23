// The shaft pivots at the hand. Allow for the tilted rim and the variation in walker height.
export const canopyRadius=.61;
export const personalSpace=w=>(w.umbrella?canopyRadius+.085:.335)*(w.size||1);

const crossing=w=>w.journey?.stage==='cross';
const waiting=w=>w.journey?.stage==='wait';

// Anticipate someone approaching on the same path. Both keep to their own right.
// Use intended motion, since the head can turn to greet the rider.
export function steer(w,walkers,dt){
  if(!w.go||w.journey||w.shelter||w.returnTo)return;
  const dx=w.dirX,dz=w.dirZ;
  let sidestep=0,pace=1;
  for(const b of walkers){
    if(b===w||!b.e)continue;
    const x=b.x-w.x,z=b.z-w.z;
    if(Math.abs(x)>4||Math.abs(z)>4)continue;
    const ahead=x*dx+z*dz,side=z*dx-x*dz;
    const room=w.radius+b.radius+.1;
    if(ahead<-.25||ahead>room+2||Math.abs(side)>=room)continue;
    const same=b.go>0&&dx*b.dirX+dz*b.dirZ>.55;
    if(same&&ahead>0){
      pace=Math.min(pace,Math.max(0,(ahead-room)/.9)+b.v/Math.max(.1,w.go));
    }else if(!same){
      const yieldRight=side>.25?-1:1;
      const urgency=Math.min(1,(room+2-ahead)/1.6);
      sidestep+=yieldRight*urgency*Math.min(1,(room-Math.abs(side))*2);
      if(ahead>0&&ahead<room+.45)pace=Math.min(pace,.5);
    }
  }
  w.go*=pace;
  const step=Math.max(-1,Math.min(1,sidestep))*dt*1.15;
  w.x-=dz*step;w.z+=dx*step;
}

function constrain(w,solids){
  const j=w.journey;
  if(j){
    const c=w.e.crossing;
    const x=w.x-(c.a[0]+c.b[0])/2,z=w.z-(c.a[1]+c.b[1])/2;
    if(crossing(w)){
      // Keep the crossing inside the paint, but permit a step around an obstacle.
      const along=x*c.dx+z*c.dz;
      const correction=Math.max(-1.28,Math.min(1.28,along))-along;
      w.x+=correction*c.dx;w.z+=correction*c.dz;
    }else{
      const back=Math.max(0,c.w/2+.46-w.side*(x*c.dz-z*c.dx));
      w.x+=back*w.side*c.dz;w.z-=back*w.side*c.dx;
    }
  }else if(w.e.r.k&&!w.shelter&&!w.returnTo){
    const e=w.e;
    const outside=w.side*((w.z-e.a[1])*e.dx-(w.x-e.a[0])*e.dz);
    const back=Math.max(0,e.r.w/2+.4-outside);
    w.x-=back*w.side*e.dz;w.z+=back*w.side*e.dx;
  }
  solids.push(w,.36);
}

// Solve pairs together after bicycle avoidance, including walkers on different edges.
// Give people already waiting or under cover priority over those moving past them.
export function separate(walkers,solids){
  const pairs=[];
  for(let i=0;i<walkers.length;i++){
    const w=walkers[i];
    if(!w.e)continue;
    w.mobility=w.sheltered ? .03 : waiting(w) ? .09 : crossing(w) ? .55 : 1;
    constrain(w,solids);
    for(let j=0;j<i;j++){
      const b=walkers[j];
      if(b.e&&Math.abs(w.x-b.x)<2.8&&Math.abs(w.z-b.z)<2.8)pairs.push(w,b);
    }
  }
  for(let pass=0;pass<12;pass++){
    let corrected=false;
    for(let i=0;i<pairs.length;i+=2){
      const a=pairs[i],b=pairs[i+1];
      let x=a.x-b.x,z=a.z-b.z;
      const gap=a.radius+b.radius+.025;
      if(x*x+z*z>=gap*gap)continue;
      const d=Math.hypot(x,z);
      if(d<1e-6){x=a.e.dx;z=a.e.dz;}
      else{x/=d;z/=d;}
      const step=(gap-d+.001)/(a.mobility+b.mobility);
      a.x+=x*step*a.mobility;a.z+=z*step*a.mobility;
      b.x-=x*step*b.mobility;b.z-=z*step*b.mobility;
      constrain(a,solids);constrain(b,solids);
      corrected=true;
    }
    if(!corrected)break;
  }
}
