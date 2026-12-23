(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,P=1026,F=1027,I=1028,ee=1029,te=1030,ne=1031,re=1033,ie=33776,ae=33777,L=33778,R=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,z=37809,ve=37810,ye=37811,be=37812,xe=37813,Se=37814,Ce=37815,we=37816,Te=37817,Ee=37818,et=37819,tt=37820,nt=37821,B=36492,rt=36494,it=36495,at=36283,V=36284,ot=36285,H=36286,st=2300,ct=2301,lt=2302,ut=2303,dt=2400,ft=2401,pt=2402,mt=3200,ht=3201,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=35048,Ct=2e3;function wt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Tt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function en(){let e=Et(`canvas`);return e.style.display=`block`,e}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in tn||(tn[t]=!0,U(...e))}function on(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ln=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+`-`+ln[t&255]+ln[t>>8&255]+`-`+ln[t>>16&15|64]+ln[t>>24&255]+`-`+ln[n&63|128]+ln[n>>8&255]+`-`+ln[n>>16&255]+ln[n>>24&255]+ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n){return(1-n)*e+n*t}function gn(e){return 2**Math.floor(Math.log2(e))}function _n(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:G,euclideanModulo:mn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hn,damp:function(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dn},radToDeg:function(e){return e*fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yn,denormalize:vn};o=Symbol.iterator;var K=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=K,e.prototype.isVector2=!0;var xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var q=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=q,t.prototype.isVector3=!0;var Sn=new q,Cn=new xn,wn=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=wn,n.prototype.isMatrix3=!0;var Tn=new wn,En=new wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tr=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function nr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ir,ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Et(`canvas`)),ir.width=e.width,ir.height=e.height;let t=ir.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nr(t[e]/255)*255):t[e]=nr(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},or=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cr(r[t].image)):e.push(cr(r[t]))}else e=cr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var lr=0,ur=new q,dr=class e extends cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=pn(),this.name=``,this.source=new sr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ur).x}get height(){return this.source.getSize(ur).y}get depth(){return this.source.getSize(ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dr.DEFAULT_IMAGE=null,dr.DEFAULT_MAPPING=300,dr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var fr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=G(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=fr,r.prototype.isVector4=!0;var pr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fr(0,0,e,t),this.scissorTest=!1,this.viewport=new fr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class extends pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=J,i.prototype.isMatrix4=!0;var _r=new q,vr=new J,yr=new q(0,0,0),br=new q(1,1,1),xr=new q,Sr=new q,Cr=new q,wr=new J,Tr=new xn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new q,ri=new xn,ii=new J,ai=new q,oi=new q,si=new q,ci=new xn,li=new q(1,0,0),ui=new q(0,1,0),di=new q(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=!0,_i=!0,vi=class e extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new Er,r=new xn,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new wn}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=gi,this.matrixWorldAutoUpdate=_i,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i=e}};vi.DEFAULT_UP=new q(0,1,0);var yi=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bi={type:`move`},xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ci={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Ti(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tr.workingColorSpace){if(e=mn(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ti(i,r,e+1/3),this.g=Ti(i,r,e),this.b=Ti(i,r,e-1/3)}return tr.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Si[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return tr.workingToColorSpace(Ei.copy(this),e),Math.round(G(Ei.r*255,0,255))*65536+Math.round(G(Ei.g*255,0,255))*256+Math.round(G(Ei.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tr.workingColorSpace){tr.workingToColorSpace(Ei.copy(this),t);let n=Ei.r,r=Ei.g,i=Ei.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tr.workingColorSpace){return tr.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=gt){tr.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,r=Ei.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wi),Ci.s===0&&(Ci.h=wi.h),wi.s===0&&(wi.h=Ci.h);let n=hn(Ci.h,wi.h,t),r=hn(Ci.s,wi.s,t),i=hn(Ci.l,wi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Y;Y.NAMES=Si;var ea=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ta=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=new q,ra=new q,ia=new q,aa=new q,oa=new q,sa=new q,ca=new q,la=new q,ua=new q,da=new q,fa=new fr,pa=new fr,ma=new fr,ha=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),na.subVectors(e,t),r.cross(na);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){na.subVectors(r,t),ra.subVectors(n,t),ia.subVectors(e,t);let a=na.dot(na),o=na.dot(ra),s=na.dot(ia),c=ra.dot(ra),l=ra.dot(ia),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,aa)!==null&&aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,aa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,aa.x),s.addScaledVector(a,aa.y),s.addScaledVector(o,aa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fa,i.x),a.addScaledVector(pa,i.y),a.addScaledVector(ma,i.z),a}static isFrontFacing(e,t,n,r){return na.subVectors(n,t),ra.subVectors(e,t),na.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),na.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oa.subVectors(r,n),sa.subVectors(i,n),la.subVectors(e,n);let s=oa.dot(la),c=sa.dot(la);if(s<=0&&c<=0)return t.copy(n);ua.subVectors(e,r);let l=oa.dot(ua),u=sa.dot(ua);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(oa,a);da.subVectors(e,i);let f=oa.dot(da),p=sa.dot(da);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ca.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ca,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oa,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ga=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(va.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(va.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=va.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,va):va.fromBufferAttribute(r,t),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),eo.subVectors(this.max,Ea),ba.subVectors(e.a,Ea),xa.subVectors(e.b,Ea),Sa.subVectors(e.c,Ea),!io(ro,ba,xa,Sa,eo)))return!1;Ca.subVectors(xa,ba),wa.subVectors(Sa,xa),Ta.subVectors(ba,Sa);let t=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-Ta.z,Ta.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,Ta.z,0,-Ta.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-Ta.y,Ta.x,0];return io(t,ba,xa,Sa,eo)?(to.crossVectors(Ca,wa),t=[to.x,to.y,to.z],io(t,ba,xa,Sa,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_a=[new q,new q,new q,new q,new q,new q,new q,new q],va=new q,ya=new ga,ba=new q,xa=new q,Sa=new q,Ca=new q,wa=new q,Ta=new q,Ea=new q,eo=new q,to=new q,no=new q,ro=[1,0,0,0,1,0,0,0,1];function io(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){no.fromArray(e,a);let o=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),s=t.dot(no),c=n.dot(no),l=r.dot(no);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ao=new q,oo=new K,so=0,co=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:so++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:_n(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.round(e*t)}},lo=class extends co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uo=class extends co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends co{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ga,po=new q,mo=new q,ho=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new J,vo=new vi,yo=new q,bo=new ga,xo=new ga,So=new q,Co=new q,wo=new q,To=class e extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(wt(e)?uo:lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new wn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new co(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=new q,es=new q,ts=new wn,ns=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Eo.subVectors(n,t).cross(es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Eo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ts.getNormalMatrix(e),r=this.coplanarPoint(Eo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rs=0,is=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ns().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},as=new q,os=new q,ss=new q,cs=new q,ls=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){os.copy(e).add(t).multiplyScalar(.5),ss.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(os);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ss),o=cs.dot(this.direction),s=-cs.dot(ss),c=cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(os).addScaledVector(ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),r=as.dot(as)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,L=ie*re-ae*ne,R=ee*ae-te*ie,oe=ne*te-re*ee;if(r){if(L<0||R<0||oe<0)return null}else if((L<0||R<0||oe<0)&&(L>0||R>0||oe>0))return null;let se=L+R+oe;if(se===0)return null;let ce=I*(L*D+R*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ds=new J,fs=new ls,ps=new ho,ms=new q,hs=new q,gs=new q,_s=new q,vs=new q,ys=new q,bs=new q,xs=new K,Ss=new K,Cs=new K,ws=new fr,Ts=new fr,Es=new q,ec=new q,tc=class extends vi{constructor(e=new To,t=new us){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ts.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ws.fromBufferAttribute(a[e],t),o?Ts.addScaledVector(ws,r):Ts.addScaledVector(ws.sub(n),r))}n.add(Ts)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere),ps.applyMatrix4(i),fs.copy(e.ray).recast(e.near),ps.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ps,ms)===null||fs.origin.distanceToSquared(ms)>(e.far-e.near)**2)||(ds.copy(i).invert(),fs.copy(e.ray).applyMatrix4(ds),(n.boundingBox===null||fs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ec.copy(s),ec.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ec);return c<n.near||c>n.far?null:{distance:c,point:ec.clone(),object:e}}function rc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hs),e.getVertexAttribute(`position`,c,gs),e.getVertexAttribute(`position`,l,_s);let u=nc(e,t,n,r,hs,gs,_s,Es);if(u){let t=new q;ha.getBarycoord(Es,hs,gs,_s,t),i&&(e.getVertexAttribute(`uv`,s,xs),e.getVertexAttribute(`uv`,c,Ss),e.getVertexAttribute(`uv`,l,Cs),u.uv=new K().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xs),e.getVertexAttribute(`uv1`,c,Ss),e.getVertexAttribute(`uv1`,l,Cs),u.uv1=new K().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z)),o&&(e.getVertexAttribute(`normal`,s,vs),e.getVertexAttribute(`normal`,c,ys),e.getVertexAttribute(`normal`,l,bs),u.normal=new q().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};ha.getNormal(hs,gs,_s,n.normal),u.face=n,u.barycoord=t}return u}var ic=class extends dr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=class extends co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oc=new J,sc=new J,cc=[],lc=new ga,uc=new J,dc=new tc,fc=new ho,pc=class extends tc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,uc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ga),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oc),lc.copy(e.boundingBox).applyMatrix4(oc),this.boundingBox.union(lc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oc),fc.copy(e.boundingSphere).applyMatrix4(oc),this.boundingSphere.union(fc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(dc.geometry=this.geometry,dc.material=this.material,dc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(n),e.ray.intersectsSphere(fc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oc),sc.multiplyMatrices(n,oc),dc.matrixWorld=sc,dc.raycast(e,cc);for(let e=0,n=cc.length;e<n;e++){let n=cc[e];n.instanceId=i,n.object=this,t.push(n)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(r*this.count),r,this.count,I,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mc=new ho,hc=new K(.5,.5),gc=new q,_c=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,i=new ns,a=new ns){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mc)}intersectsSprite(e){return mc.center.set(0,0,0),mc.radius=.7071067811865476+hc.distanceTo(e.center),mc.applyMatrix4(e.matrixWorld),this.intersectsSphere(mc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gc.x=r.normal.x>0?e.max.x:e.min.x,gc.y=r.normal.y>0?e.max.y:e.min.y,gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vc=new J,yc=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _c),n[e].setFromProjectionMatrix(vc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _c),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bc=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xc=new q,Sc=new q,Cc=new J,wc=new ls,Tc=new ho,Ec=new q,el=new q,tl=class extends vi{constructor(e=new To,t=new bc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xc.fromBufferAttribute(t,e-1),Sc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new X(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),Tc.radius+=i,e.ray.intersectsSphere(Tc)===!1)return;Cc.copy(r).invert(),wc.copy(e.ray).applyMatrix4(Cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=nl(this,e,wc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=nl(this,e,wc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=nl(this,e,wc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=nl(this,e,wc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xc.fromBufferAttribute(s,i),Sc.fromBufferAttribute(s,a),n.distanceSqToSegment(xc,Sc,Ec,el)>r)return;Ec.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ec);if(!(c<t.near||c>t.far))return{distance:c,point:el.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var rl=new q,il=new q,al=class extends tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)rl.fromBufferAttribute(t,e),il.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+rl.distanceTo(il);e.setAttribute(`lineDistance`,new X(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ol=class extends dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cl=class extends dr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=P,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ll=class extends cl{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=P){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ul=class extends dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dl=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fl=class e extends To{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new q,g=new q;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new X(o,3)),this.setAttribute(`normal`,new X(s,3)),this.setAttribute(`uv`,new X(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pl=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ml=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class e extends ml{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gl=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_l=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(G(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(G(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vl=class extends _l{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends vl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function bl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var xl=new q,Sl=new q,Cl=new bl,wl=new bl,Tl=new bl,El=class extends _l{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Sl.subVectors(r[0],r[1]).add(r[0]),c=Sl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(xl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=xl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Cl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),wl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Tl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Cl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),wl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Tl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Cl.calc(s),wl.calc(s),Tl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function tu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function nu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ru=class extends _l{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nu(e,r.x,i.x,a.x,o.x),nu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},iu=class extends _l{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nu(e,r.x,i.x,a.x,o.x),nu(e,r.y,i.y,a.y,o.y),nu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends _l{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends _l{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends _l{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(tu(e,r.x,i.x,a.x),tu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends _l{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(tu(e,r.x,i.x,a.x),tu(e,r.y,i.y,a.y),tu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends _l{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(eu(o,s.x,c.x,l.x,u.x),eu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:El,CubicBezierCurve:ru,CubicBezierCurve3:iu,EllipseCurve:vl,LineCurve:au,LineCurve3:ou,QuadraticBezierCurve:su,QuadraticBezierCurve3:cu,SplineCurve:lu}),du=class extends _l{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new uu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new uu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},fu=class extends du{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new au(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new su(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ru(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new lu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new vl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pu=class extends fu{constructor(e){super(e),this.uuid=pn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new fu().fromJSON(n))}return this}};function mu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=hu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Su(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return _u(a,o,n,s,c,l,0),o}function hu(e,t,n,r,i){let a;if(i===yd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gd(i/r|0,e[i],e[i+1],a);return a&&cd(a,a.next)&&(_d(a),a=a.next),a}function gu(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(cd(n,n.next)||sd(n.prev,n,n.next)===0)){if(_d(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function _u(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ed(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?yu(e,r,i,a):vu(e))t.push(c.i,e.i,l.i),_d(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=bu(gu(e),t),_u(e,t,n,r,i,a,2)):o===2&&xu(e,t,n,r,i,a):_u(gu(e),t,n,r,i,a,1);break}}}function vu(e){let t=e.prev,n=e,r=e.next;if(sd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ad(i,s,a,c,o,l,m.x,m.y)&&sd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(sd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=nd(p,m,t,n,r),v=nd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ad(s,u,c,d,l,f,y.x,y.y)&&sd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ad(s,u,c,d,l,f,b.x,b.y)&&sd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ad(s,u,c,d,l,f,y.x,y.y)&&sd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ad(s,u,c,d,l,f,b.x,b.y)&&sd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cd(r,i)&&ld(r,n,n.next,i)&&pd(r,i)&&pd(i,r)&&(t.push(r.i,n.i,i.i),_d(n),_d(n.next),n=e=i),n=n.next}while(n!==e);return gu(n)}function xu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&od(o,e)){let s=hd(o,e);o=gu(o,o.next),s=gu(s,s.next),_u(o,t,n,r,i,a,0),_u(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Su(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=hu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rd(o))}i.sort(Cu);for(let e=0;e<i.length;e++)n=wu(i[e],n);return n}function Cu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wu(e,t){let n=Tu(e,t);if(!n)return t;let r=hd(n,e);return gu(r,r.next),gu(n,n.next)}function Tu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cd(e,n))return n;do{if(cd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&id(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);pd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Eu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Eu(e,t){return sd(e.prev,e,t.prev)<0&&sd(t.next,e,e.next)<0}function ed(e,t,n,r){let i=e;do i.z===0&&(i.z=nd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,td(i)}function td(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function nd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function id(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ad(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&id(e,t,n,r,i,a,o,s)}function od(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!fd(e,t)&&(pd(e,t)&&pd(t,e)&&md(e,t)&&(sd(e.prev,e,t.prev)||sd(e,t.prev,t))||cd(e,t)&&sd(e.prev,e,e.next)>0&&sd(t.prev,t,t.next)>0)}function sd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cd(e,t){return e.x===t.x&&e.y===t.y}function ld(e,t,n,r){let i=dd(sd(e,t,n)),a=dd(sd(e,t,r)),o=dd(sd(n,r,e)),s=dd(sd(n,r,t));return!!(i!==a&&o!==s||i===0&&ud(e,n,t)||a===0&&ud(e,r,t)||o===0&&ud(n,e,r)||s===0&&ud(n,t,r))}function ud(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function dd(e){return e>0?1:e<0?-1:0}function fd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ld(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function pd(e,t){return sd(e.prev,e,e.next)<0?sd(e,t,e.next)>=0&&sd(e,e.prev,t)>=0:sd(e,t,e.prev)<0||sd(e,e.next,t)<0}function md(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function hd(e,t){let n=vd(e.i,e.x,e.y),r=vd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gd(e,t,n,r){let i=vd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _d(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var bd=class{static triangulate(e,t,n=2){return mu(e,t,n)}},xd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Sd(e),Cd(n,e);let a=e.length;t.forEach(Sd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Cd(n,t[e]);let o=bd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Sd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Cd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var wd=class e extends To{constructor(e=new pu([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Td:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;xd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];xd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=xd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=xd.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Ed(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new uu[i.type]().fromJSON(i)),new e(r,t.options)}},Td={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function Ed(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ef=class e extends gl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tf=class e extends To{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=G(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`uv`,new X(o,2)),this.setAttribute(`normal`,new X(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nf=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rf=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},af=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},of=class e extends To{constructor(e=new cu(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new uu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lf(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cf(e){let t={};for(let n=0;n<e.length;n++){let r=sf(e[n]);for(let e in r)t[e]=r[e]}return t}function lf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function df(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tr.workingColorSpace}var ff={clone:sf,merge:cf},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hf=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sf(e.uniforms),this.uniformsGroups=uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new wn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gf=class extends hf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_f=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vf=class extends _f{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return G(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yf=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bf=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wf=class extends Cf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tf=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ef=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ep=class extends Cf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rp(n,t,g,y,r);i[p]=tp(x,o,_,b,m)}return i}};function tp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function np(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=np(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ip=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xf(t,this.TimeBufferType),this.values=xf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xf(e.times,Array),values:xf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sf(e.settings)&&(n.settings={inTangents:xf(e.settings.inTangents,Array),outTangents:xf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ep(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sf(this.settings)&&(ap(this.settings.inTangents,e),ap(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sf(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Tt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ap(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function op(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ip.prototype.ValueTypeName=``,ip.prototype.TimeBufferType=Float32Array,ip.prototype.ValueBufferType=Float32Array,ip.prototype.DefaultInterpolation=ct;var sp=class extends ip{constructor(e,t,n){super(e,t,n)}};sp.prototype.ValueTypeName=`bool`,sp.prototype.ValueBufferType=Array,sp.prototype.DefaultInterpolation=st,sp.prototype.InterpolantFactoryMethodLinear=void 0,sp.prototype.InterpolantFactoryMethodSmooth=void 0;var cp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}};cp.prototype.ValueTypeName=`color`;var lp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}};lp.prototype.ValueTypeName=`number`;var up=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},dp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new up(this.times,this.values,this.getValueSize(),e)}};dp.prototype.ValueTypeName=`quaternion`,dp.prototype.InterpolantFactoryMethodSmooth=void 0;var fp=class extends ip{constructor(e,t,n){super(e,t,n)}};fp.prototype.ValueTypeName=`string`,fp.prototype.ValueBufferType=Array,fp.prototype.DefaultInterpolation=st,fp.prototype.InterpolantFactoryMethodLinear=void 0,fp.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}};pp.prototype.ValueTypeName=`vector`;var mp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(hp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!hp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function hp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var gp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_p=class{constructor(e){this.manager=e===void 0?gp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_p.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var vp=new WeakMap,yp=class extends _p{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=mp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=vp.get(a);e===void 0&&(e=[],vp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Et(`img`);function s(){l(),t&&t(this);let n=vp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}vp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),mp.remove(`image:${e}`);let n=vp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}vp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},bp=class extends _p{constructor(e){super(e)}load(e,t,n,r){let i=new dr,a=new yp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},xp=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sp=class extends xp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cp=new J,wp=new q,Tp=new q,Ep=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new fr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},em=new q,tm=new xn,nm=new q,rm=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(em,tm,nm),nm.x===1&&nm.y===1&&nm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(em,tm,nm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(em,tm,nm),nm.x===1&&nm.y===1&&nm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(em,tm,nm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},im=new q,am=new K,om=new K,sm=class extends rm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){im.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(im.x,im.y).multiplyScalar(-e/im.z),im.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(im.x,im.y).multiplyScalar(-e/im.z)}getViewSize(e,t){return this.getViewBounds(e,am,om),t.subVectors(om,am)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cm=class extends Ep{constructor(){super(new sm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},lm=class extends xp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new cm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},um=class extends Ep{constructor(){super(new sm(90,1,.5,500)),this.isPointLightShadow=!0}},dm=class extends xp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fm=class extends rm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pm=class extends Ep{constructor(){super(new fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mm=class extends xp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new pm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hm=-90,gm=1,_m=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sm(hm,gm,e,t);r.layers=this.layers,this.add(r);let i=new sm(hm,gm,e,t);i.layers=this.layers,this.add(i);let a=new sm(hm,gm,e,t);a.layers=this.layers,this.add(a);let o=new sm(hm,gm,e,t);o.layers=this.layers,this.add(o);let s=new sm(hm,gm,e,t);s.layers=this.layers,this.add(s);let c=new sm(hm,gm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vm=class extends sm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ym=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bm(){this._document.hidden===!1&&this.reset()}var xm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sm=`[^\\[\\]\\.:\\/]`,Cm=`((?:WC+[\\/:])*)`.replace(`WC`,Sm),wm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sm),Tm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sm),Em=RegExp(`^`+Cm+`([^\\[\\]:\\/]+)?`+wm+Tm+`$`),eh=[`material`,`materials`,`bones`,`map`],th=[`__proto__`,`constructor`,`prototype`],nh=class{constructor(e,t,n){let r=n||rh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xm,``)}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);eh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(th.includes(r)||th.includes(n.objectIndex)||th.includes(i)||th.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rh.Composite=nh,rh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rh.prototype.GetterByBindingType=[rh.prototype._getValue_direct,rh.prototype._getValue_array,rh.prototype._getValue_arrayElement,rh.prototype._getValue_toArray],rh.prototype.SetterByBindingTypeAndVersioning=[[rh.prototype._setValue_direct,rh.prototype._setValue_direct_setNeedsUpdate,rh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rh.prototype._setValue_array,rh.prototype._setValue_array_setNeedsUpdate,rh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rh.prototype._setValue_arrayElement,rh.prototype._setValue_arrayElement_setNeedsUpdate,rh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rh.prototype._setValue_fromArray,rh.prototype._setValue_fromArray_setNeedsUpdate,rh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ih=new J,ah=class{constructor(e,t,n=0,r=1/0){this.ray=new ls(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ei,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):W(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ih),this}intersectObject(e,t=!0,n=[]){return sh(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)sh(e[r],this,n,t);return n.sort(oh),n}};function oh(e,t){return e.distance-t.distance}function sh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)sh(r[e],t,n,!0)}}a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function ch(e,t,n,r){let i=lh(r);switch(n){case j:return e*t;case I:case ee:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case re:return e*t*4/i.components*i.byteLength;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case R:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case z:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case B:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case V:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case H:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lh(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function uh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var fh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ph=class extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ol(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new dl(5,5,5),i=new hf({name:`CubemapFromEquirect`,uniforms:sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new _m(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _m(1,10,null),this._boxMesh=new tc(new dl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(e,t,n){return new ph(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:_t,depthBuffer:n})}function gh(e,t,n){return new hf({name:e,uniforms:t,vertexShader:fh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(e){return gh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vh(e){return gh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yh=256,bh=256,xh=512,Sh=class{constructor(e){this._cubeMapGenerator=new mh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gn(6/i),16),yh),o=Math.min(2*a,bh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ch());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gn(n),bh),xh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ch(){return gh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wn}},envmap:{envMap:{value:null},envMapRotation:{value:new wn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wn},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0},uvTransform:{value:new wn}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}}},wh={basic:{uniforms:cf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:fh.meshbasic_vert,fragmentShader:fh.meshbasic_frag},lambert:{uniforms:cf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:fh.meshlambert_vert,fragmentShader:fh.meshlambert_frag},phong:{uniforms:cf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fh.meshphong_vert,fragmentShader:fh.meshphong_frag},standard:{uniforms:cf([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag},toon:{uniforms:cf([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:fh.meshtoon_vert,fragmentShader:fh.meshtoon_frag},matcap:{uniforms:cf([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:fh.meshmatcap_vert,fragmentShader:fh.meshmatcap_frag},points:{uniforms:cf([Z.points,Z.fog]),vertexShader:fh.points_vert,fragmentShader:fh.points_frag},dashed:{uniforms:cf([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fh.linedashed_vert,fragmentShader:fh.linedashed_frag},depth:{uniforms:cf([Z.common,Z.displacementmap]),vertexShader:fh.depth_vert,fragmentShader:fh.depth_frag},normal:{uniforms:cf([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:fh.meshnormal_vert,fragmentShader:fh.meshnormal_frag},sprite:{uniforms:cf([Z.sprite,Z.fog]),vertexShader:fh.sprite_vert,fragmentShader:fh.sprite_frag},background:{uniforms:{uvTransform:{value:new wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fh.background_vert,fragmentShader:fh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wn}},vertexShader:fh.backgroundCube_vert,fragmentShader:fh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fh.cube_vert,fragmentShader:fh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fh.equirect_vert,fragmentShader:fh.equirect_frag},distance:{uniforms:cf([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fh.distance_vert,fragmentShader:fh.distance_frag},shadow:{uniforms:cf([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:fh.shadow_vert,fragmentShader:fh.shadow_frag}};wh.physical={uniforms:cf([wh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wn},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wn},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wn},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wn},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wn},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wn}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag};var Th={r:0,b:0,g:0},Eh=new J,eg=new wn;eg.set(-1,0,0,0,1,0,0,0,1);function tg(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Th,df(e)),n.buffers.color.setClear(Th.r,Th.g,Th.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new tc(new dl(1,1,1),new hf({name:`BackgroundCubeMaterial`,uniforms:sf(wh.backgroundCube.uniforms),vertexShader:wh.backgroundCube.vertexShader,fragmentShader:wh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Eh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eg),l.material.toneMapped=tr.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tc(new nf(2,2),new hf({name:`BackgroundMaterial`,uniforms:sf(wh.background.uniforms),vertexShader:wh.background.vertexShader,fragmentShader:wh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tr.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ng(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function rg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ig(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ag(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ns,s=new wn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var og=256,sg=3,cg=20,lg=256,ug=16,dg=3,fg=new q,pg=new Y,mg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pg));let h=new _m(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(og,gn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-sg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=gg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ug);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_g());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function hg(){return gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gg(){return gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ug}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _g(){return gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ph(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new mg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?uo:lo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cg(e,t,n){let r=new WeakMap,i=new fr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hr(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Tg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eg(e,t,n,r,i,a){let o=new mr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new gf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new tc(u,d),p=new fm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new mr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cl(t,n),a===!0&&(l.format=F,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var e_=new dr,t_=new cl(1,1),n_=new ll(1),r_=new hr,i_=new gr,a_=new ol,o_=[],s_=[],c_=new Float32Array(16),l_=new Float32Array(9),u_=new Float32Array(4);function d_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o_[i];if(a===void 0&&(a=new Float32Array(i),o_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m_(e,t){let n=s_[t];n===void 0&&(n=new Int32Array(t),s_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2fv(this.addr,t),p_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f_(n,t))return;e.uniform3fv(this.addr,t),p_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4fv(this.addr,t),p_(n,t)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;u_.set(r),e.uniformMatrix2fv(this.addr,!1,u_),p_(n,r)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;l_.set(r),e.uniformMatrix3fv(this.addr,!1,l_),p_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;c_.set(r),e.uniformMatrix4fv(this.addr,!1,c_),p_(n,r)}}function S_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2iv(this.addr,t),p_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f_(n,t))return;e.uniform3iv(this.addr,t),p_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4iv(this.addr,t),p_(n,t)}}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2uiv(this.addr,t),p_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f_(n,t))return;e.uniform3uiv(this.addr,t),p_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4uiv(this.addr,t),p_(n,t)}}function r1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r1(t_):e_,n.setTexture2D(t||a,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i_,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r1(n_):a_,n.setTextureCube(t||a,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r_,i)}function c1(e){switch(e){case 5126:return h_;case 35664:return g_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return b_;case 35676:return x_;case 5124:case 35670:return S_;case 35667:case 35671:return C_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return s1}}function l1(e,t){e.uniform1fv(this.addr,t)}function u1(e,t){let n=d_(t,this.size,2);e.uniform2fv(this.addr,n)}function d1(e,t){let n=d_(t,this.size,3);e.uniform3fv(this.addr,n)}function f1(e,t){let n=d_(t,this.size,4);e.uniform4fv(this.addr,n)}function p1(e,t){let n=d_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m1(e,t){let n=d_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h1(e,t){let n=d_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g1(e,t){e.uniform1iv(this.addr,t)}function _1(e,t){e.uniform2iv(this.addr,t)}function v1(e,t){e.uniform3iv(this.addr,t)}function y1(e,t){e.uniform4iv(this.addr,t)}function b1(e,t){e.uniform1uiv(this.addr,t)}function x1(e,t){e.uniform2uiv(this.addr,t)}function S1(e,t){e.uniform3uiv(this.addr,t)}function C1(e,t){e.uniform4uiv(this.addr,t)}function w1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i),o;f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r1(t_):e_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i);f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i_,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i),o;f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r1(n_):a_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=m_(n,i);f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r_,a[e])}function t0(e){switch(e){case 5126:return l1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return h1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return x1;case 36295:return S1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return e0}}var n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t0(t.type)}},i0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a0=/(\w+)(\])?(\[|\.)?/g;function o0(e,t){e.seq.push(t),e.map[t.id]=t}function s0(e,t,n){let r=e.name,i=r.length;for(a0.lastIndex=0;;){let a=a0.exec(r),o=a0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o0(n,l===void 0?new n0(s,e,t):new r0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i0(s),o0(n,e)),n=e}}}var c0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u0=37297,d0=0;function f0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var p0=new wn;function m0(e){tr._getMatrix(p0,tr.workingColorSpace,e);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(tr.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function h0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+f0(e.getShaderSource(t),r)}return i}var g0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_0=new q;function v0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function y0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function b0(e){return e!==``}function x0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function S0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function w0(e){return e.replace(C0,T0)}function T0(e,t){let n=fh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return w0(n)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(e){return e.replace(E0,tv)}function tv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},iv={302:`ENVMAP_MODE_REFRACTION`},av={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ov(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:iv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:av[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(b0).join(`
`),p=v0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(g+=`
`)):(h=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(b0).join(`
`),g=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g0[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fh.colorspace_pars_fragment,function(e,t){let n=m0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tr.getLuminanceCoefficients(_0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_0.x.toFixed(4)}, ${_0.y.toFixed(4)}, ${_0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(b0).join(`
`)),o=w0(o),o=x0(o,n),o=S0(o,n),s=w0(s),s=x0(s,n),s=S0(s,n),o=ev(o),s=ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=l0(i,i.VERTEX_SHADER,v),x=l0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h0(i,b,`vertex`),n=h0(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new c0(i,m),w=y0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,u0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sv=0,cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lv(e),t.set(e,n)),n}},lv=class{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}};function uv(e,t,n,r,i,a){let o=new ei,s=new cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,L=!!i.displacementMap,R=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,z=le&&!!i.clearcoatNormalMap,ve=le&&!!i.clearcoatRoughnessMap,ye=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=he&&!!i.transmissionMap,tt=he&&!!i.thicknessMap,nt=!!i.gradientMap,B=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,V=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=e.toneMapping);let ot=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ot.length-1:null,envMapSize:te?ot[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:L,emissiveMap:R,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:z,clearcoatRoughnessMap:ve,diffuseRoughness:ue,diffuseRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:z&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wh[t];n=ff.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ov(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function dv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fv),r.length>1&&r.sort(t||pv),i.length>1&&i.sort(t||pv)}}}function hv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mv,e.set(t,[i])):n>=r.length?(i=new mv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function _v(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var vv=0;function yv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bv(e){let t=new gv,n=_v(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(yv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=vv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function xv(e){let t=new bv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Sv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xv(e),t.set(n,[a])):r>=i.length?(a=new xv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ev=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],ey=new J,ty=new q,ny=new q;function ry(e,t,n){let r=new _c,i=new K,a=new K,o=new fr,s=new yf,c=new bf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new hf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Cv,fragmentShader:wv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new To;g.setAttribute(`position`,new co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tc(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mr(i.x,i.y,{format:te,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cl(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=P,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new ph(i.x),d.map.depthTexture=new ll(i.x,C)):(d.map=new mr(i.x,i.y),d.map.depthTexture=new cl(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=P,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ty.setFromMatrixPosition(l.matrixWorld),e.position.copy(ty),ny.copy(e.position),ny.add(Tv[t]),e.up.copy(Ev[t]),e.lookAt(ny),e.updateMatrixWorld(),n.makeTranslation(-ty.x,-ty.y,-ty.z),ey.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ey,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new mr(i.x,i.y,{format:te,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function iy(e,t){let n=new function(){let t=!1,n=new fr,r=null,i=new fr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new fr().fromArray(F),te=new fr().fromArray(I);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ie(e.CULL_FACE),oe(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ay(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Et(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:tr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,ee),I(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),I(e),L(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function L(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let R=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ue={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&an(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=oe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=tr.getPrimaries(tr.workingColorSpace),r=o.colorSpace===``?null:tr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=we(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===F,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&he(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=ch(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=ch(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=tr.getPrimaries(tr.workingColorSpace),r=o.colorSpace===``?null:tr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===F,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=R;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function oy(e,t){return{convert:function(n,r=``){let i,a=tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ly=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ul(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hf({vertexShader:sy,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tc(new nf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uy=class extends cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ly,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new K,T=null,E=null,D=new sm;D.viewport=new fr;let k=new sm;k.viewport=new fr;let A=[D,k],j=new vm,M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new xi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new xi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new xi,x[e]=t),t.getHandSpace()};function ee(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,I=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?F:P,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new mr(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new cl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new mr(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||I!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,I=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,j,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ae=null,L=new uh;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new sm,o.layers.enable(n),o.viewport=new fr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ul,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},dy=new J,fy=new wn;fy.set(-1,0,0,0,1,0,0,0,1);function py(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,df(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function my(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gy=null;function _y(){return gy===null&&(gy=new ic(hy,16,16,te,T),gy.name=`DFG_LUT`,gy.minFilter=h,gy.magFilter=h,gy.wrapS=u,gy.wrapT=u,gy.generateMipmaps=!1,gy.needsUpdate=!0),gy}var vy=class{constructor(e={}){let{canvas:t=en(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([re,ne,ee]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,I=null,te=null,ie=null;this._outputColorSpace=gt;let ae=0,L=0,R=null,oe=-1,se=null,ce=new fr,le=new fr,ue=null,de=new Y(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,z=new fr(0,0,pe,me),ve=new fr(0,0,pe,me),ye=!1,be=new _c,xe=new yc,Se=!1,Ce=!1,we=new J,Te=new q,Ee=new fr,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return R===null?he:1}let B=n;function rt(e,n){return t.getContext(e,n)}let it,at,V,ot,H,st,ct,lt,ut,dt,ft,pt,mt,ht,_t,vt,yt,bt,xt,St,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,an,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),B===null){let t=`webgl2`;if((B=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tn()}catch(e){throw t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),W(`WebGLRenderer: `+e.message),e}function tn(){it=new yg(B),it.init(),wt=new oy(B,it),at=new ig(B,it,e,wt),V=new iy(B,it),at.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),I=B.createFramebuffer(),te=B.createFramebuffer(),ie=B.createFramebuffer(),ot=new Sg(B),H=new dv,st=new ay(B,it,V,H,at,wt,ot),ct=new vg(N),lt=new dh(B),Tt=new ng(B,lt),ut=new bg(B,lt,ot,Tt),dt=new wg(B,ut,lt,Tt,ot),bt=new Cg(B,at,st),_t=new ag(H),ft=new uv(N,ct,it,at,Tt,_t),pt=new py(N,H),mt=new hv,ht=new Sv(it),yt=new tg(N,ct,V,dt,p,s),vt=new ry(N,dt,at),Et=new my(B,ot,at,V),xt=new rg(B,it,ot),St=new xg(B,it,ot),ot.programs=ft.programs,N.capabilities=at,N.extensions=it,N.properties=H,N.renderLists=mt,N.shadowMap=vt,N.state=V,N.info=ot}m!==1009&&(M=new Eg(m,t.width,t.height,o,r,i));let rn=new uy(N,B);this.xr=rn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){rn.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(z)},this.setViewport=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),V.viewport(ce.copy(z).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(le.copy(ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=h.has(t)}if(e){let e=R.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,B.clearBufferiv(B.COLOR,0,b))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),M!==null&&M.dispose(),yt.dispose(),mt.dispose(),ht.dispose(),st.dispose(),H.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),Tt.dispose(),Et.dispose(),ft.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,fn),rn.removeEventListener(`sessionend`,pn),G.stop()};function an(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),P=!0}function sn(){nn(`WebGLRenderer: Context Restored.`),P=!1;let e=ot.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;tn(),ot.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function cn(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ft.releaseShaderCache(e)})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=lt.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*nt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function un(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Se===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=ht.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),Ce=this.localClippingEnabled,(Se=_t.init(this.clippingPlanes,Ce))===!0&&_t.setGlobalState(this.clippingPlanes,t),F!==null&&vt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){G.stop()}function pn(){G.start()}let G=new uh;G.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&G.setContext(self),this.setAnimationLoop=function(e){dn=e,rn.setAnimationLoop(e),e===null?G.stop():G.start()},rn.addEventListener(`sessionstart`,fn),rn.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=M!==null&&(R===null||n)&&M.begin(N,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,R),k=ht.get(e,j.length),k.init(t),k.state.textureUnits=st.getTextureUnits(),j.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,Ct,t.reversedDepth),Ce=this.localClippingEnabled,Se=_t.init(this.clippingPlanes,Ce),w=mt.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,N.sortObjects)}mn(e,t,0,N.sortObjects),w.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&w.sort(ge,_e),(tt=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&yt.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&_t.beginShadows();let i=k.state.shadowsArray;if(vt.render(i,e,t),Se===!0&&_t.endShadows(),(r&&M.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);tt&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(w,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),tt&&yt.render(e),hn(w,e,t)}R!==null&&L===0&&(st.updateMultisampleRenderTarget(R),st.updateRenderTargetMipmap(R)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),Tt.resetDefaultState(),oe=-1,se=null,j.pop(),j.length>0?(k=j[j.length-1],st.setTextureUnits(k.state.textureUnits),Se===!0&&_t.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=dt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&w.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Se===!0&&_t.setGlobalState(N.clippingPlanes,n),r&&V.viewport(ce.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new mr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(de),(fe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),tt&&yt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Se===!0&&_t.setGlobalState(N.clippingPlanes,r),_n(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(de,fe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=et);let r=H.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=ft.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function K(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=et),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?N.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=k.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===oe;_t.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?K(r,t,i,s,h):bn(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(V.useProgram(C.program)&&(E=T=w=!0),r.id!==oe&&(oe=r.id,T=!0),w||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(B,`projectionMatrix`,e.projectionMatrix),D.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&D.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(B,`sunShadowMap`,y.state.sunShadowMap,st),y.state.directionalShadowMap.length>0&&D.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,st),y.state.spotShadowMap.length>0&&D.setValue(B,`spotShadowMap`,y.state.spotShadowMap,st),y.state.pointShadowMap.length>0&&D.setValue(B,`pointShadowMap`,y.state.pointShadowMap,st)),i.isSkinnedMesh){D.setOptional(B,i,`bindMatrix`),D.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(B,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(D.setOptional(B,i,`batchingTexture`),D.setValue(B,`batchingTexture`,i._matricesTexture,st),D.setOptional(B,i,`batchingIdTexture`),D.setValue(B,`batchingIdTexture`,i._indirectTexture,st),D.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(B,`batchingColorTexture`,i._colorsTexture,st));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&bt.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=_y()),T){if(D.setValue(B,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&wn(O,E),a&&r.fog===!0&&pt.refreshFogUniforms(O,a),pt.refreshMaterialUniforms(O,r,he,me,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}c0.upload(B,xn(v),O,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c0.upload(B,xn(v),O,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(B,`center`,i.center),D.setValue(B,`modelViewMatrix`,i.modelViewMatrix),D.setValue(B,`normalMatrix`,i.normalMatrix),D.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,C),Et.bind(n,C)}}return C}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ae=t,L=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,V.viewport(ce),V.scissor(le),V.setScissorTest(ue),oe=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(z).multiplyScalar(he).round(),le.copy(ve).multiplyScalar(he).round(),ue=ye;if(n!==0&&(r=I),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ce),V.scissor(le),V.setScissorTest(ue),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Tn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await on(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,te),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ae=0,L=0,R=null,V.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=tr._getUnpackColorSpace()}},yy=`./models/`,by=async(e,t=4)=>{let n=await new bp().loadAsync(yy+e+`.webp`);return n.colorSpace=gt,n.flipY=!1,n.anisotropy=t,n},xy=async e=>(await fetch(yy+e+`.bin`)).arrayBuffer(),Sy=async e=>(await fetch(yy+e+`.json`)).json(),Cy=(e,t,n,r,i,a,o,s)=>(e.setAttribute(t,new co(new n(r,i,a*o),o,s)),i+a*o*n.BYTES_PER_ELEMENT);async function wy(){let[e,t]=await Promise.all([Sy(`vehicles`),Sy(`people`)]),n={},r={},i={},a=e=>i[e]||(i[e]=by(e));return await Promise.all([...Object.entries(e).map(async([e,t])=>{let[r,i]=await Promise.all([xy(e),by(e)]),a=new To,o=Cy(a,`position`,Int16Array,r,0,t.v,4,!0);o=Cy(a,`normal`,Int8Array,r,o,t.v,4,!0),o=Cy(a,`uv`,Uint16Array,r,o,t.v,2,!0),o=Cy(a,`aK`,Uint8Array,r,o,t.v,4,!1),a.setIndex(new co(new Uint16Array(r,o,t.i),1)),n[e]={g:a,map:i,s:t.s,size:t.size}}),...Object.entries(t.people).map(async([e,n])=>{let[i,o]=await Promise.all([xy(e),a(n.tex)]),s=new To,c=Cy(s,`position`,Int16Array,i,0,n.v,4,!0);c=Cy(s,`normal`,Int8Array,i,c,n.v,4,!0),c=Cy(s,`uv`,Uint16Array,i,c,n.v,2,!0),c=Cy(s,`aBI`,Uint8Array,i,c,n.v,4,!1),c=Cy(s,`aBW`,Uint8Array,i,c,n.v,4,!0),s.setIndex(new co(new Uint16Array(i,c,n.i),1)),c+=n.i*2;let l=new Float32Array(n.v),u=new Int16Array(i,0,n.v*4);for(let e=0;e<n.v;e++)l[e]=u[e*4+3];s.setAttribute(`aR`,new co(l,1));let d=new ic(new Uint16Array(i.slice(c)),t.bones*3,t.frames,N,T);d.needsUpdate=!0,r[e]={g:s,map:o,pose:d,stride:n.stride,h:n.h}})]),{vehicles:n,people:r,clips:t.clips}}function Ty(e,t,n,r){let i=t.vehicles[n],a=new vf({map:i.map,roughness:.4,metalness:.15,clearcoat:n===`cart`||n===`bicycle`?0:.7,clearcoatRoughness:.12,side:2});a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aK; varying float vGl; varying vec3 vPaint;`).replace(`#include <color_vertex>`,`vGl = aK.x; vPaint = instanceColor.rgb;`).replace(`#include <begin_vertex>`,`vec3 transformed = position * ${i.s.toFixed(5)};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGl; varying vec3 vPaint; float pnt = 0.;`).replace(`#include <map_fragment>`,`vec4 tx = texture2D(map, vMapUv); pnt = clamp(2. - 2. * tx.a, 0., 1.); diffuseColor.rgb = vGl > 1.5 ? vec3(.6, .61, .62) : vGl > .5 ? vec3(.012, .015, .017) : tx.rgb * mix(vec3(1.), vPaint * 1.7, pnt);`).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vGl > 1.5 ? .24 : vGl > .5 ? .05 : mix(.72, roughness, pnt);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vGl > 1.5 ? .9 : metalness * pnt;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= clamp(max(pnt, vGl), 0., 1.);
#endif`)},a.customProgramCacheKey=()=>`veh`+n;let o=new yf({depthPacking:ht});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position * ${i.s.toFixed(5)};`)},o.customProgramCacheKey=()=>`vehd`+n;let s=new pc(i.g,a,r);return s.customDepthMaterial=o,s.setColorAt(0,new Y(1,1,1)),s.instanceColor.setUsage(St),s.instanceMatrix.setUsage(St),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.count=0,e.add(s),{im:s,max:r,n:0,begin(){this.n=0},add(e,t){return this.n>=r?!1:(s.setMatrixAt(this.n,e),s.setColorAt(this.n++,t),!0)},end(){s.count=this.n,s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}}}var Ey=e=>`attribute vec4 aBI, aBW; attribute float aR; attribute vec4 iF; uniform sampler2D uPose; varying float vR; varying vec3 vRest;
mat4 bn(float b, float f){ // Keep the umbrella arm steady using the first idle pose.
  bool grip=iF.w>.5 && b>=7. && b<=9.;
  int x = int(b + .5) * 3, y = grip?${e}:int(f + .5); mat4 bone=transpose(mat4(texelFetch(uPose, ivec2(x, y), 0), texelFetch(uPose, ivec2(x + 1, y), 0), texelFetch(uPose, ivec2(x + 2, y), 0), vec4(0., 0., 0., 1.)));
  if(grip && b>=8.){
    vec3 elbow=vec3(0.,1.08,-.06);
    bone[3].xyz-=elbow;
    for(int j=0;j<4;j++)bone[j].yz=mat2(-.15,-.989,.989,-.15)*bone[j].yz;
    bone[3].xyz+=elbow;
  }
  return bone;
}
mat4 sk(float f){ return bn(aBI.x, f) * aBW.x + bn(aBI.y, f) * aBW.y + bn(aBI.z, f) * aBW.z + bn(aBI.w, f) * aBW.w; }
mat4 pose(){ return iF.z < .01 ? sk(iF.x) : sk(iF.x) * (1. - iF.z) + sk(iF.y) * iF.z; }`;function e2(e,t,n,r,i=!1){let a=Ey(t.clips.idle[0]),o=t.people[n],s=n===`monk`,c=i?o.g.clone():o.g,l=(e,t)=>{let n=new ac(new Float32Array(r*t),t).setUsage(St);return c.setAttribute(e,n),n},u=l(`iF`,4),d=l(`iTint`,3),f=l(`iGar`,3),p=new _f({map:o.map,roughness:.8,side:2,envMapIntensity:.9});p.onBeforeCompile=e=>{e.uniforms.uPose={value:o.pose},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+a+`attribute vec3 iTint, iGar; varying vec3 vT, vG;`).replace(`#include <beginnormal_vertex>`,`mat4 bm = pose(); vec3 objectNormal = mat3(bm) * normal;`).replace(`#include <begin_vertex>`,`vRest = position * 2.2; vec3 transformed = (bm * vec4(vRest, 1.)).xyz; vR = aR; vT = iTint; vG = iGar;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vR; varying vec3 vRest, vT, vG; float rgh = .85;`).replace(`#include <map_fragment>`,`vec4 tx = texture2D(map, vMapUv); float a = clamp(tx.a * 2. - 1., 0., 1.); vec3 c = tx.rgb;
      if (vR > 1.5 && vR < 2.5) { if (a < .45) discard; c *= .7; rgh = .8; }
      else if (vR < .5) { float cl = smoothstep(.3, .7, a); ${s?`c = vRest.y < .1 ? vec3(.05, .028, .016) : mix(c, vec3(.52, .125, .012) * (.4 + .9 * sqrt(dot(c, vec3(.33)))), cl);`:n.startsWith(`sinh`)?`c = vRest.y < .97 && vRest.y > .1 && abs(vRest.x) < .3 ? vG * .8 : c * mix(vec3(1.), vT, cl);`:`c *= mix(vec3(1.), vT, cl);`} rgh = mix(.55, .9, cl); }
      else if (vR < 1.5) { rgh = .52; ${s?`float hr = max(smoothstep(1.738, 1.762, vRest.y), smoothstep(.055, .03, vRest.z) * smoothstep(1.6, 1.66, vRest.y)); c = mix(c, vec3(.35, .135, .065), hr * .93);`:``} }
      else if (vR < 3.5) { ${s?`c = vec3(.52, .125, .012) * (.74 + .26 * sin(vMapUv.x * 56. + vMapUv.y * 9.));`:`c = vG; float y = vMapUv.y; float hm = smoothstep(.80, .805, y) * smoothstep(.985, .98, y); vec3 gold = vec3(.40, .23, .05); float zig = step(.5, fract(y * 34.)) * .6 + .4 * step(.25, abs(fract(vMapUv.x * 26.) - .5)); c = mix(c * (.9 + .1 * step(.5, fract(vMapUv.x * 60.))), mix(c * .5, gold, zig), hm);`} rgh = .7; }
      else if (vR < 4.5) { c = vec3(.34, .135, .065); rgh = .55; } else { c = vec3(.02, .018, .017); rgh = .35; }
      diffuseColor.rgb = c;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rgh;`)},p.customProgramCacheKey=()=>`ppl`+(s?`m`:n.startsWith(`sinh`)?`s`:``);let m=new yf({depthPacking:ht});m.onBeforeCompile=e=>{e.uniforms.uPose={value:o.pose},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+a).replace(`#include <begin_vertex>`,`vec3 transformed = (pose() * vec4(position * 2.2 + normal * (position.y < .25 ? .02 : 0.), 1.)).xyz;`)},m.customProgramCacheKey=()=>`ppld`;let h=new pc(c,p,r);return h.customDepthMaterial=m,h.instanceMatrix.setUsage(St),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,h.count=0,e.add(h),{im:h,n:0,stride:o.stride,begin(){this.n=0},add(e,t,n,i,a=!1){if(this.n>=r)return!1;let o=this.n++;return h.setMatrixAt(o,e),u.setXYZW(o,...t,+!!a),d.setXYZ(o,...n),f.setXYZ(o,...i),!0},end(){h.count=this.n,h.instanceMatrix.needsUpdate=u.needsUpdate=d.needsUpdate=f.needsUpdate=!0}}}var t2=(e,t,n)=>bn.smoothstep(e,t,n);function n2(e,t,n){for(let r of[e.im.material,e.im.customDepthMaterial]){let e=r.onBeforeCompile,i=r.customProgramCacheKey();r.onBeforeCompile=r=>{e(r),r.uniforms.entrySide=n,r.vertexShader=`varying vec3 doorPoint;
`+r.vertexShader.replace(`#include <project_vertex>`,`doorPoint = position.xyz;
#include <project_vertex>`),r.fragmentShader=`varying vec3 doorPoint; uniform vec4 entrySide;
`+r.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        vec3 p = doorPoint * entrySide.w;
        float y = p.y / entrySide.z;
        float z = p.z / entrySide.y;
        bool door = p.x * entrySide.x > 0.32 && y > .20 && y < .90 &&
          z > -.085 && z < .205 - .13 * smoothstep(.58,.94,y);
        if (${t?`!door`:`door`}) discard;`)},r.customProgramCacheKey=()=>i+(t?`-panel`:`-opening`)}}function r2(e,t){let n=e2(e,t,`Male_Adult_08`,1,!0),r={value:0},i={value:1};for(let e of[n.im.material,n.im.customDepthMaterial]){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.onBeforeCompile=e=>{t(e),e.uniforms.legSwing=r,e.uniforms.mountingSide=i,e.vertexShader=`uniform float legSwing, mountingSide;
`+e.vertexShader.replace(`#include <project_vertex>`,`
        float leg = smoothstep(.01,.12,-position.x*2.2*mountingSide) * (1.-smoothstep(.35,.89,position.y*2.2));
        transformed.y += leg * legSwing * .63;
        transformed.z -= leg * legSwing * .34;
        #include <project_vertex>`)},e.customProgramCacheKey=()=>n+`-mount`}let a=t.clips,o=new J,s=new J,c=new J,l=new J,u=new q,d=new q,f=new Map,p=[.66,.88,.82],m=[.13,.18,.19],h=null;function g(e,t,r,i=a.idle[0]){n.begin(),n.add(e,[i,r,t],p,m),n.end()}return{get active(){return!!h},start(n,r,i,a,s,c,u){l.makeRotationY(n.a).setPosition(n.x,0,n.z);let d=new q(r.x,0,r.z).applyMatrix4(o.copy(l).invert()),p=Math.sign(d.x)||1,[m,g,_]=t.vehicles[a].size,v=a!==`scooter`&&a!==`tuktuk`,y;if(v){if(!f.has(a)){let n={value:new fr},r=Ty(e,t,a,1),i=Ty(e,t,a,1);n2(r,!1,n),n2(i,!0,n),f.set(a,{body:r,door:i,uniform:n})}(y=f.get(a)).uniform.value.set(p,_,g,t.vehicles[a].s),i.im.visible=!1}h={foot:d,side:p,width:m,height:g,length:_,name:a,model:i,panels:y,paint:s,entering:c,finish:u,time:0}},update(e,t,f,p){if(!h){p?g(o.makeRotationY(f.a).setPosition(f.x,0,f.z),1,a.scoot[0]):n.im.count&&(n.begin(),n.end());return}let m=h;m.time+=e;let _=Math.min(1,m.time/1.65),v=m.entering?_:1-_,y=t2(v,.24,.79),b=t2(v,0,.31),x=m.name===`scooter`,S=m.side;i.value=S,r.value=x?Math.sin(Math.PI*y):0;let C=S*(m.width/2+(x?.2:.44)),w=bn.lerp(bn.lerp(m.foot.x,C,b),x?0:S*.31,y),T=bn.lerp(bn.lerp(m.foot.z,-.25,b),0,y);if(s.makeRotationY(-S*.9*(1-y)).setPosition(w,x?.12*Math.sin(Math.PI*y):0,T),g(o.multiplyMatrices(l,s),y,x?a.scoot[0]:a.drive[0],a.walk[0]+Math.round(b*18)),m.panels){let e=t2(v,.07,.35)*(1-t2(v,.74,.99)),t=S*m.width*.45,n=m.length*.205;s.makeTranslation(t,0,n).multiply(c.makeRotationY(-S*e*1.08)).multiply(c.makeTranslation(-t,0,-n));for(let[e,t]of[[m.panels.body,l],[m.panels.door,o.multiplyMatrices(l,s)]])e.begin(),e.add(t,m.paint),e.end()}if(t.position.copy(u.set(S*(x?2.9:3.8),1.85,-2.8).applyMatrix4(l)),t.lookAt(d.set(S*.25,.92,0).applyMatrix4(l)),_===1){if(m.panels)for(let e of[m.panels.body,m.panels.door])e.begin(),e.end();m.model.im.visible=!0,h=null,m.finish()}}}}var i2=new URLSearchParams(location.search).get(`phone`),a2=i2===null?matchMedia(`(hover: none) and (pointer: coarse)`).matches||navigator.maxTouchPoints>1&&/Android|iPhone|iPad|Mobile|Macintosh/.test(navigator.userAgent):i2!==`0`,o2=(e,t)=>{try{return window[e].getItem(t)}catch{return null}},s2=(e,t,n)=>{try{n?window[e].setItem(t,n):window[e].removeItem(t)}catch{}},c2=e=>s2(`localStorage`,`light`,e?String(Date.now()):null);a2&&o2(`sessionStorage`,`open`)&&!document.hidden&&c2(!0);var l2=()=>s2(`sessionStorage`,`open`,document.hidden?null:`1`);l2(),addEventListener(`visibilitychange`,l2),addEventListener(`pageshow`,l2),addEventListener(`pagehide`,()=>s2(`sessionStorage`,`open`,null));var u2=i2===`light`||Date.now()-o2(`localStorage`,`light`)<2592e5||navigator.deviceMemory<=3,d2={w:innerWidth,h:innerHeight,turned:!1},f2=()=>{d2.turned=a2&&innerHeight>innerWidth,d2.w=d2.turned?innerHeight:innerWidth,d2.h=d2.turned?innerWidth:innerHeight;let e=document.body.classList;e.toggle(`touch`,a2),e.toggle(`turned`,d2.turned),document.documentElement.style.setProperty(`--w`,d2.w+`px`),document.documentElement.style.setProperty(`--h`,d2.h+`px`)},p2=e=>d2.turned?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY],m2=async()=>{if(a2)try{var e,t,n,r;await((e=(t=document.documentElement).requestFullscreen)==null?void 0:e.call(t,{navigationUI:`hide`})),await((n=screen.orientation)==null||(r=n.lock)==null?void 0:r.call(n,`landscape`))}catch{}};f2();var h2=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},g2=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([e[n]/10,e[n+1]/10]);return t},_2=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o[1]>t!=s[1]>t&&e<(s[0]-o[0])*(t-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r},v2=e=>{let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r[0]*i[1]-i[0]*r[1]}return Math.abs(t/2)},y2=e=>xd.triangulateShape(e.map(e=>new K(e[0],-e[1])),[]),b2=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}vert(e,t,n,r,i,a,o,s,c){return this.p.push(e,t,n),this.n.push(r,i,a),this.u.push(o,s),this.c.push(c[0],c[1],c[2]),this.p.length/3-1}quad(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=r[0]-e[0],u=r[1]-e[1],d=r[2]-e[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l,h=Math.hypot(f,p,m)||1;f/=h,p/=h,m/=h;let g=this.vert(...e,f,p,m,i[0],i[1],a);this.vert(...t,f,p,m,i[2],i[1],a),this.vert(...n,f,p,m,i[2],i[3],a),this.vert(...r,f,p,m,i[0],i[3],a),this.i.push(g,g+1,g+2,g,g+2,g+3)}tri(e,t,n,r,i){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p)||1;d/=m,f/=m,p/=m;let h=this.vert(...e,d,f,p,r[0],r[1],i);this.vert(...t,d,f,p,r[2],r[3],i),this.vert(...n,d,f,p,r[4],r[5],i),this.i.push(h,h+1,h+2)}box(e,t,n,r,i,a,o,s,c,l){let u=[[-i,a],[i,a],[i,-a],[-i,-a]].map(([i,a])=>[e+n*i-r*a,t+r*i+n*a]);for(let e=0;e<4;e++){let t=u[e],n=u[(e+1)%4];this.quad([t[0],o,t[1]],[n[0],o,n[1]],[n[0],s,n[1]],[t[0],s,t[1]],c,l)}this.quad(...u.map(e=>[e[0],s,e[1]]),c,l),this.quad(...u.map(e=>[e[0],o,e[1]]).reverse(),c,l)}get empty(){return!this.i.length}build(){let e=new To;return e.setAttribute(`position`,new X(this.p,3)),e.setAttribute(`normal`,new X(this.n,3)),e.setAttribute(`uv`,new X(this.u,2)),e.setAttribute(`color`,new X(this.c,3)),e.setIndex(this.i),e.computeBoundingSphere(),e}};function x2(e){let t=null;return e.forEach((n,r)=>{let i=e[(r+1)%e.length],a=Math.hypot(i[0]-n[0],i[1]-n[1]);if(a<.5)return;let o=(i[0]-n[0])/a,s=(i[1]-n[1])/a,c=1e9,l=-1e9,u=1e9,d=-1e9;for(let t of e){let e=t[0]*o+t[1]*s,n=-t[0]*s+t[1]*o;c=Math.min(c,e),l=Math.max(l,e),u=Math.min(u,n),d=Math.max(d,n)}let f=(l-c)*(d-u);if(!t||f<t.s){let e=(c+l)/2,n=(u+d)/2;t={s:f,cx:e*o-n*s,cz:e*s+n*o,ax:o,az:s,hl:(l-c)/2,hw:(d-u)/2}}}),t&&t.hw>t.hl&&(t={...t,ax:-t.az,az:t.ax,hl:t.hw,hw:t.hl}),t}var S2=e=>{let t=[],n=[],r=[];for(let[i,a]of e){let e=i.index?i.toNonIndexed():i,o=new Y(a);t.push(...e.attributes.position.array),n.push(...e.attributes.normal.array);for(let t=0;t<e.attributes.position.count;t++)r.push(o.r,o.g,o.b)}let i=new To;return i.setAttribute(`position`,new X(t,3)),i.setAttribute(`normal`,new X(n,3)),i.setAttribute(`color`,new X(r,3)),i.computeBoundingSphere(),i},C2=class{constructor(){this.m=new Map,this.C=12}put(e,t,n){this.tag&&(n.tag=this.tag);let r=Math.floor(e/this.C)*100003+Math.floor(t/this.C),i=this.m.get(r);i||this.m.set(r,i=[]),i[i.length-1]!==n&&i.push(n)}wall(e,t){let n=[e[0],e[1],t[0],t[1]],r=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/4)||1;for(let i=0;i<=r;i++)this.put(e[0]+(t[0]-e[0])*i/r,e[1]+(t[1]-e[1])*i/r,n);return n}removeWall(e){let t=new Set,n=Math.ceil(Math.hypot(e[2]-e[0],e[3]-e[1])/4)||1;for(let r=0;r<=n;r++){let i=e[0]+(e[2]-e[0])*r/n,a=e[1]+(e[3]-e[1])*r/n;t.add(Math.floor(i/this.C)*100003+Math.floor(a/this.C))}for(let n of t)this.m.set(n,this.m.get(n).filter(t=>t!==e))}poly(e){e.forEach((t,n)=>this.wall(t,e[(n+1)%e.length]))}post(e,t,n){this.put(e,t,[e,t,e,t,n])}push(e,t){let n=0,r=Math.floor(e.x/this.C),i=Math.floor(e.z/this.C);for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)for(let s of this.m.get((r+a)*100003+i+o)||[]){let r=s[2]-s[0],i=s[3]-s[1],a=r*r+i*i||1,o=Math.max(0,Math.min(1,((e.x-s[0])*r+(e.z-s[1])*i)/a)),c=e.x-s[0]-o*r,l=e.z-s[1]-o*i,u=Math.hypot(c,l),d=t+(s[4]||0);u<d&&u>1e-6&&(e.x+=c/u*(d-u),e.z+=l/u*(d-u),n=Math.max(n,d-u),this.last=s)}return n}};function w2(e){let t=new Map;return e.forEach(e=>{for(let n=1;n<e.p.length;n++){let r=e.p[n-1],i=e.p[n],a=[r,i,e],o=Math.ceil(Math.hypot(i[0]-r[0],i[1]-r[1])/20)||1,s;for(let e=0;e<=o;e++){let n=Math.floor((r[0]+(i[0]-r[0])*e/o)/40)*100003+Math.floor((r[1]+(i[1]-r[1])*e/o)/40);n!==s&&(s=n,t.has(n)||t.set(n,[]),t.get(n).push(a))}}}),(e,n,r)=>{let i=Math.floor(e/40),a=Math.floor(n/40),o=null;for(let s=-1;s<2;s++)for(let c=-1;c<2;c++)for(let[l,u,d]of t.get((i+s)*100003+a+c)||[]){if(r&&!r(d))continue;let t=u[0]-l[0],i=u[1]-l[1],a=t*t+i*i||1,s=Math.max(0,Math.min(1,((e-l[0])*t+(n-l[1])*i)/a)),c=l[0]+s*t,f=l[1]+s*i,p=Math.hypot(e-c,n-f)-d.w/2;if(!o||p<o.d){let e=Math.sqrt(a);o={d:p,r:d,x:c,z:f,dx:t/e,dz:i/e}}}return o}}function T2(e,t,n){let r=1e9,i=1e9,a=null;return e.frustumCulled=!1,(o,s,c=0,l,u)=>{let d=c>25;if(!u&&d===a&&Math.hypot(o-r,s-i)<12)return;r=o,i=s,a=d;let f=0;for(let r of t)!d&&Math.hypot(r[0]-o,r[1]-s)>n||l&&l(r)||(e.setMatrixAt(f,r[2]),r[3]&&e.setColorAt(f,r[3]),f++);e.count=f,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}}var E2=(e,t,n,r)=>r!=null&&n>9&&e*Math.sin(r)+t*Math.cos(r)<n*.15,e4={value:new K},t4={value:0},n4={value:0};function r4(){let e=document.createElement(`canvas`);e.width=384,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#d81038`,t.fillRect(0,0,384,256),t.fillStyle=`#143989`,t.fillRect(0,64,384,128),t.fillStyle=`white`,t.beginPath(),t.arc(192,128,51.2,0,Math.PI*2),t.fill();let n=new sl(e);n.colorSpace=gt;let r=new _f({map:n,side:2,roughness:.94});return r.onBeforeCompile=e=>{e.uniforms.uWind=e4,e.vertexShader=`uniform vec2 uWind;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      float hem=1.-uv.y;
      float phase=uv.x*7.+hem*3.-uWind.x*4.+instanceMatrix[3].x*.13;
      float gust=uWind.y*(.20+.13*sin(phase)+.045*sin(phase*2.4));
      float side=dot(instanceMatrix[0].xz,vec2(.94,.34));
      objectNormal.z+=hem*side*uWind.y*(.47*cos(phase)+.35*cos(phase*2.4));
      objectNormal.y-=side*gust;
    `).replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      transformed.x+=side*hem*gust;
      transformed.y+=hem*(gust*gust*.5+.03*sin(phase));
    `)},r}function i4(e,t){let n=h2(541),r=a2?65:155,i=a2?850:2200,a=new pc(new rf(1,6,4).scale(.085,.008,.038),new _f({roughness:.9}),r),o=Array.from({length:r},(e,t)=>(a.setColorAt(t,new Y([`#c88124`,`#cad453`,`#a6ab31`,`#edbd61`][t%4])),{life:-1,phase:n()*6.28})),s=new co(new Float32Array(i*6),3),c=new al(new To().setAttribute(`position`,s),new bc({color:0xb2cce4,transparent:!0,opacity:.33,depthWrite:!1})),l=Array.from({length:i},()=>[n()*31,n()*15,n()*31,12+n()*6]);a.frustumCulled=c.frustumCulled=!1,e.add(a,c);let u=new vi,d=[],f=1/0,p=1/0,m=(e,t)=>e-t*Math.floor(e/t);return(e,h,g,_)=>{let{x:v,y,z:b}=e.position,x=(_===`Breeze`?.7:_===`Wind`?1.85:1.4)*(.93+.23*Math.sin(h*1.6)+.13*Math.sin(h*3.7));if(e4.value.x+=g*(.65+x*.5),e4.value.y=x,c.visible=_===`Rain`,c.visible){for(let e=0;e<i;e++){let[t,n,r,i]=l[e],a=v+m(t+h*3-v,31)-15.5,o=y+m(n-h*i-y,15)-5,c=b+m(r+h-b,31)-15.5;s.setXYZ(e*2,a,o,c),s.setXYZ(e*2+1,a-.061,o+.02*i,c-.02)}s.needsUpdate=!0}if(a.visible=y<14,a.visible){Math.hypot(v-f,b-p)>9&&(d=t.list.filter(([e,t,n])=>n!==2&&n!==4&&(e-v)**2+(t-b)**2<1024),f=v,p=b);for(let e=0;e<r;e++){let t=o[e];if(t.life<=0||Math.hypot(t.x-v,t.z-b)>46){if(!d.length){a.setMatrixAt(e,u.matrix.makeScale(0,0,0));continue}let[r,i,o,s]=d[Math.floor(n()*d.length)],c=(o===3?3:6)*s;t.x=r+n()*5-2.5,t.z=i+n()*5-2.5,t.y=t.life===-1?n()*c:c,t.life=8+n()*4}t.life-=g;let r=t.phase+h*3;t.y>.035&&(t.x+=g*(x*1.45+Math.sin(r)),t.z+=g*(x*.53+Math.cos(r*.7)),t.y=Math.max(.035,t.y-g*(.96+.36*Math.sin(r))));let i=Math.min(1,(t.y-.035)*4);u.position.set(t.x,t.y,t.z),u.rotation.set(Math.sin(r)*i,r*.58,i*Math.sin(r*1.47)),u.scale.setScalar(Math.max(0,Math.min(1,t.life,Math.hypot(t.x-v,t.z-b)*.78))),u.updateMatrix(),a.setMatrixAt(e,u.matrix)}a.instanceMatrix.needsUpdate=!0}}}function a4(e){let t=document.createElement(`canvas`);t.width=t.height=2048;let n=t.getContext(`2d`);n.translate(1024,1024),n.scale(.5,.5),n.lineJoin=n.lineCap=`round`,n.strokeStyle=`white`;for(let t of e)if(t.k&&!t.u){n.lineWidth=t.w,n.beginPath();for(let[e,r]of t.p)n.lineTo(e,r);n.stroke()}let r=new sl(t);return r.flipY=!1,r}function o4(e,t,n){let r={value:0},i=new hf({transparent:!0,depthWrite:!1,blending:2,uniforms:{clock:r,noise:{value:n},road:{value:a4(t)}},vertexShader:`
      varying vec2 local,world;
      varying vec3 tint;
      void main(){
        vec4 pos=instanceMatrix*vec4(position,1.);
        local=uv*2.-1.; world=pos.xz; tint=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,fragmentShader:`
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
      }`}),a=new pc(new nf,i,384);a.setColorAt(0,new Y),a.count=0,a.frustumCulled=!1,a.renderOrder=12,e.add(a);let o=new J,s=new q,c=new Er,l=new Y,u;return{begin(e,t){u=e.position,r.value=t,a.count=0,a.visible=!!t4.value&&u.y<10},add(e,t,n,r,i){if(!a.visible||a.count>=384)return;let d=e-u.x,f=n-u.z,p=Math.hypot(d,f);if(p<1.5||p>105)return;let m=u.y/(u.y+t),h=p*m,g=Math.min(h*.94,(p-h)*.98),_=Math.atan2(d,f);o.makeRotationFromEuler(c.set(-Math.PI/2,_,0,`YXZ`)),o.scale(s.set(.54+h*.089,2*g,1)),o.setPosition(u.x+d*m,.036,u.z+f*m),a.setMatrixAt(a.count,o),a.setColorAt(a.count++,l.set(r).multiplyScalar(i*(1-p/105)))},end(){a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0}}}function s4(e,t){let n=h2(853),r=a2?700:1900,i=Array.from({length:r},()=>({life:0})),a=0,o=new pc(new nf,new hf({transparent:!0,depthWrite:!1,side:2,vertexShader:`
      varying vec2 p;varying vec3 tint;varying float alpha;
      void main(){
        p=uv*2.-1.;tint=instanceColor;alpha=instanceMatrix[2].z;
        vec4 center=modelViewMatrix*instanceMatrix[3];
        center.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 p;varying vec3 tint;varying float alpha;
      void main(){gl_FragColor=vec4(tint, alpha*pow(max(0.,1.-dot(p,p)),2.));}`}),r);o.count=0,o.frustumCulled=!1,o.renderOrder=14;let s=new J,c=new Y;o.setColorAt(0,c),e.add(o);let l={pickup:.88,sedan:.8,van:.86,tuktuk:.62,rider:.07,cyclist:.035};return(e,u)=>{if(o.visible=!!t4.value&&e.position.y<12,!o.visible){if(o.count)for(let e of i)e.life=0;o.count=0;return}let{x:d,z:f}=e.position;for(let e of t){if(!e.e||e.v<1.2||(e.x-d)**2+(e.z-f)**2>1600)continue;let t=Math.sin(e.a),o=Math.cos(e.a),s=l[e.k],c=Math.floor(n()+u*e.v*(s<.1?11:a2?48:82));for(let l=0;l<c;l++){let c=i[a++%r],l=n()<.5?-1:1,d=(n()<.74?-.32:.29)*e.L-e.v*u*n(),f=l*(s+n()*.08),p=l*e.v*(.09+.36*n()),m=e.v*(.08+.36*n());c.x=e.x+t*d+o*f,c.z=e.z+o*d-t*f,c.y=.045,c.vx=o*p-t*m,c.vz=-t*p-o*m,c.vy=.5+e.v*(.09+.33*n()),c.life=.23+.36*n(),c.mist=n()<.47,c.size=(.7+.6*n())*(s<.1?.52:1),c.mist&&(c.vy*=.68,c.life*=.85)}}o.count=0;for(let e of i){if(e.life<=0)continue;if(e.life-=u,e.x+=e.vx*u,e.z+=e.vz*u,e.vy-=9.81*u,e.y+=e.vy*u,e.y<=0){e.life=0;continue}let t=Math.min(1,e.life*6),n=e.size*(e.mist?.74:.033);s.makeScale(n,e.mist?n*.62:n*2.1,t*(e.mist?.079:.49)).setPosition(e.x,e.y,e.z),o.setMatrixAt(o.count,s),o.setColorAt(o.count++,c.set(n4.value?0xb3c7de:0xe2f5ff))}o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0}}function c4(e,t){let n=new hf({transparent:!0,depthWrite:!1,blending:2,uniforms:{wet:t4},vertexShader:`
      varying vec2 p; varying vec3 tint;
      void main(){
        p=uv*2.-1.;
        vec4 pos=modelViewMatrix*instanceMatrix*vec4(position,1.);
        ${t?`
          pos=modelViewMatrix*instanceMatrix[3];
          pos.xy+=position.xy*length(instanceMatrix[0].xyz);
        `:``}
        tint=instanceColor*(1.-smoothstep(95.,250.,-pos.z));
        gl_Position=projectionMatrix*pos;
      }`,fragmentShader:`
      varying vec2 p; varying vec3 tint; uniform float wet;
      void main(){
        float r=dot(p,p);
        ${t?`
          float a=5.*exp(-r*210.)+.52*exp(-r*19.)+.085*exp(-r*4.);
        `:`
          float a=pow(max(0.,1.-r),3.)*(1.+wet*.28);
        `}
        gl_FragColor=vec4(tint*a,1.);
      }`}),r=new pc(new nf,n,1024);r.setColorAt(0,new Y),r.count=0,r.frustumCulled=!1,r.renderOrder=t?13:11,e.add(r);let i=new J,a=new Y,o=new q;return{begin(){r.count=0,r.visible=!!n4.value||!!t4.value},add(e,t,n,s,c,l,u,d){r.count>=1024||(i.makeRotationFromEuler(l4.set(-Math.PI/2,l,0,`YXZ`)),i.scale(o.set(s,c,1)).setPosition(e,t,n),r.setColorAt(r.count,a.set(u).multiplyScalar(d)),r.setMatrixAt(r.count++,i))},flush(){r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}}var l4=new Er;function u4(e,t,n,r){let i=o4(e,n,r),a=s4(e,t.cars),o=c4(e,!0),s=c4(e,!1),c=t.lampsAt.map(([e,t,n])=>[e+2.3*Math.sin(n),8.08,t+2.3*Math.cos(n)]);for(let[e,n]of t.poles)c.push([e,6.53,n]);let l=new lm(0xfff0cb,0,29,.39,.75,1.55),u=new dm(0xffce88,0,24,2);e.add(l,l.target,u);let d={pickup:[.72,.84],sedan:[.61,.62],van:[.69,.76],tuktuk:[.42,.58],rider:[0,.91]};return(e,n,r,f,p=!0)=>{a(e,f),i.begin(e,n.t);let{x:m,z:h}=e.position;if(o.begin(),s.begin(),l.intensity=n4.value&&r&&p?92:0,u.intensity=0,t4.value)for(let e of t.heads){if((m-e.lx)*e.dx+(h-e.lz)*e.dz<0)continue;let t=e.state===`green`;i.add(e.lx,t?4.52:e.state===`red`?5.48:5,e.lz,t?2490265:e.state===`red`?0xff1506:0xffac05,.65)}if(!n4.value&&!t4.value)return;let g=17,_=n.a+n.st,v=Math.sin(_),y=Math.cos(_);if(l.position.set(n.x+v,1.14,n.z+y),l.target.position.set(n.x+v*9,0,n.z+y*9),l.updateMatrixWorld(),l.target.updateMatrixWorld(),n4.value)for(let[e,t,n]of c){if((e-m)**2+(n-h)**2>225**2)continue;let r=Math.hypot(m-e,h-n);r<g&&(g=r,u.position.set(e,t-.45,n),u.intensity=105*(1-bn.smoothstep(r,6,17))),i.add(e,t,n,0xffb95b,.59),o.add(e,t,n,4,4,0,0xffc670,3),s.add(e,.024,n,25,22,0,0xffc377,.133)}!r&&n4.value?(u.position.set(824,11,-742),u.distance=62,u.intensity=1050):u.distance=24,u.updateMatrixWorld();for(let e of t.cars){if(!e.e||!d[e.k]||(e.x-m)**2+(e.z-h)**2>190**2)continue;let[t,n]=d[e.k],r=Math.sin(e.a),a=Math.cos(e.a),c=(m-e.x)*r+(h-e.z)*a,l=c>0,u=.14+.86*Math.abs(c)/Math.max(1,Math.hypot(m-e.x,h-e.z));for(let c of t?[-t,t]:[0]){let t=e.x+a*c,d=e.z-r*c,f=(e.L/2+.045)*(l?1:-1);i.add(t+r*f,n,d+a*f,l?0xfff7d6:0xff170b,u*(l?1.24:.83)),o.add(t+r*f,n,d+a*f,l?2.25:1.44,1,e.a,l?0xfff5d8:0xff2011,u*(l?2.4:1.6)),s.add(t+r*7,.027,d+a*7,4.8,14,e.a,0xfff2cd,.21),s.add(t-r*(e.L*.5+.65),.027,d-a*(e.L*.5+.65),1.8,3,e.a,0xff1b08,.085)}}o.flush(),s.flush(),i.end()}}var d4=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`,{willReadFrequently:!1})]},f4=(e,t=!0,n=!0)=>{let r=new sl(e);return t&&(r.colorSpace=gt),n&&(r.wrapS=r.wrapT=l),r.anisotropy=8,r};function p4(){let e=h2(5),t=new Uint8Array(1048576),n=t=>{let n=Array.from({length:t*t},e);return(e,r)=>{let i=e/512*t,a=r/512*t,o=i|0,s=a|0,c=i-o,l=a-s;c=c*c*(3-2*c),l=l*l*(3-2*l);let u=(e,r)=>n[e%t+r%t*t];return(u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l}},r=[4,8,16,32,64].map(n),i=[n(6),n(12),n(48)];for(let n=0;n<512;n++)for(let a=0;a<512;a++){let o=(n*512+a)*4,s=0,c=.5;for(let e of r)s+=e(a,n)*c,c/=2;let l=Math.abs(i[0](a,n)*.55+i[1](a,n)*.3+i[2](a,n)*.15-.5);t[o]=s*255,t[o+1]=e()*255,t[o+2]=Math.min(1,l*60)*255,t[o+3]=255}let a=new ic(t,512,512);return a.wrapS=a.wrapT=l,a.magFilter=h,a.minFilter=_,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var Q={SHUT:0,SHOP:1,VILLA:2,WOOD:3,BALC:4,PLAIN:5,GLASS:6,STRIP:7,BLANK:8,TEMPLE:9,GOLD:10,WHITE:11,LOBBY:12},m4=e=>[1-(e+1)/16+8e-4,1-e/16-8e-4];function h4(){let[e,t]=d4(2048,4096),[n,r]=d4(1024,2048),i=h2(11);t.fillStyle=`#eee`,t.fillRect(0,0,e.width,e.height),r.scale(.5,.5),r.fillStyle=`#ddd`,r.fillRect(0,0,e.width,e.height);let a=e=>e[i()*e.length|0],o=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)},s=(e,t,n,i,a=`#202020`)=>{r.fillStyle=a,r.fillRect(e,t,n,i)},c=(e,n,r,o,c=0)=>{let l=t.createLinearGradient(e,n,e+r*.4,n+o);l.addColorStop(0,c?`#38444a`:`#5f7680`),l.addColorStop(.5,`#28343b`),l.addColorStop(1,`#161d22`),t.fillStyle=l,t.fillRect(e,n,r,o);{let i=t.createLinearGradient(0,n,0,n+34);i.addColorStop(0,`#000a`),i.addColorStop(1,`#0000`),t.fillStyle=i,t.fillRect(e,n,r,34),t.fillStyle=`#0006`,t.fillRect(e,n,7,o)}s(e,n,r,o),i()<.5&&(t.fillStyle=a([`#d8cfb84d`,`#b9c4b34d`,`#c7a9914d`]),t.fillRect(e,n,r*(.2+i()*.3),o),t.fillRect(e+r*.75,n,r*.25,o))},l=(e,n,r,i,a,o=5)=>{t.strokeStyle=a,t.lineWidth=o,t.strokeRect(e,n,r,i)},u=(e,t,n)=>{o(e-6,t,n+12,8,`#fff`),o(e-6,t+8,n+12,7,`#0003`)},d=(e,n,r,a,o)=>{t.filter=`blur(7px)`;for(let s=0;s<o;s++){let o=e+i()*r,s=t.createLinearGradient(0,n,0,n+a*(.3+i()*.7));s.addColorStop(0,`rgba(60,55,45,${.05+i()*.13})`),s.addColorStop(1,`rgba(60,55,45,0)`),t.fillStyle=s,t.fillRect(o,n,3+i()*22,a)}t.filter=`none`},f=(e,n)=>{o(e,n,62,42,`#d9dad6`),t.fillStyle=`#555`,t.beginPath(),t.arc(e+24,n+21,16,0,7),t.fill(),t.strokeStyle=`#aaa`,t.lineWidth=2;for(let r=-12;r<13;r+=6)t.beginPath(),t.moveTo(e+8,n+21+r),t.lineTo(e+40,n+21+r),t.stroke();o(e+4,n+42,54,5,`#0005`),o(e+50,n+46,3,60,`#0002`)};for(let e=0;e<8;e++){let n=e*256,r;r=Q.SHUT*256,o(n,r,256,256,`#dcdad4`),o(n+14,r+44,228,212,`#17181a`);let p=[0,.55,0,.8,.1,0,.65,0][e],m=212*(1-p),h=a([`#9fb0b8`,`#b5b8b4`,`#7d95a6`,`#a8b8a0`,`#c4bca8`]);if(p)for(let e=0;e<9;e++)o(n+22+i()*190,r+256-20-i()*110,12+i()*34,20+i()*70,a([`#8a4b32`,`#c79a3b`,`#3f6f7f`,`#a8a294`,`#5a6b45`,`#b34a3c`,`#e4ddcc`])+`99`);p&&o(n+14,r+44+m,228,60,`#0007`),o(n+14,r+44,228,m,h);for(let e=0;e<m;e+=9)o(n+14,r+44+e,228,3,`#0003`),o(n+14,r+47+e,228,2,`#fff3`);o(n+14,r+38,228,8,`#8885`),d(n,r+44,256,200,4),r=Q.SHOP*256,o(n,r,256,256,`#d8d4cb`),o(n+10,r+40,236,216,`#33302c`);for(let t=0;t<3;t++)c(n+16+t*77,r+46,70,t===e%3?206:160,1),t!==e%3&&o(n+16+t*77,r+210,70,44,a([`#6b4a35`,`#49616b`,`#8a857b`]));for(let e=0;e<6;e++)o(n+22+i()*200,r+100+i()*90,10+i()*26,12+i()*34,a([`#f0d9a0`,`#d96b4a`,`#e8e4da`,`#6fa08d`])+`66`);if(r=Q.VILLA*256,e%3==1)o(n+74,r+50,108,206,`#5d3b26`),o(n+80,r+56,46,194,`#7a5136`),o(n+130,r+56,46,194,`#74492f`),o(n+90,r+70,26,60,`#2a2018`),o(n+140,r+70,26,60,`#2a2018`);else if(e%3==0){c(n+52,r+74,152,104),l(n+52,r+74,152,104,`#6e4c35`,9),o(n+125,r+74,6,104,`#6e4c35`);for(let e=0;e<11;e++)o(n+58+e*13.5,r+78,2,96,`#ddd8`);u(n+52,r+182,152)}d(n,r+170,256,86,7),o(n,r+236,256,20,`#6e5f4e33`),r=Q.WOOD*256,o(n+84,r+48,88,160,`#262b2b`),c(n+90,r+54,76,150,1);for(let e of[n+40,n+172]){o(e,r+48,44,160,`#77706a`);for(let t=0;t<160;t+=8)o(e+5,r+50+t,34,3,`#0005`)}o(n+34,r+34,188,10,`#fff`),o(n+34,r+44,188,6,`#0003`),u(n+40,r+208,176),o(n,r,256,10,`#fff`),o(n,r+10,256,5,`#0002`),r=Q.BALC*256,c(n+46,r+50,164,200,1),l(n+46,r+50,164,206,`#e9e6de`,9),o(n+124,r+50,7,206,`#e9e6de`),o(n,r+158,256,7,`#c9c5bb`);for(let e=6;e<256;e+=16)o(n+e,r+164,4,92,`#c9c5bb`);if(o(n,r+244,256,12,`#dedad0`),e%3==0&&f(n+186,r+6),e%4==1)for(let e=0;e<6;e++)o(n+40+e*26,r+120,22,40+i()*24,a([`#d9d2c5`,`#7fa3b8`,`#c96a5b`,`#e2c46d`,`#66806b`]));r=Q.PLAIN*256;{let t=e%2?128:104,i=n+(256-t)/2;c(i,r+66,t,106),l(i,r+66,t,106,`#e4e4e0`,7),o(i+t/2-3,r+66,6,106,`#e4e4e0`),o(i-10,r+50,t+20,9,`#fff`),o(i-10,r+59,t+20,7,`#0004`),u(i,r+176,t),e%3==1&&f(n+8,r+188),d(n,r,256,256,5)}r=Q.GLASS*256,o(n,r,256,256,`#2b3840`);for(let e=0;e<2;e++){let a=t.createLinearGradient(0,r,0,r+200),o=i();a.addColorStop(0,o<.5?`#7d9aa6`:`#6b8794`),a.addColorStop(1,`#3d525d`),t.fillStyle=a,t.fillRect(n+4+e*128,r+4,121,188)}o(n,r+196,256,56,`#5a6c74`),s(n,r,256,256,`#1c1c1c`),r=Q.STRIP*256,c(n,r+70,256,110,1);for(let e=0;e<4;e++)o(n+e*64,r+70,6,110,`#cfcfca`);o(n,r+62,256,8,`#fff`),o(n,r+180,256,6,`#0004`),d(n,r+186,256,70,5),r=Q.BLANK*256,d(n,r,256,256,11),e%4==2&&(c(n+100,r+80,50,44),l(n+100,r+80,50,44,`#ccc`,5)),r=Q.TEMPLE*256,o(n,r,256,256,`#f6f1e6`),t.fillStyle=`#c8962e`,t.beginPath(),t.moveTo(n+128,r+8),t.quadraticCurveTo(n+140,r+56,n+184,r+70),t.lineTo(n+184,r+216),t.lineTo(n+72,r+216),t.lineTo(n+72,r+70),t.quadraticCurveTo(n+116,r+56,n+128,r+8),t.fill(),o(n+86,r+80,84,124,`#6d1f18`),o(n+126,r+80,4,124,`#d8a83e`);for(let e=0;e<5;e++)for(let i of[94,138])t.strokeStyle=`#d8a83e`,t.lineWidth=2.5,t.strokeRect(n+i,r+88+e*23,24,15);o(n+60,r+216,136,10,`#b5852a`),o(n,r+236,256,20,`#a33d2a`),r=Q.GOLD*256,o(n,r,256,256,`#8d2a1c`);for(let e=0;e<90;e++){let e=n+i()*256,o=r+i()*256,s=5+i()*12;t.strokeStyle=a([`#e0b04a`,`#c8962e`,`#f0cd74`]),t.lineWidth=3.5,t.beginPath(),t.arc(e,o,s,i()*6,i()*6+4),t.stroke()}s(n,r,256,256,`#666`),r=Q.WHITE*256,o(n,r,256,256,`#fff`),d(n,r,256,256,2),r=Q.LOBBY*256,o(n,r,256,256,`#b9b6ae`),c(n+10,r+30,236,226,1);for(let e=1;e<4;e++)o(n+10+e*59,r+30,5,226,`#8e9294`);o(n+10,r+96,236,5,`#8e9294`)}let[p,m]=d4(256,256),h=m.createImageData(256,256);for(let e=0;e<h.data.length;e+=4){let t=205+i()*50;h.data[e]=t,h.data[e+1]=t-1,h.data[e+2]=t-3,h.data[e+3]=255}m.putImageData(h,0,0),t.globalCompositeOperation=`multiply`,t.fillStyle=t.createPattern(p,`repeat`),t.fillRect(0,0,e.width,e.height),t.filter=`blur(22px)`;for(let n=0;n<420;n++){let n=170+i()*70|0;t.fillStyle=`rgba(${n},${n-8},${n-20},.3)`,t.beginPath(),t.ellipse(i()*e.width,i()*e.height,20+i()*90,14+i()*50,0,0,7),t.fill()}return t.filter=`none`,t.globalCompositeOperation=`source-over`,{map:f4(e),rough:f4(n,!1)}}function g4(e){let[t,n]=d4(512,512),r=h2(e===`palm`?8:9);if(n.scale(2,2),e===`palm`){n.strokeStyle=`#6f7442`,n.lineWidth=6,n.beginPath(),n.moveTo(0,128),n.lineTo(250,128),n.stroke();for(let e=14;e<252;e+=8.5)for(let t of[-1,1]){let i=118*Math.sin(Math.PI*Math.min(1,(e+30)/285))**.6,a=r()*40;n.strokeStyle=`rgb(${52+a},${72+a*.9},${30+a*.4})`,n.lineWidth=4.8,n.beginPath(),n.moveTo(e,128),n.quadraticCurveTo(e+18,128+t*i*.5,e+34,128+t*i),n.stroke()}}else for(let t=0;t<64;t++){let i=r()*7,a=Math.sqrt(r())*88,o=128+Math.cos(i)*a,s=128+Math.sin(i)*a,c=i+(r()-.5)*2,l=t/64;n.strokeStyle=`#3f372a`,n.lineWidth=.9,n.beginPath(),n.moveTo(o,s),n.lineTo(o+Math.cos(c)*30,s+Math.sin(c)*30),n.stroke();for(let t=0;t<13;t++){let i=t/13*32,a=t%2?1:-1,u=r();n.save(),n.translate(o+Math.cos(c)*i,s+Math.sin(c)*i),n.rotate(c+a*(.7+r()*.6));let d=9+r()*6,f=2.6+r()*1.6,p=12+l*13+u*11;n.fillStyle=e===`pink`&&u<.72?`hsl(${322+r()*18},${48+r()*18}%,${28+l*18+r()*12}%)`:`hsl(${70+r()*30},${30+r()*18}%,${p}%)`,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(d*.45,f,d,0),n.quadraticCurveTo(d*.45,-f,0,0),n.fill(),n.fillStyle=`#ffffff14`,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(d*.45,f,d,0),n.fill(),n.restore()}if(e===`flower`&&t%3==0)for(let e=0;e<5;e++){let e=o+Math.cos(c)*26+(r()-.5)*18,t=s+Math.sin(c)*26+(r()-.5)*18;for(let r=0;r<5;r++)n.fillStyle=`#e9e4d4`,n.beginPath(),n.ellipse(e+Math.cos(r*1.257)*3,t+Math.sin(r*1.257)*3,3,1.9,r*1.257,0,7),n.fill();n.fillStyle=`#d9b04a`,n.fillRect(e-1,t-1,2,2)}}return f4(t,!0,!1)}function _4(e){Math.min(42,Math.ceil(e.length/4));let[t,n]=d4(2048,4032),r=h2(21),i=[[`#b3261e`,`#fff`],[`#f4f1e8`,`#1d3f72`],[`#15406e`,`#fff`],[`#f2c230`,`#7a1712`],[`#1f6b45`,`#fff`],[`#fbfaf5`,`#b3261e`],[`#2b2724`,`#f0d9a0`],[`#e3732c`,`#fff`],[`#5b2a5e`,`#ffe6a8`],[`#e9e2d0`,`#3b2a1d`]];return e.forEach(([e,t],a)=>{let o=a%4*512,s=(a/4|0)*96,[c,l]=i[r()*i.length|0];n.fillStyle=c,n.fillRect(o,s,512,96),n.fillStyle=`#0002`,n.fillRect(o,s+96-8,512,8),n.fillStyle=l,n.textAlign=`center`,n.textBaseline=`middle`;let u=(e,t,r,i=700)=>{n.font=`${i} ${r}px Figtree, "Noto Sans Lao", sans-serif`,n.fillText(e,o+256,s+t,482)};t?(u(t,32,40),u(e,72,28,600)):u(e,48,46)}),f4(t,!0,!1)}async function v4(){let e=new bp().setPath(`./tex/`),t={};return await Promise.all([`asphalt`,`paving`,`plaster`,`clay`,`iron`,`ground`,`bark`].flatMap(n=>[``,`_n`].map(async r=>{let i=await e.loadAsync(n+r+`.jpg`);i.wrapS=i.wrapT=l,i.anisotropy=4,r||(i.colorSpace=gt),t[n+r]=i}))),t}var y4=Math.PI/180,b4={night:{az:220,el:18,sun:`#b5d5ff`,power:.68,top:`#050e2b`,mid:`#1c3767`,low:`#5c5374`,fog:`#35456b`,hemi:.28,exp:1.1,env:.21},day:{az:260,el:32,sun:`#ffe9c9`,power:6.7,top:`#1059a9`,mid:`#459fe0`,low:`#dbe8eb`,fog:`#bdd8e6`,hemi:.86,exp:1.24,env:.64},sunset:{az:225,el:7,sun:`#ffac54`,power:5.6,top:`#374988`,mid:`#ed8790`,low:`#ffb151`,fog:`#ffbd8b`,hemi:.64,exp:1.23,env:.54}};function x4(e,t,n){let r={night:n4,wet:t4,uHaze:{value:new Y},uNoise:{value:n},uSun:{value:new q},uTop:{value:new Y},uMid:{value:new Y},uLow:{value:new Y},uGlow:{value:new Y},uT:{value:0}},i=new hf({side:1,depthWrite:!1,depthTest:!0,fog:!1,uniforms:r,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`uniform sampler2D uNoise; uniform vec3 uHaze, uSun, uTop, uMid, uLow, uGlow; uniform float uT,night,wet; varying vec3 vD;
    float cl(vec2 p){ return texture2D(uNoise, p).r * .52 + texture2D(uNoise, p * 2.3 + .2).r * .26 + texture2D(uNoise, p * 5.1 + .5).r * .14 + texture2D(uNoise, p * 11.).r * .08; }
    void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.); vec3 c = mix(uLow, uMid, smoothstep(0., .2, h)); c = mix(c, uTop, smoothstep(.1, .75, h));
      float s = max(dot(d, uSun), 0.); c += mix(1.,.08,night)*uGlow * (pow(s, 8.) * .18 + pow(s, 90.) * .72 + pow(s, 700.) * 1.45) ; c += uGlow * smoothstep(.99977, .99983, s) * 14.;
      if(night>.5){
        vec2 cell=d.xz/(h+.55)*240.;
        float star=fract(sin(dot(floor(cell),vec2(41.7,92.8)))*14375.4);
        c+=step(.992,star)*(1.-smoothstep(.01,.24,length(fract(cell)-.5)))*smoothstep(.04,.27,h);
      }
      if (d.y > .02) { vec2 p = d.xz / (d.y + .12) * .13 + uT * .0006; p += .07 * (vec2(texture2D(uNoise, p * 1.3).r, texture2D(uNoise, p * 1.3 + .37).r) - .5); float n = cl(p), n2 = cl(p + normalize(uSun.xz) * .018); float k = smoothstep(.47, .66, n) * smoothstep(.02, .2, d.y); float lit = clamp(.62 + (n - n2) * 5. - (n - .5) * .9, 0., 1.); vec3 cc = mix(vec3(.5, .53, .58), vec3(1.25, 1.22, 1.17), lit) * mix(vec3(1.), uGlow, .25 + .5 * s) * mix(1., 1.35, pow(s, 6.)); cc*=mix(1.,.065,night); c = mix(c, cc, k * (.92 - .56 * pow(s, 160.))); }
      c=mix(c,mix(vec3(.24,.31,.4),vec3(.026,.045,.084),night)*(.6+cl(d.xz*1.8+uT*.003)),wet*.94);
      c = mix(uHaze, c, smoothstep(0., .068, h));
      gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),a=new tc(new rf(10,48,32),i);a.frustumCulled=!1,a.renderOrder=50,e.add(a);let o=new mm;o.castShadow=!0;let s=a2?46:72,c=u2?1024:a2?1536:2048;o.shadow.mapSize.set(c,c);let l=o.shadow.camera;Object.assign(l,{left:-s,right:s,top:s,bottom:-s,near:1,far:900}),o.shadow.radius=2,o.shadow.bias=-23e-5,o.shadow.normalBias=.12,e.add(o,o.target);let u=new Sp(`#cee4ff`,`#98785f`,1);e.add(u),e.fog=new ea(`#fff`,4e-4);let d=new mg(t),f=r.uSun.value,p,m=n=>{n4.value=Number(n===`night`);let s=b4[n];f.set(Math.sin(s.az*y4)*Math.cos(s.el*y4),Math.sin(s.el*y4),-Math.cos(s.az*y4)*Math.cos(s.el*y4)),r.uHaze.value.set(s.fog),r.uTop.value.set(s.top),r.uMid.value.set(s.mid),r.uLow.value.set(s.low),r.uGlow.value.set(s.sun),o.color.set(s.sun),o.intensity=s.power,u.intensity=s.hemi,e.fog.color.set(s.fog),e.fog.density=n===`day`?.00115:.0021,t.toneMappingExposure=s.exp,n4.value&&(e.fog.density=.0048),t4.value&&(o.intensity*=.22,e.fog.density=.009,e.fog.color.set(n4.value?`#273857`:`#8697a6`),r.uHaze.value.copy(e.fog.color));let c=new ta,l=new tc(a.geometry,i);c.add(l),l.frustumCulled=!1,p==null||p.dispose(),p=d.fromScene(c,0,.1,100),e.environment=p.texture,e.environmentIntensity=s.env},h=new J,g=new J,_=new q,v=new q,y=new q(0,1,0);return{set:m,follow:(e,t,n)=>{r.uT.value=n,h.lookAt(f,v,y),g.copy(h).invert();let i=s*2/c;_.set(e,0,t).applyMatrix4(g),_.x=Math.round(_.x/i)*i,_.y=Math.round(_.y/i)*i,_.applyMatrix4(h),o.target.position.copy(_),o.position.copy(_).addScaledVector(f,400),o.updateMatrixWorld(),o.target.updateMatrixWorld()},dir:f}}var S4=(e,t)=>e+`>`+t;function C4(e,t,n){let r=(e+t+n*14)%28;return r<11?`green`:r<13?`amber`:`red`}function w4(e,t){if(e.remaining>0)e.remaining=Math.max(0,e.remaining-t),e.occupied&&e.remaining<.5&&(e.remaining=.5);else{e.time+=t;let n=Math.floor(e.time/14);e.requested&&e.time%14>=13.5&&e.served!==n&&(e.served=n,e.remaining=12,e.requested=!1)}e.occupied=!1}function T4(e){let t=new Map,n=[],r=[],i=new Map,a=new Map,o=[];function s(e){return t.has(String(e))||t.set(String(e),{p:e,arms:[]}),t.get(String(e))}for(let t of e)if(!(t.k<2||t.u||t.shut))for(let e=1;e<t.p.length;e++){let n=s(t.p[e-1]),r=s(t.p[e]),i=r.p[0]-n.p[0],a=r.p[1]-n.p[1],o=Math.hypot(i,a);o&&(n.arms.push({to:r,r:t,l:o,dx:i/o,dz:a/o,incoming:!t.o}),r.arms.push({to:n,r:t,l:o,dx:-i/o,dz:-a/o,incoming:!0}))}for(let e of t.values()){if(e.arms.length<3||e.group)continue;let t=new Set([e]);for(let e of t){e.group=t;for(let n of e.arms)n.l<21&&!n.to.group&&n.to.arms.length>=3&&t.add(n.to)}}function c(e,t){let n=0,r=[];for(;n<40;){r.push({n:e,arm:t,distance:n}),n+=t.l;let i=t.to;if(i.arms.length!==2)break;let a=i.arms.find(t=>t.to!==e);if(!a||a.dx*t.dx+a.dz*t.dz<.87)break;t=a,e=i}return{edges:r,distance:n}}for(let e of t.values()){let t=e.group;if(!t||t.values().next().value!==e)continue;let s=[];for(let e of t)for(let n of e.arms){if(t.has(n.to)){a.set(S4(e.p,n.to.p),{skip:!0});continue}let r=c(e,n);r.distance<15||s.push({n:e,arm:n,path:r})}if(s.length<3)continue;s.sort((e,t)=>t.arm.r.k-e.arm.r.k);let l=s[0].arm,u=e=>+(Math.abs(e.dx*l.dx+e.dz*l.dz)<.7),d=l.r.k>=3&&[0,1].every(e=>s.some(({arm:t})=>t.incoming&&u(t)===e)),f=Math.abs(Math.floor(e.p[0]+e.p[1]))%28,p=d?{time:f,remaining:0,requested:!1,occupied:!1}:null;p&&o.push(p);for(let{n:e,arm:t,path:o}of s){let{dx:s,dz:c,r:l}=t,m=Math.max(...e.arms.map(e=>e.r.w))/2+1.6,h=t=>[e.p[0]+s*t,e.p[1]+c*t],g=m+4.5,_=d&&t.incoming,v={a:h(m),b:h(m+3.2),line:h(g),dx:s,dz:c,w:l.w,oneWay:l.o,signal:_,controller:p};r.push(v);for(let e of o.edges){let t=S4(e.arm.to.p,e.n.p),n=m+1.6-e.distance;if(n>=e.arm.l)a.set(t,{skip:!0});else{a.set(t,{trim:n,crossing:v});break}}if(!_)continue;let[y,b]=h(m-.55),x={x:y,z:b,dx:s,dz:c,w:l.w,axis:u(t),offset:f,controller:p,state:C4(0,f,u(t))};n.push(x);for(let e of o.edges){if(!e.arm.incoming)break;i.set(S4(e.arm.to.p,e.n.p),{head:x,back:g-e.distance})}}}return{heads:n,crossings:r,stops:i,cuts:a,controllers:o}}function E4(e){let t=e.e.stop;if(!t||t.head.state===`green`)return 1/0;let n=e.e.l-e.s-t.back-e.L*.5;return n<-.1||t.head.state===`amber`&&n<e.v*e.v/10?1/0:Math.min(Math.sqrt(9*Math.max(0,n-.7)),Math.max(0,n-.45)*1.7)}function e3(e,t,n){let r=`#424c50`,i=`#121b22`,a=(e,t,n,r,i,a)=>new dl(e,t,n).translate(r,i,a),o=new pc(S2([[new ml(.067,.11,5.8,10).translate(0,2.9,0),r],[a(.27,.8,.27,0,.4,0),`#f1b62e`],[a(3.48,.115,.13,-1.68,5.68,0),r],[a(.7,1.65,.22,-3.1,5,0),`#e8b044`],[a(.63,1.58,.28,-3.1,5,.04),i],...[4.52,5,5.48].map(e=>[a(.46,.05,.35,-3.1,e+.215,.26),i])]),new _f({vertexColors:!0}),t.length),s=new pc(new pl(.18,20),new us,t.length*3),c=new J,l=new Y;for(let e of t){let t=e.w/2+.52,r=e.x+e.dz*t,i=e.z-e.dx*t;e.matrix=new J().makeRotationY(Math.atan2(e.dx,e.dz)).setPosition(r,0,i),n.post(r,i,.12),e.lx=r-e.dz*3.1+e.dx*.2,e.lz=i+e.dx*3.1+e.dz*.2}for(let t of[o,s])t.frustumCulled=!1,t.count=0,e.add(t);s.setColorAt(0,l);let u={red:[5,.035,.01],amber:[5,2,0],green:[.01,3.8,.75]},d=Object.keys(u),f=new Set(t.map(e=>e.controller));return(e,n,r)=>{for(let t of f)w4(t,e);let i=0;for(let e of t)if(e.state=C4(e.controller.time,0,e.axis),!((n-e.x)**2+(r-e.z)**2>220**2)){o.setMatrixAt(i,e.matrix);for(let t=0;t<3;t++){let n=d[t];c.makeTranslation(-3.1,5.48-.48*t,.19).premultiply(e.matrix),s.setMatrixAt(i*3+t,c),s.setColorAt(i*3+t,l.setRGB(...u[n]).multiplyScalar(n===e.state?1:.008))}i++}o.count=i,s.count=i*3,o.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}}var t3=`
uniform sampler2D uNoise; varying vec2 vW;`,n3,r3={value:0};function i3(e,t,n,r,i,a=.95){let o=i===`asphalt`?`asphalt`:i===`paving`?`paving`:i===`kerb`?`plaster`:`ground`,s=i===`asphalt`?`.31`:i===`paving`?`.5`:`.23`,c=new _f({color:`#fff`,roughness:a,envMapIntensity:.6});return t>0&&(c.depthTest=!1,c.depthWrite=!1),c.onBeforeCompile=t=>{i===`asphalt`&&(t.fragmentShader=t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      float puddle=uWet*smoothstep(.4,.62,n2.r*.68+n3.r*.32);
      roughnessFactor=mix(roughnessFactor,.49,uWet)-.31*puddle;
      diffuseColor.rgb*=1.-.34*uWet-.28*puddle;
    `)),t.uniforms.uClock=r3,t.uniforms.uWet=t4,t.uniforms.uNoise={value:e},t.uniforms.uD={value:n3[o]},t.uniforms.uN={value:n3[o+`_n`]},t.uniforms.uA={value:new Y(n)},t.uniforms.uB={value:new Y(r)},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = position.xz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uA, uB; uniform float uWet,uClock; uniform sampler2D uD, uN;`+t3).replace(`#include <color_fragment>`,`
      vec4 n1 = texture2D(uNoise, vW * .007), n2 = texture2D(uNoise, vW * .061 + .3), n3 = texture2D(uNoise, vW * .73);
      vec3 col = mix(uA, uB, smoothstep(.3, .7, n1.r * .55 + n2.r * .45));
      col *= .74 + .52 * n3.r; col *= .8 + .4 * texture2D(uNoise, vW * .21 + .7).r; float gr = texture2D(uNoise, vW * .47).g; col *= .8 + .4 * gr;
      ${i===`asphalt`?`float cr = texture2D(uNoise, vW * .13).b, cm = smoothstep(.5, .62, texture2D(uNoise, vW * .017 + .4).r); col *= mix(1., mix(.5, 1., smoothstep(0., .55, cr)), cm);
      float oil = smoothstep(.66, .8, texture2D(uNoise, vW * .19 + .13).r); col *= 1. - .4 * oil; col = mix(col, vec3(.3, .25, .18), smoothstep(.5, .72, n2.r) * .22);`:``}
      vec2 pu = vec2(vW.x, -vW.y) * ${s}; ${i===`paving`?`pu = mat2(.707, .707, -.707, .707) * pu;`:``} vec3 p1 = texture2D(uD, pu).rgb / .45; ${i===`paving`?`col *= mix(vec3(1.), p1, .95);`:`vec3 p2 = texture2D(uD, mat2(.8, .6, -.6, .8) * pu * .37 + .3).rgb / .45; col *= mix(p1, p2, .45) * mix(vec3(1.), p1, .35);`}
      ${i===`grass`?`col *= .72 + .56 * texture2D(uNoise, vW * 2.1).g; col = mix(col, vec3(.29, .2, .11), smoothstep(.62, .78, n2.r) * .5);`:``}
      diffuseColor.rgb = col;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      { vec2 pu = vec2(vW.x, -vW.y) * ${s}; ${i===`paving`?`pu = mat2(.707, .707, -.707, .707) * pu;`:``} vec2 nn = texture2D(uN, pu).xy * 2. - 1.; ${i===`paving`?`nn = vec2(nn.x + nn.y, nn.y - nn.x) * .707;`:``} normal = normalize(normal + (viewMatrix * vec4(nn.x, 0., -nn.y, 0.)).xyz * ${i===`paving`?`.9`:`1.`} * clamp(1.2 - vViewPosition.z / 60., 0., 1.)); }`),i===`asphalt`&&(t.fragmentShader=t.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      if(uWet>.0 && vViewPosition.z<18.){
        vec2 grid=vW*2.7;
        vec3 seed=texture2D(uNoise,floor(grid)*.073).rgb;
        vec2 delta=fract(grid)-.5-(seed.rg-.5)*.39;
        float age=fract(uClock*1.92+seed.b*13.);
        float radius=length(delta);
        float ring=(1.-smoothstep(.006,.043,abs(radius-age*.29)))*(1.-age);
        float weight=puddle*(1.-smoothstep(6.,18.,vViewPosition.z));
        vec2 tilt=delta/(radius+.001)*ring*weight*.42;
        normal=normalize(normal+(viewMatrix*vec4(tilt.x,0.,tilt.y,0.)).xyz);
        totalEmissiveRadiance+=vec3(.072,.09,.11)*ring*weight;
      }
    `))},c.customProgramCacheKey=()=>`flat4`+i,c}var a3=[1,1,1];function o3(e,t,n=0){let r=e.p.length/3;t.forEach(t=>e.vert(t[0],n,t[1],0,1,0,0,0,a3));for(let n of y2(t))e.i.push(r+n[0],r+n[1],r+n[2])}function s3(e,t,n,r=0,i=0){let a=n/2,o=t.length,s=-1;for(let n=0;n<o;n++){let c=t[Math.max(0,n-1)],l=t[n],u=t[Math.min(o-1,n+1)],d=l[0]-c[0],f=l[1]-c[1],p=u[0]-l[0],m=u[1]-l[1],h=Math.hypot(d,f),g=Math.hypot(p,m);h&&(d/=h,f/=h),g&&(p/=g,m/=g),h||(d=p,f=m),g||(p=d,m=f);let _=d+p,v=f+m,y=Math.hypot(_,v)||1;_/=y,v/=y;let b=Math.min(1.8,1/Math.max(.3,_*d+v*f)),x=-v*b,S=_*b,C=e.vert(l[0]+x*(r+a),i,l[1]+S*(r+a),0,1,0,0,0,a3);e.vert(l[0]+x*(r-a),i,l[1]+S*(r-a),0,1,0,0,0,a3),s>=0&&e.i.push(s,C,s+1,s+1,C,C+1),s=C}}function c3(e,t,n,r){let i=e.vert(t,0,n,0,1,0,0,0,a3);for(let a=0;a<=12;a++){let o=a/12*Math.PI*2;e.vert(t+Math.cos(o)*r,0,n-Math.sin(o)*r,0,1,0,0,0,a3),a&&e.i.push(i,i+a,i+a+1)}}function l3(e,t,n,r){n3=r;let i=(t,n,r)=>{if(t.empty)return;let i=new tc(t.build(),n);return i.renderOrder=-100+r,i.receiveShadow=!0,i.frustumCulled=!1,e.add(i),i},{quay:a,bank:o,roads:s}=t,c=new b2;o3(c,[...a,[6e3,2700],[6e3,-6e3],[-6e3,-6e3],[-6e3,-760]].reverse()),i(c,i3(n,0,`#8f7c5f`,`#5f5a3c`,`dirt`),0);let l=[new b2,new b2,new b2];for(let e of t.green)o3(l[e.k],e.p);i(l[1],i3(n,1,`#3b4524`,`#4d4c2d`,`grass`),1),i(l[0],i3(n,2,`#3f5122`,`#53592f`,`grass`),2),i(l[2],i3(n,2,`#a08e6e`,`#8c7a5b`,`dirt`),2);for(let e of t.compounds){let t=new b2;o3(t,e),i(t,i3(n,2,`#a89f8e`,`#968c78`,`paving`),2)}let u=new b2;t.water.forEach(e=>o3(u,e)),i(u,new _f({color:`#3f4f3a`,roughness:.12,depthTest:!1,depthWrite:!1}),3);let d=new Map;s.forEach(e=>e.p.forEach((t,n)=>{if(e.k<1)return;let r=t[0]+`,`+t[1],i=d.get(r)||{d:0,w:0,n:new Set};i.d+=n===0||n===e.p.length-1?1:2,e.k>1&&i.w<e.w&&(i.w=e.w),i.n.add(e.en||e.lo),d.set(r,i)})),t.node=d;let f=new b2,p=new b2,m=new b2,h=new b2,g=new b2,_=new b2,v=new b2;for(let e of s){let t=e.k===0?g:e.u?h:m;if(s3(t,e.p,e.w),e.k>0)for(let n of e.p)c3(t,n[0],n[1],e.w/2*.995);if(e.k>=2&&!e.u){let t=e.k>=4?3.2:2;s3(f,e.p,e.w+t*2),s3(p,e.p,e.w+.36)}if(e.k>=3&&!/link/.test(e.k)){let t=e.k===5&&e.o?[-1.6,1.6]:e.o&&e.w<9?[0]:e.o?[-1.6,1.6]:[0],n=0;for(let r=1;r<e.p.length;r++){let i=e.p[r-1],a=e.p[r],o=Math.hypot(a[0]-i[0],a[1]-i[1]),s=(a[0]-i[0])/o,c=(a[1]-i[1])/o,l=d.get(i[0]+`,`+i[1]),u=d.get(a[0]+`,`+a[1]),f=l.d>2&&l.n.size>1?l.w/2+5:0,p=u.d>2&&u.n.size>1?u.w/2+5:0;for(let r=(6-n%6)%6;r<o;r+=6)if(r>f&&r+2.6<o-p)for(let n of t)s3(e.o?_:v,[[i[0]+s*r,i[1]+c*r],[i[0]+s*(r+2.6),i[1]+c*(r+2.6)]],.13,n);n+=o}}}t.junctions=T4(s);let y=new b2;for(let{a:e,b:n,line:r,dx:i,dz:a,w:o,oneWay:s,signal:c}of t.junctions.crossings){let t=Math.floor(o/.93);for(let r=0;r<t;r++)s3(y,[e,n],.54,(r-(t-1)/2)*.93);if(c){let e=e=>[r[0]+a*e,r[1]-i*e];s3(y,[e(s?-.5*o+.18:0),e(.5*o-.18)],.38)}}i(g,i3(n,4,`#a3988a`,`#938a7c`,`paving`),4),i(f,i3(n,5,`#857d73`,`#6b645b`,`paving`),5),i(p,i3(n,6,`#a8a294`,`#8a8375`,`kerb`),6),i(h,i3(n,7,`#9b7b58`,`#866a4c`,`dirt`),7),i(m,i3(n,8,`#565452`,`#444341`,`asphalt`,.9),8);let b=e=>i3(n,9,e,e,`asphalt`,.7);i(_,b(`#b9b5aa`),9),i(v,b(`#b8963f`),9),i(y,b(`#faf7e8`),10);let x=(e,t)=>{let n=e.L||(e.L=e.reduce((t,n,r)=>(r&&t.push(t[r-1]+Math.hypot(n[0]-e[r-1][0],n[1]-e[r-1][1])),t),[0])),r=t*n[n.length-1],i=1;for(;i<n.length-1&&n[i]<r;)i++;let a=(r-n[i-1])/(n[i]-n[i-1]||1);return[e[i-1][0]+(e[i][0]-e[i-1][0])*a,e[i-1][1]+(e[i][1]-e[i-1][1])*a]},S=new b2,C=new b2,w=new b2,T,E=(e,t,n,r,i)=>{e.quad([t[0],t[2],t[1]],[n[0],n[2],n[1]],[r[0],r[2],r[1]],[i[0],i[2],i[1]],[0,0,1,1],a3)};for(let e=0;e<=260;e++){let t=x(a,e/260),n=x(o,e/260),r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=(n[0]-t[0])/r,s=(n[1]-t[1])/r,c=Math.min(r,40+14*Math.sin(e*.37)+9*Math.sin(e*1.3)),l=[t[0]+i*c,t[1]+s*c],u=[[t[0],t[1],0],[t[0]+i*13,t[1]+s*13,-5],[l[0],l[1],-5.7],[l[0]+i*40,l[1]+s*40,-9]];T&&(E(S,T[0],T[1],u[1],u[0]),E(C,T[1],T[2],u[2],u[1]),E(C,T[2],T[3],u[3],u[2])),T=u}let D=e=>(e.side=2,e);i(S,D(i3(n,0,`#a19a8c`,`#8b8576`,`paving`)),0),i(C,D(i3(n,0,`#4d5530`,`#8a7857`,`grass`)),0);for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e],r=Math.hypot(n[0]-t[0],n[1]-t[1]);if(r>600)continue;let i=(n[0]-t[0])/r,o=(n[1]-t[1])/r;for(let e of[.55,1.02])w.box((t[0]+n[0])/2,(t[1]+n[1])/2,i,o,r/2,.035,e,e+.07,[0,0,1,1],a3);for(let e=0;e<r;e+=2.4)w.box(t[0]+i*e,t[1]+o*e,i,o,.06,.06,0,1.12,[0,0,1,1],a3)}let O=new tc(w.build(),new _f({color:`#b9b3a5`,roughness:.75}));O.castShadow=!0,e.add(O);let k=new _f({color:`#6d6450`,roughness:.16,metalness:0});k.onBeforeCompile=e=>{e.uniforms.uNoise={value:n},e.uniforms.uT=r3,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uT;`+t3).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
    vec2 w1 = vW * .035 + uT * vec2(.012, .02), w2 = vW * .11 - uT * vec2(.02, .012); float e = .004; vec2 dn = vec2(texture2D(uNoise, w1 + vec2(e, 0.)).r - texture2D(uNoise, w1 - vec2(e, 0.)).r, texture2D(uNoise, w1 + vec2(0., e)).r - texture2D(uNoise, w1 - vec2(0., e)).r) + .6 * vec2(texture2D(uNoise, w2 + vec2(e, 0.)).r - texture2D(uNoise, w2 - vec2(e, 0.)).r, texture2D(uNoise, w2 + vec2(0., e)).r - texture2D(uNoise, w2 - vec2(0., e)).r);
    normal = normalize((viewMatrix * vec4(normalize(vec3(-dn.x * 1.6, 1., -dn.y * 1.6)), 0.)).xyz);`)};let A=new tc(new nf(9e3,9e3).rotateX(-Math.PI/2),k);A.position.set(-2500,-5.4,3500),e.add(A);let j=new b2,M;for(let e=0;e<=160;e++){let t=x(o,e/160),n=x(o,Math.max(0,e/160-.01)),r=x(o,Math.min(1,e/160+.01)),i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=-(r[1]-n[1])/i,s=(r[0]-n[0])/i,c=430+60*Math.sin(e*.21),l=[t[0]+a*c,t[1]+s*c],u=9+5*Math.sin(e*1.7)*Math.sin(e*.63)+3*Math.sin(e*4.1),d=[[l[0],l[1],-7],[l[0]+a*8,l[1]+s*8,u],[l[0]+a*1500,l[1]+s*1500,u+14]];M&&(E(j,M[0],d[0],d[1],M[1]),E(j,M[1],d[1],d[2],M[2])),M=d}let N=new tc(j.build(),D(i3(n,0,`#2c3620`,`#3a4328`,`grass`)));return e.add(N),{tick:e=>r3.value=e}}var u3=e=>{let t=new Y(e);return[t.r,t.g,t.b]},d3=[`#d8cfbc`,`#dcd8cf`,`#d1bd95`,`#cfc3a9`,`#bfc4bb`,`#c9ae8c`,`#b3bcba`,`#d6c69e`,`#bfab9b`,`#d2cfc6`,`#b5b1a6`,`#c49d76`,`#afb9a5`,`#dcd6c9`,`#a8a399`].map(u3),f3=[`#8a4a37`,`#74402f`,`#93553f`,`#623a2e`,`#594539`,`#7d4e3d`].map(u3),p3=[`#8d9aa0`,`#a9adab`,`#5f7f93`,`#7f9a86`,`#9a5b48`,`#b7b2a6`,`#4f6f86`].map(u3),m3=[`#33543f`,`#7d352b`,`#33506b`,`#ad8a45`,`#b9b4a6`,`#5f3a4c`,`#9c5c36`].map(u3),h3=[1,1,1],g3=[[u3(`#8e3b24`),u3(`#36563f`)],[u3(`#97502f`),u3(`#a87533`)],[u3(`#7a3125`),u3(`#a26c31`)]],_3=[[-117,188,25],[51,255,12],[41,100,8],[2,96,6],[56,81,5],[27,89,5],[28,118,5],[57,111,5],[772.1,798.1,3],[773.6,805.8,3]];function v3(e,t,n,r,i){let a=(e,t)=>(e.onBeforeCompile=e=>{e.uniforms.uNight=n4,t&&(e.fragmentShader=`uniform float uNight;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      float pane=1.-smoothstep(.17,.61,texture2D(roughnessMap,vRoughnessMapUv).g);
      float room=fract(sin(dot(floor(vMapUv*vec2(8.0,16.)),vec2(39.5,17.4)))*178.23);
      totalEmissiveRadiance+=uNight*pane*step(.45,room)*vec3(1.,.54,.18)*(.42+sampledDiffuseColor.r*3.);
    `)),e.uniforms.uNoise={value:r},e.uniforms.uPl={value:i.plaster},e.uniforms.uPn={value:i.plaster_n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uNoise, uPl, uPn; varying vec3 vP; float plm = 0.;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 an = abs(normalize(cross(dFdx(vP), dFdy(vP)))); vec2 w = an.y > .6 ? vP.xz : vec2(vP.x * an.z + vP.z * an.x, vP.y); float a = texture2D(uNoise, w * .045).r, b = texture2D(uNoise, w * .33).r, st = texture2D(uNoise, vec2(w.x * .4, w.y * .022)).r;
        diffuseColor.rgb *= (.66 + .62 * a) * (.86 + .28 * b); ${t?`plm = smoothstep(.16, .42, sampledDiffuseColor.g) * step(an.y, .6); diffuseColor.rgb *= mix(vec3(1.), pow(texture2D(uPl, w * .42).rgb / .45, vec3(1.7)), plm);`:``} if (an.y < .6) { diffuseColor.rgb *= mix(1., .68, smoothstep(.5, .72, st)); float gd = 1. - smoothstep(0., .5 + 1.5 * b, vP.y); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.5, .43, .34), gd * .75); } }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      ${t?`if (plm > .01) { vec3 gn = normalize(cross(dFdx(vP), dFdy(vP))), an = abs(gn); vec2 w = vec2(vP.x * an.z + vP.z * an.x, vP.y), nn = texture2D(uPn, w * .42).xy * 2. - 1.; vec3 tg = normalize(cross(vec3(0., 1., 0.), gn)); normal = normalize(normal + (viewMatrix * vec4(tg * nn.x + vec3(0., nn.y, 0.), 0.)).xyz * plm * .8); }`:``}`)},e.customProgramCacheKey=()=>`weather`+!!t,e),{map:o,rough:s}=h4(),c=a(new _f({map:o,bumpMap:o,bumpScale:.09,roughnessMap:s,vertexColors:!0,side:2}),!0),l=a(new _f({map:i.clay,normalMap:i.clay_n,color:new Y(1.9,1.9,1.9),vertexColors:!0,roughness:.85,side:2})),u=a(new _f({map:i.iron,normalMap:i.iron_n,normalScale:new K(1.5,1.5),color:new Y(1.7,1.7,1.7),vertexColors:!0,roughness:.55,metalness:.3,side:2})),d=new _f({color:`#d9a136`,roughness:.32,metalness:.75,side:2,vertexColors:!0});t.shelters=[];let f=new Map,p=[],m=(e,t)=>{let n=Math.floor(e/200)+`,`+Math.floor(t/200),r=f.get(n);return r||f.set(n,r={w:new b2,t:new b2,m:new b2,g:new b2,s:[]}),r},h=(e,t,n,r,i,a,o,s,c,l=.28)=>{let u=t.hl+r,d=t.hw+r,f=d*i,p=a?u:Math.max(.01,u-d),m=(e,n,r)=>[t.cx+t.ax*e-t.az*n,r,t.cz+t.az*e+t.ax*n],h=n-r*i*.6,g=Math.hypot(d,f)*l;if(e.quad(m(-u,d,h),m(u,d,h),m(p,0,h+f),m(-p,0,h+f),[0,0,u*2*l,g],o),e.quad(m(u,-d,h),m(-u,-d,h),m(-p,0,h+f),m(p,0,h+f),[0,0,u*2*l,g],o),a){let[e,r]=m4(a===2?Q.GOLD:Q.BLANK),o=t.hw*i;for(let i of[1,-1])s.tri(m(i*t.hl,i*t.hw,n),m(i*t.hl,-i*t.hw,n),m(i*t.hl,0,n+o),[0,e,.25,e,.12,r],c)}else for(let t of[1,-1])e.tri(m(t*u,t*d,h),m(t*u,-t*d,h),m(t*p,0,h+f),[0,0,d*2*l,0,d*l,g],o);return h+f},g=(e,t,n,r,i)=>{let a=g3[t.r%3],o=Math.min(1.25,n.hw/7+.35),s=(e,t,r)=>[n.cx+n.ax*e-n.az*t,r,n.cz+n.az*e+n.ax*t],c=[[1,1,0],[.8,.8,.16],[.6,.6,.32]],l=0;for(let[t,,i]of c){let c=n.hl*t+1.1,u=n.hw+1.4,d=r-.7+i*n.hw*.55,f=n.hw*1.25,p=[[1,0],[.62,.26],[.34,.55],[0,1]];for(let t of[1,-1])for(let n=0;n<3;n++){let[r,i]=p[n],[o,l]=p[n+1],m=s(-c*t,u*r*t,d+f*i),h=s(c*t,u*r*t,d+f*i),g=s(c*t,u*o*t,d+f*l),_=s(-c*t,u*o*t,d+f*l);e.t.quad(m,h,g,_,[0,i*3,c*.7,l*3],n===0?a[1]:a[0])}for(let t of[1,-1]){let n=t*(c-.35),[r,i]=m4(Q.GOLD);for(let a=0;a<3;a++){let[o,c]=p[a],[l,m]=p[a+1],h=[s(n,-t*-u*.93*o,d+f*c*.97),s(n,-t*u*.93*o,d+f*c*.97),s(n,-t*u*.93*l,d+f*m*.97),s(n,t*u*.93*l,d+f*m*.97)];e.w.quad(...h,[0,r+(i-r)*c,.5*o+.01,r+(i-r)*m],h3)}for(let n of[1,-1])for(let r=0;r<3;r++){let[i,a]=p[r],[o,l]=p[r+1],m=t*(c+.06);e.g.quad(s(m,n*u*i,d+f*a-.12),s(m,n*u*o,d+f*l-.12),s(m,n*u*o,d+f*l+.22),s(m,n*u*i,d+f*a+.22),[0,0,1,1],h3)}let a=(n,r,i)=>{e.g.tri(s(t*(c-.25),n,r-.1),s(t*(c+.25),n,r-.1),s(t*(c+.95*i),n,r+1.5*i),[0,0,1,0,1,1],h3)};a(0,d+f,o*1.3);for(let e of[1,-1])a(e*u,d,o*.8)}l=d+f}for(let t=0;t<7;t++){let r=1-Math.abs(t-3)/4.2,i=(t-3)*.55*o;e.g.box(s(i,0,0)[0],s(i,0,0)[2],n.ax,n.az,.09,.09,l,l+.5+2.1*r*o,[0,0,1,1],h3)}let[u,d]=m4(Q.WHITE),f=u3(`#c99a3a`);for(let t of[1,-1]){let i=Math.max(3,Math.round(n.hl/1.9));for(let a=0;a<=i;a++){let o=s(-n.hl+n.hl*2*a/i,t*(n.hw+.9),0);e.w.box(o[0],o[2],n.ax,n.az,.22,.22,0,r-.3,[0,u,.1,d],h3),e.w.box(o[0],o[2],n.ax,n.az,.29,.29,r-1.1,r-.5,[0,u,.1,d],f)}}e.w.box(n.cx,n.cz,n.ax,n.az,n.hl+1.5,n.hw+1.5,0,.45,[0,u,1,d],u3(`#d8cfbc`))},_=[];for(let e of t.buildings)for(let t of e.g||[])_.length<504&&(t.i=_.length,_.push(t));let v=[];for(let e=0;e<_.length;e+=168)v.push(new _f({map:_4(_.slice(e,e+168)),roughness:.6,color:`#c9c6be`}));for(let e of t.buildings){let r=e.p,i=r.length,a=v2(r),o=h2(e.r*7919+i),s=x2(r);if(!s||s.hw<.8||(e.o=s,e.A=a,_3.some(e=>Math.hypot(e[0]-s.cx,e[1]-s.cz)<e[2])))continue;let c=m(s.cx,s.cz),l=e.h,u=e.s===3?h3:e.s===5?u3(`#fbf7ec`):e.s===4?u3(`#f0e6cf`):d3[o()*d3.length|0],d=e.s,f=Math.max(1,Math.round(l/3.4)),_=d===3||d===5?l:l/f,v=d===2?[Q.GLASS,Q.STRIP,Q.STRIP,Q.PLAIN][o()*4|0]:d===1?[Q.BALC,Q.WOOD,Q.PLAIN,Q.BALC,Q.PLAIN][o()*5|0]:[Q.PLAIN,Q.WOOD,Q.BALC,Q.PLAIN][o()*4|0],y=a/(4*s.hl*s.hw)>.86,b=d!==3&&d!==4&&(d===2||!y||d===1&&o()<.5||s.hw>13),x=b&&l>3?.9:0,S=(o()*8|0)/8;for(let n=0;n<i;n++){let a=r[n],s=r[(n+1)%i],p=Math.hypot(s[0]-a[0],s[1]-a[1]),m=Math.max(p<2.2?p/3.6:1,Math.round(p/3.6))/8,h=n===e.f,g=d===1&&!h&&o()<.65||p<2.2;for(let t=0;t<(d===3||d===5?1:f);t++){let n=t?g?Q.BLANK:v:d===1?h||!g&&o()<.3?e.g?Q.SHOP:[Q.SHUT,Q.SHOP,Q.SHUT][o()*3|0]:Q.BLANK:d===2?h?Q.LOBBY:v:d===3?Q.TEMPLE:d===4?Q.PLAIN:Q.VILLA;if(d===5){for(let e=0;e<2;e++){let[t,n]=m4(Q.WOOD);c.w.quad([a[0],e*l/2,a[1]],[s[0],e*l/2,s[1]],[s[0],(e+1)*l/2,s[1]],[a[0],(e+1)*l/2,a[1]],[S,t,S+m,n],u)}continue}g&&!t&&d!==1&&(n=Q.BLANK);let[r,i]=m4(n);c.w.quad([a[0],t*_,a[1]],[s[0],t*_,s[1]],[s[0],(t+1)*_,s[1]],[a[0],(t+1)*_,a[1]],[S,r,S+m,i],u)}let[y,b]=m4(Q.BLANK);x&&c.w.quad([a[0],l,a[1]],[s[0],l,s[1]],[s[0],l+x,s[1]],[a[0],l+x,a[1]],[S,b-.015,S+m,b],u);let C=(s[0]-a[0])/p,w=(s[1]-a[1])/p,T=-w,E=C,D=(a[0]+s[0])/2,O=(a[1]+s[1])/2,[k,A]=m4(Q.WHITE);if(h&&d===1&&p>2.5){if(f>1)for(let e=1;e<=f;e++)(v===Q.BALC||e===1||e===f)&&c.w.box(D+T*.5,O+E*.5,C,w,p/2,.5,e*_-.16,e*_,[0,k,.2,A],u);if(v===Q.BALC)for(let e=1;e<f;e++){let t=e*_;c.w.box(D+T*1,O+E*1,C,w,p/2,.03,t+.88,t+.95,[0,k,.1,A],u);for(let e=0;e<=p/.45;e++){let n=-p/2+e*.45;c.w.box(D+T*1+C*n,O+E*1+w*n,C,w,.02,.02,t,t+.9,[0,k,.1,A],u)}}if(o()<.6){let e=m3[o()*m3.length|0],n=Math.min(_,3.4)-.75,r=1.9,i=.12;if(n>=2.42)for(let e=-p/2+.95;e<p/2-.45;e+=1.55)t.shelters.push({x:D+C*e+T,z:O+w*e+E});let a=(e,t,n)=>[D+C*e+T*t,n,O+w*e+E*t];c.w.quad(a(-p/2,r,n-.45),a(p/2,r,n-.45),a(p/2,i,n+.15),a(-p/2,i,n+.15),[0,k,.2,A],e),c.w.quad(a(-p/2,r,n-.7),a(p/2,r,n-.7),a(p/2,r,n-.45),a(-p/2,r,n-.45),[0,k,.2,A],e)}(e.g||[]).forEach((e,t,n)=>{if(e.i===void 0)return;let r=Math.min(4.8,p/n.length*.92),i=r*96/512,a=Math.min(_,3.6)-.32,o=(t+.5)/n.length*p-p/2,s=1.12;c.s.push([e.i,D+C*o+T*s,a,O+w*o+E*s,C,w,r/2,i])})}if(d===5&&p>8){let e=Math.round(p/3);for(let t=0;t<=e;t++)c.w.box(a[0]+C*p*t/e+T*.5,a[1]+w*p*t/e+E*.5,C,w,.32,.32,0,l,[0,k,.1,A],h3);c.w.box(D+T*.4,O+E*.4,C,w,p/2+.8,.9,l-.8,l,[0,k,.5,A],h3)}}if(d===3)g(c,e,s,l,o);else if(b){let e=c.w.p.length/3,[t,n]=m4(Q.BLANK),i=.5+o()*.25;r.forEach(e=>c.w.vert(e[0],l,e[1],0,1,0,(e[0]-s.cx)*.02,(t+n)/2+(e[1]-s.cz)*3e-4,[i,i*.98,i*.94]));for(let t of y2(r))c.w.i.push(e+t[0],e+t[1],e+t[2]);if(a>40&&o()<.55){let e=s.cx+(o()-.5)*s.hl*.8*s.ax,t=s.cz+(o()-.5)*s.hl*.8*s.az;_2(e,t,r)&&p.push([e,l,t,o()])}d===2&&a>200&&c.w.box(s.cx,s.cz,s.ax,s.az,Math.min(4,s.hl*.3),Math.min(3,s.hw*.3),l,l+3,[0,m4(Q.BLANK)[0],1,m4(Q.BLANK)[1]],u)}else{let e=d!==4&&d!==5&&o()<(a<60?.8:.42);h(e?c.m:c.t,s,l,d===5?1.4:.75,e?.3:d===5?.45:.55,e||o()<.35?1:0,(e?p3:f3)[o()*(e?p3:f3).length|0],c.w,u)}n.poly(r)}let y=[],b=0,x=(t,n,r=!0)=>{if(t.empty)return;let i=new tc(t.build(),n);i.castShadow=r,i.receiveShadow=!0,b+=t.i.length/3,i.geometry.computeBoundingSphere(),y.push(i),e.add(i)};for(let e of f.values())x(e.w,c),x(e.t,l),x(e.m,u),x(e.g,d),v.forEach((t,n)=>{let r=new b2;for(let[t,i,a,o,s,c,l,u]of e.s)if((t/168|0)===n){let e=t%168,n=e%4/4,d=1-(e/4|0)/42;r.quad([i-s*l,a,o-c*l],[i+s*l,a,o+c*l],[i+s*l,a+u,o+c*l],[i-s*l,a+u,o-c*l],[n,d-1/42,n+.25,d],h3),r.quad([i+s*l+c*.1,a,o+c*l-s*.1],[i-s*l+c*.1,a,o-c*l-s*.1],[i-s*l+c*.1,a+u,o-c*l-s*.1],[i+s*l+c*.1,a+u,o+c*l-s*.1],[n+.002,d-.0225,n+.004,d-.022],h3)}x(r,t)});let S=new pc(new ml(.6,.6,1.5,12).translate(0,1.6,0),new _f({roughness:.35,metalness:.4}),p.length),C=new J,w=new Y;p.forEach((e,t)=>{S.setMatrixAt(t,C.makeTranslation(e[0],e[1],e[2])),S.setColorAt(t,w.set(e[3]<.4?`#b9c0c4`:e[3]<.75?`#3f6f9f`:`#c98a3a`))}),e.add(S);for(let e of v)e.emissiveMap=e.map,e.emissive.set(0xffe3be);return{lighting:()=>{for(let e of v)e.emissiveIntensity=n4.value*.82},tris:b,show:(e,t,n,r)=>{for(let i of y){let a=i.geometry.boundingSphere;i.visible=n>20||Math.hypot(a.center.x-e,a.center.z-t)-a.radius<r}}}}var y3=h2(77);function b3(e){let t=[],n=[],r=[],i=[],a=[],o=0,s=1e9,c=-1e9;for(let[t]of e)o=Math.max(o,Math.hypot(t.x,t.z)),s=Math.min(s,t.y),c=Math.max(c,t.y);let l=new q,u=new q,d=new q,f=new q;for(let[p,m,h]of e){l.set(y3()-.5,y3()-.5,y3()-.5).normalize(),u.set(y3()-.5,y3()-.5,y3()-.5).cross(l).normalize();let e=t.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([e,i])=>{f.copy(p).addScaledVector(l,e*m).addScaledVector(u,i*m),t.push(f.x,f.y,f.z),d.copy(f).sub(h).normalize(),d.y+=.35,d.normalize(),n.push(d.x,d.y,d.z),r.push((e+1)/2,(i+1)/2);let g=Math.hypot(Math.hypot(f.x,f.z)/o,(f.y-(s+c)/2)/(c-s)*1.7),_=Math.min(1.15,.22+.7*g*g)*(.62+.48*(f.y-s)/(c-s));a.push(_,_,_)}),i.push(e,e+1,e+2,e,e+2,e+3)}let p=new To;return p.setAttribute(`position`,new X(t,3)),p.setAttribute(`normal`,new X(n,3)),p.setAttribute(`uv`,new X(r,2)),p.setAttribute(`color`,new X(a,3)),p.setIndex(i),p}var x3=(e,t,n)=>new q(e,t,n);function S3(e){let t=[],n=[],r=[],i=x3(),a=x3(),o=x3();for(let[s,c,l,u]of e){i.copy(c).sub(s).normalize(),a.set(1,0,0),Math.abs(i.x)>.9&&a.set(0,0,1),a.cross(i).normalize(),o.copy(i).cross(a);let e=t.length/3;for(let i=0;i<=7;i++){let d=i/7*Math.PI*2,f=a.x*Math.cos(d)+o.x*Math.sin(d),p=a.y*Math.cos(d)+o.y*Math.sin(d),m=a.z*Math.cos(d)+o.z*Math.sin(d);t.push(s.x+f*l,s.y+p*l,s.z+m*l,c.x+f*u,c.y+p*u,c.z+m*u),n.push(f,p,m,f,p,m),i&&r.push(e+i*2-2,e+i*2,e+i*2-1,e+i*2-1,e+i*2,e+i*2+1)}}let s=new To;return s.setAttribute(`position`,new X(t,3)),s.setAttribute(`normal`,new X(n,3)),s.setIndex(r),s}function C3(e,t,n,r,i,a=1){let o=[];for(let s=0;s<r;s++){let r=y3()*6.283,s=y3()*1.7-.7,c=Math.sqrt(1-Math.min(1,s*s))*(.62+y3()*.4),l=1+.22*Math.sin(r*3+a)+.15*Math.sin(r*5);o.push([x3(Math.cos(r)*c*e*l,n+s*t,Math.sin(r)*c*e*l),i*(.75+y3()*.5),x3(0,n-t*.5,0)])}return o}function w3(e,t){let n=[],r=[],i=[],a=[];for(let o=0;o<e;o++){let s=o/e*6.283*1.6+o*.2,c=.9-o%4*.42,l=3.3+y3()*.7,u=0,d=8,f=c,p=.62,m=Math.cos(s),h=Math.sin(s);for(let e=0;e<=t;e++){let o=n.length/3;for(let a of[-1,1])n.push(m*u-h*p*a,d-.18,h*u+m*p*a),r.push(m*.3,.9,h*.3),i.push(e/t,(a+1)/2);e&&a.push(o-2,o-1,o,o,o-1,o+1),u+=Math.cos(f)*l/t,d+=Math.sin(f)*l/t,f-=1.5/t}}let o=new To;return o.setAttribute(`position`,new X(n,3)),o.setAttribute(`normal`,new X(r,3)),o.setAttribute(`uv`,new X(i,2)),o.setIndex(a),o}function T3(e,t,n,r,i,a,o){let s=e=>{let t=new _f({map:g4(e),alphaTest:.33,side:2,roughness:1,envMapIntensity:.55,vertexColors:e!==`palm`});return t.onBeforeCompile=e=>{e.uniforms.uWind=e4,e.vertexShader=`uniform vec2 uWind;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      vec2 worldXZ = (instanceMatrix * vec4(transformed,1.)).xz;
      float sway = uWind.y * min(1.,position.y*.14) * (.12*sin(uWind.x*2.+worldXZ.x*.45)+.04*sin(uWind.x*4.+worldXZ.y));
      transformed += transpose(mat3(instanceMatrix)) * vec3(sway,0.,sway*.36);
      #include <project_vertex>
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace(`#include <opaque_fragment>`,`#if NUM_DIR_LIGHTS > 0
      { float bk = pow(max(0., dot(normalize(vViewPosition), -directionalLights[0].direction)), 3.); outgoingLight += diffuseColor.rgb * vec3(1.25, 1.3, .55) * directionalLights[0].color * (.035 + .3 * bk); }
      #endif
      #include <opaque_fragment>`)},t},c=e=>{let t=new _f({color:e,roughness:1});return t.onBeforeCompile=e=>{e.uniforms.uNoise={value:o.bark},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uNoise; varying vec3 vP;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 bn = abs(cross(dFdx(vP), dFdy(vP))); diffuseColor.rgb *= 1.15 * mix(texture2D(uNoise, vP.xy * .55).rgb, texture2D(uNoise, vP.zy * .55 + .37).rgb, smoothstep(.3, .7, bn.x / (bn.x + bn.z + 1e-9))) / .45;`)},t},l=c(`#6a5d4e`),u=c(`#8b7f6d`),d=s(`leaf`),f=s(`flower`),p=s(`pink`),m=s(`palm`),h=[[b3(C3(4.6,2.9,6.5,210,1.1)),b3(C3(4.3,2.7,6.5,30,2.3)),S3([[x3(0,0,0),x3(.15,3.2,0),.34,.24],[x3(.15,3.2,0),x3(2.2,6,.8),.18,.06],[x3(.15,3.2,0),x3(-1.9,6,1),.17,.06],[x3(.15,3.2,0),x3(.2,6.8,-1.7),.18,.05]]),d,l,.4],[b3(C3(2.9,3.4,5.8,165,.92,2)),b3(C3(2.8,3,5.8,24,1.9)),S3([[x3(0,0,0),x3(0,3.4,0),.22,.15],[x3(0,3.4,0),x3(.2,6.6,.1),.15,.03],[x3(0,2.6,0),x3(1.4,5,.4),.1,.04],[x3(0,3,0),x3(-1.2,5.4,-.6),.1,.04]]),d,l,.3],[w3(24,6),w3(12,3),S3([[x3(.5,0,0),x3(.25,2.6,0),.2,.15],[x3(.25,2.6,0),x3(.06,5.4,0),.15,.13],[x3(.06,5.4,0),x3(0,8,0),.13,.11]]),m,u,.25],[b3(C3(2.2,1.4,3.4,80,.72)),b3(C3(2.1,1.3,3.4,12,1.5)),S3([[x3(0,0,0),x3(0,1.4,0),.16,.13],[x3(0,1.4,0),x3(1.2,3,.3),.1,.05],[x3(0,1.4,0),x3(-1,3,.7),.1,.05],[x3(0,1.4,0),x3(0,3.1,-1.1),.1,.05]]),f,u,.22],[b3(C3(1.3,.9,1.1,48,.52)),b3(C3(1.2,.8,1.1,8,1.1)),null,p,null,0]],g=[],_=h2(31),v=new Set,y=(e,a,o,s,c)=>{let l=Math.round(e/3)+`,`+Math.round(a/3);if(!(v.has(l)||t.kept(e,a))){if(c){let t=r(e,a,e=>e.k>0);if(t&&t.d<.1)return}else{if(i(e,a))return;let t=r(e,a,e=>e.k>0);if(t&&t.d<(o===4?1:.7))return}v.add(l),g.push([e,a,o,s*(.8+_()*.45),_()*6.28]),h[o][5]&&n.post(e,a,h[o][5]*s)}};for(let[e,r,i,a]of t.plant||[])g.push([e,r,i,a,_()*6.28]),n.post(e,r,h[i][5]*a);for(let e of t.trees)y(e[0],e[1],_()<.25?2:_()<.7?0:1,1,!0);for(let e of t.roads){if(e.k<2||e.u)continue;let t=e.k===5,n=t?13:e.k>=3?17:27,r=_()*n;for(let i=1;i<e.p.length;i++){let a=e.p[i-1],o=e.p[i],s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=(o[0]-a[0])/s,l=(o[1]-a[1])/s;for(;r<s;){let i=a[0]+c*r,o=a[1]+l*r;for(let n of[1,-1])if(_()<(e.k>=3?.72:.4)){let r=n*(e.w/2+1.35);y(i-l*r,o+c*r,t?n===-1?2:0:_()<.5?1:_()<.3?3:_()<.3?2:0,t?1.05:.8)}r+=n}r-=s}}let b=(e,t,n,r)=>{let i=1e9,a=-1e9,o=1e9,s=-1e9;for(let t of e)i=Math.min(i,t[0]),a=Math.max(a,t[0]),o=Math.min(o,t[1]),s=Math.max(s,t[1]);let c=Math.min(r,v2(e)/t),l=(a-i)*(s-o)/v2(e);for(let t=0;t<c*l;t++){let t=i+_()*(a-i),r=o+_()*(s-o);_2(t,r,e)&&y(t,r,n[_()*n.length|0],.95)}};for(let e of t.green)b(e.p,e.k===1?70:e.k===0?260:1e5,e.k===1?[0,0,1,1,2]:[0,1,2,3,4,4],260);for(let e of t.compounds)b(e,260,[3,3,2,0],40);for(let e of t.buildings)if(e.o&&e.s===0&&_()<.62)for(let t=0;t<2;t++){let t=_()*6.28,n=e.o.hl+2.5+_()*4;y(e.o.cx+Math.cos(t)*n,e.o.cz+Math.sin(t)*n,[0,1,1,2,3,4,4][_()*7|0],.72)}for(let e=0;e<2600;e++){let e=_()*6.28,n=1650+_()*1500,r=Math.cos(e)*n,i=Math.sin(e)*n;_2(r,i,t.land)&&g.push([r,i,_()<.5?0:1,1.3+_(),0])}let x=new Map;for(let e of g){let t=Math.floor(e[0]/130)+`,`+Math.floor(e[1]/130);x.has(t)||x.set(t,{x:(Math.floor(e[0]/130)+.5)*130,z:(Math.floor(e[1]/130)+.5)*130,t:[]}),x.get(t).t.push(e)}let S=new J,C=new xn,w=x3(),T=x3(),E=x3(0,1,0),D=new Y,O=[...x.values()];for(let t of O)t.near=new yi,t.far=new yi,h.forEach(([e,n,r,i,a],o)=>{let s=t.t.filter(e=>e[2]===o);if(s.length)for(let[o,c,l,u]of[[e,i,t.near,1],[n,i,t.far,0],[r,a,t.near,1]]){if(!o)continue;let e=new pc(o,c,s.length);s.forEach((t,n)=>{e.setMatrixAt(n,S.compose(T.set(t[0],0,t[1]),C.setFromAxisAngle(E,t[4]),w.setScalar(t[3])));let r=1.35+t[4]%1*.55,a=t[4]*7%1;c===i&&e.setColorAt(n,D.setRGB(r*(.92+a*.3),r,r*(.72+a*.1)))}),e.castShadow=!!u,e.receiveShadow=!!u,e.computeBoundingSphere(),l.add(e)}}),e.add(t.near,t.far);return{list:g,count:g.length,update:(e,t,n)=>{for(let r of O){let i=Math.hypot(r.x-e,r.z-t)+n*.6,a=i<(a2?78:118);r.near.visible=a,r.far.visible=!a&&(n>20||i<(a2?750:1300))}}}}var E3=e=>new _f(e);function e6(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=h2(e.length);if(n.fillStyle=e===`brick`?`#5a5046`:`#b9ad98`,n.fillRect(0,0,512,512),e===`brick`)for(let e=0;e<32;e++)for(let t=-1;t<9;t++){let i=r();n.fillStyle=i<.2?`#4b5138`:i<.45?`#54493f`:i<.8?`#76685a`:`#8a7562`,n.fillRect(t*64+e%2*32+1,e*16+1,62,14)}else{for(let e=0;e<8;e++)for(let t=0;t<8;t++)n.strokeStyle=`#a99c8433`,n.lineWidth=2,n.strokeRect(t*64,e*64,64,64),n.fillStyle=`rgba(120,100,75,${r()*.1})`,n.fillRect(t*64,e*64,64,64);for(let e=0;e<24;e++){let e=r()*512,t=r()*512,i=n.createLinearGradient(0,e,0,e+180);i.addColorStop(0,`rgba(70,62,52,.22)`),i.addColorStop(1,`rgba(70,62,52,0)`),n.fillStyle=i,n.fillRect(t,e,5+r()*24,180)}}let i=new sl(t);return i.colorSpace=gt,i.wrapS=i.wrapT=l,i.anisotropy=8,i.repeat.set(.25,.25),i}var t6=(e,t,n,r=0,i=0,a=0)=>{let o=new tc(e,t);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,n.add(o),o};function n6(e,t,n){let r=new yi;r.position.set(16,0,-215),e.add(r);let i=e6(`brick`);i.repeat.set(10,4);let a=E3({map:i,roughness:1}),o=E3({color:`#3a4224`,roughness:1}),s=0;for(let[e,t]of[[9,1.2],[7.9,1.3],[7,1.6],[6.3,1.2],[5.7,1]])t6(new ml(e*.97,e,t,8),a,r,0,s+t/2,0),s+=t;t6(new tf([[5.2,0],[5.4,1],[5.1,3],[4.3,5.2],[3.1,7.2],[2.4,8.4],[2.6,9],[2.1,9.6],[1.7,11.5],[1.1,14],[.5,16.5],[0,18]].map(e=>new K(...e)),16),a,r,0,s,0);let c=h2(4);for(let e=0;e<60;e++){let e=c()*6.28,t=[[8.6,1.25],[7.6,2.55],[6.8,4.2],[6,5.35]][c()*4|0];t6(new ef(.2+c()*.35,2).scale(1.5,.3,1.5),o,r,Math.cos(e)*t[0]*.97,t[1],Math.sin(e)*t[0]*.97)}n.post(16,-215,9);let l=S2([[new dl(1.7,.7,1.7).translate(0,.35,0),`#e9e2d2`],[new dl(1.25,.8,1.25).translate(0,1.1,0),`#f3eee2`],[new tf([[.6,0],[.68,.3],[.5,.9],[.26,1.4],[.2,2],[0,3.2]].map(e=>new K(...e)),8).translate(0,1.5,0),`#c99a3a`]]),u=[],d=(e,n)=>t.buildings.some(t=>t.o&&Math.abs(t.o.cx-e)<45&&Math.abs(t.o.cz-n)<45&&(Math.hypot(t.o.cx-e,t.o.cz-n)<3||_2(e,n,t.p)||t.p.some(t=>Math.hypot(t[0]-e,t[1]-n)<2))),f=new b2,p=[1,.97,.9],m=[.62,.2,.13];for(let e of t.compounds){if(v2(e)<250)continue;let r=e.map(e=>e[0]),i=e.map(e=>e[1]);for(let a=0,o=0;a<80&&o<Math.min(12,v2(e)/350);a++){var h;let a=Math.min(...r)+c()*(Math.max(...r)-Math.min(...r)),s=Math.min(...i)+c()*(Math.max(...i)-Math.min(...i));_2(a,s,e)&&!d(a,s)&&!(((h=t.near(a,s))==null?void 0:h.d)<2)&&(u.push([a,s,.8+c()*.8]),n.post(a,s,1.1),o++)}e.forEach((r,i)=>{let a=e[(i+1)%e.length],o=Math.hypot(a[0]-r[0],a[1]-r[1]),s=(a[0]-r[0])/o,c=(a[1]-r[1])/o,l=o>14?o/2:-99;for(let e=0;e<o;e+=2){var u;let i=Math.min(o,e+2),a=(e+i)/2,h=r[0]+s*a,g=r[1]+c*a;Math.abs(a-l)<3||((u=t.near(h,g))==null?void 0:u.d)<1.2||d(h,g)||(f.box(h,g,s,c,(i-e)/2,.13,0,1.55,[0,0,1,1],p),f.box(h,g,s,c,(i-e)/2,.22,1.55,1.7,[0,0,1,1],m),n.wall([r[0]+s*e,r[1]+c*e],[r[0]+s*i,r[1]+c*i]))}})}f.empty||t6(f.build(),E3({vertexColors:!0,roughness:.85}),e);let g=new pc(l,E3({vertexColors:!0,roughness:.6}),u.length),_=new J;u.forEach((e,t)=>g.setMatrixAt(t,_.makeScale(e[2],e[2],e[2]).setPosition(e[0],0,e[1]))),g.castShadow=g.receiveShadow=!0,e.add(g)}var r6=(e,t)=>new K(e,t),i6=e=>{let t=e.index?e.toNonIndexed():e;return t.computeVertexNormals(),t},a6;function o6(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#a9a9a9`,t.fillRect(0,0,512,512),t.lineCap=`round`;let n=(e,n,r,i,a)=>{for(let[o,s]of[[13,`#7d7d7d`],[9,`#e2e2e2`],[4,`#ffffff`]]){t.strokeStyle=s,t.lineWidth=o*r/46,t.beginPath();for(let o=0;o<=40;o++){let s=o/40,c=a+i*s*8.2,l=r*(1-s*.9);t[o?`lineTo`:`moveTo`](e+Math.cos(c)*l,n+Math.sin(c)*l)}t.stroke()}for(let o=0;o<7;o++){let s=a+i*o*.75,c=e+Math.cos(s)*r*1.12,l=n+Math.sin(s)*r*1.12;t.save(),t.translate(c,l),t.rotate(s+i*.9),t.fillStyle=`#7d7d7d`,t.beginPath(),t.ellipse(0,0,r*.33,r*.16,0,0,7),t.fill(),t.fillStyle=`#efefef`,t.beginPath(),t.ellipse(0,0,r*.26,r*.1,0,0,7),t.fill(),t.restore()}};for(let e=-1;e<5;e++)for(let t=-1;t<5;t++)n(t*128+(e&1?64:0)+32,e*128+48,50,t+e&1?1:-1,(t&1)*3.1);let r=new sl(e);return r.wrapS=r.wrapT=l,r.colorSpace=gt,r.anisotropy=4,r}function s6(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#d9b27c`,t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<6;n++){let r=n*85.3+42+(e&1?21:-21),i=118+e*118,a=(e,n)=>{t.fillStyle=n,t.beginPath(),t.moveTo(r-24*e,i),t.lineTo(r-24*e,i-34*e),t.quadraticCurveTo(r-18*e,i-62*e,r,i-78*e),t.quadraticCurveTo(r+18*e,i-62*e,r+24*e,i-34*e),t.lineTo(r+24*e,i),t.fill()};a(1.12,`#a87c50`),a(1,`#3f1f14`);for(let e of[-10,10])t.fillStyle=`#8f7a4c`,t.beginPath(),t.ellipse(r+e,i-5,9,5,0,0,7),t.fill(),t.fillRect(r+e-5,i-22,10,17),t.beginPath(),t.arc(r+e,i-28,5,0,7),t.fill()}let n=new sl(e);return n.wrapS=n.wrapT=l,n.colorSpace=gt,n.anisotropy=4,n}function c6(e,t){if(a6)return a6;let n=o6(),r=(n,r,i)=>{let a=new _f({vertexColors:!0,side:2,...n});return a.onBeforeCompile=n=>{n.uniforms.uNoise={value:e},n.uniforms.uPl={value:t.plaster},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uNoise, uPl; varying vec3 vP;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 an = abs(normalize(cross(dFdx(vP), dFdy(vP)))); vec2 w = an.y > .6 ? vP.xz : vec2(an.x > an.z ? vP.z : vP.x, vP.y); float a = texture2D(uNoise, w * .045).r, b = texture2D(uNoise, w * .33).r, st = texture2D(uNoise, vec2(w.x * .4, w.y * .022)).r;
        float k = ${r.toFixed(2)}; diffuseColor.rgb *= mix(vec3(1.), pow(texture2D(uPl, w * .42).rgb / .45, vec3(1.4)), min(1., .3 + k * .7)); diffuseColor.rgb *= mix(1., (.62 + .7 * a) * (.84 + .32 * b), k); if (an.y < .6) diffuseColor.rgb *= mix(1., .7, smoothstep(.5, .74, st) * smoothstep(.35, .65, a) * k); }`)},a.customProgramCacheKey=()=>`worn`+i,a};return a6={stone:r({roughness:.9},1,`a`),paint:r({roughness:.8},.35,`b`),tile:r({map:t.clay,normalMap:t.clay_n,color:new Y(1.9,1.9,1.9),roughness:.85},.8,`c`),relief:r({map:n,bumpMap:n,bumpScale:1.4,roughness:.85},.7,`d`),gilt:new _f({vertexColors:!0,side:2,map:n,bumpMap:n,bumpScale:1.4,roughness:.5,metalness:.3}),gold:new _f({vertexColors:!0,side:2,roughness:.36,metalness:.6}),niche:r({map:s6(),roughness:.9},.5,`e`),glass:new _f({vertexColors:!0,roughness:.12,metalness:.2}),leaf:r({roughness:1},1,`f`),lamp:new _f({vertexColors:!0,roughness:.4,emissive:`#fff2d8`,emissiveIntensity:.35})}}var l6=class{constructor(e,t,n,r,i){this.scene=e,this.solids=i,this.M=new J().makeRotationY(r).setPosition(t,0,n),this.root=this.M.clone(),this.inv=this.root.clone().invert(),this.g={},this.tris=0,this.col=new Map}at(e,t,n,r,i){let a=this.M;this.M=a.clone().multiply(new J().makeRotationY(r||0).setPosition(e,t,n)),i(),this.M=a}add(e,t,n,r=0,i=0,a=0,o=0,s=1){var c;let l=(c=this.g)[e]||(c[e]={p:[],n:[],u:[],c:[]}),u=n.index?n.toNonIndexed():n,d=u.attributes.position,f=u.attributes.normal,p=u.attributes.uv,m=this.L||(this.L=new J),h=new q;m.makeRotationY(o),s!==1&&m.scale(h.setScalar(s)),m.setPosition(r,i,a).premultiply(this.M).premultiply(this.inv);let g=this.col.get(t);if(!g){let e=new Y(t);this.col.set(t,g=[e.r,e.g,e.b])}for(let e=0;e<d.count;e++)h.fromBufferAttribute(d,e).applyMatrix4(m),l.p.push(h.x,h.y,h.z),h.fromBufferAttribute(f,e).transformDirection(m),l.n.push(h.x,h.y,h.z),l.u.push(p?p.getX(e):0,p?p.getY(e):0),l.c.push(g[0],g[1],g[2])}box(e,t,n,r,i,a,o,s,c=0){let l=new dl(n,r,i);if(e===`relief`||e===`gilt`||e===`niche`){let t=l.attributes.uv,a=e===`niche`?3:1.8;for(let e=0;e<t.count;e++){let o=e>>2,s=o<2?i:n,c=o===2||o===3?i:r;t.setXY(e,t.getX(e)*s/a,t.getY(e)*c/a)}}this.add(e,t,l,a,o+r/2,s,c)}cyl(e,t,n,r,i,a,o,s,c=10){this.add(e,t,new ml(n,r,i,c),a,o+i/2,s)}lathe(e,t,n,r,i,a,o=10,s=1,c=0){let l=new tf(n.map(e=>r6(e[0],e[1])),o);this.add(e,t,o<=4?i6(l.rotateY(Math.PI/4)):l,r,i,a,c,s)}ball(e,t,n,r,i,a,o=1,s=10){this.add(e,t,new rf(n,s,Math.max(5,s*.7|0)).scale(1,o,1),r,i,a)}plate(e,t,n,r,i=0,a=0,o=0,s=0,c=[],l=12){let u=new pu(n.map(e=>r6(e[0],e[1])));u.holes=c;let d=new wd(u,{depth:r,bevelEnabled:!1,curveSegments:l});if(e===`relief`||e===`gilt`){let e=d.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/1.8,e.getY(t)/1.8)}this.add(e,t,d,i,a,o,s)}quad(e,t,n,r,i,a,o=[0,0,1,1]){let s=new To;s.setAttribute(`position`,new X([...n,...r,...i,...n,...i,...a],3)),s.setAttribute(`uv`,new X([o[0],o[1],o[2],o[1],o[2],o[3],o[0],o[1],o[2],o[3],o[0],o[3]],2)),s.computeVertexNormals(),this.add(e,t,s)}ring(e,t,n,r,i,a,o=.28){let s=Math.hypot(n[0]-i[0],a-r)*o,c=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let l=0;l<4;l++){let[u,d]=c[l],[f,p]=c[(l+1)%4],m=(l%2?n[1]:n[0])*2*o,h=(m-(l%2?i[1]:i[0])*2*o)/2,g=new To,_=[u*n[0],r,d*n[1]],v=[f*n[0],r,p*n[1]],y=[f*i[0],a,p*i[1]],b=[u*i[0],a,d*i[1]];g.setAttribute(`position`,new X([..._,...v,...y,..._,...y,...b],3)),g.setAttribute(`uv`,new X([0,0,m,0,m-h,s,0,0,m-h,s,h,s],2)),g.computeVertexNormals(),this.add(e,t,g)}}rim(e,t,n,r,i,a,o){for(let s of[1,-1])this.box(e,t,n*2+o,a,o,0,i,s*r),this.box(e,t,o,a,r*2-o,s*n,i,0)}round(e,t,n,r,i=!0){for(let[a,o,s]of[[e,t,0],[t,e,Math.PI/2],[e,t,Math.PI],[t,e,-Math.PI/2]]){let e=Math.max(1,Math.round(a*2/n));for(let t=i?0:.5;t<e;t++){let n=-a+a*2*t/e;r(n*Math.cos(s)+o*Math.sin(s),-n*Math.sin(s)+o*Math.cos(s),s,t)}}}world(e,t){let n=new q(e,0,t).applyMatrix4(this.M);return[n.x,n.z]}solid(...e){this.solids.poly(e.map(e=>this.world(...e)))}block(e,t,n=0,r=0){this.solid([n-e,r-t],[n+e,r-t],[n+e,r+t],[n-e,r+t])}wall(e,t){this.solids.wall(this.world(...e),this.world(...t))}done(e,t=[]){for(let n in this.g){let r=this.g[n],i=new To;for(let[e,t,n]of[[`position`,r.p,3],[`normal`,r.n,3],[`uv`,r.u,2],[`color`,r.c,3]])i.setAttribute(e,new X(t,n));i.computeBoundingSphere();let a=new tc(i,e[n]);a.applyMatrix4(this.root),a.castShadow=!t.includes(n),a.receiveShadow=!0,this.scene.add(a),this.tris+=r.p.length/9}return this.g={},this.tris}},u6=[[-.16,0],[-.13,.3],[-.04,.65],[.2,1.08],[.66,1.45],[.38,.98],[.18,.62],[.12,.3],[.16,0]];function d6(e,{hl:t,hw:n,y:r,H:i,tiers:a=[[1,0],[.8,.55],[.58,1.1]],tile:o,tile2:s=o,edge:c=`#7d2418`,trim:l=`#c9973a`,ped:u=`#b08a3c`,pedMat:d=`gilt`,flame:f=`#d9a93c`,horn:p=1,spike:m=0,inset:h=.7}){let g=[[0,1],[.17,.73],[.37,.53],[.6,.4]],_=[[.54,.43],[.75,.19],[1,0]],v=new wd(new pu(u6.map(e=>r6(...e))),{depth:.14,bevelEnabled:!1}).translate(0,0,-.07).rotateY(-Math.PI/2);for(let[y,b]of a){let a=t*y,x=r+b,S=([e,t],r,a,o=0)=>[r*e*n,x+t*i+o,a];for(let t of[1,-1])for(let[r,u,d]of[[_,s,a],[g,o,a+.25]]){let a=0;for(let o=1;o<r.length;o++){let s=r[o-1],f=r[o],p=Math.hypot((s[0]-f[0])*n,(s[1]-f[1])*i)*.28;e.quad(`tile`,u,S(f,t,-d),S(f,t,d),S(s,t,d),S(s,t,-d),[0,a,d*.56,a+p]),a+=p;for(let n of[1,-1]){let r=n*(d+.03),i=n*(d-.22);e.quad(`paint`,c,S(f,t,r,-.3),S(s,t,r,-.3),S(s,t,r,.1),S(f,t,r,.1)),e.quad(`paint`,c,S(f,t,r,-.3),S(s,t,r,-.3),S(s,t,i,-.3),S(f,t,i,-.3)),e.quad(`gold`,l,S(f,t,r,.1),S(s,t,r,.1),S(s,t,r,.24),S(f,t,r,.24)),e.quad(`gold`,l,S(f,t,r,.24),S(s,t,r,.24),S(s,t,i,.24),S(f,t,i,.24))}}e.box(`paint`,c,.1,.2,d*2,t*r[r.length-1][0]*n,x+r[r.length-1][1]*i-.22,0)}for(let t of[1,-1]){let r=t*(a-h),o=[..._.slice(1).reverse(),...g.slice().reverse()];for(let t=1;t<o.length;t++){let a=o[t-1],s=o[t];e.quad(d,u,[-a[0]*n,x+a[1]*i-.1,r],[a[0]*n,x+a[1]*i-.1,r],[s[0]*n,x+s[1]*i-.1,r],[-s[0]*n,x+s[1]*i-.1,r],[-a[0]*n/1.8,a[1]*i/1.8,a[0]*n/1.8,s[1]*i/1.8])}let s=t>0?0:Math.PI,c=v.clone().rotateY(s);e.add(`gold`,f,c,0,x+i,t*a,0,p*1.25);for(let r of[1,-1])e.add(`gold`,f,c,r*n,x,t*a,0,p*.75),e.add(`gold`,f,c,r*n*.6,x+i*.4,t*(a+.2),0,p*.6);m&&e.cyl(`gold`,f,.02,.07,m,0,x+i+.3,t*(a+.1),5)}e.box(`tile`,o,.34,.26,a*2+.4,0,x+i-.06,0)}}var $=Math.PI,f6=new tf([[.62,0],[.66,.16],[.42,.3],[.3,.55],[.34,.95],[.16,1.08],[.19,1.22],[.17,1.38],[.07,1.5],[0,1.72]].map(e=>new K(...e)),10),p6=i6(new wd(new pu([[-.42,0],[-.5,.45],[-.24,.95],[0,1.35],[.24,.95],[.5,.45],[.42,0]].map(e=>new K(...e))),{depth:.18,bevelEnabled:!1}).translate(0,0,-.09)),m6=new rf(1,8,6),h6=[[.5,0],[.62,.18],[.46,.42],[.26,.62],[.3,.8],[.17,1.1],[.12,1.7],[.05,2.6],[0,3.4]];function g6(e,t,n,r,i){let a=c6(r,i),o=t.folk=[],s=t.keep=[],c=t.paved=[],l=[],u={},d=h2(11),f=(t,n,i,a,o=`paving`)=>{n>2&&c.push(t);let s=new To,l=t.map(e=>new K(e[0],-e[1])),u=[],d=[];for(let e of xd.triangulateShape(l,[]))for(let n of xd.area(l)<0?[e[0],e[2],e[1]]:e)u.push(t[n][0],0,t[n][1]),d.push(0,1,0);s.setAttribute(`position`,new X(u,3)),s.setAttribute(`normal`,new X(d,3));let f=i3(r,n,i,a,o);f.side=2;let p=new tc(s,f);p.renderOrder=-100+n,p.receiveShadow=!0,e.add(p)},p=(e,t,n,r,i)=>[[t,n],[r,n],[r,i],[t,i]].map(t=>e.world(...t)),m=S2([[new ml(.2,.28,.5,8).translate(0,.25,0),`#23291f`],[new ml(.05,.08,3.6,8).translate(0,2.2,0),`#23291f`],...[0,1,2,3].map(e=>[new ml(.025,.025,.5,5).rotateZ($/2).translate(.25,3.7,0).rotateY(e*$/2),`#23291f`]),...[0,1,2,3].map(e=>[new rf(.19,10,8).translate(.5,3.88,0).rotateY(e*$/2),`#efe6cf`]),[new rf(.22,10,8).translate(0,4.2,0),`#efe6cf`]]),h=[],g=(e,r)=>{var i;((i=t.near(e,r))==null?void 0:i.d)<.4||(h.push([e,r,new J().makeTranslation(e,0,r)]),n.post(e,r,.28),s.push([e,r,1.5]))},_=(e,t,n,r)=>e.at(t,0,n,r,()=>{e.box(`paint`,`#e9e6de`,1.7,.1,.5,0,.42,0),e.box(`paint`,`#e9e6de`,1.7,.5,.09,0,.55,-.24);for(let t of[-1,1])e.box(`paint`,`#dcd8ce`,.14,.42,.46,t*.65,0,0);e.solids.post(...e.world(0,0),.6),s.push([...e.world(0,0),2.6])});{let r=new l6(e,806,-734,$*.75,n),i=`#9c907d`,o=`#9a7f66`,c=`#786f60`,l=`#625a4d`,d=12.2,m=4.2,h=e=>[[-e,0],[e,0],[e,21.4],[-e,21.4]],v=()=>{let e=new fu;return e.moveTo(-4.2,0),e.lineTo(-4.2,6.6),e.absarc(0,6.6,m,$,0,!0),e.lineTo(m,0),e.lineTo(-4.2,0),e};for(let e=0;e<4;e++)r.at(0,0,0,e*$/2,()=>{r.plate(`stone`,i,h(e%2?12.18:d),4.4,0,0,7.799999999999999,0,[v()],18);for(let e of[-1,1]){let t=e*8.2;for(let[n,a,s]of[[1.1,0,1.15],[.5,1.1,.85],[.35,1.6,.55],[.3,3.1,.4]])r.box(`stone`,a>1.5?o:i,7.999999999999999+s*1,n,s,t+e*s/2,a,d+s/2);for(let t=0;t<9;t++)r.add(`stone`,o,p6,e*(4.75+t*.86),2.05,12.319999999999999,0,.78);for(let t=0;t<17;t++)r.add(`relief`,o,new dl(.5,.86,.16),e*11.879999999999999,4+t*1.02,12.219999999999999);r.cyl(`stone`,o,.78,.86,8.2,e*5.75,3.2,12.95,14),r.cyl(`stone`,i,1.05,1.25,1.2,e*5.75,2,12.95,14),r.box(`stone`,i,2.7,2,2,e*5.75,0,13.149999999999999),r.lathe(`stone`,o,[[.8,0],[1.02,.3],[.86,.55],[1.15,1.1],[1.2,1.3]],e*5.75,11,12.95,14),r.cyl(`stone`,c,.9,.9,.25,e*5.75,9.9,12.95,14)}r.box(`stone`,o,14.6,.5,1.9,0,12.3,13.049999999999999),r.box(`relief`,`#9c8468`,14,1.5,1.7,0,12.8,13),r.box(`stone`,o,15,.4,2.1,0,14.3,13.149999999999999);let t=(e,t,n,i)=>{let a=[[-t,0],[-t,n*.3],[0,n],[t,n*.3],[t,0]],s=[[-t*.72,0],[-t*.72,n*.28],[0,n*.8],[t*.72,n*.28],[t*.72,0]],c=new fu(s.map(e=>new K(...e)));r.plate(`relief`,o,a,i,e,14.7,d,0,[c],1),r.plate(`relief`,`#80766a`,s,i-.55,e,14.7,d,0,[],1)};t(0,3.9,6.5,1.75),t(-5.9,1.35,3.1,1.6),t(5.9,1.35,3.1,1.6),r.add(`stone`,l,f6,0,15.1,13.549999999999999,0,1.55);for(let e of[-1,1])for(let t=0;t<7;t++)r.add(`stone`,o,p6,e*(.45+t*.52),21.1-t*.55,13.2,0,.5);for(let e=0;e<11;e++)for(let t=0;t<4;t++){let n=$*(e+.5)/11,i=new dl(.95,.07,.86);i.rotateZ(n-$/2),r.add(`relief`,`#d8c08e`,i,Math.cos(n)*4.16,6.6+Math.sin(n)*4.16,11.649999999999999-t*1.08)}r.box(`stone`,`#a3805f`,26.2,.55,1,0,21.4,12.6),r.box(`stone`,o,25.4,.35,.8,0,21,12.299999999999999),r.box(`stone`,c,25.4,2.9,1,0,21.95,12.1);for(let e=0;e<15;e++)r.add(`stone`,`#94806a`,m6.clone().scale(.92,1.42,.85),(e-7)*1.78,23.4,12.819999999999999);r.box(`stone`,o,28.4,.4,2,0,24.75,13.149999999999999),r.box(`relief`,c,28.8,1.15,.5,0,25.15,14.149999999999999);for(let e=-13;e<=13;e++)r.add(`stone`,l,p6,e*1.06,26.3,14.149999999999999,0,e%13?.92:1.5);r.box(`stone`,l,12.6,2.4,.5,0,25.4,6.3),r.box(`relief`,c,13.4,.7,.9,0,29.8,6.4);for(let e=-7;e<=7;e++)r.add(`stone`,l,p6,e*.92,30.5,6.5,0,e%7?.72:1.15);for(let e=-2;e<=2;e++)r.box(`stone`,`#2e2a25`,1.25,2,.3,e*2.4,26.9,6.32),r.add(`relief`,o,p6,e*2.4,28.5,6.5,0,1.15)});r.box(`stone`,o,25,.4,25,0,24.7,0),r.box(`stone`,i,12.8,4.6,12.8,0,25,0),r.box(`stone`,c,13.6,.4,13.6,0,29.6,0),r.box(`relief`,`#4a6470`,16,.3,16,0,14.4,0);for(let e of[-1,0,1])r.box(`stone`,`#7b3b2a`,15.8,.5,.45,0,14,e*5),r.box(`stone`,`#7b3b2a`,.45,.5,15.8,e*5,14,0);r.lathe(`stone`,`#8d8475`,[[4.5,0],[4.45,1.1],[3.9,2.4],[2.9,3.5],[1.6,4.2]],0,30,0,20);let y=(e,t,n,i,a,s)=>r.at(e,n,t,0,()=>{r.box(`stone`,o,i+.5,.4,i+.5,0,0,0),r.box(`stone`,`#a39c8f`,i,a,i,0,0,0),r.box(`stone`,o,i+.4,.3,i+.4,0,a-.5,0);for(let e=0;e<4;e++)r.at(0,0,0,e*$/2,()=>{r.box(`stone`,`#2b2723`,i*.24,a*.5,.1,0,a*.18,i/2),r.add(`relief`,o,p6,0,a*.62,i/2+.08,0,i*.32);for(let e of[-1,1])r.box(`stone`,o,.3,a,.3,e*(i/2-.1),0,i/2-.1);for(let e=-4;e<=4;e++)r.add(`stone`,l,p6,e*(i+1.7)/8.4,a+.55,(i+1.7)/2,0,e%4?.52:.9)});r.box(`relief`,c,i+1.7,.6,i+1.7,0,a,0),r.ring(`stone`,l,[i/2+.8,i/2+.8],a+.6,[i/4,i/4],a+1.5);for(let e=0;e<4;e++)r.at(0,0,0,e*$/2,()=>{for(let e=-2;e<=2;e++)r.add(`stone`,l,p6,e*i*.13,a+1.45,i*.28,0,.45)});r.ring(`stone`,l,[i*.27,i*.27],a+1.6,[.3,.3],a+2.5),r.lathe(`stone`,c,h6,0,a+2.1,0,10,s),r.lathe(`gold`,`#c9a050`,[[.1,0],[.06,.7],[0,1.6]],0,a+2.1+2.5*s,0,6,s)});for(let e of[-1,1])for(let t of[-1,1])y(e*9.9,t*9.9,25.2,4.7,5.3,1.25);y(0,0,32.4,4,4.6,1.35);for(let e of[-1,1])for(let t of[-1,1])r.block(4.75,4.75,e*8.95,t*8.95);f(p(r,-58,-34,58,150),1,`#8d5a45`,`#7a4b3a`),s.push([806,-734,22]);for(let e=27;e<72;e+=11)for(let t of[-1,1])g(...r.world(t*7,e)),e>30&&_(r,t*6.3,e-5,-t*$/2);for(let e of[22,34,46])for(let n of[-1,1])(t.plant||(t.plant=[])).push([...r.world(n*11,e),2,1.25]);r.at(0,0,88,0,()=>{let e=`#cfc8b8`;r.lathe(`paint`,e,[[8.4,0],[8.4,.35],[8,.45],[8,.85],[7.5,.9],[7.4,.5]],0,0,0,40),r.add(`glass`,`#4f8f8a`,new pl(7.6,32).rotateX(-$/2),0,.6,0),r.lathe(`paint`,e,[[1.1,0],[.6,.8],[.5,1.8],[2.6,2.3],[2.7,2.5],[.5,2.4],[.4,3.5],[1.5,3.9],[1.5,4.05],[.2,4],[0,5]],0,.4,0,20),r.solid(...Array.from({length:20},(e,t)=>[Math.cos(t*$/10)*8.4,Math.sin(t*$/10)*8.4])),s.push([...r.world(0,0),12])}),u.patuxai=r.done(a)}{let r=new l6(e,-113.8,184.6,$*.75,n),i=`#efece4`,o=`#dad7cf`,c=`#d3a23c`,l=`#23231f`,d=(e,t,n,a=1.7,o=2.7)=>{r.box(`paint`,i,a+.5,o+.5,.14,e,t-.25,n),r.box(`glass`,`#26323a`,a,o,.06,e,t,n+.07);for(let s of[-.5,-.17,.17,.5])r.box(`paint`,i,.07,o,.05,e+s*a*.98,t,n+.1);for(let s of[0,.33,.66,.97])r.box(`paint`,i,a,.07,.05,e,t+s*o,n+.1);r.box(`paint`,i,a+.8,.16,.3,e,t-.35,n+.1)},f=(e,t,n)=>{r.box(`paint`,i,e,.16,.3,0,t,n),r.box(`paint`,i,e,.16,.34,0,t+.84,n);let a=Math.round(e/.55);for(let o=0;o<a;o++)r.box(`paint`,i,.2,.7,.16,-e/2+(o+.5)*e/a,t+.15,n)},m=(e,t,n,a,s)=>r.at(e,0,t,n,()=>{let e=Math.max(1,Math.round(a/3.9)),t=a/e,n=[1.1,6];r.box(`stone`,`#bdb8ad`,a+.3,1.1,.5,0,0,0);for(let l of n)if(s){let n=Array.from({length:e},(e,n)=>{let r=-a/2+(n+.5)*t,i=t/2-.5,o=new fu;return o.moveTo(r-i,.02),o.lineTo(r-i,4.1-i),o.absarc(r,4.1-i,i,$,0,!0),o.lineTo(r+i,.02),o.lineTo(r-i,.02),o});r.plate(`paint`,i,[[-a/2,0],[a/2,0],[a/2,4.9],[-a/2,4.9]],.5,0,l,-.4,0,n,10),r.box(`paint`,o,a,4.9,.2,0,l,-2.6),r.box(`paint`,`#c9c5bb`,a,.1,2.4,0,l-.02,-1.4);for(let n=0;n<=e;n++){let e=-a/2+n*t;r.cyl(`paint`,i,.23,.27,4.1-t/2+.4,e,l,.2,10),r.cyl(`gold`,c,.36,.26,.36,e,l+4.1-t/2+.4,.2,10)}for(let n=0;n<e;n++)d(-a/2+(n+.5)*t,l+.5,-2.48,1.6,2.8);l>2&&f(a,l,.05)}else{r.box(`paint`,o,a,4.9,.3,0,l,-.15);for(let n=0;n<e;n++)d(-a/2+(n+.5)*t,l+1,.02);for(let n=0;n<=e;n++){let e=-a/2+n*t;r.box(`paint`,i,.55,4.5,.28,e,l,.06),r.box(`gold`,c,.66,.3,.36,e,l+4.1,.08)}}r.box(`paint`,i,a+.4,.4,.5,0,5.65,.1),r.box(`paint`,i,a+.9,.35,.9,0,10.9,.2),r.box(`paint`,i,a+1.3,.35,1.2,0,11.25,.25),f(a,11.6,.1)}),h=27.2,_=48.6;m(-18.1,18.5,0,18.2,1),m(18.1,18.5,0,18.2,1),m(0,18.5,0,18,0);for(let e of[-1,1])m(e*h,2.5,e*$/2,32,1),m(e*75.8/2,-13.5,0,21.400000000000002,0),m(e*_,-21.8,e*$/2,16.6,0),m(e*63.6/2,-30.1,$,33.6,0),m(e*15,-24.6,-e*$/2,11,0);m(0,-19.1,$,30,0),r.box(`paint`,`#bcb8ae`,h*2,.3,37.6,0,11.3,-.3);for(let e of[-1,1])r.box(`paint`,`#bcb8ae`,33.6,.3,16.6,e*63.6/2,11.3,-21.8);for(let[e,t]of[[-7.6,29],[-2.9,29],[2.9,29],[7.6,29],[-7.6,23.6],[7.6,23.6]])r.box(`paint`,i,1.1,1.1,1.1,e,0,t),r.cyl(`paint`,i,.4,.48,8.4,e,1.1,t,16),r.lathe(`gold`,c,[[.42,0],[.7,.35],[.62,.5],[.85,.95]],e,9.4,t,12),r.solids.post(...r.world(e,t),.8);r.box(`paint`,i,17.4,1.3,12,0,10.3,24),r.box(`paint`,i,18.2,.35,12.8,0,11.4,24),r.at(0,0,30,0,()=>f(17.4,11.7,0));for(let e of[-1,1])r.at(e*8.7,0,24,e*$/2,()=>f(11.6,11.7,0));for(let e=0;e<4;e++)r.box(`stone`,`#c9c4b8`,17-e*.2,.28,9.6-e*.9,0,e*.28,23.2-e*.45);let v=(e,t,n,a,s,c)=>r.at(e,11.6,t,0,()=>{r.box(`paint`,i,n,a,n,0,0,0);for(let e=0;e<4;e++)r.at(0,0,0,e*$/2,()=>{r.box(`paint`,o,n*.6,a*.6,.1,0,a*.15,n/2),r.plate(`paint`,i,[[-n*.36,0],[n*.36,0],[0,n*.2]],.5,0,a,n/2-.1)});r.box(`paint`,i,n+.7,.4,n+.7,0,a-.2,0),r.lathe(`paint`,`#83868c`,[[s*.74,0],[s*.5,s*.16],[s*.3,s*.36],[s*.16,s*.56]].map(e=>[e[0]*1.414,e[1]]),0,a+.2,0,4),r.box(`paint`,i,s*.4,.5*c,s*.4,0,a+.1+s*.52,0),r.lathe(`paint`,`#d9d6ce`,h6,0,a+s*.6,0,8,c)});v(0,12,11,3.2,8,1.15),v(-10.4,14.5,4.6,2,3.4,1),v(10.4,14.5,4.6,2,3.4,1),r.add(`gold`,`#cf9f3f`,new ml(1.15,1.15,.2,24).rotateX($/2),0,13.2,17.6),r.add(`paint`,`#8a2a22`,new ml(.8,.8,.24,20).rotateX($/2),0,13.2,17.62),r.solid([-27.2,18.6],[h,18.6],[h,-13.4],[_,-13.4],[_,-30.2],[-48.6,-30.2],[-48.6,-13.4],[-27.2,-13.4]),r.at(0,0,55,0,()=>{r.lathe(`paint`,i,[[4.2,0],[4.2,.7],[3.8,.8],[3.7,.5]],0,0,0,28),r.add(`glass`,`#4f8580`,new pl(3.8,24).rotateX(-$/2),0,.55,0),r.lathe(`paint`,i,[[.9,0],[.5,.8],[.5,1.7],[2.3,2.4],[2.4,2.65],[.4,2.5],[.35,3.3],[1.2,3.7],[1.2,3.85],[0,3.8]],0,.4,0,20),r.solids.post(...r.world(0,0),4.2),s.push([...r.world(0,0),7])}),r.at(0,0,80.5,0,()=>{let t=document.createElement(`canvas`);t.width=1024,t.height=420;let n=t.getContext(`2d`);n.fillStyle=`#2f3a4c`,n.fillRect(0,0,1024,420),n.strokeStyle=`#c99a5a`,n.lineWidth=8,n.strokeRect(18,18,988,384),n.fillStyle=`#d9a877`,n.textAlign=`center`,n.font=`700 118px "Noto Sans Lao"`,n.fillText(`ທຳນຽບປະທານປະເທດ`,512,215,920),n.font=`700 76px Figtree`,n.fillText(`PALAIS PRÉSIDENTIEL`,512,340,860);let a=new sl(t);a.colorSpace=gt,a.anisotropy=8;let o=new tc(new nf(4.6,1.9),new _f({map:a,roughness:.5}));o.applyMatrix4(r.M.clone().multiply(new J().makeTranslation(0,1.6,.33))),o.receiveShadow=!0,e.add(o),r.box(`paint`,i,10.6,.45,1,0,0,0),r.box(`paint`,i,5,2.3,.6,0,.45,0),r.plate(`gilt`,`#c99a3a`,[[-2.4,0],[-2,.35],[-1.2,.4],[-.5,.85],[0,1.25],[.5,.85],[1.2,.4],[2,.35],[2.4,0]],.3,0,2.75,-.15);for(let e of[-1,1])r.box(`paint`,i,.75,2.55,.8,e*2.85,.45,0),r.box(`gilt`,`#c99a3a`,.4,1.9,.06,e*2.85,.8,.41),r.ball(`lamp`,`#f3ead4`,.24,e*2.85,3.22,0),r.plate(`paint`,i,[[3.2,0],[5.2,0],[5.2,1.6],[4.4,1.3],[3.8,1.35],[3.2,1.9]].map(t=>[t[0]*e,t[1]]),.5,0,.45,-.25),r.plate(`gilt`,`#c99a3a`,[[3.4,.2],[5,.2],[5,1.3],[4.4,1.05],[3.8,1.1],[3.4,1.4]].map(t=>[t[0]*e,t[1]]),.56,0,.45,-.28);r.block(5.3,.5),s.push([...r.world(0,0),7])}),r.cyl(`paint`,`#cfcfca`,.05,.08,13,0,0,68,8),r.solids.post(...r.world(0,68),.3);let y=(e,t,n,i=0)=>r.box(`paint`,n,2.7,t,.03+i,1.4,e,68);y(11,.45,`#b01f2a`),y(11.45,.9,`#17306f`),y(12.35,.45,`#b01f2a`),r.add(`paint`,`#f4f4f0`,new ml(.36,.36,.08,20).rotateX($/2),1.4,11.9,68);let b=(e,t,n=0)=>r.at(e,0,t,n,()=>{r.box(`paint`,i,1.1,.5,1.1,0,0,0),r.box(`paint`,i,.85,3,.85,0,.5,0);for(let e=0;e<4;e++)r.at(0,0,0,e*$/2,()=>r.box(`gilt`,`#a57f35`,.4,1.8,.04,0,1,.43));r.box(`paint`,i,1.15,.3,1.15,0,3.3,0),r.box(`paint`,i,1.35,.22,1.35,0,3.6,0),r.ball(`lamp`,`#f3ead4`,.36,0,4.2,0,1,12),r.solids.post(...r.world(0,0),.55)}),x=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]),a=Math.max(1,Math.round(n/5)),o=Math.atan2(-(t[1]-e[1]),t[0]-e[0]);for(let s=0;s<a;s++){let c=(s+.5)/a,u=e[0]+(t[0]-e[0])*c,d=e[1]+(t[1]-e[1])*c,f=n/a;r.at(u,0,d,o,()=>{r.box(`paint`,i,f,.75,.35,0,0,0),r.box(`gilt`,`#b08a3a`,f-1.6,.4,.38,0,.18,0);for(let e of[.95,2])r.box(`paint`,l,f,.05,.05,0,e,0);for(let e=0;e<f/.2;e++)r.add(`paint`,l,new ml(.013,.013,1.7,3,1,!0),-f/2+e*.2,1.6,0);for(let e=0;e<f/.4;e++)r.add(`gold`,`#c99a3a`,new hl(.035,.16,4),-f/2+e*.4,2.52,0)}),b(e[0]+(t[0]-e[0])*s/a,e[1]+(t[1]-e[1])*s/a,o)}b(...t,o),r.wall(e,t)},S=(e,t)=>{let n=new q(e,0,t).applyMatrix4(r.inv);return[n.x,n.z]};for(let e of[-1,1])b(e*10.9,80.5),r.at(e*10.5,0,80.3,e*1.35,()=>{for(let t=0;t<20;t++)r.add(`paint`,l,new ml(.018,.018,2.6+t*.03,4,1,!0),-e*t*.2,1.5,0);for(let t of[.3,1.4,2.7])r.box(`paint`,l,4,.07,.06,-e*2,t,0)});let C=(e,n)=>{let r=n;for(let n of e){var i;let e=S(...n);((i=t.near(...n))==null?void 0:i.d)>3.4&&(x(r,e),r=e)}};C([[-79,119],[-100,109],[-130,94],[-161,80]],[10.9,80.5]),C([[-34,149],[-22,159]],[-10.9,80.5]);for(let e=0;e<9;e++)for(let t of[-1,1]){let n=t*(13+e*4);r.at(n,0,36,0,()=>{r.ball(`leaf`,`#3f5a26`,.8,0,.75,0,1.05,10)}),e%3==0&&g(...r.world(n+2,40))}for(let e of[-1,1])for(let n of[40,52,64])(t.plant||(t.plant=[])).push([...r.world(e*17,n),2,1.2]);s.push([...r.world(0,24),16],{p:p(r,-14,28,14,84)}),u.palace=r.done(a)}{let t=new l6(e,41.7,99.6,Math.atan2(-.628,.778),n),r=`#b27f3e`,i=`#6d2a1e`,o=`#6b4a3c`,c=[22.6,27.4],l=[14.1,18.7],d=[18.4,23.1],m=2.1;f(p(t,-c[0],-c[1],c[0],c[1]),3,`#8f4a35`,`#74402f`),s.push({p:p(t,-23,-28,23,28)}),t.ring(`tile`,o,[c[0]+.5,c[1]+.5],3.3,d,6.1),t.ring(`tile`,o,[l[0]-.5,l[1]-.5],3.1,d,6.1),t.rim(`paint`,i,c[0]+.5,c[1]+.5,3.1,.22,.12),t.rim(`paint`,i,l[0]-.5,l[1]-.5,2.9,.22,.12),t.rim(`tile`,o,d[0],d[1],6,.3,.4),t.ring(`paint`,`#5a3a28`,[c[0],c[1]],3.2,[l[0],l[1]],3.05);for(let[e,n,a]of[[c[0],c[1],0],[c[1],c[0],$/2],[c[0],c[1],$],[c[1],c[0],-$/2]])t.at(0,0,0,a,()=>{let s=a===0||a===$;for(let i of[-1,1]){let a=s?m:0,o=e-a,c=i*(a+o/2);t.box(`stone`,r,o,3.3,.4,c,0,n-.2),t.box(`stone`,`#8f6a34`,o,.5,.5,c,0,n-.18),t.box(`niche`,`#ffffff`,o-.4,2.5,.06,c,.7,n-.44),t.wall([i*a,n],[i*e,n])}let c=a%$===0?l[0]:l[1],u=a%$===0?l[1]:l[0],d=Math.round(c*2/3.3);for(let e=0;e<=d;e++){let n=-c+2*c*e/d;s&&Math.abs(n)<1.8||(t.box(`stone`,r,.42,3,.42,n,0,u),t.box(`stone`,`#a87a34`,.6,.25,.6,n,2.8,u),t.solids.post(...t.world(n,u),.3),e<d&&!(s&&Math.abs(n+c/d)<2.5)&&(t.box(`stone`,r,2*c/d,.75,.3,n+c/d,0,u),t.wall([n,u],[n+2*c/d,u])))}let f=Math.round(e*2/1.75);for(let r=1;r<f;r++){let i=-e+r*2*e/f;s&&Math.abs(i)<2.9000000000000004||Math.abs(i)>e-1.6||(t.box(`stone`,`#8a5a40`,1.5,.55,1,i,0,n-1.2),t.add(`stone`,[`#4f4a3c`,`#6e5a36`,`#5b5145`][r%3],f6,i,.55,n-1.2,$,.95))}if(s){for(let e of[-1,1])t.box(`stone`,r,.7,4.4,8.6,e*2.45,0,n-4.2),t.box(`stone`,`#a87a34`,1,.35,1,e*2.45,4.1,n+.2),t.wall([e*m,n+.1],[e*m,u]);t.at(0,0,n-4.2,0,()=>d6(t,{hl:5.6,hw:3.9,y:4.2,H:4.6,tiers:[[1,0],[.72,.5]],tile:o,edge:i,trim:`#7a5a34`,ped:`#7d5238`,pedMat:`relief`,flame:`#a2793a`,horn:.7,spike:1.2})),t.box(`stone`,`#8a4a35`,5.2,.3,.3,0,3.6,n-.2)}else for(let e of[n-4.2])t.at(0,0,e,0,()=>d6(t,{hl:4.7,hw:2.9,y:4.1,H:2.9,tiers:[[1,0]],tile:o,edge:i,trim:`#7a5a34`,ped:`#6d4a35`,pedMat:`relief`,flame:`#8a6a3a`,horn:.5}))});t.at(-.9,0,-.1,0,()=>{let e=7.1,n=11.2;t.box(`stone`,`#8f4f38`,16,.55,24.2,0,0,0),t.box(`stone`,`#a5633f`,15.299999999999999,.35,23.5,0,.55,0),t.round(e,n,2.85,(e,n,a,o)=>{t.at(e,.9,n,a,()=>{t.lathe(`stone`,r,[[.66,0],[.66,.4],[.52,.5],[.43,4.5],[.56,4.75],[.62,5]].map(e=>[e[0]*.84,e[1]]),0,0,0,8),t.plate(`paint`,i,[[0,0],[.9,.9],[.9,1.05],[0,.25]],.1,-.05,3.7,.3,-$/2)})});for(let[i,a,o]of[[e,n,0],[n,e,$/2],[e,n,$],[n,e,-$/2]])t.at(0,.9,0,o,()=>{for(let e of[-1,1]){let n=o%$===0?1.1:0,s=i-n;t.box(`stone`,r,s,.16,.34,e*(n+s/2),.72,a);for(let i=0;i<s/.5;i++)t.box(`stone`,r,.2,.72,.2,e*(n+.25+i*.5),0,a)}});t.box(`stone`,`#a8793e`,9,5.4,16.8,0,.9,0);for(let e of[-1,1]){t.box(`relief`,`#7a4a2c`,2,3.4,.16,0,.9,e*8.4),t.plate(`relief`,`#a0703a`,[[-1.5,0],[-1.3,1],[0,2.4],[1.3,1],[1.5,0]],.3,0,4.1,e*8.4-.15);for(let n of[-5.6,-1.9,1.9,5.6])t.box(`relief`,`#7a4a2c`,.16,2,1,e*4.5,2.3,n),t.box(`stone`,`#a0703a`,.2,.3,1.4,e*4.5,4.3,n);t.box(`stone`,`#9a5a3c`,3,.3,1.3,0,0,e*12.6),t.box(`stone`,`#9a5a3c`,3,.3,.8,0,.3,e*12.299999999999999)}t.ring(`tile`,o,[8.7,12.799999999999999],5.75,[5,9],7.2),t.ring(`paint`,i,[8.65,12.75],5.62,[4.4,8.4],6.3),t.rim(`paint`,`#7d2a1e`,8.7,12.799999999999999,5.5,.32,.12),t.rim(`gold`,`#a5803a`,8.719999999999999,12.82,5.82,.1,.14);for(let e of[-1,1])for(let n of[-1,1]){let r=new wd(new pu(u6.map(e=>new K(...e))),{depth:.2,bevelEnabled:!1}).translate(0,0,-.1);t.add(`gold`,`#8f7238`,r,e*8.6,5.85,n*12.7,Math.atan2(-n,e),1.05)}t.box(`stone`,`#9a6a58`,8.4,1.1,17.2,0,6.3,0),d6(t,{hl:9.6,hw:5.2,y:7.1,H:6.6,tiers:[[1,0],[.78,.55],[.55,1.1]],tile:o,edge:`#7d2a1e`,trim:`#94702f`,ped:`#8d8272`,pedMat:`relief`,flame:`#b08a3f`,horn:.85,spike:2.4});for(let e of[-1,1]){t.box(`paint`,`#5d4a3d`,5.4,1,.1,0,7.5,e*9);for(let n=-2;n<=2;n++)t.box(`relief`,`#9a8c78`,.85,.8,.1,n*1.03,7.6,e*9.05)}t.block(8,12.1);for(let e=0;e<12;e++){let n=e%2?1:-1,r=e<4?13.799999999999999:-9+e*2,i=e<4?(e-1.5)*4:n*9.1;t.cyl(`stone`,`#8a5a3c`,.34,.26,.5,i,0,r,10),t.ball(`leaf`,`#3f5a26`,.42,i,.84,r,.9,14),t.solids.post(...t.world(i,r),.4)}}),u.sisaket=t.done(a)}{let t=new l6(e,2.5,96.3,Math.atan2(-.628,.778),n),r=`#b98a3f`;t.box(`stone`,`#9a6a4a`,10,.9,10,0,0,0),t.box(`stone`,`#a87a50`,9,.5,9,0,.9,0),t.box(`stone`,r,5,4.6,5,0,1.4,0),t.round(3.7,3.7,2.47,(e,n)=>{t.box(`stone`,r,.5,4,.5,e,1.4,n),t.box(`stone`,`#8f6a34`,.75,.3,.75,e,5.2,n)});for(let e=0;e<4;e++)t.at(0,1.4,0,e*$/2,()=>{t.box(`relief`,`#6d4229`,1.4,2.8,.1,0,0,2.52),t.plate(`relief`,`#a5803f`,[[-1.1,0],[0,1.6],[1.1,0]],.2,0,2.8,2.5)});let i=5.6;for(let[e,n,r]of[[4.9,3.3,1.2],[3.7,2.4,1.1],[2.7,1.6,1],[1.8,.8,.95]]){t.ring(`tile`,`#5d463c`,[e,e],i,[n,n],i+r),t.rim(`paint`,`#7a4a30`,e,e,i-.2,.2,.12);for(let n=0;n<4;n++)t.at(0,i,0,n*$/2,()=>t.plate(`relief`,`#a07a42`,[[-e*.28,0],[0,e*.42],[e*.28,0]],.15,0,.1,e-.1));i+=r+.28}t.lathe(`stone`,`#8d7a55`,h6,0,i-.3,0,8,.9),t.block(5,5),u.library=t.done(a)}{let t=new l6(e,51.05,255.5,Math.atan2(-.644,-.765),n),r=`#dedbd2`,i=`#8c2416`,o=`#7b4a38`,c=`#c8922e`,l=(e,n,i,a)=>{t.round(e,n,2.6,(e,n,o)=>{t.at(e,i,n,o,()=>{t.box(`relief`,`#d9ab98`,1.85,a*.55,.08,0,a*.24,.03),t.box(`paint`,r,.5,a,.2,1.3,0,.03)})},!1)},m=(e,n,i,a,o)=>{t.box(`stone`,r,e*2,a,n*2,0,i,0),t.box(`stone`,`#c9c5ba`,e*2+.7,.4,n*2+.7,0,i,0),t.box(`stone`,r,e*2+.5,.22,n*2+.5,0,i+a-.15,0),l(e,n,i,a);for(let[s,c,l]of[[e,n,0],[n,e,$/2],[e,n,$],[n,e,-$/2]])t.at(0,i+a,0,l,()=>{let e=l%$===0?o:1.4;for(let n of[-1,1]){let i=s-e;t.box(`stone`,r,i,.55,.3,n*(e+i/2),0,c-.2);for(let a=0;a<i/.62;a++)t.add(`stone`,r,p6,n*(e+.3+a*.62),.55,c-.2,0,.42);t.box(`stone`,r,.7,1.1,.7,n*e,0,c-.2),t.lathe(`stone`,r,h6,n*e,1.05,c-.2,8,.45)}})},h=(e,n,r,i,a,o,s=`#c9b169`)=>t.at(e,n,r,i,()=>{t.add(`paint`,s,new of(new El(Array.from({length:9},(e,t)=>{let n=t/8;return new q(0,o*(1-n)+.32+Math.sin(n*$*1.7)*.26,n*a)})),14,.17,7)),t.add(`gold`,s,new wd(new pu(u6.map(e=>new K(...e))),{depth:.3,bevelEnabled:!1}).translate(0,0,-.15).rotateY(-$/2),0,.1,a,0,1.05)}),g=(e,n,i,a,o,s)=>t.at(0,n,0,a,()=>{let n=Math.round(i/.28);for(let r=0;r<n;r++)t.box(`stone`,`#a9684c`,o*2,i-r*i/n,s/n,0,0,e+(r+.5)*s/n);for(let n of[-1,1])t.box(`stone`,r,.4,i*.6,s,n*(o+.2),0,e+s/2),h(n*(o+.2),0,e-.2,0,s+.7,i)}),_=[14.4,26.6],v=[11.3,23.2];m(..._,0,1.7,2.1),m(...v,1.7,1.35,2.1);for(let e of[0,$])g(_[1],0,1.7,e,1.7,2.6),g(v[1],1.7,1.35,e,1.7,2);for(let e of[$/2,-$/2])g(_[0],0,1.7,e,1,2),g(v[0],1.7,1.35,e,1,1.6);for(let e of[-1,1])for(let n of[-1,1])t.box(`stone`,r,1.5,1.5,1.5,e*(_[0]-.7),1.7,n*(_[1]-.7)),t.lathe(`stone`,r,[[.85,0],[.9,.3],[.7,.5],[.74,1.4],[.5,1.7],[.42,2.3],[.22,2.7],[.1,3.4],[0,3.8]],e*(_[0]-.7),3.2,n*(_[1]-.7),10);t.box(`stone`,`#b5653f`,18.8,.3,41.6,0,3.05,0),t.round(8.6,20,3.3,(e,n)=>{t.at(e,3.3499999999999996,n,0,()=>{t.cyl(`paint`,i,.56,.62,.8,0,0,0,12),t.cyl(`gold`,c,.47,.55,5.6,0,.8,0,12);for(let e=0;e<6;e++){let n=e*$/3;t.box(`paint`,i,.1,5.5,.06,Math.sin(n)*.5,.8,Math.cos(n)*.5,n)}t.lathe(`gold`,c,[[.5,0],[.62,.25],[.52,.4],[.74,.9]],0,6.2,0,12),t.cyl(`paint`,i,.56,.56,.25,0,6,0,12)})}),t.box(`stone`,`#a87a4a`,9.6,7.4,31,0,3.3499999999999996,0);for(let e of[-1,1]){t.box(`gilt`,`#c28d2c`,2.2,4.4,.2,0,3.3499999999999996,e*15.55),t.plate(`gilt`,`#d09a34`,[[-2,0],[-1.7,1.4],[-.8,2],[0,3.6],[.8,2],[1.7,1.4],[2,0]],.4,0,7.55,e*15.5-.2),t.box(`gilt`,`#b3852e`,9.8,.9,.3,0,9.649999999999999,e*15.5);for(let n of[-3.6,3.6])t.box(`gilt`,`#b98a30`,.8,6,.3,n,3.3499999999999996,e*15.55);for(let n=-3;n<=3;n++)t.box(`relief`,`#8a5a30`,.12,2.9,1.3,e*4.82,4.65,n*4.2),t.box(`gilt`,`#b3852e`,.2,.4,1.8,e*4.84,7.55,n*4.2),t.box(`stone`,`#8d8878`,1.1,.7,1.1,e*6.5,3.3499999999999996,n*5.2),t.add(`stone`,`#4f6f68`,f6,e*6.5,4.05,n*5.2,e*$/2,1.25)}t.ring(`tile`,o,[11,22.4],9.35,[6.2,17.4],11.55),t.ring(`paint`,`#6d2015`,[10.899999999999999,22.3],9.2,[5.4,16.6],10.55),t.rim(`paint`,i,11,22.4,9.05,.36,.14),t.rim(`gold`,`#d0a03a`,11.02,22.42,9.41,.12,.16),d6(t,{hl:18.2,hw:6.8,y:11.350000000000001,H:8.6,tiers:[[1,0],[.88,.6],[.75,1.2],[.6,1.8]],tile:o,tile2:`#6f4434`,edge:i,trim:`#d9a93c`,ped:`#d9a234`,flame:`#e3b545`,horn:1.05}),t.block(_[0]+.4,_[1]+.4);for(let e of[-1,1])t.block(2,1.5,0,e*(_[1]+1.6)),t.block(1.1,1.4,e*(_[0]+1.2),0);f(p(t,-22,-36,22,36),2,`#4a5a2a`,`#55592f`,`grass`),f(p(t,-2.4,26,2.4,40),3,`#95604a`,`#7a4b3a`),f(p(t,-19.5,-31.5,19.5,31.5),3,`#95604a`,`#7a4b3a`);for(let e of[-1,1])for(let n of[-1,1]){let r=e*9.4,i=n*33.4;for(let e=0;e<26;e++)t.ball(`leaf`,e%2?`#3f5626`:`#4a6430`,.42+d()*.12,r-6.2+e*.5,.3,i+(d()-.5)*.3,1,7);for(let e=0;e<150;e++)t.add(`leaf`,e%3?`#a02c22`:`#b8442c`,new ef(.07,0),r-6.4+d()*12.8,.62+d()*.25,i-.4+d()*.8);t.block(6.5,.55,r,i)}s.push({p:p(t,-20.5,-35,20.5,35)}),u.phrakaew=t.done(a)}{let r=e=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return[(n,r)=>{let i=1;for(;i<t.length-1&&t[i]<n;)i++;let a=e[i-1],o=e[i],s=t[i]-t[i-1],c=(n-t[i-1])/s,l=(o[0]-a[0])/s,u=(o[1]-a[1])/s;return[a[0]+(o[0]-a[0])*c+u*r,a[1]+(o[1]-a[1])*c-l*r,l,u]},t.at(-1)]},[i,c]=r(t.quay),p=0,m=c;for(let e=0;e<c;e+=4){let t=i(e,0);t[0]<-1080&&(p=e),t[0]<-20&&(m=e)}let h=[],v=[];for(let e=p;e<=m;e+=6)h.push(i(e,0).slice(0,2)),v.push(i(e,25).slice(0,2));f([...h,...v.reverse()],3,`#a3978a`,`#8d8176`);for(let e of t.roads)e.k===3&&!e.en&&!e.lo&&Math.hypot(e.p[0][0]+1126,e.p[0][1]+48)<6&&(e.shut=!0);let y=t.roads.filter(e=>e.en===`Fa Ngum Wharf`).sort((e,t)=>t.p.length-e.p.length)[0],b=[];for(let e=0;e<y.p.length;e++){let[t,n]=y.p[e];if(t<-1050||t>5)continue;let r=y.p[Math.max(0,e-1)],i=y.p[Math.min(y.p.length-1,e+1)],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=y.w/2+2.6;b.push([t-(i[1]-r[1])/a*o,n+(i[0]-r[0])/a*o])}let x=[];for(let e=p+40;e<m-30;e+=12)x.push(i(e,25.2).slice(0,2));let S=[...b,...x.reverse()];f(S,2,`#4c5e2e`,`#646838`,`grass`),t.green.push({k:0,p:S,riverside:!0});let C=new l6(e,-450,280,0,n);s.push({p:[...h,...v]});let w=(()=>{let e=p;for(;i(e,0)[0]<-652;)e+=1;return e})(),T=(()=>{let e=w;for(;i(e,0)[0]<-392;)e+=1;return e})();new J;let E=[],D=[`#a8241d`,`#a8241d`,`#9c211b`,`#b02c22`,`#21397a`,`#b5342a`,`#21397a`,`#a8241d`],[O]=r(t.roads.find(e=>e.shut).p),k=0,A=0;for(;O(k,0)[0]<-652;)k++;for(A=k;O(A,0)[0]<-392;)A++;for(let e=k;e<A;e+=3.15)for(let[t,r]of[[-5,1],[5,-1]]){if((e-k)%63>57)continue;let[i,a,s,c]=O(e,t),l=Math.atan2(c*r,-s*r),u=new J().makeRotationY(l).setPosition(i,0,a);E.push([i,a,u,new Y(D[d()*D.length|0]),d()*3|0]);let f=(e,t)=>[i+Math.cos(l)*e+Math.sin(l)*t,a-Math.sin(l)*e+Math.cos(l)*t];if(n.poly([f(-1.5,-1.3),f(1.5,-1.3),f(1.5,1.1),f(-1.5,1.1)]),d()<.5){let e=f(.3-d()*.8,-.75);o.push({k:d()<.7?`woman`:`man`,x:e[0],z:e[1],a:l+(d()-.5),pose:0})}for(let e of[-.75,.75])if(d()<.38){let t=f(e+(d()-.5)*.5,1.6+d()*.5);o.push({k:d()<.6?`woman`:`man`,x:t[0],z:t[1],a:l+$+(d()-.5)*.8,pose:0}),n.post(t[0],t[1],.22)}}let j=i6(new ml(.06,2.2,.85,4,1,!0).rotateY($/4).translate(0,2.75,0)),M=[0,1,2,3].map(e=>new nf(3.11,.3).translate(0,2.18,1.555).rotateY(e*$/2).toNonIndexed()),N=S2([[j,`#fff`],...M.map(e=>[e,`#dcdcdc`])]),P=(e,t,n,r,i,a)=>new dl(e,t,n).translate(r,i,a),F=[...[-1,1].flatMap(e=>[-1,1].map(t=>[new ml(.025,.025,2.3,5).translate(e*1.48,1.15,t*1.48),`#c9c9c4`])),[P(2.8,.75,.9,0,.375,.55),`#7d1f1a`],[P(2.84,.04,.96,0,.77,.55),`#e6e2d8`],[new rf(.09,8,6).translate(0,2.05,.4),`#fffbe6`]],I=[`#2f3f5c`,`#7f3a36`,`#cfc8b8`,`#2c2c30`,`#a87c42`,`#4a665a`,`#6d4a63`,`#c9c9c4`,`#66808f`,`#8f5a40`],ee=[[...Array.from({length:22},(e,t)=>[P(.05,.85,.5,-1.3+t*.124,1.45,-1.05),I[t*7%10]]),[P(2.8,.03,.03,0,1.92,-1.05),`#999`],...Array.from({length:14},(e,t)=>[P(.34,.1+t%3*.05,.3,-1.2+t%7*.4,.85,.3+(t/7|0)*.45),I[t*3%10]])],[...Array.from({length:9},(e,t)=>[P(.46,.74,.03,-1.2+t%5*.6,t<5?1.75:1,-1.35),I[(t*3+1)%10]]),...Array.from({length:24},(e,t)=>[new rf(.075,6,5).translate(-1.25+t%8*.35,.86,.3+(t/8|0)*.25),[`#c99a3a`,`#a83a34`,`#2f6b8a`,`#d9d2c0`][t%4]])],[[P(1.2,.35,.6,-.6,.97,.5),`#a9b0b2`],[P(1.1,.05,.5,.75,.82,.5),`#6a4a2a`],...Array.from({length:12},(e,t)=>[P(.05,.05,.4,.3+t*.08,.88,.5),t%2?`#8a4a22`:`#b5702e`]),...Array.from({length:6},(e,t)=>[new ml(.08,.06,.16,8).translate(-1.1+t*.2,1.23,.5),I[(t*3+4)%10]]),[P(2.6,.5,.04,0,1.75,-1.4),`#d9b23a`]]],te=new _f({vertexColors:!0,roughness:.75,side:2,emissive:`#fff`,emissiveIntensity:0}),ne=new _f({vertexColors:!0,roughness:.8,side:2});ne.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`if (vColor.g > .94) totalEmissiveRadiance = vec3(1.5, 1.15, .7);`)},te.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = diffuseColor.rgb * .12;`)};let re=(t,n,r,i)=>{let a=new pc(t,n,r.length);a.castShadow=a.receiveShadow=!0,e.add(a),l.push(T2(a,r,i))};re(N,te,E,500),ee.forEach((e,t)=>re(S2([...F,...e]),ne,E.filter(e=>e[4]===t).map(e=>e.slice(0,3)),130));for(let e=p+10;e<m;e+=30){let n=i(e,6.2);g(n[0],n[1]);let r=i(e+15,3);_(C,r[0]+450,r[1]-280,Math.atan2(-r[3],r[2]));let a=i(e+8,24.2);(t.plant||(t.plant=[])).push([a[0],a[1],e%60<30?2:0,1.05])}let ie=(()=>{let e=T;for(;i(e,0)[0]<-330;)e++;return e})();for(let e=0;e<14;e++){let[t,n,r,a]=i(ie-46+e*7,2.2);C.at(t+450,0,n-280,Math.atan2(-a,r),()=>{C.cyl(`paint`,`#d6d6d2`,.035,.05,7,0,0,0,6),e%2?(C.box(`paint`,`#a81c26`,1.5,1,.03,.78,5.8,0),C.add(`gold`,`#d9b23a`,new ml(.2,.2,.06,12).rotateX($/2),.78,6.3,0)):(C.box(`paint`,`#b3202a`,1.5,.25,.03,.78,5.8,0),C.box(`paint`,`#17306f`,1.5,.5,.03,.78,6.05,0),C.box(`paint`,`#b3202a`,1.5,.25,.03,.78,6.55,0),C.add(`paint`,`#f4f4f0`,new ml(.19,.19,.06,14).rotateX($/2),.78,6.3,0)),C.solids.post(t,n,.15)})}for(let e=0;e<26;e++){let[e,r,a,s]=i(T+8+d()*260,1.4+d()*5);_2(e,r,t.land)&&(o.push({k:d()<.5?`woman`:`man`,x:e,z:r,a:Math.atan2(-s,a)+(d()-.5)*2,pose:0}),n.post(e,r,.22))}C.at(220,0,61,0,()=>{let e=`#b89a78`;C.lathe(`stone`,e,[[9.1,0],[9.1,.3],[8.4,.45]],0,0,0,44),C.lathe(`stone`,e,[[8.4,1.75],[9.15,1.85],[9.2,2.1],[8.5,2.15],[8.4,1.6]],0,0,0,44),C.lathe(`stone`,`#9a7f62`,[[8.25,.3],[8.25,1.9]],0,0,0,44);for(let t=0;t<52;t++){let n=t*$/26;C.lathe(`stone`,e,[[.2,0],[.46,.35],[.42,.75],[.24,1.15],[.26,1.4]],Math.sin(n)*8.549999999999999,.4,Math.cos(n)*8.549999999999999,8)}C.add(`glass`,`#4a9a92`,new pl(8.299999999999999,40).rotateX(-$/2),0,1.85,0);let t=new pu;t.moveTo(-.5,0),t.bezierCurveTo(-1.6,.6,-1.4,1.7,-.5,1.9),t.bezierCurveTo(.1,2.1,.3,2.7,.1,3.7),t.lineTo(.75,2.9),t.lineTo(1.5,2.5),t.lineTo(.85,2.3),t.bezierCurveTo(.8,1.4,-.1,1.3,-.4,1.1),t.bezierCurveTo(-.7,.8,-.2,.5,.5,0);let n=new wd(t,{depth:.3,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:2,curveSegments:7}).translate(0,0,-.15);{let e=n.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,e.getZ(t)*(1.35-.3*e.getY(t)));n.computeVertexNormals()}f(Array.from({length:28},(e,t)=>[-230+Math.cos(t*$/14)*14,341+Math.sin(t*$/14)*14]),3,`#a3978a`,`#8d8176`);for(let e=0;e<10;e++){let t=e*$/5;C.add(`gold`,`#b5842f`,n,Math.sin(t)*5.6,1.7,Math.cos(t)*5.6,t-$/2,e%2?.8:1.05)}C.lathe(`gold`,`#b5842f`,[[1.1,0],[1.2,.8],[.8,1.6],[.95,2.4],[.5,3.4],[.6,4.2],[.3,5.4],[.12,6.8],[0,8]],0,1.7,0,10),C.solid(...Array.from({length:24},(e,t)=>[Math.cos(t*$/12)*9.1,Math.sin(t*$/12)*9.1])),s.push([-230,341,12])}),C.at(179,0,113,-.75,()=>{let e=`#b8b0a0`,t=`#4d4233`;for(let[t,n,r]of[[9,.5,0],[8,.5,.5],[7,.5,1]])C.box(`stone`,e,t*2,n,t*2,0,r,0);C.round(6.6,6.6,1.1,(e,t)=>C.lathe(`stone`,`#cfc7b6`,[[.12,0],[.2,.25],[.12,.5],[.14,.8]],e,1.5,t,7)),C.rim(`stone`,`#cfc7b6`,6.6,6.6,2.25,.18,.4);for(let[t,n,r]of[[3.9,.7,1.5],[3.4,.7,2.2],[2.6,3.4,2.9],[3,.45,6.3],[2.4,.5,6.75]])C.box(`stone`,e,t*2,n,t*2,0,r,0);for(let e=0;e<4;e++)C.at(0,0,0,e*$/2,()=>C.box(`relief`,`#8f7445`,4,2.3,.1,0,3.4,2.6));C.at(0,7.25,0,0,()=>{let e=`gold`;for(let n of[-1,1])C.lathe(e,t,[[.36,0],[.36,.25],[.3,.5],[.33,1.4],[.56,1.8],[.62,2.6],[.5,3.4]],n*.45,0,n*.12,12),C.box(e,t,.5,.26,1,n*.45,0,n*.12+.2);C.add(e,t,new tf([[1.02,0],[.86,.7],[.78,1.1],[.98,2.1],[1.02,2.6],[.7,3],[.3,3.2]].map(e=>new K(...e)),16).scale(1,1,.68),0,2.7,0),C.add(e,`#8a6a30`,new ml(.84,.84,.22,16).scale(1,1,.72),0,3.75,0),C.cyl(e,t,.24,.28,.4,0,5.75,0,10),C.ball(e,t,.42,0,6.42,.03,1.2,14),C.lathe(e,t,[[1.02,0],[.98,.1],[.46,.16],[.44,.5],[.26,.72],[0,.78]],0,6.66,0,18);let n=(n,r,i)=>{let a=new q(...r).sub(new q(...n)),o=a.length(),s=new J().makeRotationFromQuaternion(new xn().setFromUnitVectors(new q(0,1,0),a.normalize()));C.add(e,t,new fl(i,o,4,10).translate(0,o/2,0).applyMatrix4(s),...n)};n([-1,5.35,0],[-1.35,4.2,.5],.27),n([-1.35,4.2,.5],[-1.15,4.1,1.75],.22),C.ball(e,t,.24,-1.12,4.1,2.05,.6,8),n([1,5.35,0],[1.4,4.1,-.05],.27),n([1.4,4.1,-.05],[1.15,3.1,.45],.22),n([1.15,3.3,.75],[1.25,1.2,-1.1],.07)}),C.block(9,9),s.push([-271,393,15])}),u.river=C.done(a)}{let r=new l6(e,772.65,800.75,$+.178,n),i=`#e9e2d0`,o=`#f6f2e8`,c=`#4b4e57`,l=`#33363d`,d=5.1,p=7.8,m=`#f3f1ea`,h=`#26343c`;r.box(`paint`,`#8d8578`,10.5,.45,15.9,0,0,0),r.box(`paint`,i,d*2,6.7,p*2,0,0,0),r.box(`paint`,o,10.36,.22,15.76,0,3.35,0),r.box(`paint`,o,10.36,.2,15.76,0,6.5,0);let g=(e,t,n)=>{r.box(`paint`,m,e+.24,t+.24,.12,0,n-.12,0);for(let i of[-1,1])r.box(`glass`,h,e/2-.05,t,.08,i*e/4,n,.05);r.box(`paint`,o,e+.5,.1,.4,0,n-.24,.1),r.box(`paint`,c,e+.5,.08,.6,0,n+t+.2,.2)};for(let e of[-3.2,0,3.2])r.at(e,0,p,0,()=>g(1.7,1.45,4.35));r.at(3.2,0,p,0,()=>g(1.9,1.5,1.1)),r.at(-3.7,0,p,0,()=>g(1.3,1.5,1.1));for(let e of[-5.4,-1.8,1.8,5.4])for(let t of[-1,1])r.at(t*d,0,e,t*$/2,()=>{g(1.5,1.4,4.35),t<0&&g(1.5,1.4,1.15)});r.at(-.5,0,p,0,()=>{r.box(`paint`,m,2.5,2.65,.14,0,.12,0),r.box(`paint`,`#b9b2a4`,3.4,.14,1.5,0,0,.8),r.box(`paint`,c,4.4,.14,2.3,0,3.05,1.15),r.box(`paint`,o,4.4,.2,.1,0,2.95,2.28);for(let e of[-1,1])r.cyl(`paint`,o,.1,.1,3,e*2,0,2.05,10),r.cyl(`paint`,`#a5583c`,.3,.22,.5,e*1.55,.1,1.9,10),r.ball(`leaf`,`#3f6a2c`,.42,e*1.55,.95,1.9,1.2,14)});for(let[e,t,n]of[[-5.1-.22,3.65,3.6],[-5.1-.22,3.65,0],[-5.1-.22,.5,-3.6]])r.box(`paint`,`#e8e8e4`,.4,.6,.85,e,t,n),r.box(`paint`,`#5c6064`,.03,.44,.5,e-.21,t+.08,n);let _=8.6,v=5.85;for(let e=0;e<2;e++){let t=-8.6+e*_,n=t+_,a=(t+n)/2,o=6.72,s=8.2;for(let[e,i,u,d,f]of[[t,o,a,s,c],[a,s,n,o,`#5a5d66`]]){r.quad(`paint`,f,[-5.85,i,e],[v,i,e],[v,d,u],[-5.85,d,u]);for(let t=-5.55;t<v;t+=.62)r.quad(`paint`,l,[t,i+.05,e],[t+.07,i+.05,e],[t+.07,d+.05,u],[t,d+.05,u])}r.box(`paint`,l,v*2,.12,.34,0,8.16,a);for(let e of[-1,1])r.quad(`paint`,i,[e*d,6.7,t+.8],[e*d,6.7,n-.8],[e*d,7.949999999999999,a],[e*d,7.949999999999999,a]);r.box(`paint`,`#c9c8c2`,v*2,.16,.16,0,6.58,n)}r.box(`paint`,`#c9c8c2`,v*2,.16,.16,0,6.58,-8.6);let y=[],b=(t,n,r)=>{let i=document.createElement(`canvas`);i.width=1024,i.height=Math.round(1024*n/t);let a=i.getContext(`2d`);a.fillStyle=`#fbfaf6`,a.fillRect(0,0,i.width,i.height),r(a,i.width,i.height);let o=new sl(i);o.colorSpace=gt,o.anisotropy=8;let s=new tc(new nf(t,n),new _f({map:o,roughness:.6}));return(t,n,r,i,a=0)=>{s.applyMatrix4(t.M.clone().multiply(new J().makeRotationY(a).setPosition(n,r,i))),s.receiveShadow=!0,e.add(s),y.push(s)}},x=(e,t,n,r)=>{e.fillStyle=`#1f4e46`,e.fillRect(0,0,t*.27,n),e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=`#fff`,e.font=`700 ${n*.4}px Figtree`,e.fillText(`CDE`,t*.135,n*.52,t*.23),e.textAlign=`left`,e.fillStyle=`#1d2624`,e.font=`700 ${n*.235}px Figtree`,e.fillText(`Centre for Development`,t*.305,n*.24,t*.66),e.fillText(`and Environment`,t*.305,n*.5,t*.66),e.fillStyle=`#4c5a56`,e.font=`500 ${n*.165}px Figtree`,e.fillText(r,t*.305,n*.79,t*.66)};r.box(`paint`,`#2a2f2e`,4.3,1.02,.08,-.5,3.22,10.1),b(4.2,.92,(e,t,n)=>x(e,t,n,`Lao Country Office`))(r,-.5,3.73,10.16);{let n=document.createElement(`canvas`);n.width=230,n.height=256;let i=n.getContext(`2d`),a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,`#f3e6c8`),a.addColorStop(.7,`#cdb994`),a.addColorStop(.71,`#8f8271`),a.addColorStop(1,`#6f6558`),i.fillStyle=a,i.fillRect(0,0,230,256),i.fillStyle=`#fff8e2`,i.fillRect(40,12,60,7),i.fillRect(130,12,60,7),i.fillStyle=`#1f4e46`,i.fillRect(70,70,90,34),i.fillStyle=`#fff`,i.font=`700 24px Figtree`,i.textAlign=`center`,i.fillText(`CDE`,115,96),i.fillStyle=`#7b5638`,i.fillRect(45,138,140,58),i.fillStyle=`#96704d`,i.fillRect(38,132,154,9),i.fillStyle=`#3f6a2c`,i.beginPath(),i.ellipse(208,140,16,34,0,0,7),i.fill(),i.fillStyle=`#a5583c`,i.fillRect(199,170,18,24);let o=new sl(n);o.colorSpace=gt;let s=(t,n,i,a)=>{let o=new yi;return o.matrixAutoUpdate=!1,o.matrix.copy(r.M),t.position.set(n,i,a),t.receiveShadow=!0,o.add(t),e.add(o),t},c=s(new tc(new nf(2.24,2.5),new _f({map:o,roughness:.9})),-.5,1.39,7.88);c.userData.logo=e=>Math.abs(e.x-.5)<.22&&Math.abs(e.y-(1-87/256))<.09,y.push(c);let l=S2([[new dl(1.12,2.46,.04),h],[new dl(.05,2.46,.06).translate(-.53,0,0),m],[new dl(.05,2.46,.06).translate(.53,0,0),m],[new dl(1.12,.06,.06).translate(0,1.2,0),m],[new dl(1.12,.1,.06).translate(0,-1.18,0),m]]),u=new _f({vertexColors:!0,roughness:.15,metalness:.2}),d=[-1,1].map(e=>{let t=s(new tc(l,u),-.5+e*.56,1.37,7.93);return t.userData.x=t.position.x,t}),[f,g]=r.world(-.5,p),[_,v]=r.world(-.5,8.8),[b,x]=r.world(.5,p);t.cde={x:f,z:g,signs:y,out:[_-f,v-g],side:[b-f,x-g],leaves:d}}r.block(d,p);for(let e of[-1,1])n.post(...r.world(-.5+e*2,9.85),.18);u.cde=r.done(a);let S=new l6(e,786,766.5,0,n);f([[782.6,764],[789.6,764],[789.8,788.6],[776,791.4],[766.4,793.2],[765.6,787.4],[782.4,786]],3,`#a39a8c`,`#8d8578`),s.push({p:[[780.5,761],[791.5,761],[791.5,790],[778,793],[764,795],[763.5,785.6],[780.5,784.4]]});for(let e of[-1,1]){S.box(`stone`,`#cbbfa9`,.55,2.3,.55,e*3.8,0,0),S.box(`stone`,`#b3a78f`,.75,.16,.75,e*3.8,2.3,0),n.post(786+e*3.8,766.5,.4);for(let t=0;t<12;t++)S.cyl(`paint`,`#1d1f22`,.02,.02,1.75,e*3.45,.12,.35+t*.27,5),S.cyl(`gold`,`#c9a23c`,0,.045,.16,e*3.45,1.87,.35+t*.27,5);for(let t of[.2,1.65])S.box(`paint`,`#1d1f22`,.06,.06,3.2,e*3.45,t,1.85);S.wall([e*3.45,.3],[e*3.45,3.5])}S.box(`stone`,`#a5604e`,.22,1.7,15.6,-3.9,0,11.4),S.box(`stone`,`#8b4d3e`,.34,.12,15.6,-3.9,1.7,11.4),S.wall([-3.9,3.6],[-3.9,19.2]);for(let e=0;e<5;e++)S.cyl(`stone`,`#d8d2c4`,.34,.26,.55,-3.3,0,5.4+e*2.9,10),S.ball(`leaf`,e&1?`#4b7a33`:`#3c6529`,.5,-3.3,.98,5.4+e*2.9,1.15,14);let C=b(2.6,.74,(e,t,n)=>x(e,t,n,`Unit 11 · Hom 1`));S.box(`paint`,`#2a2f2e`,2.7,.84,.08,5.6,1.2,-.34);for(let e of[-1,1])S.cyl(`paint`,`#2a2f2e`,.04,.04,1.3,5.6+e*1.1,0,-.34,6);C(S,5.6,1.62,-.39,$),n.post(791.6,766.2,.5),s.push([791.6,766,2.4]),u.cdeYard=S.done(a)}{let t=new pc(m,new _f({vertexColors:!0,roughness:.6}),h.length);t.castShadow=t.receiveShadow=!0,e.add(t),l.push(T2(t,h,260))}let v=s.map(e=>Array.isArray(e)?{c:e}:{p:e.p,x0:Math.min(...e.p.map(e=>e[0])),x1:Math.max(...e.p.map(e=>e[0])),z0:Math.min(...e.p.map(e=>e[1])),z1:Math.max(...e.p.map(e=>e[1]))});return t.kept=(e,t)=>v.some(n=>n.c?Math.hypot(e-n.c[0],t-n.c[1])<n.c[2]:e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1&&_2(e,t,n.p)),{tris:u,show:(e,t,n)=>{for(let r of l)r(e,t,n)}}}function _6(e){let{a:t,b:n,r,l:i}=e.e,a=(n[0]-t[0])/i,o=(n[1]-t[1])/i,s=Math.min(3,Math.max(1,Math.floor(r.w/2.85))),c=r.o?((e.k===`cyclist`?s-1:e.i%s)+.5-s/2)*r.w/s:r.w*(e.k===`cyclist`?.4:e.k===`rider`?.32:.25);return{x:t[0]+a*e.s-o*c,z:t[1]+o*e.s+a*c,a:Math.atan2(a,o),dx:a,dz:o}}function v6(e,t){let n=t.x-e.x,r=t.z-e.z;if(n*n+r*r>49)return!1;let i=Math.abs(Math.cos(e.a-t.a)),a=Math.abs(Math.sin(e.a-t.a));for(let[o,s]of[[e,t],[t,e]]){let e=Math.sin(o.a),t=Math.cos(o.a);if(2*Math.abs(n*e+r*t)>o.L+i*s.L+a*s.W+.18||2*Math.abs(n*t-r*e)>o.W+i*s.W+a*s.L+.18)return!1}return!0}function y6(e,t,n,r){let i=e.x-t.x,a=e.z-t.z,o=i*n+a*r,s=Math.abs(i*r-a*n),c=o>0&&s<t.W/2+.65?o-t.L/2-1.35:1/0,l=e.e.crossing,u=e.journey;if(!l||(u==null?void 0:u.stage)!==`cross`&&((u==null?void 0:u.stage)!==`wait`||u.rank||l.controller))return c;let d=(l.a[0]+l.b[0])/2-t.x,f=(l.a[1]+l.b[1])/2-t.z,p=n*l.dx+r*l.dz;if(Math.abs(p)<.65)return c;let m=(d*l.dx+f*l.dz)/p,h=(d-n*m)*l.dz-(f-r*m)*l.dx;if(Math.abs(h)>l.w/2+t.W/2||m<=0)return c;let g=m-t.L/2;return u.stage===`wait`&&g<1.6?c:Math.min(c,g-(l.signal?3.6:2.9))}function b6(e,t,n,r,i){for(let a of e){if(!a.e)continue;let o=Math.sin(a.a),s=Math.cos(a.a),c=a.L/2,l=E4(a),u=Math.min(a.top,l),d=1/0;function f(e,t=0){e=Math.max(0,e),d=Math.min(d,e),u=Math.min(u,Math.sqrt(t*t+6*e),t+e*1.5)}let p=n-a.x,m=r-a.z,h=p*o+m*s;h>0&&Math.abs(p*s-m*o)<a.W/2+.7&&f(h-c-2);for(let e of t){if(!e.e||Math.abs(e.x-a.x)>35||Math.abs(e.z-a.z)>35)continue;let t=y6(e,a,o,s);t<1/0&&f(t)}for(let t of e){if(t===a||!t.e)continue;let e=t.x-a.x,n=t.z-a.z;if(Math.abs(e)>32||Math.abs(n)>32)continue;let r=e*o+n*s,i=e*s-n*o,l=Math.cos(t.a-a.a),d=Math.sin(t.a-a.a),p=(a.W+t.W*Math.abs(l)+t.L*Math.abs(d))/2;if(l>.72&&r>0&&Math.abs(i)<p+.32){let e=r-c-(t.L*l+t.W*Math.abs(d))/2-(a.W<1?.95:1.55),n=t.v*l;f(e,n),u=Math.min(u,Math.max(0,(e+.35*n)/1.35)),a.v<.1&&e<.22&&(u=0)}else if(Math.abs(d)>.18){let e=-i/d,n=r+l*e;if(n<=0||e<-t.L/2-a.W/2)continue;let o=(t.W+a.W*Math.abs(l))/(2*Math.abs(d)),s=n-c-o,u=e-t.L/2-(a.W+t.W*Math.abs(l))/(2*Math.abs(d));if(u>0&&t.v<.2)continue;let p=s/Math.max(a.v,1),m=u/Math.max(t.v,1);if(m>p+.15||Math.abs(m-p)<=.15&&a.id<t.id)continue;e+t.L/2+o>Math.max(0,p-.7)*t.v&&f(s-1)}}a.wait=a.v<.2&&!Number.isFinite(l)?(a.wait||0)+i:0;let g=a.v+Math.max(-6*i,Math.min(2.2*i,u-a.v));a.nextSpeed=Math.min(g,d/Math.max(i,.001),l),a.nextSpeed<.025&&u<.025&&(a.nextSpeed=0)}}new Int32Array(new Float64Array(1).buffer);function x6(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new co(b,3,!1)),r}var S6=(e,t)=>{let n=new pu;return e.forEach((e,t)=>t?n.lineTo(...e):n.moveTo(...e)),new wd(n,{depth:t,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).translate(0,0,-t/2).rotateY(-Math.PI/2)},C6=(e,t,n,r,i,a)=>new dl(e,t,n).translate(r,i,a),w6=(e,t,n,r)=>new ml(e,e,t,14).rotateZ(Math.PI/2).translate(n,e,r),T6=(e,t,n,r)=>new ml(e*.55,e*.55,t+.02,10).rotateZ(Math.PI/2).translate(n,e,r),E6=(e,t,n)=>n.flatMap(n=>[-1,1].flatMap(r=>[[w6(e,.22,r*t,n),`#141414`],[T6(e,.22,r*t,n),`#64676a`]])),eb=(e,t,n,r)=>[-1,1].flatMap(i=>[[C6(.34,.16,.06,i*e,t,n+.05),`#fdfbe8`],[C6(.2,.28,.06,i*e,t+.05,r-.05),`#a3150f`]]),tb=(e,t=.7)=>x6(e,t),nb=(e,t,n,r,i)=>{let a=new pu,o=e[0][0],s=e[e.length-1][0];a.moveTo(o+.08,i);for(let e of t){let t=Math.sqrt(n*n-(i-n*.9)**2);a.lineTo(e-t,i),a.absarc(e,n*.9,n,Math.PI-Math.asin((i-n*.9)/n),Math.asin((i-n*.9)/n),!0)}a.lineTo(s-.08,i);for(let t=e.length-1;t>=0;t--)a.lineTo(...e[t]);let c=new wd(a,{depth:r-.24,bevelEnabled:!0,bevelSize:.07,bevelThickness:.12,bevelSegments:4,curveSegments:10}).translate(0,0,-(r-.24)/2).rotateY(-Math.PI/2),l=c.attributes.position;for(let e=0;e<l.count;e++){let n=l.getZ(e),r=Math.max(0,Math.abs(n)-Math.max(...t)-.25);l.setX(e,l.getX(e)*(1-.16*r*r)*(1-.05*Math.max(0,l.getY(e)-.7)))}return tb(c)},rb=(e,t,n)=>{let r=new pu;e.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e));let i=new wd(r,{depth:t-.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.06,bevelSegments:3}).translate(0,0,-(t-.12)/2).rotateY(-Math.PI/2),a=i.attributes.position,o=Math.min(...e.map(e=>e[1]));for(let e=0;e<a.count;e++)a.setX(e,a.getX(e)*(1-n*Math.max(0,a.getY(e)-o)));return tb(i)},ib=(e,t,n,r)=>[-1,1].map(i=>{let a=Math.hypot(t[0]-e[0],t[1]-e[1]),o=1-r*.25;return[new dl(.05,a,.075).rotateX(Math.atan2(t[0]-e[0],t[1]-e[1])).rotateZ(i*.3).translate(i*n*o,(e[1]+t[1])/2,(e[0]+t[0])/2),`#fff`]}),ab=`#10161a`,ob=`#1c1c1c`,sb=(e,t,n)=>e.map(e=>[new dl(n*2-.1,t*1.5,t*1.9).translate(0,t*.95,e),`#0b0b0b`]),cb=(e,t,n)=>[-1,1].map(r=>[C6(.2,.13,.1,r*e,t,n),`#fff`]),lb={sedan:{l:4.4,w:1.75,g:()=>S2([[nb([[-2.14,.45],[-2.17,.72],[-2.08,.96],[-1.5,1.02],[0,.98],[1.05,.93],[1.75,.82],[2.1,.68],[2.16,.45]],[-1.33,1.35],.37,1.76,.24),`#fff`],[rb([[-1.72,.98],[1.12,.92],[.36,1.4],[-.15,1.46],[-.95,1.43]],1.5,.32),ab],[rb([[-.98,1.44],[-.15,1.47],[.32,1.42],[.28,1.46],[-.2,1.5],[-.95,1.48]],1.18,.1),`#fff`],...ib([1.08,.98],[.36,1.42],.74,.8),...ib([-.38,.98],[-.42,1.44],.75,.8),...ib([-1.62,1],[-.95,1.44],.72,.8),...sb([-1.33,1.35],.34,.8),...cb(.95,1,.75),...E6(.32,.78,[1.35,-1.33]),...eb(.62,.66,2.12,-2.14),[C6(1.1,.16,.06,0,.44,2.21),ob],[C6(1.5,.1,.05,0,.33,-2.2),ob],[C6(.5,.13,.03,0,.6,-2.25),`#c9a93a`],[C6(.5,.13,.03,0,.42,2.25),`#c9a93a`]])},pickup:{l:5.2,w:1.9,g:()=>S2([[nb([[-2.6,.6],[-2.62,1.08],[-.8,1.12],[1.35,1.12],[2.1,1.05],[2.48,.92],[2.55,.6]],[-1.55,1.62],.47,1.88,.42),`#fff`],[rb([[-.82,1.12],[1.42,1.12],[.72,1.68],[.2,1.74],[-.7,1.72]],1.62,.26),ab],[rb([[-.74,1.72],[.2,1.75],[.68,1.7],[.62,1.75],[.15,1.8],[-.72,1.77]],1.34,.1),`#fff`],...ib([1.36,1.14],[.7,1.7],.79,.8),...ib([.18,1.14],[.14,1.72],.8,.8),...ib([-.78,1.14],[-.72,1.72],.8,.8),[C6(1.5,.04,1.62,0,1.18,-1.72),`#0d0d0d`],...sb([-1.55,1.62],.42,.86),...cb(1.03,1.22,1),...E6(.4,.84,[1.62,-1.55]),...eb(.7,.88,2.54,-2.6),[C6(1.05,.26,.07,0,.84,2.6),ob],[C6(1.7,.18,.1,0,.5,2.6),ob],[C6(1.5,.14,.12,0,.5,-2.68),`#8c8f90`],[C6(.5,.13,.03,0,.66,-2.71),`#c9a93a`],[C6(.5,.13,.03,0,.5,2.67),`#c9a93a`]])},van:{l:4.9,w:1.85,g:()=>S2([[nb([[-2.42,.5],[-2.44,1.2],[-2.36,1.88],[-2.1,2],[.9,2.02],[1.35,1.95],[1.95,1.22],[2.38,.98],[2.44,.5]],[-1.45,1.52],.4,1.82,.3),`#fff`],...[-1,1].map(e=>[new dl(.03,.5,3.25).rotateZ(e*.05).translate(e*.895,1.52,-.45),ab]),[new dl(1.5,.85,.04).rotateX(-.69).translate(0,1.62,1.74),ab],[C6(1.4,.5,.04,0,1.55,-2.5),ab],...sb([-1.45,1.52],.36,.82),...cb(1,1.25,1.5),...E6(.34,.8,[1.52,-1.45]),...eb(.66,.82,2.42,-2.45),[C6(1.3,.14,.06,0,.52,2.5),ob],[C6(.5,.13,.03,0,.7,-2.53),`#c9a93a`]])},tuktuk:{l:3.8,w:1.45,g:()=>S2([[S6([[-1.7,.45],[.55,.45],[.55,.8],[-1.7,.8]],1.3),`#fff`],[S6([[.5,.45],[1.35,.5],[1.5,.75],[1.2,1.15],[.9,1.15],[.7,.75],[.5,.75]],.75),`#fff`],[S6([[1,1.15],[1.18,1.15],[.95,1.85],[.86,1.85]],1.1),`#7d96a0`],[C6(1.5,.09,3.1,0,1.92,-.35),`#fff`],[C6(1.56,.14,3.16,0,1.84,-.35),`#e8c43a`],...[-1,1].flatMap(e=>[-1.65,-.55,.5].map(t=>[C6(.05,1.1,.05,e*.64,1.32,t),`#d9d9d9`])),...[-1,1].map(e=>[C6(.32,.1,1.8,e*.45,.95,-.75),`#8c1f1f`]),...[-1,1].map(e=>[C6(.04,.3,1.8,e*.66,1.15,-.75),`#e8c43a`]),[C6(.4,.1,.4,0,.9,.45),`#222`],...E6(.29,.62,[-1.1]),[w6(.29,.14,0,1.3),`#141414`],[C6(.24,.2,.06,0,.92,1.4),`#fdfbe8`]]).scale(1.03,1,1.12)},scooter:{l:1.8,w:.6,g:e=>S2([[S6([[-.8,.55],[-.35,.35],[.3,.33],[.5,.75],[.62,1],[.5,1.02],[.32,.55],[-.1,.5],[-.2,.72],[-.85,.8]],.24),`#fff`],[C6(.28,.1,.75,0,.8,-.45),`#1c1c1c`],[w6(.28,.1,0,.68),`#141414`],[w6(.28,.1,0,-.6),`#141414`],[C6(.62,.04,.04,0,1.08,.5),`#222`],[C6(.18,.14,.06,0,.93,.64),`#fdfbe8`],...e?ub():[]])}},ub=()=>[[new fl(.19,.42,4,10).translate(0,1.2,-.38),`#fff`],[new rf(.17,12,10).translate(0,1.72,-.33),`#26292e`],[new rf(.115,10,8).translate(0,1.68,-.24),`#c08a62`],...[-1,1].flatMap(e=>[[new fl(.055,.62,3,6).rotateX(-1.25).translate(e*.24,1.23,.05),`#c08a62`],[new fl(.085,.4,3,6).rotateX(1.35).translate(e*.15,.85,-.12),`#2e3b52`],[new fl(.07,.35,3,6).rotateX(.1).translate(e*.16,.58,.16),`#2e3b52`]])],db={sedan:[`#e9e9e6`,`#b9bdc0`,`#2a2d31`,`#7d1f22`,`#38506b`],pickup:[`#f0f0ec`,`#a9adb0`,`#22262b`,`#7a2420`,`#54402f`,`#2f4a68`],van:[`#eeeeea`,`#c4c7c8`,`#33383d`],tuktuk:[`#1d4a80`,`#8f2a24`,`#1f6047`,`#a85c22`,`#2b6a8c`],scooter:[`#8f2a24`,`#1d1f23`,`#c9c9c6`,`#264a7c`,`#9c6a74`,`#3f5a48`]},fb=()=>{let e=new vf({vertexColors:!0,roughness:.42,metalness:.25,clearcoat:.7,clearcoatRoughness:.12});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vK;`).replace(`#include <color_vertex>`,`vColor = vec4(1.); vK = vec2(0.);
  { vec3 k = color.rgb; bool pt = k.g > .95 && k.b > .95; vColor.rgb = k; if (pt) { vK.x = 1.;
  #ifdef USE_INSTANCING_COLOR
  vColor.rgb = instanceColor.rgb;
  #endif
  } if (k.b > k.r * 1.6 && k.b < .02) vK.y = 1.; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vK;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vK.y > .5 ? .06 : vK.x > .5 ? roughness : .8;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vK.x > .5 ? metalness : 0.;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= max(vK.x, vK.y);`)},e};function pb(e,t,n,r,i,a){let o=h2(99),s=fb(),c={},l=new J,u=new xn,d=new q(0,1,0),f=new q,p=new q(1,1,1),m=new Y,h=[],g=[],_=[],v=new Set;for(let e of t.roads){if(e.k<1||e.u)continue;let t=o()*6,a=o()*20,s=null,l=(e.en||e.lo||``).length%2?1:-1;for(let u=1;u<e.p.length;u++){let d=e.p[u-1],f=e.p[u],p=Math.hypot(f[0]-d[0],f[1]-d[1]),m=(f[0]-d[0])/p,y=(f[1]-d[1])/p;if(e.k>=2)for(;t<p;){let a=d[0]+m*t,s=d[1]+y*t;if(t+=5.5+o()*9,o()<(e.k>=4?.85:.66))continue;let l=e.o?o()<.5?1:-1:1,u=o(),f=u<.3?`pickup`:u<.45?`sedan`:u<.55?`van`:u<.66?`tuktuk`:`scooter`,p=lb[f],h=!e.o&&o()<.5?-1:1,g=h*l*(e.w/2+(f===`scooter`?.9:e.w<7?.75:-.75)),_=a-y*g,b=s+m*g,x=r(_,b,t=>t!==e&&t.k>0&&t.en!==e.en);if(x&&x.d<3||i(_,b,1.2))continue;let S=Math.round(_/6)+`,`+Math.round(b/6);if(v.has(S))continue;v.add(S);let C=f===`scooter`?1+(o()*4|0):1;for(let e=0;e<C;e++){let t=Math.atan2(m*h,y*h)+(f===`scooter`?1.1:0)+(o()-.5)*.06,r=_+m*e*.85,i=b+y*e*.85,a=`${f}:${Math.floor(r/160)},${Math.floor(i/160)}`;(c[a]||(c[a]=[])).push([r,i,t,db[f][o()*db[f].length|0]]);let s=p.l/2-.35;n.tag=`parked`,c[a].at(-1)[4]=n.wall([r-Math.sin(t)*s,i-Math.cos(t)*s],[r+Math.sin(t)*s,i+Math.cos(t)*s]),n.tag=`street`}}if(t-=p,e.k>=2&&e.k<5){for(;a<p;){let t=l*(e.w/2+1.7),o=d[0]+m*a-y*t,c=d[1]+y*a+m*t;a+=34;let u=r(o,c,e=>e.k>0);if(u&&u.d<.4||i(o,c)){s=null;continue}let f=[o,c,Math.atan2(m,y)];h.push(f),n.post(o,c,.16),s&&g.push([s,f]),s=f}a-=p}else if(e.k===5){for(;a<p;){let t=e.w/2+.8,i=d[0]+m*a-y*t,o=d[1]+y*a+m*t;a+=30;let s=r(i,o,e=>e.k>0);(!s||s.d>.3)&&(_.push([i,o,Math.atan2(y,-m)]),n.post(i,o,.12))}a-=p}}}let y=(t,n,r,i)=>{let a=new pc(t,n,r.length);return r.forEach((e,t)=>i(a,e,t)),a.castShadow=a.receiveShadow=!0,a.computeBoundingSphere(),e.add(a),a},b={};for(let e in lb)b[e]=lb[e].g();b.rider=lb.scooter.g(!0);let x={sedan:[`sedan`,`compact`,`suv`],pickup:[`hilux`],van:[`minivan`],scooter:[`scooter`],rider:[`scooter`],tuktuk:[`tuktuk`]},S=a2?{tuktuk:34,sedan:34,pickup:34,van:34,scooter:13,rider:24}:{tuktuk:62,sedan:62,pickup:62,van:62,scooter:26,rider:40},C={};for(let[t,n]of[[`sedan`,9],[`compact`,9],[`suv`,7],[`hilux`,12],[`minivan`,9],[`scooter`,22],[`tuktuk`,10]])C[t]=Ty(e,a,t,n);let w=[],T=new J().makeScale(0,0,0),E=[],D=1e9,O=1e9,k=(e,t)=>{if(Math.hypot(e-D,t-O)<3)return;D=e,O=t;for(let e of E)e.im.setMatrixAt(e.i,e.occupied?T:e.M),e.im.instanceMatrix.needsUpdate=!0;let n={};E=w.map(n=>(n.d=Math.hypot(n.x-e,n.z-t),n)).filter(e=>!e.occupied&&e.d<e.R).sort((e,t)=>e.d-t.d).filter(e=>(n[e.m]=(n[e.m]||0)+1)<=C[e.m].max*.7);for(let e of E)e.im.setMatrixAt(e.i,T),e.im.instanceMatrix.needsUpdate=!0},A=0,j=[];for(let e in c){A+=c[e].length;let t=y(b[e.split(`:`)[0]],s,c[e],(t,n,r)=>{t.setMatrixAt(r,l.compose(f.set(n[0],0,n[1]),u.setFromAxisAngle(d,n[2]),p)),t.setColorAt(r,m.set(n[3]));let i=e.split(`:`)[0],a=x[i];a&&w.push({x:n[0],z:n[1],a:n[2],wall:n[4],kind:i,M:l.clone(),c:m.clone(),im:t,i:r,R:S[i],m:a[w.length%a.length],d:0})});j.push(t)}let M=new _f({vertexColors:!0,roughness:.9}),N=e=>[e[0],e[1],new J().compose(f.set(e[0],0,e[1]),u.setFromAxisAngle(d,e[2]),p)],P=y(S2([[new ml(.11,.17,8.6,8).translate(0,4.3,0),`#a7a196`],[C6(2,.12,.1,0,8.1,0),`#8a8478`],[C6(1.5,.1,.1,0,7.2,0),`#8a8478`],[C6(.4,.5,.3,.3,6.2,.1),`#5d6062`],...[-.9,-.3,.3,.9].map(e=>[C6(.08,.2,.08,e,8.25,0),`#5a3b2b`])]),M,h,(e,t,n)=>e.setMatrixAt(n,l.compose(f.set(t[0],0,t[1]),u.setFromAxisAngle(d,t[2]),p))),F=`#d69e39`,I=`#16504a`,ee=(e,t,n,r=F)=>[new ml(e,e*1.08,n,12).translate(0,t,0),r],te=y(S2([[new ml(.065,.125,8.55,10).translate(0,4.275,0),I],ee(.3,.1,.2),ee(.23,.48,.62,I),ee(.26,.82,.09),ee(.16,1,.28),ee(.1,3.13,.12),ee(.1,4.78,.12),ee(.105,8.4,.24),[new rf(.14,10,8).translate(0,8.67,0),F],[C6(.09,.09,2.65,0,8.4,1.26),I],[new dl(.055,.07,2.1).rotateX(-.53).translate(0,7.86,.9),F],[C6(.42,.17,.9,0,8.28,2.3),I],[C6(.34,.08,.75,0,8.16,2.3),`#fff5ca`],[C6(.05,.05,2.06,0,4.72,1.01),F]]),M,_,(e,t,n)=>e.setMatrixAt(n,l.compose(f.set(t[0],0,t[1]),u.setFromAxisAngle(d,t[2]),p))),ne=y(new nf(1.89,1.26,20,8).rotateY(-Math.PI/2).translate(0,4.05,1.045),r4(),_,(e,t,n)=>e.setMatrixAt(n,N(t)[2]));ne.castShadow=!1;let re=T2(ne,_.map(N),240),ie=T2(P,h.map(N),420),ae=T2(te,_.map(N),420),L=[];for(let[e,t]of g){if(Math.hypot(t[0]-e[0],t[1]-e[1])>60)continue;let n=Math.cos(e[2]),r=-Math.sin(e[2]);for(let[i,a,o]of[[-.9,8.35,.5],[-.3,8.35,.55],[.3,8.35,.5],[.9,8.35,.55],[-.5,7.25,.8],[.5,7.25,.9],[.1,6.7,1],[.16,6.6,1.3],[.05,6.4,1.1],[.2,6.3,1.6]])for(let s=0;s<8;s++)for(let c of[s/8,(s+1)/8])L.push(e[0]+(t[0]-e[0])*c+n*i,a-o*4*c*(1-c),e[1]+(t[1]-e[1])*c+r*i)}let R=new To;R.setAttribute(`position`,new X(L,3));let oe=new al(R,new bc({color:`#23211f`,transparent:!0,opacity:.75}));e.add(oe);let se=(e,t,n)=>{ie(e,t,n),ae(e,t,n),re(e,t,n),oe.visible=n<25;for(let r of j){let i=r.boundingSphere;r.visible=Math.hypot(i.center.x-e,i.center.z-t)-i.radius<(n>25?700:260)}},{heads:ce,stops:le}=t.junctions,ue=e3(e,ce,n),de=new Map,fe=e=>e[0]+`,`+e[1],pe=t.roads.filter(e=>e.k>=2&&!e.u&&!e.shut),me=(e,t,n)=>{let r={a:e,b:t,r:n,stop:le.get(S4(e,t)),l:Math.hypot(t[0]-e[0],t[1]-e[1])};return de.has(fe(e))||de.set(fe(e),[]),de.get(fe(e)).push(r),r},he=[];for(let e of pe)for(let t=1;t<e.p.length;t++){if(String(e.p[t-1])===String(e.p[t]))continue;let n=me(e.p[t-1],e.p[t],e);e.k>=3&&he.push(n),e.o||me(e.p[t],e.p[t-1],e)}let ge=[`pickup`,`sedan`,`van`,`tuktuk`,`rider`,`cyclist`],_e=[],z={},ve={pickup:14,sedan:10,van:6,tuktuk:10,rider:26,cyclist:22};for(let t of ge){t===`cyclist`?z[t]={setColorAt(){},setMatrixAt(){},instanceMatrix:{}}:(z[t]=new pc(b[t],s,ve[t]),z[t].castShadow=z[t].receiveShadow=!0,z[t].frustumCulled=!1,e.add(z[t]));let n=db[t===`rider`||t===`cyclist`?`scooter`:t];for(let e=0;e<ve[t];e++){var ye,be;z[t].setColorAt(e,m.set(n[o()*n.length|0])),_e.push({id:_e.length,W:((ye=lb[t])==null?void 0:ye.w)??.76,k:t,i:e,c:m.clone(),m:(be=x[t])==null?void 0:be[e%x[t].length],near:!1,e:null,s:0,v:0,top:(t===`cyclist`?4.2:t===`rider`?7.5:t===`tuktuk`?6.5:8.5)*(.8+o()*.35),x:0,z:0,a:0,L:lb[t===`rider`||t===`cyclist`?`scooter`:t].l})}}function xe(e,t,n,r){for(let i=0;i<30;i++){let i=he[Math.random()*he.length|0],a=Math.hypot(i.a[0]-t,i.a[1]-n);if(!i.l||a>=380||a<(r?40:170))continue;e.e=i,e.s=0;let o=_6(e);if(!_e.some(t=>t!==e&&t.e&&Math.hypot(t.x-o.x,t.z-o.z)<14)){Object.assign(e,o,{wait:0,v:e.top*.7});return}}e.e=null}let Se=(e,t,n,r,i=[])=>{ue(e,t,n),k(t,n);for(let e in C)C[e].begin();for(let e of E)E2(e.x-t,e.z-n,Math.hypot(e.x-t,e.z-n),r)||C[e.m].add(e.M,e.c);for(let e of _e){let r=Math.hypot(e.x-t,e.z-n);(!e.e||r>420||e.wait>36&&r>60)&&xe(e,t,n,!Se.on)}b6(_e,i,t,n,e);for(let i of _e){if(i.near=!1,!i.e){z[i.k].setMatrixAt(i.i,T);continue}let a=i.e,o=i.s;for(i.v=i.nextSpeed,i.s+=i.v*e;i.e&&i.s>i.e.l;){i.s-=i.e.l;let e=(de.get(fe(i.e.b))||[]).filter(e=>fe(e.b)!==fe(i.e.a));if(!e.length){i.e=null;break}let t=[i.e.b[0]-i.e.a[0],i.e.b[1]-i.e.a[1]],n=e.map(e=>{let n=((e.b[0]-e.a[0])*t[0]+(e.b[1]-e.a[1])*t[1])/(e.l*i.e.l||1);return Math.max(.02,n+.4)*e.r.k**2}),r=Math.random()*n.reduce((e,t)=>e+t,0),a=0;for(;a<e.length-1&&(r-=n[a])>0;)a++;i.e=e[a]}if(!i.e){z[i.k].setMatrixAt(i.i,T);continue}if(i.v>0){let t=_6(i),n=i.v*e,r=1-Math.exp(-Math.min(5*e,n)),s=t.a-i.a,c={L:i.L,W:i.W,x:i.x+(t.x-i.x)*r+t.dx*n*(1-r),z:i.z+(t.z-i.z)*r+t.dz*n*(1-r),a:i.a+Math.atan2(Math.sin(s),Math.cos(s))*r};_e.some(e=>e!==i&&e.e&&v6(c,e))?(i.e=a,i.s=o,i.v=0):Object.assign(i,c)}l.compose(f.set(i.x,0,i.z),u.setFromAxisAngle(d,i.a),p);let s=Math.hypot(i.x-t,i.z-n),c=s>260||E2(i.x-t,i.z-n,s,r);i.near=!c&&!!i.m&&s<S[i.k]&&C[i.m].add(l,i.c),z[i.k].setMatrixAt(i.i,i.near||c?T:l)}for(let e in C)C[e].end();Se.on=!0;for(let e of ge)z[e].instanceMatrix.needsUpdate=!0};return{show:se,tick:Se,bump:(e,t=0)=>{for(let n of _e)if(n.e){let r=Math.sin(n.a),i=Math.cos(n.a),a=n.L/2-.4,o=e.x-n.x,s=e.z-n.z,c=Math.max(-a,Math.min(a,o*r+s*i)),l=o-r*c,u=s-i*c,d=Math.hypot(l,u),f=n.k===`rider`||n.k===`cyclist`?.75+t:1.35+t;if(d<f&&d>.001)return e.x+=l/d*(f-d),e.z+=u/d*(f-d),n}return null},parked:A,parkedVehicles:w,collectParked:function(e){e.occupied=!0,n.removeWall(e.wall),e.im.setMatrixAt(e.i,T),e.im.instanceMatrix.needsUpdate=!0,D=1/0},returnParked:function(e,t){let{x:r,z:i,a}=t;Object.assign(e,{x:r,z:i,a,occupied:!1}),e.M.makeRotationY(a).setPosition(r,0,i),e.im.setMatrixAt(e.i,e.M),e.im.instanceMatrix.needsUpdate=!0,e.im.computeBoundingSphere();let o=lb[e.kind].l/2-.35,s=Math.sin(a)*o,c=Math.cos(a)*o;e.wall=n.wall([r-s,i-c],[r+s,i+c]),e.wall.tag=`parked`,D=1/0},cars:_e,fine:C,lampsAt:_,poles:h,heads:ce}}var mb=e=>new _f(e),hb=(e,t,n)=>new q(e,t,n),gb=(e,t,n,r)=>{let i=new tc(new of(new El(e),24,t,10),n);return i.castShadow=i.receiveShadow=!0,r.add(i),i},_b=(e,t,n,r,i)=>{let a=new tc(new fl(n,e.distanceTo(t),6,12),r);return a.position.copy(e).add(t).multiplyScalar(.5),a.quaternion.setFromUnitVectors(hb(0,1,0),t.clone().sub(e).normalize()),a.castShadow=a.receiveShadow=!0,i.add(a),a};function vb(e){let t=new yi,n=new yi;n.position.set(0,1,.52),t.add(n),e.add(t);let r=mb({color:`#a9adaf`,roughness:.3,metalness:1}),i=mb({color:`#1f6f63`,roughness:.3,metalness:.2}),a=mb({color:`#1a1a1a`,roughness:.85}),o=mb({color:`#124e4c`,roughness:.82}),s=mb({color:`#d8a640`,roughness:.25,metalness:.85}),c=mb({color:`#39475a`,roughness:.98});gb([hb(.33,.1,-.13),hb(.25,.12,-.03),hb(.12,.07,.03),hb(0,.05,.04),hb(-.12,.07,.03),hb(-.25,.12,-.03),hb(-.33,.1,-.13)],.0125,r,n),_b(hb(0,-.4,.1),hb(0,.05,.04),.018,r,n);let l=document.createElement(`canvas`);l.width=256,l.height=128;let u=l.getContext(`2d`);u.fillStyle=`#6b4824`,u.fillRect(0,0,256,128);for(let e=0;e<16;e++)for(let t=0;t<32;t++){let n=(t+e)%2,r=u.createLinearGradient(t*8,0,t*8+8,0);r.addColorStop(0,n?`#86643a`:`#6d4d2a`),r.addColorStop(.5,n?`#a08762`:`#806642`),r.addColorStop(1,n?`#86643a`:`#6d4d2a`),u.fillStyle=r,u.fillRect(t*8,e*8+1,8,6)}let d=new sl(l);d.colorSpace=gt,d.anisotropy=8;let f=mb({map:d,bumpMap:d,bumpScale:.006,roughness:.9,side:2}),p=new tc(new ml(.2,.15,.23,28,1,!0).scale(1,1,.72),f);p.position.set(0,-.08,.27),n.add(p);let m=new tc(new af(.2,.011,8,36).rotateX(Math.PI/2).scale(1,1,.72),mb({color:`#80633d`,roughness:.8}));m.position.set(0,.035,.27),n.add(m);let h=new tc(new pl(.15,24).rotateX(-Math.PI/2).scale(1,1,.72),f);h.position.set(0,-.19,.27),n.add(h),p.castShadow=!0;let g=[],_=(e,t,n,r,i,a,o,s)=>g.push([new rf(1,12,8).scale(r,i,a).rotateY(o).translate(e,t,n),s]);for(let[e,t,n]of[[-.108,.26,`#ff8b0c`],[-.028,.315,`#ffb623`],[-.014,.205,`#f67c0a`]])_(e,.014,t,.055,.052,.055,0,n),_(e+.013,.066,t,.024,.005,.011,.52,`#52762a`);for(let e=0;e<11;e++){let t=e*2.4;_(.076+.07*Math.cos(t),.034+e*.003,.274+.063*Math.sin(t),.068,.01,.022,-t,e%2?`#387035`:`#719339`)}for(let[e,t,n]of[[.116,.088,.32],[.045,.082,.277],[.104,.078,.213],[.004,.086,.346]]){for(let r=0;r<5;r++){let i=r*Math.PI*.4+e*17;_(e+.023*Math.cos(i),t+r*9e-4,n+.023*Math.sin(i),.025,.007,.015,-i+.35,`#fffaf1`)}_(e,t+.007,n,.013,.008,.013,0,`#ffc014`)}let v=new tc(S2(g),mb({vertexColors:!0,roughness:.7}));v.castShadow=v.receiveShadow=!0,n.add(v);let y=new tc(new rf(.028,18,10,0,6.3,0,1.6),s);y.position.set(.17,.125,0),n.add(y);let b=new yi;b.position.set(0,-.67,.24),n.add(b);let x=new tc(new af(.31,.022,10,44).rotateY(Math.PI/2),a);b.add(x),x.castShadow=!0;for(let e=0;e<12;e++){let t=new tc(new ml(.0015,.0015,.6,4),r);t.rotation.x=e*Math.PI/12,b.add(t)}let S=new tc(new af(.35,.03,6,24,2.2).rotateY(Math.PI/2).rotateX(-.35),i);S.position.copy(b.position),n.add(S);for(let e of[1,-1]){_b(hb(e*.25,.118,-.03),hb(e*.335,.098,-.135),.018,a,n),_b(hb(e*.22,.1,.035),hb(e*.33,.085,-.075),.0055,r,n),gb([hb(e*.2,.11,.03),hb(e*.13,.13,.12),hb(e*.03,0,.13),hb(0,-.2,.1)],.004,a,n);let t=new yi;t.position.set(e*.3,.115,-.09),t.rotation.y=e*.65,n.add(t);let i=new tc(new rf(.043,18,14).scale(1.02,.52,.95),o);i.position.set(0,.012,-.018),t.add(i),i.castShadow=!0;for(let e=0;e<4;e++){let n=(e-1.5)*.0205,r=.0098-Math.abs(e-1.3)*6e-4;_b(hb(n,.022,.008),hb(n,.02,.034),r,o,t),_b(hb(n,.018,.036),hb(n,-.008,.043),r*.96,o,t),_b(hb(n,-.01,.042),hb(n,-.022,.02),r*.92,o,t)}_b(hb(-e*.036,.006,-.02),hb(-e*.05,-.01,.012),.011,o,t),_b(hb(0,.012,-.045),hb(e*.02,-.045,-.2),.027,o,t),_b(hb(e*.02,-.045,-.2),hb(e*.06,-.13,-.42),.038,o,t),_b(hb(e*.035,-.08,-.29),hb(e*.075,-.17,-.52),.056,c,t)}let C=[[hb(0,.86,.5),hb(0,.42,-.1)],[hb(0,.72,.54),hb(0,.34,-.08)],[hb(0,.34,-.08),hb(0,.85,-.22)],[hb(0,.34,-.08),hb(0,.34,-.62)]];for(let[e,n]of C)_b(e,n,.017,i,t);let w=new tc(new af(.31,.022,10,40).rotateY(Math.PI/2),a);return w.position.set(0,.33,-.62),w.castShadow=!0,t.add(w),{root:t,front:n,wh:b}}var yb=.61,bb=e=>(e.umbrella?.695:.335)*(e.size||1),xb=e=>{var t;return((t=e.journey)==null?void 0:t.stage)===`cross`},Sb=e=>{var t;return((t=e.journey)==null?void 0:t.stage)===`wait`};function Cb(e,t,n){if(!e.go||e.journey||e.shelter||e.returnTo)return;let r=e.dirX,i=e.dirZ,a=0,o=1;for(let n of t){if(n===e||!n.e)continue;let t=n.x-e.x,s=n.z-e.z;if(Math.abs(t)>4||Math.abs(s)>4)continue;let c=t*r+s*i,l=s*r-t*i,u=e.radius+n.radius+.1;if(c<-.25||c>u+2||Math.abs(l)>=u)continue;let d=n.go>0&&r*n.dirX+i*n.dirZ>.55;if(d&&c>0)o=Math.min(o,Math.max(0,(c-u)/.9)+n.v/Math.max(.1,e.go));else if(!d){let e=l>.25?-1:1,t=Math.min(1,(u+2-c)/1.6);a+=e*t*Math.min(1,(u-Math.abs(l))*2),c>0&&c<u+.45&&(o=Math.min(o,.5))}}e.go*=o;let s=Math.max(-1,Math.min(1,a))*n*1.15;e.x-=i*s,e.z+=r*s}function wb(e,t){if(e.journey){let t=e.e.crossing,n=e.x-(t.a[0]+t.b[0])/2,r=e.z-(t.a[1]+t.b[1])/2;if(xb(e)){let i=n*t.dx+r*t.dz,a=Math.max(-1.28,Math.min(1.28,i))-i;e.x+=a*t.dx,e.z+=a*t.dz}else{let i=Math.max(0,t.w/2+.46-e.side*(n*t.dz-r*t.dx));e.x+=i*e.side*t.dz,e.z-=i*e.side*t.dx}}else if(e.e.r.k&&!e.shelter&&!e.returnTo){let t=e.e,n=e.side*((e.z-t.a[1])*t.dx-(e.x-t.a[0])*t.dz),r=Math.max(0,t.r.w/2+.4-n);e.x-=r*e.side*t.dz,e.z+=r*e.side*t.dx}t.push(e,.36)}function Tb(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r];if(i.e){i.mobility=i.sheltered?.03:Sb(i)?.09:xb(i)?.55:1,wb(i,t);for(let t=0;t<r;t++){let r=e[t];r.e&&Math.abs(i.x-r.x)<2.8&&Math.abs(i.z-r.z)<2.8&&n.push(i,r)}}}for(let e=0;e<12;e++){let e=!1;for(let r=0;r<n.length;r+=2){let i=n[r],a=n[r+1],o=i.x-a.x,s=i.z-a.z,c=i.radius+a.radius+.025;if(o*o+s*s>=c*c)continue;let l=Math.hypot(o,s);l<1e-6?(o=i.e.dx,s=i.e.dz):(o/=l,s/=l);let u=(c-l+.001)/(i.mobility+a.mobility);i.x+=o*u*i.mobility,i.z+=s*u*i.mobility,a.x-=o*u*a.mobility,a.z-=s*u*a.mobility,wb(i,t),wb(a,t),e=!0}if(!e)break}}function Eb(e,t,n,r,i){let a=[];for(let e of t.roads)if(!(e.k<4||e.u||e.shut))for(let s=1;s<e.p.length;s++){let[c,l]=e.p[s-1],u=e.p[s][0]-c,d=e.p[s][1]-l,f=Math.hypot(u,d);if(!(f<32))for(let s=18;s<f-12;s+=65)for(let p of[1,-1]){let m=p*u/f,h=p*d/f,g=c+u*s/f-h*(e.w/2+3.45),_=l+d*s/f+m*(e.w/2+3.45),v=(e,t)=>({x:g+m*e-h*t,z:_+h*e+m*t});if(a.some(([e,t])=>Math.hypot(e-g,t-_)<65))continue;let y=!0;for(let e of[-2,0,2])for(let t of[-1,0,1]){var o;let a=v(e,t);(i(a.x,a.z,.75)||((o=r(a.x,a.z,e=>e.k>=2))==null?void 0:o.d)<1.4||n.push(a,.83))&&(y=!1)}if(!y)continue;a.push([g,_,new J().makeRotationY(Math.atan2(-h,m)).setPosition(g,0,_)]);let b=v(-2,.88),x=v(2,.88);n.wall([b.x,b.z],[x.x,x.z]);for(let e of[-1.35,0,1.35])t.shelters.push(v(e,-.1))}}let s=(e,t,n,r,i,a)=>new dl(e,t,n).translate(r,i,a),c=new pc(S2([[s(4.7,.17,2.6,0,2.65,0),`#166254`],[s(4.65,.09,.09,0,2.55,-1.25),`#eab957`],[s(4.1,.3,.08,0,2.35,.88),`#165248`],[s(4,.45,.08,0,.5,.88),`#245a50`],...[-2,0,2].map(e=>[s(.11,2.6,.11,e,1.3,.88),`#334e4e`]),...[1,1.23,1.46].map(e=>[s(4,.095,.07,0,e,.88),`#98714a`])]),new _f({vertexColors:!0}),a.length);return c.castShadow=c.receiveShadow=!0,e.add(c),T2(c,a,280)}var e8=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),t8=e=>e.r.k?e.r.w/2+1.25:0;function n8(e,t,n){return{x:e.a[0]+e.dx*n-e.dz*t*t8(e),z:e.a[1]+e.dz*n+e.dx*t*t8(e)}}function r8(e){let t=[],n=new Map,r=e.junctions.cuts;for(let i of e.roads)if(!(i.u||i.k===1))for(let e=1;e<i.p.length;e++){let a=i.p[e-1],o=i.p[e],s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=r.get(S4(o,a)),l=r.get(S4(a,o));if(c!=null&&c.skip||l!=null&&l.skip||s<((c==null?void 0:c.trim)||0)+((l==null?void 0:l.trim)||0)+.1)continue;function u(e,r,a,o){let c={a:e,b:r,r:i,l:s,dx:(r[0]-e[0])/s,dz:(r[1]-e[1])/s,start:(a==null?void 0:a.trim)||0,end:s-((o==null?void 0:o.trim)||0),crossing:o==null?void 0:o.crossing};return t.push(c),n.has(String(e))||n.set(String(e),[]),n.get(String(e)).push(c),c}let d=u(a,o,c,l),f=u(o,a,l,c);d.reverse=f,f.reverse=d}return{edges:t,from:n}}function i8(e,t){if(e.controller&&e.controller.remaining<9)return!1;let n=(e.a[0]+e.b[0])/2,r=(e.a[1]+e.b[1])/2;for(let i of t){if(!i.e)continue;let t=i.x-n,a=i.z-r;if(Math.abs(t*e.dz-a*e.dx)>e.w/2+1)continue;let o=t*e.dx+a*e.dz;if(Math.abs(o)<i.L/2+1.5||o*(Math.sin(i.a)*e.dx+Math.cos(i.a)*e.dz)<0&&Math.abs(o)<i.L/2+1.5+i.v*2.5)return!1}return!0}function a8(e){var t;let n=(t=e.journey)==null?void 0:t.queue;if(!n)return;let r=n.indexOf(e);r>=0&&n.splice(r,1),e.journey.queue=null}function o8(e,t,n,r){let i=t*(e.w/2+r);return{x:(e.a[0]+e.b[0])/2+n*e.dx+e.dz*i,z:(e.a[1]+e.b[1])/2+n*e.dz-e.dx*i}}function s8(e){a8(e),e.shelter&&(e.shelter.owner=null),e.shelter=null,e.sheltered=!1,e.umbrella=!1,e.returnTo=null,e.departure=null,e.journey=null,e.rainTime=0,e.running=!1,e.retry=0}function c8(e,t,n,r,i){let{edges:a,from:o}=r8(e),s=new Map,c=(e,t)=>Math.floor(e/24)+`,`+Math.floor(t/24);for(let t of e.shelters){if(i(t.x,t.z,.39)||r.push({...t},.38))continue;let e=c(t.x,t.z);s.has(e)||s.set(e,[]),s.get(e).push(t)}function l(e,t){let a=Math.ceil(e8(e,t)/.75);for(let o=1;o<=a;o++){let s=e.x+(t.x-e.x)*o/a,c=e.z+(t.z-e.z)*o/a,l=n(s,c,e=>e.k>=2);if(l&&l.d<.18||i(s,c,.32)||r.push({x:s,z:c},.33))return!1}return!0}function u(e){let t=[];for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let i of s.get(c(e.x+n*24,e.z+r*24))||[])!i.owner&&e8(e,i)<22&&t.push(i);let n=t.sort((t,n)=>e8(e,t)-e8(e,n)).find(t=>l(e,t));n&&(n.owner=e,e.shelter=n,e.returnTo={x:e.x,z:e.z})}function d(e,t,n){if(e.running=!1,!n){if(e.rainTime&&(e.shelter&&(e.shelter.owner=null,e.shelter=null),e.sheltered=e.umbrella=!1,e.rainTime=e.retry=0),e.returnTo){if(e8(e,e.returnTo)>.2&&e.stuck<2)return{...e.returnTo,speed:e.top};e.returnTo=null}}else if(e.returnTo&&!e.shelter&&(e.returnTo=null),e.rainTime+=t,!(e.rainTime<e.delay)){if(e.seeksCover&&!e.journey&&!e.shelter&&e.rainTime<9&&(e.retry-=t)<=0&&(e.retry=2,u(e)),e.shelter){if(e8(e,e.shelter)<.24&&(e.sheltered=!0),e.sheltered){let n=Math.atan2(e.returnTo.x-e.x,e.returnTo.z-e.z)-e.a;return e.a+=Math.atan2(Math.sin(n),Math.cos(n))*Math.min(1,t*4),{...e.shelter,speed:0}}if(e.stuck>1.5)e.shelter.owner=null,e.shelter=null,e.rainTime=10;else return e.running=!0,e.umbrella=!1,{...e.shelter,speed:e.top*2.35}}e.running=e.seeksCover&&e.rainTime<4,e.umbrella=!e.running}}return{edges:a,target:function(e,n,i){let a=d(e,n,i);if(a)return a;let s=e.e,c=e.top*(e.running?2.1:e.umbrella?1.1:1);if(e.journey){let n=e.journey,i=s.crossing,a=i.controller;if(n.queue){let o=n.queue.indexOf(e);if(o!==n.rank){n.rank=o,n.start=o8(i,e.side,o?.82+o*1.62:e.lane,2.03);for(let t of[2.03,2.5,1.56,1.1]){let a=o8(i,e.side,o?.82+o*1.62:e.lane,t);if(!r.push({...a},.4)){n.start=a;break}}n.stage=`approach`}if(e8(e,n.start)>(n.stage===`wait`?.38:.22))return n.stage=`approach`,{...n.start,speed:c};if(n.stage=`wait`,e.a=Math.atan2(n.finish.x-e.x,n.finish.z-e.z),o>0||!i8(i,t.cars))return!o&&a&&!a.remaining&&(a.requested=!0),{...n.start,speed:0};a8(e),n.stage=`cross`}return a&&(a.occupied=!0),e8(e,n.finish)>.26?{...n.finish,speed:Math.max(1.95,c)}:(e.journey=null,e.e=s.reverse,e.s=e.e.start,e.departure=i,{...n.finish,speed:c})}if(!i&&e.rest>0)return e.rest-=n,{x:e.x,z:e.z,speed:0};!i&&e.k!==`monk`&&Math.random()<n*.012&&(e.rest=2+Math.random()*7);let l=n8(s,e.side,e.s);if(e.departure){let t=e.departure,n=e.side>0?t.rightQueue:t.leftQueue;!(n!=null&&n.length)||e.s-s.start>2.6+1.62*n.length?e.departure=null:(l.x+=e.side*s.dz*.78,l.z-=e.side*s.dx*.78)}if((l.x-e.x)*s.dx+(l.z-e.z)*s.dz<.65&&(e.s=Math.min(s.end,e.s+n*(c+.55))),s.crossing){let t=s.crossing,n=e.side>0?t.leftQueue??(t.leftQueue=[]):t.rightQueue??(t.rightQueue=[]);s.end-e.s<2.3+n.length*1.62&&function(e,t,n){let r=e.side*.82;e.lane=r,n.push(e),e.journey={stage:`approach`,queue:n,start:o8(t,e.side,r,2.03),finish:o8(t,-e.side,r,.54)}}(e,t,n)}else if(e.s>=s.end&&e8(e,l)<.5){e.departure=null;let t=(o.get(String(s.b))||[]).filter(t=>t!==s.reverse&&!t.start&&t.dx*s.dx+t.dz*s.dz>.35&&e8(e,n8(t,e.side,0))<3.2);e.e=t[Math.floor(Math.random()*t.length)]||s.reverse,e.e===s.reverse&&(e.side*=-1),e.s=e.e.start}return{...l,speed:c}}}}function l8(e,t){let n=[],r=[];for(let e=0;e<8;e++){let t=new rf(yb,5,6,e*Math.PI/4,Math.PI/4,0,1.39),i=t.attributes.position;for(let e=0;e<i.count;e++){let t=Math.sin(e%6*Math.PI/5)*.052;i.setY(e,i.getY(e)*.52+1.77+t*(1-i.getY(e)/yb))}t.computeVertexNormals(),n.push([t,e%2?`#ffffff`:`#dadada`]);let a=[];for(let e=0;e<=6;e++)a.push(new q().fromBufferAttribute(i,e*6));r.push([new of(new El(a),6,.004,4),`#49444a`])}r.push([new ml(.011,.011,1.18,7).translate(0,1.52,0),`#b5b8ba`],[new ml(.023,.023,.19,8).translate(0,.99,0),`#342e29`],[new rf(.025,8,6).translate(0,2.09,0),`#35312a`]);let i=[n,r].map(n=>{let r=new pc(S2(n),new _f({vertexColors:!0,roughness:.57,side:2}),t.length);return r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.count=0,e.add(r),r}),a=[`#fa5345`,`#24bba3`,`#fbbb34`,`#4287db`,`#f778a5`,`#8f71c8`,`#eff1d6`,`#26374e`].map(e=>new Y(e));i[0].setColorAt(0,a[0]);let o=new vi;return(e,n)=>{let r=0;for(let s of t){if(!s.e||!s.umbrella||s.sheltered||Math.hypot(e-s.x,n-s.z)>95)continue;let t=Math.sin(2*s.ph)*.014*s.amp;o.position.set(s.x+s.size*(.22*Math.cos(s.a)+.23*Math.sin(s.a)),t,s.z+s.size*(-.22*Math.sin(s.a)+.23*Math.cos(s.a))),o.rotation.set(-.3,s.a,.29+.013*e4.value.y*Math.sin(s.ph),`YXZ`),o.scale.setScalar(s.size),o.translateY(-1.1*s.size),o.position.y+=1.1*s.size,o.updateMatrix();for(let e of i)e.setMatrixAt(r,o.matrix);i[0].setColorAt(r++,a[s.id%a.length])}for(let e of i)e.count=r,e.instanceMatrix.needsUpdate=!0;i[0].instanceColor.needsUpdate=!0}}var u8=(e,t,n)=>new q(e,t,n),d8=u8(0,1,0),f8=(e,t=1,n=1,r=8)=>new tf(e.map(e=>new K(...e)),r).scale(t,1,n),p8=(e,t,n,r)=>{let i=new ml(r,n,e.distanceTo(t),5,1).toNonIndexed(),a=new xn().setFromUnitVectors(d8,t.clone().sub(e).normalize());return i.applyQuaternion(a).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),i},m8=(e,t,n,r,i=1,a=1,o=1,s=6,c=4)=>new rf(e,s,c).scale(i,a,o).translate(t,n,r);function h8(e){let t=[],n=[],r=[],i=[];for(let[a,o,s,c=0]of e){let e=a.index?a.toNonIndexed():a,l=e.attributes.position.count;t.push(...e.attributes.position.array),n.push(...e.attributes.normal.array);for(let e=0;e<l;e++)r.push(o),i.push(s,c)}let a=new To;return a.setAttribute(`position`,new X(t,3)),a.setAttribute(`normal`,new X(n,3)),a.setAttribute(`aS`,new X(r,1)),a.setAttribute(`aL`,new X(i,2)),a}var g8=e=>[[m8(.1,0,1.585,.005,.84,1.16,.98,9,7),0,0],[p8(u8(0,1.4,-.015),u8(0,1.53,0),.052,.045),0,0],...e===`monk`?[]:[[new rf(.1045,9,6,0,6.3,0,1.75).scale(.88,1.12,1.02).rotateX(-.42).translate(0,1.6,-.008),3,0]],...e===`woman`?[[m8(.05,0,1.6,-.125),3,0],[f8([[.001,1.36],[.05,1.38],[.085,1.5],[.09,1.6]],.95,.55).translate(0,0,-.055),3,0]]:[]],_8=(e,t)=>[-1,1].flatMap(n=>[[m8(.058,n*.185,1.365,0),e,3,n],[p8(u8(n*.187,1.37,0),u8(n*.215,1.13,-.01),.054,.046),e,3,n],[p8(u8(n*.213,1.15,-.012),u8(n*.222,1.08,0),.037,.037),t?e:0,3,n],[p8(u8(n*.222,1.1,-.005),u8(n*.212,.87,.075),.036,.026),t?e:0,3,n],[m8(.038,n*.21,.825,.09,.65,1.25,.9),0,3,n]]),v8=(e,t)=>[-1,1].flatMap(n=>[[p8(u8(n*.085,.9,0),u8(n*.09,.48,.005),.088*t,.062*t),e,1,n],[m8(.062*t,n*.09,.48,.005),e,2,n],[p8(u8(n*.09,.48,.005),u8(n*.09,.08,-.015),.06*t,.044*t),e,2,n],[m8(.052,n*.092,.042,.045,.85,.72,2.1),4,2,n]]),y8=[f8([[.001,.84],[.13,.86],[.142,.95],[.128,1.08],[.15,1.24],[.158,1.34],[.12,1.41],[.05,1.445],[.001,1.45]],1.15,.74),1,0],b8=[f8([[.001,.8],[.1,.82],[.146,.9],[.138,.98],[.001,1]],1.12,.8),2,0],x8={man:()=>h8([...g8(`man`),y8,b8,..._8(1),...v8(2,1)]),woman:()=>h8([...g8(`woman`),[y8[0].clone().scale(.93,1,.98),1,0],[f8([[.001,.21],[.15,.2],[.155,.3],[.15,.6],[.152,.88],[.118,1],[.001,1]],1.1,.85),2,4],..._8(1),...[-1,1].flatMap(e=>[[p8(u8(e*.07,.4,0),u8(e*.07,.07,-.01),.045,.033),0,5,e],[m8(.046,e*.072,.038,.04,.8,.65,2.1),4,5,e]])]),monk:()=>h8([...g8(`monk`),[y8[0].clone().scale(1.05,1,1.12),1,0],[f8([[.001,.25],[.19,.24],[.185,.5],[.18,.9],[.155,1.08],[.001,1.1]],1.08,.9),1,4],[f8([[.17,1.05],[.19,1.2],[.185,1.36],[.1,1.44]],1.08,.82).rotateZ(-.07),2,0],..._8(0).map((e,t)=>t<5?e:[e[0].clone(),+(t<9),3,e[3]]),[m8(.13,-.2,.98,.15,1,.8,1),5,0],...[-1,1].flatMap(e=>[[p8(u8(e*.08,.4,0),u8(e*.08,.07,-.01),.045,.034),0,5,e],[m8(.046,e*.08,.035,.04,.85,.6,2.1),4,5,e]])])},S8=`attribute float aS; attribute vec2 aL; attribute vec4 iA; attribute vec3 iShirt, iPants, iSkin; varying vec3 vC; varying vec2 vF;
vec2 rt(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
void bodyMove(inout vec3 p, inout vec3 n){ float ph = iA.x + aL.y * 1.5708, am = iA.y, sit = iA.z == 1. ? 1. : 0., cyc = iA.z == 2. ? 1. : 0., s = sin(ph), k = aL.x; if (k == 5.) { k = 2.; am *= .42; } // shorter steps under a skirt or robe
  if (k == 2.) { float a = max(0., cos(ph)) * 1.0 * am + .05; a = mix(a, 1.45, sit); a = mix(a, 1.35 - .5 * s, cyc); p.yz = rt(p.yz - vec2(.48, 0.), a) + vec2(.48, 0.); n.yz = rt(n.yz, a); }
  if (k == 1. || k == 2.) { float a = -s * .46 * am; a = mix(a, -1.45, sit); a = mix(a, -1.08 - .42 * s, cyc); p.yz = rt(p.yz - vec2(.88, 0.), a) + vec2(.88, 0.); n.yz = rt(n.yz, a); }
  if (k == 4.) { float h = clamp((1. - p.y) / .8, 0., 1.); p.z += sign(p.z) * abs(sin(iA.x)) * .07 * h * am; if (sit > .5) { float d = max(0., .9 - p.y); p.z += min(d, .42) * 1.0; p.y += min(d, .42) * .98; p.z *= 1.; } }
  if (k == 3. && iA.z == 5. && aL.y>0.) {
    float bend=1.-smoothstep(1.04,1.15,p.y);
    p.yz=rt(p.yz-vec2(1.1,0.),-1.68*bend)+vec2(1.1,0.);
  } else if (k == 3.) { float a = s * .42 * am + .04 * sin(iA.x * .4); a = mix(a, -.75, sit); a = mix(a, -1.0, cyc); if (iA.w > 0. && aL.y < 0.) { a = mix(a, -2.75, iA.w); p.x += (p.y - 1.37) * .35 * iA.w * sin(iA.x * 1.0 + iA.w * 9.) ; } p.yz = rt(p.yz - vec2(1.37, 0.), a) + vec2(1.37, 0.); n.yz = rt(n.yz, a); }
  if (cyc > .5 && k != 1. && k != 2.) { p.yz = rt(p.yz - vec2(.9, 0.), .28) + vec2(.9, 0.); n.yz = rt(n.yz, .28); }
  p.y += abs(cos(iA.x)) * .028 * am - sit * .43 + cyc * .1; }`,C8=(e,t)=>(e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+S8),t?e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + (aL.x == 2. || aL.x == 5. ? normal * .035 : vec3(0.)), dn = vec3(0.); /* thicker ankles, so the shadow map catches them */ bodyMove(transformed, dn);`):(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = normal, bp = position; bodyMove(bp, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = bp; vF = vec2(aS, position.y);
    vC = aS < .5 ? iSkin : aS < 1.5 ? iShirt : aS < 2.5 ? iPants : aS < 3.5 ? vec3(.013, .01, .009) : aS < 4.5 ? vec3(.06, .045, .035) : aS < 5.2 ? vec3(.012) : iSkin * vec3(.72, .42, .4);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vC; varying vec2 vF;`).replace(`#include <color_fragment>`,`diffuseColor.rgb *= vC;
    #ifdef SKIRT
    if (vF.x > 1.5 && vF.x < 2.5) { float b = smoothstep(.2, .205, vF.y) * smoothstep(.36, .355, vF.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .25, .06) * (.6 + .6 * step(.5, fract(vF.y * 38.))), b * .85); }
    #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vF.x < .5 ? .55 : vF.x > 2.5 && vF.x < 3.5 ? .45 : .92;`))},e),w8=e=>{let t=new Y(e);return[t.r,t.g,t.b]},T8=[`#b98a66`,`#a87a57`,`#c59a78`,`#94694a`,`#b07f5c`].map(w8);[`#d9d7d0`,`#34465c`,`#7f8f98`,`#7a2f2a`,`#2f4a3a`,`#c9b48a`,`#2a2b2e`,`#a35d3a`,`#5f7fa0`,`#e3dfd2`,`#8a6a86`].map(w8),[`#26303f`,`#3b3a38`,`#4d4636`,`#1d1e21`,`#6a6354`,`#39475a`].map(w8);var E8=[`#3a1f3f`,`#5a1f24`,`#1f2f4a`,`#24402f`,`#4a2f1c`,`#201d22`].map(w8),ex=[w8(`#c4641c`),w8(`#a94a14`)];function tx(e,t,n,r,i,a,o){let s=Math.random,c=h2(505),l=e=>e[s()*e.length|0],u={};for(let t in x8){let n=x8[t](),r=C8(new _f({roughness:.9,envMapIntensity:.8}));t===`woman`&&(r.defines={...r.defines,SKIRT:1});let i=new pc(n,r,190);i.customDepthMaterial=C8(new yf({depthPacking:ht}),!0);for(let[e,t]of[[`iA`,4],[`iShirt`,3],[`iPants`,3],[`iSkin`,3]])n.setAttribute(e,new ac(new Float32Array(190*t),t).setUsage(St));i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i.count=0,e.add(i),u[t]=i}let d={};for(let t in o.people)d[t]=e2(e,o,t,t===`monk`?10:12);let f=Ty(e,o,`bicycle`,10),p=Ty(e,o,`cart`,6),m=o.clips,h={Female_Adult_03:[`#7a2f8f`,`#1c1c1a`],Female_Adult_05:[`#d9a49c`,`#2f4a5f`],Female_Adult_12:[`#1c1e1c`,`#22303c`],sinh2:[`#cfd2cb`],sinh5:[`#d9a49c`],Male_Adult_01:[`#c2b8ac`,`#a8946a`],Male_Adult_08:[`#8fb0d6`,`#232a38`],Male_Adult_09:[`#1c1e2a`,`#6f8296`],Male_Adult_10:[`#7a1f1e`,`#26272a`]},g=[[1,1,1],[1,1,1],[.72,.82,1.02],[1,.84,.68],[.6,.6,.66],[.76,.94,.74],[.92,.72,.72],[.86,.82,.95]],_=e=>{if(e.skin=l(T8),e.tint||(e.tint=l(g)),e.gar||(e.gar=l(E8)),e.k===`monk`)e.av=`monk`,e.shirt=ex[0],e.pants=ex[1];else{e.av||(e.av=l(e.k===`woman`?[`sinh2`,`sinh5`,`sinh2`,`sinh5`,`Female_Adult_03`,`Female_Adult_05`,`Female_Adult_12`]:[`Male_Adult_01`,`Male_Adult_08`,`Male_Adult_09`,`Male_Adult_10`]));let t=h[e.av];e.shirt=w8(t[0]).map((t,n)=>t*e.tint[n]),e.pants=t[1]?w8(t[1]).map((t,n)=>t*e.tint[n]):e.gar}return e.size=e.k===`woman`?.9+s()*.07:.96+s()*.09,e},v=(()=>{let t=[],n=e=>[new af(.32,.02,6,26).rotateY(Math.PI/2).translate(0,.34,e),`#151515`],r=(e,n,r,i)=>t.push([p8(e,n,r,r),i]);t.push(n(.55),n(-.52));for(let e of[.55,-.52])for(let n=0;n<6;n++)t.push([new ml(.002,.002,.63,3).rotateX(n*.524).translate(0,.34,e),`#999`]);r(u8(0,.78,.36),u8(0,.34,.55),.014,`#fff`),r(u8(0,.74,.37),u8(0,.32,-.06),.018,`#fff`),r(u8(0,.32,-.06),u8(0,.86,-.2),.017,`#fff`),r(u8(0,.32,-.06),u8(0,.34,-.52),.012,`#fff`),r(u8(0,.7,-.17),u8(0,.34,-.52),.01,`#fff`),r(u8(0,.74,.37),u8(0,1.02,.31),.014,`#aaa`),r(u8(-.27,1.04,.22),u8(.27,1.04,.22),.013,`#aaa`),t.push([m8(.1,0,.9,-.22,1,.4,1.4),`#1a1a1a`],[new dl(.34,.2,.24).translate(0,.88,.58),`#6b5232`],[new dl(.13,.02,.4).translate(0,.72,-.5),`#777`]);let i=[],a=[],o=[];for(let[e,n]of t){let t=e.index?e.toNonIndexed():e,r=w8(n);i.push(...t.attributes.position.array),a.push(...t.attributes.normal.array);for(let e=0;e<t.attributes.position.count;e++)o.push(...r)}let s=new To;s.setAttribute(`position`,new X(i,3)),s.setAttribute(`normal`,new X(a,3)),s.setAttribute(`color`,new X(o,3));let c=new pc(s,new _f({vertexColors:!0,roughness:.45,metalness:.3}),40);c.castShadow=!0,c.frustumCulled=!1,c.count=0;let l=new Y;for(let e=0;e<40;e++)c.setColorAt(e,l.set([`#2c5f8a`,`#8a2c2c`,`#2f6b4a`,`#c9c9c4`,`#c08a2f`,`#5a3f6b`][e%6]));return e.add(c),c})(),y=a.cars.filter(e=>e.k===`cyclist`);y.forEach(e=>e.who=_({k:`man`,ph:s()*6}));let b=a.cars.filter(e=>e.k===`rider`||e.k===`tuktuk`);b.forEach(e=>{let t=e.k===`tuktuk`;do e.who=_({k:!t&&s()<.4?`woman`:`man`,ph:0,pose:t?4:3,amp:0,wave:0});while(e.who.av.startsWith(`sinh`))});let x=[],S=[];for(let e of t.roads){if(e.k<2||e.k>4||e.u)continue;let t=c()*200;for(let a=1;a<e.p.length;a++){let o=e.p[a-1],s=e.p[a],l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=(s[0]-o[0])/l,d=(s[1]-o[1])/l;for(;t<l;){let a=c()<.5?1:-1,s=a*(e.w/2+3.3),l=o[0]+u*t-d*s,f=o[1]+d*t+u*s;if(t+=130+c()*170,i(l,f,1.9)||Math.hypot(l,+f)>1500)continue;let p=r(l,f,e=>e.k>0);if(p&&p.d<2.2)continue;let m={x:l,z:f};if(n.push(m,1.4),Math.hypot(m.x-l,m.z-f)>.05)continue;Math.atan2(d*a,-u*a)+Math.PI/2+Math.PI*0;let h=Math.atan2(a*d,-a*u);x.push([l,f,h,c()]),n.post(l,f,1.15);let g=(e,t)=>[l+Math.cos(h)*e+Math.sin(h)*t,f-Math.sin(h)*e+Math.cos(h)*t],v=(e,t,n,r)=>{let i=g(e,t);S.push(_({k:c()<.6?`woman`:`man`,x:i[0],z:i[1],a:h+n,pose:r,ph:c()*6,amp:0,wave:0}))};v(-.35,-1.05,0,0);let y=c()*4|0;y>0&&v(1.62,-.55,0,1),y>1&&v(1.62,.75,Math.PI,1),y>2&&v(-.35,1.2,Math.PI,0)}t-=l}}for(let e of t.folk||[])S.push(_({...e,ph:c()*6,amp:0,wave:0}));let C=e=>{let t=[],n=[],r=[];for(let[i,a]of e){let e=i.index?i.toNonIndexed():i,o=w8(a);t.push(...e.attributes.position.array),n.push(...e.attributes.normal.array);for(let t=0;t<e.attributes.position.count;t++)r.push(...o)}let i=new To;return i.setAttribute(`position`,new X(t,3)),i.setAttribute(`normal`,new X(n,3)),i.setAttribute(`color`,new X(r,3)),i},w=(e,t,n,r,i,a)=>new dl(e,t,n).translate(r,i,a),T=(e,t)=>[[new ml(.14,.17,.43,12,1,!0).translate(e,.215,t),`#a32a22`],[new ml(.145,.145,.03,12).translate(e,.44,t),`#b5332a`]],E=C([[w(1.5,.5,.65,0,.62,0),`#8f9598`],[w(1.56,.04,.72,0,.89,0),`#c4c8c9`],[w(.8,.34,.04,-.25,1.1,.3),`#5a6a70`],[w(.8,.02,.4,-.25,1.28,.12),`#b8bcbd`],...[-.55,.55].map(e=>[new ml(.2,.2,.05,14).rotateZ(Math.PI/2).translate(e*1.45,.2,0),`#1a1a1a`]),[w(.05,.4,.05,.6,.2,.25),`#777`],[new ml(.17,.14,.22,16).translate(.45,1.02,0),`#9a9fa1`],...[0,1,2,3,4].map(e=>[m8(.05,-.55+e*.13,.95,.05+e%2*.09),[`#c9762a`,`#7f8f2f`,`#a8322a`,`#d0a53a`,`#6f8a35`][e]]),[new ml(.018,.018,2.3,6).translate(0,1.2,-.42),`#aaa`]]),D=C([[w(.8,.04,.8,1.62,.55,.1),`#2f5f8f`],[w(.06,.54,.06,1.62,.27,.1),`#33506b`],[new ml(.09,.06,.07,12).translate(1.5,.6,0),`#e6e2d6`],[new ml(.09,.06,.07,12).translate(1.75,.6,.25),`#e6e2d6`],...T(1.62,-.55),...T(1.62,.75),...T(2.2,.1)]),O=new hl(1.5,.5,8,1,!0).toNonIndexed();O.computeVertexNormals(),O.translate(.2,2.35,-.1);let k=new J,A=new xn,j=u8(),M=u8(),N=new Y,P=u8(1,1,1),F=new pc(E,new _f({vertexColors:!0,roughness:.55,metalness:.1}),x.length),I=new pc(D,F.material,x.length),ee=new pc(O,new _f({roughness:.9,side:2}),x.length);x.forEach((e,t)=>{k.compose(j.set(e[0],0,e[1]),A.setFromAxisAngle(d8,e[2]),P),F.setMatrixAt(t,k),I.setMatrixAt(t,k),e.M=k.clone(),e.F=k.clone().multiply(new J().makeRotationY(Math.PI/2).setPosition(-.42,0,0)).multiply(new J().makeScale(.84,.84,.84)),ee.setMatrixAt(t,k),ee.setColorAt(t,N.set([`#a8362c`,`#2f5f8f`,`#c9a23a`,`#3f7355`,`#b9b2a2`,`#b8602c`][e[3]*6|0]))});let te=T2(F,x.map(e=>[e[0],e[1],e.M,,e]),230),ne=T2(I,x.map(e=>[e[0],e[1],e.M]),150),re=T2(ee,x.map(e=>[e[0],e[1],e.M,new Y([`#a8362c`,`#2f5f8f`,`#c9a23a`,`#3f7355`,`#b9b2a2`,`#b8602c`][e[3]*6|0]),e]),230);for(let t of[F,I,ee])t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,e.add(t);let ie=Eb(e,t,n,r,i),{edges:ae,target:L}=c8(t,a,r,n,i),R=[],oe=a2?80:120;for(let e=0;e<oe;e++)R.push(_({k:e<10?`monk`:e%2?`woman`:`man`,x:0,z:0,a:0,ph:s()*6,amp:0,wave:0,pose:0,v:0,top:1.05+s()*.5,side:s()<.5?1:-1,e:null}));R.forEach((e,t)=>Object.assign(e,{id:t,delay:.3+s()*1.8,seeksCover:s()<.43,lane:(s()-.5)*1.85}));for(let e of R)e.id<10&&e.id%5&&(e.friend=R[e.id-1]),e.id>=10&&e.id%4==3&&(e.friend=R[e.id-1]),e.friend&&(e.top=e.friend.top);let se=new xn,ce=u8(1,0,0),le=l8(e,R),ue=[],de=1e9,fe=1e9,pe=0,me=(e,t,n,a)=>{s8(e),e.e=null;for(let u=0;u<20&&ue.length;u++){var o,c;let d=u===0&&a&&(o=e.friend)!=null&&o.e&&e.friend.s>e.friend.e.start+1.55?e.friend:null,f=d?d.e:l(ue);e.s=d?d.s-1.5:f.start+s()*(f.end-f.start),e.side=d?d.side:s()<.5?1:-1;let{x:p,z:m}=n8(f,e.side,e.s),h=Math.hypot(p-t,m-n);if(!(h>165||h<(a?7:60)||i(p,m,.35)||((c=r(p,m,e=>e.k>=2))==null?void 0:c.d)<.2)&&!R.some(t=>t!==e&&t.e&&(t.x-p)**2+(t.z-m)**2<1.48**2)){Object.assign(e,{x:p,z:m,e:f,a:Math.atan2(f.dx,f.dz),stuck:0,rest:0,v:0,cross:0});return}}},he=e=>Math.atan2(Math.sin(e),Math.cos(e));new J().makeScale(0,0,0);let ge=new Y(1,1,1),_e=(e,t)=>{p.begin();let n=!1;for(let r of x){let i=Math.hypot(r[0]-e,r[1]-t)<60&&p.add(r.F,ge);i!==!!r.c&&(r.c=i,n=!0)}p.end();let r=e=>e[4].c;te(e,t,0,r,n),re(e,t,0,r,n),ne(e,t)},z=1e9,ve=1e9,ye=0,be=(e,t)=>{let[n,r]=m[e],i=(t-Math.floor(t))*r,a=Math.floor(i)%r;return[n+a,n+(a+1)%r,i-Math.floor(i)]},xe=e=>e[0]+(e[2]>.5?e[1]-e[0]:0),Se=e=>{if(e.pose===3)return[m.scoot[0],m.scoot[0],0];if(e.pose===4)return[m.drive[0],m.drive[0],0];if(e.pose===2)return be(`cycle`,e.ph/6.2832);let t=Math.min(1,e.wave||0),n=e.off0??(e.off0=Math.random()*9);if(e.pose===1)return be(`sit`,ye/7+n);let r=Math.min(1,Math.max(0,e.amp)),i=be(`walk`,e.ph/6.2832),a=be(`idle`,ye/2.7+n);return t>.03?[xe(r>.5?i:a),xe(be(`wave`,ye/2.4+n)),t]:r>.96?i:r<.04?a:[xe(i),xe(a),1-r]};return{crowd:d,dress:_,tick:(e,t,r,i,a,o=null)=>{if(ye+=e,Math.hypot(t-z,r-ve)>3&&(z=t,ve=r,_e(t,r)),Math.hypot(t-de,r-fe)>45){let e=de>1e8||Math.hypot(t-de,r-fe)>150;de=t,fe=r,ue=ae.filter(e=>Math.hypot((e.a[0]+e.b[0])/2-t,(e.a[1]+e.b[1])/2-r)<165);let n=[];for(let e of ue)for(let t=0;t<Math.min(8,1+e.l/12);t++)n.push(e);if(ue=n,e)for(let e of R)me(e,t,r,!0)}pe=Math.max(0,pe-e);for(let n of R){let i=Math.hypot(n.x-t,n.z-r);if((!n.e||i>185)&&(me(n,t,r,!1),!n.e))continue;let{x:a,z:o,speed:s}=L(n,e,t4.value);n.ox=n.x,n.oz=n.z,n.go=s,n.radius=bb(n);let c=Math.hypot(a-n.x,o-n.z)||1;n.dirX=(a-n.x)/c,n.dirZ=(o-n.z)/c}for(let n of R){if(!n.e)continue;let o=Math.hypot(n.x-t,n.z-r);if(Cb(n,R,e),n.cross>0&&(n.cross-=e,n.go=0,n.a+=he(Math.atan2(t-n.x,r-n.z)-n.a)*Math.min(1,e*7)),n.v+=(n.go-n.v)*Math.min(1,e*4),n.go&&n.v>.05&&(n.a+=he(Math.atan2(n.dirX,n.dirZ)-n.a)*Math.min(1,e*6),n.x+=n.dirX*n.v*e,n.z+=n.dirZ*n.v*e),o<7){let s=n.x-t,c=n.z-r,l=Math.sin(a),u=Math.cos(a),d=s*l+c*u,f=s*u-c*l;if(i>.5&&d>-.5&&d<6&&Math.abs(f)<1.3){let t=(f>=0?1:-1)*e*2.6;n.x+=u*t,n.z-=l*t,n.v=Math.max(n.v,.8)}o<.95&&(n.x+=s/(o+.01)*(.95-o),n.z+=c/(o+.01)*(.95-o))}}Tb(R,n);for(let n of R){if(!n.e)continue;let i=Math.hypot(n.x-t,n.z-r),a=n.go,o=Math.hypot(n.x-n.ox,n.z-n.oz);if(n.moved=o,n.stuck=a>.3&&o<a*e*.25?(n.stuck||0)+e:Math.max(0,(n.stuck||0)-e*2),n.stuck>2.5){var c;if(i>45)me(n,t,r,!1);else if(((c=n.journey)==null?void 0:c.stage)===`cross`){let e=n.journey;if(!e.detoured){let t=n.lane>0?1.05:-1.05;e.finish.x+=n.e.dx*t,e.finish.z+=n.e.dz*t,e.detoured=!0}if(n.stuck>6){let t=e.finish;e.finish=e.start,e.start=t,n.side*=-1,n.stuck=0}}else s8(n),n.s=Math.max(n.e.reverse.start,Math.min(n.e.reverse.end,n.e.l-n.s)),n.e=n.e.reverse,n.side*=-1,n.stuck=0}n.amp+=(Math.min(1.1,o/e/1.25)-n.amp)*Math.min(1,e*7),n.ph+=o*(n.running?3.55:4.1)/n.size+e*.3*(1-Math.min(1,n.amp));let l=pe>0&&i<16&&(n.greet||(n.greet=s()<.7));pe<=0&&(n.greet=!1),n.wave+=(+!!l-n.wave)*Math.min(1,e*6),l&&(n.a+=he(Math.atan2(t-n.x,r-n.z)-n.a)*Math.min(1,e*5),n.ph+=e*5)}ie(t,r),le(t,r);let p=e=>(A.setFromAxisAngle(d8,e.a),e.running&&e.amp>.1&&A.multiply(se.setFromAxisAngle(ce,.115*e.amp)),A),m={man:0,woman:0,monk:0},h=[],g=0;for(let e in d)d[e].begin();f.begin();let _=e=>{e.d=Math.hypot(e.x-t,e.z-r),e.d<(a2?120:190)&&!E2(e.x-t,e.z-r,e.d,o)&&h.push(e)},x=(e,t=0)=>{let n=u[e.k],r=m[e.k];if(r>=190)return;m[e.k]++,n.setMatrixAt(r,k.compose(j.set(e.x,t,e.z),p(e),M.setScalar(e.size)));let i=n.geometry.attributes;i.iA.setXYZW(r,e.ph,e.amp,e.umbrella?5:e.pose,e.wave<.02?0:e.wave),i.iShirt.setXYZ(r,...e.shirt),i.iPants.setXYZ(r,...e.pants),i.iSkin.setXYZ(r,...e.skin)};for(let e of R)e.e&&Math.abs(e.x-t)<135&&Math.abs(e.z-r)<135&&_(e);for(let n of S)if(Math.abs(n.x-t)<95&&Math.abs(n.z-r)<95){n.ph+=e*1.2,n.cross>0&&(n.cross-=e);let i=n.hail>0||pe>0&&Math.hypot(n.x-t,n.z-r)<14;n.wave+=(+!!i-n.wave)*Math.min(1,e*6),_(n)}for(let n of y)if(n.e&&g<40){let i=n.who;i.x=n.x-Math.sin(n.a)*.2,i.z=n.z-Math.cos(n.a)*.2,i.a=n.a,i.pose=2,i.amp=0,i.wave=0,i.ph+=n.v*e*1.7,k.compose(j.set(n.x,0,n.z),A.setFromAxisAngle(d8,n.a),P);let a=Math.hypot(n.x-t,n.z-r);if(a>190||E2(n.x-t,n.z-r,a,o)){i.fine=!1;continue}i.fine=a<(a2?24:42)&&f.add(k,n.paint||(n.paint=new Y(l([`#2c5f8a`,`#8a2c2c`,`#2f6b4a`,`#c9c9c4`,`#c08a2f`,`#26282c`])))),i.fine?(i.x=n.x,i.z=n.z):v.setMatrixAt(g++,k),_(i)}for(let e of b)if(e.e&&e.near){let t=e.who;t.x=e.x,t.z=e.z,t.a=e.a,t.fine=!0,_(t)}h.sort((e,t)=>e.d-t.d);let C=a2?14:34;for(let e of h){let t=e.pose>1;(t?e.fine:e.d<40&&C-->0)&&d[e.av].add(k.compose(j.set(e.x,e.y||0,e.z),p(e),M.setScalar(t?1:e.size*(e.k===`woman`?.98:.94))),Se(e),e.tint,e.gar,e.umbrella)||e.pose<3&&x(e,e.y)}for(let e in d)d[e].end();f.end();for(let e in u){let t=u[e];t.count=m[e],t.instanceMatrix.needsUpdate=!0;for(let e of[`iA`,`iShirt`,`iPants`,`iSkin`])t.geometry.attributes[e].needsUpdate=!0}v.count=g,v.instanceMatrix.needsUpdate=!0},walkers:R,still:S,riders:y,stalls:x,ring:()=>{pe=2.6},greeting:()=>pe>0,near:(e,t,n=1.4)=>[...R.filter(e=>e.e),...S].filter(r=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<n).sort((n,r)=>Math.hypot(n.x-e,n.z-t)-Math.hypot(r.x-e,r.z-t)),nearest:(e,t,n)=>[...R.filter(e=>e.e),...S].filter(r=>{let i=r.x-e,a=r.z-t,o=Math.hypot(i,a);return o<14&&o>1.5&&r.wave>.3&&(i*Math.sin(n)+a*Math.cos(n))/o>.5}).slice(0,3)}}function nx({get:e,set:t,lite:n,top:r,floor:i,slowAt:a=55}){let o=0,s=0,c=60,l=0,u=0,d=9,f=0,p=0,m=null,h=h=>{if(h>.25)o=s=0;else if(o+=h,!(++s<45)){if(c=s/o,o=s=0,f>0&&!--f&&(d=9),p>0&&p--,c<a){if(u=0,p||++l<2)return;l=0;let r=e();m||(m={fps:c,ratio:r,lite:n()});let a=i?i():1;r>a+.01?(d=r,f=160,t(Math.max(a,r*(c<40?.78:.88)))):n()?!i&&r>.86?t(Math.max(.85,r*.88)):(c<m.fps*1.15&&(n(m.lite),t(m.ratio),d=9),p=60,m=null):(n(!0),f=160)}else if(c<55)l=u=0;else{if(l=0,++u<6)return;m=null,u=0;let a=e();if(a<.99)t(Math.min(1,a*1.1));else if(!i&&n())f||n(!1);else{let e=Math.min(r(),a*1.1);e>a+.02&&e<d-.01&&t(e)}}}};return h.fps=()=>c,h}var rx=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;function ix(e){let t=new fm(-1,1,1,-1,0,1),n=new tc(new nf(2,2)),r=new ta;n.frustumCulled=!1,r.add(n);let i=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`)?T:v,a=new mr(4,4,{type:i,samples:u2?2:4});a2||(a.depthTexture=new cl(4,4,C));let o=new mr(4,4,{depthBuffer:!1}),s=new mr(4,4,{type:i,depthBuffer:!1}),c=s.clone(),l=(e,t)=>new hf({vertexShader:rx,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),u={value:a.depthTexture},d={value:new K},f={value:new K},p={value:new K},m=`uniform sampler2D tD; uniform vec2 uNF, uP; float lz(vec2 u){ float d = texture2D(tD, u).x; return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }
uniform vec2 uPx; vec3 vp(vec2 u){ u = (floor(u / uPx + .25) + .5) * uPx; float z = lz(u); return vec3((u * 2. - 1.) * uP * z, -z); }`,h=l(`varying vec2 vUv; ${m}
    void main(){ vec3 p = vp(vUv); if (-p.z > 260.) { gl_FragColor = vec4(1.); return; }
      vec3 r = vp(vUv + vec2(uPx.x, 0.)) - p, l = p - vp(vUv - vec2(uPx.x, 0.)), u = vp(vUv + vec2(0., uPx.y)) - p, d = p - vp(vUv - vec2(0., uPx.y));
      vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
      float R = clamp(-p.z * .07, .45, 3.2), s = 0., a = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283;
      for (int i = 0; i < 8; i++) { float k = (float(i) + .5) / 8.; a += 2.39996; vec2 o = vec2(cos(a), sin(a)) * k * R / (-p.z * uP); vec3 v = vp(vUv + o * .5) - p; float q = length(v); s += max(0., dot(v / (q + .001), n) - .1) * (1. - smoothstep(R * .25, R * 1.3, q)); }
      gl_FragColor = vec4(vec3(clamp(1. - s / 8. * 2.5, 0., 1.)), 1.); }`,{tD:u,uNF:d,uP:f,uPx:p}),g=l(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) c += min(texture2D(tC, vUv + (vec2(float(i & 1), float(i >> 1)) - .5) * uPx * 4.).rgb, vec3(12.)); c *= .25; float l = dot(c, vec3(.3, .6, .1)); gl_FragColor = vec4(c * smoothstep(.9, 2.6, l), 1.); }`,{tC:{value:a.texture},uPx:p}),_=l(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uDir; void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = -8; i < 9; i++) { float k = exp(-float(i * i) / 26.); c += texture2D(tC, vUv + uDir * float(i)).rgb * k; w += k; } gl_FragColor = vec4(c / w, 1.); }`,{tC:{value:null},uDir:{value:new K}}),y=l(`varying vec2 vUv; uniform sampler2D tC, tA, tB; uniform float uT, uSat, uSh; ${m}
    void main(){
#ifndef PHONE
      float z = lz(vUv), s = 0., w = 0.; for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 u = vUv + (vec2(x, y) + .5) * uPx * 2.; float k = 1. / (.02 * z + abs(lz(u) - z)); s += texture2D(tA, u).r * k; w += k; } float a = s / w;
#endif
      vec3 c = texture2D(tC, vUv).rgb; { vec3 n = texture2D(tC, vUv + vec2(0., uPx.y)).rgb, o = texture2D(tC, vUv - vec2(0., uPx.y)).rgb, e = texture2D(tC, vUv + vec2(uPx.x, 0.)).rgb, w4 = texture2D(tC, vUv - vec2(uPx.x, 0.)).rgb; vec3 lo = min(c, min(min(n, o), min(e, w4))), hi = max(c, max(max(n, o), max(e, w4))); c = clamp(c + (c - (n + o + e + w4) * .25) * uSh, lo, hi); }
#ifndef PHONE
      c *= mix(vec3(1.), mix(vec3(.13, .115, .1), vec3(1.), a), 1. - smoothstep(90., 260., z));
#endif
      c += texture2D(tB, vUv).rgb * .1;
      vec2 q = vUv - .5; c *= 1. - dot(q, q) * .38; gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      c = gl_FragColor.rgb; float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat); gl_FragColor.rgb = clamp(c, 0., 1.);
      #include <colorspace_fragment>
      c = gl_FragColor.rgb; c = mix(c, c * c * (3. - 2. * c), .70); c += (fract(sin(dot(gl_FragCoord.xy + uT, vec2(12.9898, 78.233))) * 43758.5) - .5) * GRAIN; gl_FragColor.rgb = c; }`,{tC:{value:a.texture},tA:{value:o.texture},tB:{value:s.texture},tD:u,uNF:d,uP:f,uPx:p,uT:{value:0},uSat:{value:1.27},uSh:{value:a2?.52:.32}});y.defines=a2?{PHONE:1,GRAIN:`.008`}:{GRAIN:`.009`};let b=(i,a)=>{n.material=i,e.setRenderTarget(a),e.render(r,t)},x=()=>{e.setRenderTarget(o);let t=e.getClearAlpha(),n=e.getClearColor(new Y);e.setClearColor(0xffffff,1),e.clear(),e.setClearColor(n,t)};return{lite:!1,rt:a,size(){let t=e.getDrawingBufferSize(new K);a.setSize(t.x,t.y),o.setSize(t.x>>1,t.y>>1),s.setSize(t.x>>2,t.y>>2),c.setSize(t.x>>2,t.y>>2),p.value.set(1/t.x,1/t.y)},render(t,n,r){d.value.set(n.near,n.far);let i=Math.tan(n.fov*Math.PI/360);f.value.set(i*n.aspect,i),y.uniforms.uT.value=r%10,e.setRenderTarget(a),e.render(t,n),a2||(this.lite?x():b(h,o)),b(g,s),_.uniforms.tC.value=s.texture,_.uniforms.uDir.value.set(p.value.x*5,0),b(_,c),_.uniforms.tC.value=c.texture,_.uniforms.uDir.value.set(0,p.value.y*5),b(_,s),b(y,null)}}}function ax(e,t){let n=-1700,r=-1600,i=1750,a=document.createElement(`canvas`);a.width=a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.scale(.5,.5),o.translate(1700,1600);let s=e=>{o.beginPath(),e.forEach((e,t)=>t?o.lineTo(...e):o.moveTo(...e))};o.fillStyle=`#000`,o.fillRect(n,r,3500,3500),o.fillStyle=`#500000`,s(t.land),o.fill(),o.fillStyle=`#ff0000`;for(let e of t.green)if(e.k<2){let[t,n]=e.p[0];o.fillStyle=Math.hypot(t-860,n+780)<190||Math.hypot(t+60,n-180)<190||e.riverside?`#ffff00`:`#ff0000`,s(e.p),o.fill()}o.fillStyle=o.strokeStyle=`#000`;for(let e of[...t.compounds,...t.water,...t.paved])s(e),o.fill();o.lineWidth=3;for(let e of t.paved)s(e),o.closePath(),o.stroke();o.lineWidth=1.5;for(let e of t.buildings)s(e.p),o.fill(),o.stroke();o.lineJoin=`round`;for(let e of t.roads)o.lineWidth=e.w+(e.k>1&&!e.u?5:2.6),s(e.p),o.stroke();let c=o.getImageData(0,0,i,i).data,l=(e,t)=>c[(((t-r)/2|0)*i+((e-n)/2|0))*4]||0,u=(e,t)=>c[(((t-r)/2|0)*i+((e-n)/2|0))*4+1]>128,d=document.createElement(`canvas`);d.width=256,d.height=128;let f=d.getContext(`2d`),p=h2(12);for(let e=0;e<130;e++){let e=14+p()*228,t=35+p()*85,n=(p()-.5)*50;f.strokeStyle=p()<.16?`hsl(46,32%,${28+p()*16}%)`:`hsl(${72+p()*22},${32+p()*18}%,${13+p()*17}%)`,f.lineWidth=1.6+p()*2,f.beginPath(),f.moveTo(e,128),f.quadraticCurveTo(e,128-t*.6,e+n,128-t),f.stroke()}let m=new sl(d);m.colorSpace=gt,m.anisotropy=4;let h=[],g=[],_=[],v=[];for(let e=0;e<3;e++){let t=e*1.05,n=h.length/3,r=Math.cos(t)*.32,i=Math.sin(t)*.32;h.push(-r,0,-i,r,0,i,r,.3,i,-r,.3,-i),g.push(0,1,0,0,1,0,0,1,0,0,1,0),_.push(0,0,1,0,1,1,0,1),v.push(n,n+1,n+2,n,n+2,n+3)}let y=new To;y.setAttribute(`position`,new X(h,3)),y.setAttribute(`normal`,new X(g,3)),y.setAttribute(`uv`,new X(_,2)),y.setIndex(v);let b=new _f({map:m,alphaTest:.35,side:2,roughness:.9,envMapIntensity:.5});b.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`)};let x=9e3,S=new pc(y,b,x),C=new J,w=new xn,T=new q(0,1,0),E=new q,D=new q,O=new Y;S.receiveShadow=!0,S.frustumCulled=!1,S.count=0,S.setColorAt(0,O),e.add(S);let k=1e9,A=1e9,j=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};return(e,t,n)=>{if(S.visible=n<12,!S.visible||Math.hypot(e-k,t-A)<3)return;k=e,A=t;let r=0,i=a2?.42:.36,a=a2?17:25,o=Math.round(e/i),s=Math.round(t/i),c=Math.ceil(a/i);for(let n=-c;n<=c;n++)for(let d=-c;d<=c;d++){let c=o+n,f=s+d,p=j(c,f),m=(c+p)*i,h=(f+j(f,c))*i,g=Math.hypot(m-e,h-t);if(g>a||r>=x)continue;let _=l(m,h);if(!_||p>(_>200?1-g/a*.75:.07*(1+Math.sin(m*.3)*Math.sin(h*.23)*2.2)))continue;let v=(_>200?.45+j(c+9,f)*.5:.28+j(c,f+9)*.6)*Math.min(1,(a-g)/5)*(u(m,h)?.42:1);S.setMatrixAt(r,C.compose(E.set(m,0,h),w.setFromAxisAngle(T,p*6.28),D.set(1.1,v,1.1)));let y=.75+j(f,c+3)*.5;S.setColorAt(r++,O.setRGB(y*(_>200?1:1.25),y,y*.9))}S.count=r,S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0}}var ox=[{lo:`ປະຕູໄຊ`,en:`Patuxai`,x:684,z:-604,a:2.38,pin:[806,-734]},{lo:`ທາດດຳ`,en:`That Dam`,x:60,z:-190,to:[16,-215]},{lo:`ທຳນຽບປະທານປະເທດ`,en:`Presidential Palace`,x:40,z:-5,to:[-125,200],at:[-83.9,143.8,-.63]},{lo:`ວັດສີສະເກດ`,en:`Wat Si Saket`,x:45,z:40,to:[42,100]},{lo:`ຫໍພະແກ້ວ`,en:`Haw Phra Kaew`,x:15,z:170,to:[50,255]},{lo:`ວັດອົງຕື້`,en:`Wat Ong Teu`,x:-740,z:-110,to:[-753,-176]},{lo:`ເຈົ້າອານຸວົງ`,en:`King Anouvong statue`,x:-245,z:330,to:[-271,393]},{lo:`ຕະຫຼາດກາງຄືນ`,en:`Night Market`,x:-662,z:178.5,a:1.13,pin:[-425,300]},{lo:`ແຄມຂອງ`,en:`Mekong boardwalk`,x:-684,z:165,to:[-900,60]},{lo:`ວັດສີເມືອງ`,en:`Wat Si Muang`,x:600,z:640,to:[646,668]},{lo:`ຫ້ອງການ CDE`,en:`CDE office`,x:772,z:794,pin:[772,801],at:[787.6,762.6,-.2]}];function sx(e,t){let n=-1700,r=-1600,i=3500,a=document.createElement(`canvas`);a.width=a.height=i;let o=a.getContext(`2d`);o.translate(1700,1600);let s=e=>{o.beginPath(),e.forEach((e,t)=>t?o.lineTo(...e):o.moveTo(...e))};o.fillStyle=`#4d7686`,o.fillRect(n,r,i,i),o.fillStyle=`#2b2f2c`,s(e.land),o.fill(),o.fillStyle=`#3d5236`;for(let t of e.green)t.k<2&&(s(t.p),o.fill());o.fillStyle=`#4d7686`;for(let t of e.water)s(t),o.fill();o.fillStyle=`#5b4a2c`;for(let t of e.compounds)s(t),o.fill();o.fillStyle=`#3c413d`;for(let t of e.buildings)t.s===3&&(o.fillStyle=`#c99a3a`),s(t.p),o.fill(),o.fillStyle=`#3c413d`;o.lineCap=o.lineJoin=`round`;for(let t of[0,1,2,3,4,5])for(let n of e.roads)n.k===t&&(o.strokeStyle=[`#5a5f59`,`#6c716b`,`#949a92`,`#c4c9bf`,`#e4e6da`,`#f3e3ae`][t],o.lineWidth=Math.max(t?4:1.5,n.w*.9),s(n.p),o.stroke());let c=document.querySelector(`#mini`).getContext(`2d`),l=document.querySelector(`#big`),u=document.querySelector(`#bigc`),d=document.querySelector(`#pins`),f={x:0,z:0,a:0},p={x:-1640,z:-1350,s:3e3};for(let e of ox){let n=document.createElement(`button`),[r,i]=e.to||e.pin||[e.x,e.z];/Palace|Market|CDE/.test(e.en)&&(n.className=`left`),n.innerHTML=`<i></i><span lang="lo"></span><small></small>`,n.children[1].textContent=e.lo,n.children[2].textContent=e.en,n.style.left=(r-p.x)/p.s*100+`%`,n.style.top=(i-p.z)/p.s*100+`%`,n.onclick=n=>{n.stopPropagation(),g(!1),e.at?t(...e.at,!0):e.to?t.see(e):t(e.x,e.z,e.a,!0)},d.append(n);let a=document.createElement(`button`);a.innerHTML=`<span lang="lo"></span><small></small>`,a.children[0].textContent=e.lo,a.children[1].textContent=e.en,a.onclick=n.onclick,document.querySelector(`#list`).append(a)}let m=()=>{let e=Math.min(innerWidth,innerHeight)*.94*devicePixelRatio|0;u.width=u.height=e;let t=u.getContext(`2d`);t.imageSmoothingQuality=`high`,t.drawImage(a,p.x-n,p.z-r,p.s,p.s,0,0,e,e);let i=e/p.s;t.translate((f.x-p.x)*i,(f.z-p.z)*i),t.rotate(Math.PI-f.a),h(t,11*devicePixelRatio)},h=(e,t)=>{e.fillStyle=`#fff`,e.strokeStyle=`#1a1c1b`,e.lineWidth=t*.22,e.beginPath(),e.moveTo(0,-t),e.lineTo(t*.7,t*.8),e.lineTo(0,t*.4),e.lineTo(-t*.7,t*.8),e.closePath(),e.stroke(),e.fill()},g=e=>(e??(e=l.hidden),l.hidden=!e,e&&m(),e);return u.onclick=e=>{let n=e.offsetX/u.clientWidth,r=e.offsetY/u.clientHeight;g(!1),t(p.x+n*p.s,p.z+r*p.s)},l.onclick=e=>{(e.target===l||e.target.id===`list`)&&g(!1)},{toggle:g,get open(){return!l.hidden},draw(e,t,i){f={x:e,z:t,a:i};let o=300/260;c.setTransform(1,0,0,1,0,0),c.fillStyle=`#2b2f2c`,c.fillRect(0,0,300,300),c.translate(150,180),c.rotate(i-Math.PI),c.scale(o,o),c.drawImage(a,e-n-230,t-r-230,460,460,-230,-230,460,460),c.setTransform(1,0,0,1,150,180),h(c,17);let s=i-Math.PI;c.setTransform(1,0,0,1,150+Math.sin(s)*300*.42,150-Math.cos(s)*300*.42),c.fillStyle=`#fff`,c.font=`700 26px Figtree`,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(`N`,0,0)}}}var cx={Patuxai:`Patuxai, the Victory Gate. It honours those who died in the fight for independence.`,"That Dam":`That Dam, the Black Stupa. Legend says a seven-headed naga lives here and protects the city.`,"Presidential Palace":`The Presidential Palace. It is used for state ceremonies.`,"Wat Si Saket":`Wat Si Saket, built in 1818. Its cloister holds thousands of Buddha images.`,"Haw Phra Kaew":`Haw Phra Kaew. This temple once housed the Emerald Buddha. Today it is a museum.`,"Wat Ong Teu":`Wat Ong Teu, the Temple of the Heavy Buddha.`,"King Anouvong statue":`King Anouvong, the last king of Vientiane. He faces the Mekong.`,"Night Market":`The Night Market. Stalls sell clothes, crafts and souvenirs beside the river.`,"Mekong boardwalk":`The Mekong River. The land on the far side is Thailand.`,"Wat Si Muang":`Wat Si Muang, home of the city pillar.`,"CDE office":`The CDE office. The Centre for Development and Environment.`};function lx({city:e,street:t,bots:n,places:r,s:i,caption:a}){let o=window.SpeechSynthesisUtterance&&window.speechSynthesis,s,c,l=!0,u={},d=new Set,f=0,p=[],m={water:999,crowd:0,temple:999},h={babble:0,bird:1,gong:6,tick:0},g=0,_=0;try{l=localStorage.getItem(`sound`)!==`off`}catch{}let v=e.buildings.filter(e=>e.s===3).map(e=>e.p[0]),y=(...e)=>{let t=(o==null?void 0:o.getVoices())||[];for(let n of e){let e=t.find(e=>(e.lang||``).replace(`_`,`-`).toLowerCase().startsWith(n));if(e)return e}};o==null||o.getVoices();let b=(e,t,{pitch:n=1,rate:r=1,volume:i=1}={})=>{if(!o||!l)return;let a=new SpeechSynthesisUtterance(e);t&&(a.voice=t,a.lang=t.lang),Object.assign(a,{pitch:n,rate:r,volume:i}),p.push(a),p.length>8&&p.shift(),o.speak(a)},x={lo:`ສະບາຍດີ ເຈົ້າສະບາຍດີບໍ`,th:`สวัสดีค่ะ สบายดีไหมคะ`},S={},C=()=>{if(o)for(let e of[`lo`,`th`]){let t=y(e);if(!t||e in S)continue;S[e]=!1;let n=new SpeechSynthesisUtterance(x[e]),r=0;n.voice=t,n.lang=t.lang,n.volume=0,n.onstart=()=>r=performance.now(),n.onend=()=>S[e]=r>0&&performance.now()-r>600,n.onerror=()=>{delete S[e]},p.push(n),o.speak(n)}},w=/\b(female|samantha|karen|moira|tessa|kate|serena|martha|susan|zoe|ava|allison|nicky|victoria|fiona|catherine|stephanie|zira|hazel|heera|linda|aria|jenny|sonia|libby|michelle|natasha|clara|emma|kanya|narisa|premwadee|achara|keomany|google us english)\b/i,T=/\b(male|daniel|arthur|alex|tom|aaron|gordon|oliver|rishi|evan|nathan|lee|david|mark|george|ryan|guy|james|william|andrew|brian|christopher|eric|roger|steffan|pattara|niwat|chanthavong)\b/i,E=e=>w.test(e.name)?`woman`:T.test(e.name)?`man`:null,D=e=>{let t=(e==null?void 0:e.k)===`woman`?`woman`:`man`,n=(o==null?void 0:o.getVoices())||[],r=e=>(e.lang||``).replace(`_`,`-`).toLowerCase(),i=e?e.tone??(e.tone=Math.random()):0;for(let e of[`lo`,`th`,`en`]){if(e!==`en`&&!S[e])continue;let a=n.filter(n=>r(n).startsWith(e)&&E(n)===t);if(a.length)return[e,a[i*a.length|0],(t===`woman`?1:.92)+i*.14]}let a=S.lo?`lo`:S.th?`th`:`en`;return[a,n.filter(e=>r(e).startsWith(a)).find(e=>!E(e))||y(a),t===`woman`?1.35+i*.15:.6+i*.12]},O=(e,t)=>{let[n,r,i]=D(e);b({lo:`ສະບາຍດີ`,th:`สบายดี`,en:`sah-bye-dee`}[n],r,{pitch:i,...t})},k=e=>{cx[e]&&!d.has(e)&&(d.add(e),a(cx[e]),b(cx[e],y(`en-gb`,`en-us`,`en`),{rate:.95}))},A=(e,t=c)=>{let n=s.createStereoPanner();return n.pan.value=Math.max(-1,Math.min(1,e)),n.connect(t),n},j=(e,t)=>{let n=Math.hypot(e-i.x,t-i.z)||1,r=i.a+i.yaw;return-((e-i.x)*Math.cos(r)-(t-i.z)*Math.sin(r))/n*.8},M=(e,t,n,r,i=0)=>{let a=s.currentTime,o=s.createBufferSource(),c=s.createBiquadFilter(),l=s.createGain();o.buffer=u.noise,c.type=`bandpass`,c.frequency.value=e,c.Q.value=t,l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(1e-4,a+r),o.connect(c).connect(l).connect(A(i)),o.start(a,Math.random()*2),o.stop(a+r)},N=(e,t,n,{delay:r=0,to:i=e,p:a=0,attack:o=.004,type:c=`sine`}={})=>{let l=s.currentTime+r,u=s.createOscillator(),d=s.createGain();u.type=c,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(i,l+n),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(t,l+o),d.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(d).connect(A(a)),u.start(l),u.stop(l+n+.02)},P=()=>{let e=s.currentTime+Math.random()*.1,t=s.createOscillator(),n=s.createGain(),r=Math.random()<.55?180+Math.random()*70:100+Math.random()*45,i=.1+Math.random()*.14,a=A(Math.random()*1.6-.8);t.type=`sawtooth`,t.frequency.setValueAtTime(r,e),t.frequency.linearRampToValueAtTime(r*(.8+Math.random()*.45),e+i),n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(.3*m.crowd*(.4+Math.random()),e+.03),n.gain.linearRampToValueAtTime(0,e+i);let[o,c]=[[730,1100],[530,1850],[400,2100],[560,900],[350,800]][Math.random()*5|0];for(let[e,r]of[[o,1],[c,.5]]){let i=s.createBiquadFilter(),a=s.createGain();i.type=`bandpass`,i.frequency.value=e,i.Q.value=7,a.gain.value=r,t.connect(i).connect(a).connect(n)}n.connect(a),t.start(e),t.stop(e+i+.02)},F=(e,t,n)=>{let r=s.createBufferSource(),i=s.createBiquadFilter(),a=s.createGain();return r.buffer=u.noise,r.loop=!0,i.type=e,i.frequency.value=t,i.Q.value=n,a.gain.value=0,r.connect(i).connect(a).connect(c),r.start(0,Math.random()*2),{f:i.frequency,g:a.gain}},I=(e,t,n=.15)=>e.setTargetAtTime(t,s.currentTime,n),ee=()=>{if(s){l&&s.state!==`running`&&s.resume();return}try{navigator.audioSession&&(navigator.audioSession.type=`playback`),s=new(window.AudioContext||window.webkitAudioContext)}catch{s=null;return}let e=s.createDynamicsCompressor();c=s.createGain(),c.gain.value=l?.9:0,c.connect(e).connect(s.destination),u.noise=s.createBuffer(1,s.sampleRate*3,s.sampleRate);let t=u.noise.getChannelData(0),n=0;for(let e=0;e<t.length;e++){let r=Math.random()*2-1;n=n*.97+r*.12,t[e]=r*.35+n}u.rain=F(`highpass`,1900,.55),u.wind=F(`bandpass`,420,.5),u.tyre=F(`lowpass`,260,.4),u.city=F(`lowpass`,170,.3),u.water=F(`bandpass`,620,.7),u.cricket=s.createGain(),u.cricket.gain.value=0;let r=s.createOscillator(),i=s.createGain(),a=s.createOscillator();if(r.frequency.value=4350,i.gain.value=0,a.type=`square`,a.frequency.value=17,a.connect(i.gain),r.connect(i).connect(u.cricket).connect(c),r.start(),a.start(),u.motors=[0,1,2,3].map(()=>{let e=s.createOscillator(),t=s.createOscillator(),n=s.createBiquadFilter(),r=s.createGain(),i=A(0);return e.type=`sawtooth`,t.type=`square`,n.type=`lowpass`,n.frequency.value=420,r.gain.value=0,e.connect(n),t.connect(n),n.connect(r).connect(i),e.start(),t.start(),{o:e,o2:t,f:n,v:r,p:i,c:null}}),u.own=u.motors.pop(),o){var d;let e=new SpeechSynthesisUtterance(` `);e.volume=0,o.speak(e),C(),(d=o.addEventListener)==null||d.call(o,`voiceschanged`,C)}l||s.suspend()},te=({lo:e,th:t,en:n,by:r,horn:i})=>{if(s&&l&&i)for(let e of i===`alarm`?[0,.32,.64,.96]:[0,.2])for(let t of i===`small`?[620,780]:i===`big`?[350,440]:[880,1175])N(t,.07,i===`big`?.24:.15,{delay:e,attack:.01,type:`square`});if(!t)return;let[a,c,u]=D(r);o!=null&&o.speaking&&o.cancel(),setTimeout(()=>b({lo:e,th:t,en:n}[a],c,{pitch:u,rate:1.05}),i?380:40)},ne=()=>{s&&l&&(N(784,.1,.7,{attack:.01}),N(587,.1,.9,{delay:.28,attack:.01}))},re=(e,t)=>{let n={...S};S.lo=S.th=!1;let[,r,i]=D(e);Object.assign(S,n),o!=null&&o.speaking&&o.cancel(),setTimeout(()=>b(`Sah-bye-dee! `+t.replace(`(CDE)`,`C D E`),r,{pitch:i,rate:.95}),60)},ie=()=>{if(s&&l)for(let e of[0,.16])for(let t of[2093,2637])N(t,.09,1.1,{delay:e})},ae=()=>{let e=performance.now();ie(),e<_||(_=e+1800,O(null),setTimeout(()=>n.nearest(i.x,i.z,i.a+i.yaw).slice(0,2).forEach((e,t)=>{let n=Math.hypot(e.x-i.x,e.z-i.z);O(e,{rate:.9+t*.15,volume:Math.max(.45,1-n/18)})}),500))},L=()=>{let t=999,a=e.quay;for(let e=1;e<a.length;e++){let[n,r]=a[e-1],o=a[e][0]-n,s=a[e][1]-r,c=Math.max(0,Math.min(1,((i.x-n)*o+(i.z-r)*s)/(o*o+s*s||1)));t=Math.min(t,Math.hypot(n+o*c-i.x,r+s*c-i.z))}m.water=t;let o=0;for(let e of n.still){let t=Math.abs(e.x-i.x)+Math.abs(e.z-i.z);t<34&&(o+=1-t/34)}m.crowd=Math.min(1,o/9),m.temple=999;for(let e of v)m.temple=Math.min(m.temple,Math.hypot(e[0]-i.x,e[1]-i.z));for(let e of r){let[t,n]=e.to||e.pin;if(Math.hypot(t-i.x,n-i.z)<(e.en===`Patuxai`?185:e.en===`Presidential Palace`?85:e.en===`Night Market`?150:62)){k(e.en);break}}},R=()=>{let e=t.cars.filter(e=>e.e&&e.k!==`cyclist`).map(e=>[Math.hypot(e.x-i.x,e.z-i.z),e]).filter(e=>e[0]<60).sort((e,t)=>e[0]-t[0]).slice(0,3).map(e=>e[1]);for(let t of u.motors)t.c&&!e.includes(t.c)&&(t.c=null,I(t.v.gain,0,.1),t.free=s.currentTime+.35);for(let t of e){let e=u.motors.find(e=>e.c===t);if(!e){if(!(e=u.motors.find(e=>!e.c&&!(e.free>s.currentTime))))continue;e.c=t}let n=t.k===`rider`||t.k===`tuktuk`,r=n?46+t.v*9:30+t.v*5,a=Math.hypot(t.x-i.x,t.z-i.z);I(e.o.frequency,r),I(e.o2.frequency,r*(n?1.51:2.01)),I(e.f.frequency,n?750:320),I(e.v.gain,(n?.13:.2)/(1+(a/7)**2)),I(e.p.pan,j(t.x,t.z))}},oe=e=>{let t=u.own,n=Math.abs(i.v),r=e===`small`;if(!e){I(t.v.gain,0,.15);return}let a=r?6:5,o=(r?44:27)+(n<a?n*7:a*4+n*3);I(t.o.frequency,o),I(t.o2.frequency,o*(r?1.51:2.01)),I(t.f.frequency,(r?620:300)+n*22),I(t.v.gain,(r?.06:.1)+Math.min(1,n/9)*.07),I(t.p.pan,0)};return document.addEventListener(`visibilitychange`,()=>{document.hidden?(o==null||o.cancel(),s==null||s.suspend()):l&&(s==null||s.resume())}),addEventListener(`pointerup`,()=>{s&&l&&s.state!==`running`&&s.resume()}),{start:ee,tick:(e,{sunset:t,pedalling:n,engine:r=null,gust:a=0,rain:o=!1})=>{if(e<=0||((f-=e)<0&&(f=.4,L()),!s||!l||s.state!==`running`))return;let c=Math.abs(i.v),d=Math.min(1,c/13);if(I(u.rain.g,o?.21+.025*a:0,.36),I(u.wind.g,d*d*.4+a*.047),I(u.wind.f,260+a*88+d*500),I(u.tyre.g,Math.min(1,c/8)*.24),I(u.city.g,m.water<60?.16:.34),I(u.water.g,Math.max(0,1-m.water/70)*(.2+.08*Math.sin(i.t*.9))),I(u.cricket.gain,t?Math.max(0,.02+.014*Math.sin(i.t*.7))*(1-m.crowd):0,.4),R(),oe(r),!n&&c>.8&&(h.tick-=c*e)<0&&(h.tick=.42,M(3600,6,.05,.02)),m.crowd>.05&&(h.babble-=e)<0&&(h.babble=.05+.12*(1-m.crowd),P()),(h.bird-=e)<0&&(h.bird=1.2+Math.random()*4,!t&&!o&&m.crowd<.5)){let e=2600+Math.random()*2200,t=2+Math.random()*4|0,n=Math.random()*1.6-.8,r=Math.random()<.5?1.25:.78;for(let i=0;i<t;i++)N(e,.03+Math.random()*.03,.1,{delay:i*.14,to:e*r,p:n,attack:.02})}if((h.gong-=e)<0&&(h.gong=16+Math.random()*14,m.temple<95))for(let[e,t]of[[196,1],[392.5,.45],[529,.35],[787,.2]])N(e,t*.16*(1-m.temple/110),5/Math.sqrt(e/196),{attack:.02});i.shake>.2&&g<=.2&&(M(120,.8,.9,.16),M(1400,2,.12,.07)),g=i.shake},greet:ae,reply:te,chime:ne,welcome:re,toggle:()=>{l=!l;try{localStorage.setItem(`sound`,l?`on`:`off`)}catch{}return l?(ee(),s==null||s.resume(),s&&(c.gain.value=.9)):(o==null||o.cancel(),s==null||s.suspend()),l},get on(){return l},get state(){var e,t,n;return{ctx:s==null?void 0:s.state,near:m,told:[...d],works:{...S},voices:[(e=y(`lo`))==null?void 0:e.name,(t=y(`th`))==null?void 0:t.name,(n=y(`en-gb`,`en-us`,`en`))==null?void 0:n.name],out:c}}}}function ux({hello:e,awake:t}){let n={turn:0,gas:!1,brake:!1,fast:!1,top:7.5},r=e=>document.querySelector(e),i=r(`#steer`),a=r(`#ring`),o=r(`#knob`),s=document.body.classList,c=null,l=null,u=([e,t])=>{let r=e-l[0],i=t-l[1],c=Math.hypot(r,i),u=Math.min(1,c/50),d=Math.min(1,Math.abs(r)/50);o.style.transform=`translate(${r/(c||1)*Math.min(c,50)}px, ${i/(c||1)*Math.min(c,50)}px)`,n.brake=i>20&&i>Math.abs(r)*.8,n.gas=!n.brake&&u>.22,n.fast=n.gas&&c>75,n.top=2.5+5*u,n.turn=d<.1?0:-Math.sign(r)*((d-.1)/.9)**1.4,a.classList.toggle(`fast`,n.fast),c>25&&s.add(`used`)},d=()=>{c=null,Object.assign(n,{turn:0,gas:!1,brake:!1,fast:!1}),a.classList.remove(`held`,`fast`),a.style.left=a.style.top=o.style.transform=``};return i.onpointerdown=e=>{if(c!==null)return;c=e.pointerId,i.setPointerCapture(c);let[n,r]=p2(e);l=[Math.max(64,n),Math.min(d2.h-50-14,r)],a.style.left=l[0]+`px`,a.style.top=l[1]+`px`,a.classList.add(`held`),t()},i.onpointermove=e=>{e.pointerId===c&&u(p2(e))},i.onpointerup=i.onpointercancel=i.onlostpointercapture=e=>{e.pointerId===c&&d()},r(`#hi`).onclick=e,r(`#more`).onclick=()=>r(`#more`).setAttribute(`aria-expanded`,s.toggle(`menu`)),addEventListener(`pointerdown`,e=>{s.contains(`menu`)&&!e.target.closest(`#tools, #more`)&&(s.remove(`menu`),r(`#more`).setAttribute(`aria-expanded`,!1))},!0),n.clear=d,addEventListener(`contextmenu`,e=>{s.contains(`touch`)&&e.preventDefault()}),n}var dx={person:[[`ໂອ໊ຍ!`,`โอ๊ย`,`Ouch!`],[`ລະວັງແດ່!`,`ระวังแด่`,`Please be careful!`],[`ຄ່ອຍໆແດ່!`,`ค่อยๆแด่`,`Slow down, please!`],[`ບໍ່ເປັນຫຍັງ`,`บ่เป็นหยัง`,`No problem.`]],again:[[`ອີກແລ້ວ!`,`อีกแล้ว`,`Not again!`]],monk:[[`ໃຈເຢັນໆ`,`ใจเย็นๆ`,`Take it easy.`],[`ບໍ່ເປັນຫຍັງ`,`บ่เป็นหยัง`,`No problem.`]],stall:[[`ລະວັງແດ່!`,`ระวังแด่`,`Please be careful!`],[`ໂອ໊ຍ!`,`โอ๊ย`,`Ouch! Mind my stall!`]],driver:[[`ຂີ່ດີໆແດ່!`,`ขี่ดีๆแด่`,`Ride properly!`],[`ລະວັງແດ່!`,`ระวังแด่`,`Watch out!`]],parked:[[`ປີ໊ບ! ປີ໊ບ!`,``,`Beep! Beep!`]],tree:[[`ໂອ໊ຍ!`,`โอ๊ย`,`Ouch! A tree!`]],street:[[`ໂອ໊ຍ!`,`โอ๊ย`,`Ouch! That was hard!`]],wall:[[`ໂອ໊ຍ!`,`โอ๊ย`,`Ouch! A wall!`]]};function fx({bots:e,s:t,sound:n}){let r=document.querySelector(`#say`),i=new q,a={},o=null,s=0,c=0,l=null,u=0,d=e=>{let t=dx[e];return a[e]=((a[e]??Math.random()*t.length|0)+1)%t.length,t[a[e]]},f=(e,t,i)=>{if(c>0&&(t===l||!t||c>.8))return;u=t&&t===l?u+1:0,l=t;let[a,f,p]=d(u&&(e===`person`||e===`driver`)?`again`:e);r.children[0].textContent=a,r.children[1].textContent=p,r.classList.add(`show`),o=t,s=2.6,c=2;try{n.reply({lo:a,th:f,en:p,by:i,horn:e===`parked`?`alarm`:e===`driver`?t.k===`rider`||t.k===`tuktuk`?`small`:t.k===`cyclist`?null:`big`:null})}catch(e){console.warn(e)}};return{say:(e,t,n,i)=>{r.children[0].textContent=e,r.children[1].textContent=t,r.classList.add(`show`),o=l=n,s=i,c=2},get shown(){return s>0?r.innerText:``},step(n,r,i,a=0){if(n){(i>.6||n.v>.6)&&f(`driver`,n,n.who||n);return}let o=Math.sin(t.a),s=Math.cos(t.a),c=t.v<0?-1:1,l=t.x+o*c*a,u=t.z+s*c*a,d=null,p=1.15;for(let t of e.near(l,u)){let e=t.x-l,n=t.z-u,r=Math.hypot(e,n);r<p&&(e*o+n*s)*c>-.3&&(p=r,d=t)}if(d&&i>.9)d.cross>0||(t.v*=.5,t.shake=Math.max(t.shake,.16)),d.cross=2.4,f(d.k===`monk`?`monk`:`person`,d,d);else if(!(!r||i<1.8)){if(r.tag===`stall`){let n=e.near(t.x,t.z,4)[0];n&&(n.cross=2.4),f(`stall`,n,n)}else r.tag===`parked`?f(`parked`,{x:(r[0]+r[2])/2,z:(r[1]+r[3])/2,y:1.7}):f(dx[r.tag]?r.tag:`wall`,null)}},draw(e,t){if(c-=e,s<=0)return;if((s-=e)<=0){r.classList.remove(`show`);return}let n=.5,a=.42;if(o){i.set(o.x,o.y||(o.L?2.2:1.95),o.z).applyMatrix4(t.matrixWorldInverse);let e=i.z>-.2,r=i.x;i.applyMatrix4(t.projectionMatrix),n=e?r<0?0:1:(i.x+1)/2,a=e?.55:(1-i.y)/2}let l=r.offsetWidth/2+14,u=r.offsetHeight+14;r.style.transform=`translate(${Math.max(l,Math.min(d2.w-l,n*d2.w))}px, ${Math.max(u+d2.h*.2,Math.min(d2.h*.62,a*d2.h))}px) translate(-50%, -100%)`}}}function px(e,t,n){let r=new ah,i=new K;r.far=32;function a(n){if(!n.target.matches(`#view, #steer`)||!document.body.classList.contains(`on`))return!1;let[a,o]=p2(n);return i.set(a*2/d2.w-1,1-o*2/d2.h),r.setFromCamera(i,t),r.intersectObjects(e,!1).some(({object:e,uv:t})=>!e.userData.logo||e.userData.logo(t))}let o=null;document.addEventListener(`pointerdown`,e=>{e.isPrimary&&e.button===0&&a(e)&&(o=e)},!0),document.addEventListener(`pointermove`,e=>{(o==null?void 0:o.pointerId)===e.pointerId&&Math.hypot(e.clientX-o.clientX,e.clientY-o.clientY)>7&&(o=null),e.pointerType===`mouse`&&e.target.id===`view`&&(e.target.style.cursor=a(e)?`pointer`:``)},!0),document.addEventListener(`pointercancel`,()=>{o=null},!0),document.addEventListener(`pointerup`,e=>{(o==null?void 0:o.pointerId)===e.pointerId&&(o=null,a(e)&&n.click())},!0)}function mx({door:e,bots:t,camera:n,sound:r,s:i}){let a=document.querySelector(`#cdeWelcome`);px(e.signs,n,a.querySelector(`a`));let{out:o,side:s,leaves:c}=e,l=t=>[e.x+o[0]*t,e.z+o[1]*t],u=e=>Math.atan2(Math.sin(e),Math.cos(e)),d=t.dress({k:`woman`,av:`sinh2`,tint:[1,1,1],gar:[.05,.2,.19],x:0,z:0,a:0,ph:0,amp:0,wave:0,pose:0}),f=-.45,p=f,m=0,h=!1,g=!1,_=0,v=e=>{e!==g&&(g=e,e?t.still.push(d):t.still.splice(t.still.indexOf(d),1))};return{her:d,get state(){return{d:+p.toFixed(2),open:+m.toFixed(2),said:h,here:g}},tick(t){if(t<=0)return;let n=i.x-e.x,y=i.z-e.z,b=Math.hypot(n,y),x=n*o[0]+y*o[1];if(b>60&&!g&&!m)return;let S=g?b<22:b<17.5&&x>1.2;_=S?2:_-t;let C=_>0,w=C||p>f?1:0;if(w&&!m&&r.chime(),m=Math.max(0,Math.min(1,m+(w?t/.8:-t/1.1))),c.forEach((e,t)=>{let n=e.userData.x+(t?1:-1)*m*1.02;n!==e.position.x&&(e.position.x=n,e.updateMatrixWorld())}),C&&m>.6&&v(!0),!g)return;let T=n*s[0]+y*s[1],E=Math.abs(T)<1.2&&x>0?x-1.5:99,D=(C?Math.min(3.1,Math.max(.5,E)):f)-p,O=d.cross>0||C&&D<0&&D>-.6?0:Math.sign(D)*Math.min(Math.abs(D),1.25*t);p+=O;let k=Math.abs(O)>1e-4;[d.x,d.z]=l(p),d.y=p<1.75?.14:Math.max(0,.14-(p-1.75)*.7),d.amp+=((k?1.05:0)-d.amp)*Math.min(1,t*9),d.ph+=Math.abs(O)*4.1;let A=k?Math.atan2(o[0]*O,o[1]*O):Math.atan2(i.x-d.x,i.z-d.z);d.a+=u(A-d.a)*Math.min(1,t*6),d.hail=Math.max(0,(d.hail||0)-t),C&&!h&&!k&&b<21&&(h=!0,d.hail=3.2,r.welcome(d,a.querySelector(`p`).textContent)),a.hidden=!h||!S,!C&&p<=-.44&&(v(!1),h=!1)}}}var hx=e=>document.querySelector(e),gx=async(e,t)=>{hx(`#load span`).textContent=e,hx(`#load i`).style.width=t+`%`,await new Promise(e=>setTimeout(e,20))};function _x(e){let t=new Set;e.traverse(e=>{if(e.isMesh||e.isLine){for(let n of[].concat(e.material))for(let e in n){let r=n[e];if(!(r!=null&&r.isCanvasTexture)||t.has(r))continue;t.add(r);let i=r.image;if(i.width*i.height<(u2?1e6:3e6))continue;let a=document.createElement(`canvas`);a.width=i.width/2,a.height=i.height/2;let o=a.getContext(`2d`);o.imageSmoothingQuality=`high`,o.drawImage(i,0,0,a.width,a.height),i.width=i.height=0,r.image=a,r.needsUpdate=!0}if(!(e.isInstancedMesh||t.has(e.geometry))){t.add(e.geometry),e.geometry.computeBoundingSphere();for(let t of[e.geometry.index,...Object.values(e.geometry.attributes)])t!=null&&t.onUpload&&t.count>3e3&&t.onUpload(function(){this.array=null})}}})}(async function(){let e=e=>new vy({canvas:hx(`#view`),antialias:!1,...e}),t;try{t=e({powerPreference:`high-performance`})}catch{t=e()}t.toneMapping=6,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=1;let n=new ta,r=new sm(68,1,.08,7e3),i=!u2;try{localStorage.getItem(`picture`)===`smooth`&&(i=!1)}catch{}let a=e=>Math.min(devicePixelRatio,Math.sqrt(e/(d2.w*d2.h))),o=a2?a(i?21e5:1e6):Math.min(1.4,a(u2?1e6:22e5)),s=ix(t),c=()=>{f2(),t.setPixelRatio(o),t.setSize(d2.w,d2.h,!1),r.aspect=d2.w/d2.h,r.fov=Math.min(86,Math.max(68,Math.atan(.5/r.aspect)*360/Math.PI)),r.updateProjectionMatrix(),s.size()};addEventListener(`resize`,c),c(),await gx(`Unrolling the map`,8);let l=await fetch(`./city.json`);if(!l.ok)throw Error(`The city file could not be loaded.`);let u=await l.json();await Promise.allSettled([document.fonts.load(`700 40px Figtree`),document.fonts.load(`700 40px "Noto Sans Lao"`,`ລາວ`)]);let d={buildings:u.buildings.map(e=>({...e,p:g2(e.p),h:e.h/10})),roads:u.roads.map(e=>({...e,p:g2(e.p),w:e.w/10})),trees:g2(u.trees),green:u.green.map(e=>({k:e.k,p:g2(e.p)})),water:u.water.map(g2),compounds:u.compounds.map(g2),quay:g2(u.quay),bank:g2(u.bank)};d.land=[...d.quay,[6e3,2700],[6e3,-6e3],[-6e3,-6e3],[-6e3,-760]];let f=d.near=w2(d.roads),p=new C2,m=p4(),[h,g]=await Promise.all([v4(),wy()]),_=new Map;for(let e of d.buildings){let t=1e9,n=-1e9,r=1e9,i=-1e9;for(let a of e.p)t=Math.min(t,a[0]),n=Math.max(n,a[0]),r=Math.min(r,a[1]),i=Math.max(i,a[1]);for(let a=Math.floor((t-2)/50);a<=(n+2)/50;a++)for(let t=Math.floor((r-2)/50);t<=(i+2)/50;t++){let n=a+`,`+t;_.has(n)||_.set(n,[]),_.get(n).push(e.p)}}let v=(e,t)=>(_.get(Math.floor(e/50)+`,`+Math.floor(t/50))||[]).some(n=>_2(e,t,n)),y=(e,t,n=.8)=>{var r;return v(e,t)||v(e+n,t)||v(e-n,t)||v(e,t+n)||v(e,t-n)||Math.hypot(e-806,t+734)<20||!!((r=d.kept)!=null&&r.call(d,e,t))};await gx(`Paving the streets`,20);let b=x4(n,t,m),x=l3(n,d,m,h);await gx(`Raising 7,669 buildings`,35),p.tag=`wall`;let S=v3(n,d,p,m,h);await gx(`Building Patuxai and the temples`,55);let C=g6(n,d,p,m,h);await gx(`Stacking That Dam`,64),n6(n,d,p),await gx(`Planting trees`,70),p.tag=`tree`;let w=T3(n,d,p,f,y,m,h);await gx(`Parking the tuk-tuks`,82),p.tag=`street`;let T=pb(n,d,p,f,y,g);for(let e=1;e<d.quay.length;e++)p.wall(d.quay[e-1],d.quay[e]);p.tag=`stall`;let E=tx(n,d,p,f,y,T,g),D=ax(n,d),O=vb(n),k={x:0,z:0,a:0,v:0,st:0,lean:0,yaw:0,pitch:0,t:0,dist:0,shake:0},A=(e,t)=>!v(e,t)&&_2(e,t,d.land),j=null,M=(e,t,n,r)=>{if(j!=null&&j.busy())return;let i=f(e,t,e=>e.k>0)||d.roads.filter(e=>e.k>1).flatMap(n=>n.p.map(r=>({x:r[0],z:r[1],d:Math.hypot(r[0]-e,r[1]-t),r:n,dx:0,dz:1}))).reduce((e,t)=>e.d<t.d?e:t);if(!r||v(e,t)){n===void 0&&(n=Math.atan2(i.dx,i.dz));let r=[.22,0,-.22,.4].map(e=>{let t=i.r.w*e,n={x:i.x-i.dz*t,z:i.z+i.dx*t};for(let e=0;e<4;e++)p.push(n,.6);return n}).find(e=>A(e.x,e.z));if(!r)return;({x:e,z:t}=r)}let a={x:e,z:t};for(let e=0;e<4;e++)p.push(a,.6);Object.assign(k,{x:a.x,z:a.z,a:n??k.a,v:0,st:0,yaw:0,pitch:0}),j==null||j.arrived()};M.see=e=>{let[t,n]=e.to,r=null;for(let e=26;e<95;e+=6)for(let i=0;i<36;i++){let a=f(t+Math.sin(i/5.73)*e,n+Math.cos(i/5.73)*e,e=>e.k>0);if(!a||a.d>0)continue;let o=a.r.w*.22,s=a.x-a.dz*o,c=a.z+a.dx*o,l=Math.hypot(t-s,n-c),u=0;for(let e=2;e<l-4;e+=2){let r=s+(t-s)*e/l,i=c+(n-c)*e/l;v(r,i)&&(d.buildings.some(e=>e.o&&(e.s===3||e.s===5)&&Math.hypot(e.o.cx-t,e.o.cz-n)<25&&_2(r,i,e.p))||(u+=6))}let p=u+Math.abs(l-48)*.1;(!r||p<r.sc)&&(r={sc:p,x:s,z:c})}if(!r)return M(e.x,e.z);M(r.x,r.z,Math.atan2(t-r.x,n-r.z),!0)},M(ox[0].x,ox[0].z,ox[0].a,!0);let N=sx(d,M);await gx(`Waiting for the light`,92);let P=`day`,F=`Breeze`,I=i4(n,w),ee=u4(n,T,d.roads,m),te=[`day`,`sunset`,`night`],ne=[`Breeze`,`Wind`,`Rain`],re=(e,t)=>e[(e.indexOf(t)+1)%e.length],ie=new Set,ae=(...e)=>e.some(e=>ie.has(e)),L=`cover`,R=0,oe=0,se,ce=e=>{let t=hx(`#cap`);t.textContent=e,t.classList.add(`show`),clearTimeout(se),se=setTimeout(()=>t.classList.remove(`show`),7e3)},le=hx(`#travel`),ue=`ride`,de=Ty(n,g,`bicycle`,1),fe=Ty(n,g,`compact`,1),pe=new J,me=new Y(`#397b77`);function he(e,t=k,n=me){pe.makeRotationY(t.a).setPosition(t.x,0,t.z),e.begin(),e.add(pe,n),e.end()}let ge={ride:null,drive:null};function _e(e,t){for(let n of e)for(let e of[0,Math.PI,Math.PI/2,-Math.PI/2,.8,-.8,2.4,-2.4]){let r=k.x+n*Math.cos(k.a+e),i=k.z-n*Math.sin(k.a+e);if(A(r,i)&&!p.push({x:r,z:i},t)&&!T.bump({x:r,z:i}))return{x:r,z:i,a:k.a}}}ge.drive=_e([5,7,10,14],2.2),ge.drive&&he(fe,ge.drive);let z=null,ve=new Map;function ye(){let e=null,t=1/0;function n(n,r,i){if(!n)return;let a=n.x-k.x,o=n.z-k.z;if(Math.abs(a)>i||Math.abs(o)>i)return;let s=a*a+o*o;s<=i*i&&s<t&&(e=r,t=s)}n(ge.ride,`ride`,1.8),n(ge.drive,`drive`,2.8);for(let e of T.parkedVehicles)e.occupied||n(e,e,e.kind===`scooter`?1.8:2.8);return e}function be(e){return{scooter:`motorbike`,pickup:`pickup`,van:`van`,tuktuk:`tuk-tuk`}[e==null?void 0:e.kind]||`car`}let xe=r2(n,g),Se=le.querySelector(`span`);j={busy:()=>xe.active,arrived(){ue!==`ride`&&(ge.ride=_e(ue===`drive`?[2.4,3,4.5]:[1.3,1.6,2.2,3,4.5],.4)||{x:k.x,z:k.z,a:k.a},he(de,ge.ride),de.im.visible=!0)}};function Ce(){if(ue!==`drive`||(z==null?void 0:z.kind)===`scooter`)return{radius:.5,reach:0,extra:0};let[e,,t]=g.vehicles[(z==null?void 0:z.m)||`compact`].size,n=Math.min(1.1,e/2);return{radius:n,reach:Math.max(0,t/2-n),extra:Math.max(0,n-.45)}}let we={ride:[`pedal`,`steer`,`brake`,`faster`],walk:[`walk`,`turn`,`step back`,`run`],drive:[`drive`,`steer`,`brake`,`faster`]};function Te(){document.querySelectorAll(`#keys [data-word]`).forEach((e,t)=>{e.textContent=we[ue][t]});let e=hx(`#keys`);document.body.classList.remove(`pedalled`),e.style.animation=`none`,e.offsetWidth,e.style.animation=``}function Ee(){let e=!xe.active&&L===`ride`&&!N.open,t=ue===`walk`?ye():`walk`,n;le.hidden=!e||!t,le.hidden||(n=ue===`walk`?t===`ride`?`Get on bike`:t.kind===`scooter`?`Get on motorbike`:`Enter `+be(t):ue===`ride`?`Get off bike`:(z==null?void 0:z.kind)===`scooter`?`Get off motorbike`:`Exit `+be(z),Se.textContent!==n&&(Se.textContent=n))}function et(){if(xe.active||L!==`ride`||N.open)return;let e=ue===`walk`?ye():`walk`;if(!e)return;let t={x:k.x,z:k.z},r;if(e===`walk`){let e=ue===`drive`&&(z==null?void 0:z.kind)!==`scooter`?1.85:1;if(!(r=_e([e,e+.5],.4))){ce(`Move to a clearer spot to park.`);return}}function i(){if(e===`walk`)z?(T.returnParked(z,k),ve.get(z.m).im.visible=!1,z=null):(ge[ue]={x:k.x,z:k.z,a:k.a},he(ue===`ride`?de:fe)),Object.assign(k,r);else if(typeof e==`object`){z=e,T.collectParked(e),Object.assign(k,{x:e.x,z:e.z,a:e.a}),ve.has(e.m)||ve.set(e.m,Ty(n,g,e.m,1));let t=ve.get(e.m);t.im.visible=!0,he(t,k,e.c)}else Object.assign(k,ge[e]),ge[e]=null;k.v=k.lean=k.st=k.yaw=k.pitch=0,ue=z?`drive`:e,Ee(),de.im.visible=ue!==`ride`,ce((z==null?void 0:z.kind)===`scooter`?`Motorbike · Accelerate to ride.`:{walk:`Walking · Move forward or back and turn to look around.`,ride:`On the bike · Pedal to move.`,drive:`Driving · Accelerate to move and brake to stop.`}[ue]),Te(),le.blur(),document.body.classList.remove(`menu`),hx(`#more`).setAttribute(`aria-expanded`,`false`)}let a=e===`walk`;if(!(a?ue===`drive`:e!==`ride`)){i();return}a||i();let o=z?ve.get(z.m):fe;k.v=0,xe.start(k,a?r:t,o,(z==null?void 0:z.m)||`compact`,(z==null?void 0:z.c)||me,!a,()=>{a&&i()}),Ee()}le.onclick=et;let tt=lx({city:d,street:T,bots:E,places:ox,s:k,caption:ce}),nt=()=>{E.ring(),tt.greet()},B=ux({hello:nt,awake:tt.start}),rt=fx({bots:E,s:k,sound:tt}),it=mx({door:d.cde,bots:E,camera:r,sound:tt,s:k});function at(){t4.value=Number(F===`Rain`),b.set(P),S.lighting();for(let e of document.querySelectorAll(`[data-time]`))e.setAttribute(`aria-pressed`,e.dataset.time===P);hx(`#light`).textContent={day:`Daylight`,sunset:`Sunset`,night:`Night`}[re(te,P)],hx(`#weather`).textContent=hx(`#forecast`).textContent=F}let V=()=>{P=re(te,P),at()},ot=()=>{F=re(ne,F),at()};at();let H=()=>{if(L===`cover`&&window.started){L=`fly`,R=0,document.body.classList.add(`riding`),hx(`#free`).blur(),m2();try{tt.start()}catch(e){console.warn(e)}}};for(let e of document.querySelectorAll(`[data-time]`))e.onclick=()=>{P!==e.dataset.time&&(P=e.dataset.time,at())};hx(`#weather`).onclick=hx(`#forecast`).onclick=e=>{ot(),e.currentTarget.blur()},hx(`#free`).onclick=()=>H(),hx(`#light`).onclick=e=>{V(),e.currentTarget.blur()},hx(`#mini`).onclick=()=>N.toggle(),hx(`#road`).onclick=()=>M(k.x,k.z);let st=()=>{hx(`#pic`).textContent=i?`Picture: sharp`:`Picture: smooth`};st(),hx(`#pic`).onclick=()=>{i=!i;try{localStorage.setItem(`picture`,i?`sharp`:`smooth`)}catch{}st(),i&&c2(!1),o=a(i?21e5:1e6),c()};let ct=()=>{hx(`#snd`).textContent=tt.on?`Sound on`:`Sound off`,hx(`#snd`).setAttribute(`aria-pressed`,tt.on)};hx(`#snd`).onclick=e=>{tt.toggle(),ct(),e.currentTarget.blur()},ct(),hx(`#close`).onclick=()=>N.toggle(!1),addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||e.altKey||(/^(Arrow|Space)/.test(e.code)&&e.target.tagName!==`BUTTON`&&e.preventDefault(),e.repeat||(e.target.tagName!==`BUTTON`||e.code!==`Space`&&e.code!==`Enter`)&&(L===`cover`?(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),H()):xe.active||(e.code===`KeyE`?et():(ie.add(e.code),e.code===`KeyM`&&N.toggle(),e.code===`Escape`&&N.toggle(!1),tt.start(),e.code===`Space`&&nt(),e.code===`KeyR`&&M(k.x,k.z),e.code===`KeyT`&&V(),e.code===`KeyF`&&ot()))))}),addEventListener(`keyup`,e=>ie.delete(e.code)),addEventListener(`blur`,()=>{ie.clear(),B.clear()});let lt=null;hx(`#view`).onpointerdown=e=>{lt||(lt=[...p2(e),e.pointerId],hx(`#view`).setPointerCapture(e.pointerId))},hx(`#view`).onpointermove=e=>{if(!lt||e.pointerId!==lt[2])return;let[t,n]=p2(e);k.yaw=Math.max(-2.6,Math.min(2.6,k.yaw+(t-lt[0])*.004)),k.pitch=Math.max(-.7,Math.min(1,k.pitch+(n-lt[1])*.003)),lt=[t,n,e.pointerId],oe=0},hx(`#view`).onpointerup=hx(`#view`).onpointercancel=e=>{lt&&e.pointerId===lt[2]&&(lt=null)};let ut=e=>{let t=ae(`KeyW`,`ArrowUp`)||B.gas,n=ae(`KeyS`,`ArrowDown`)||B.brake,r=+!!ae(`KeyA`,`ArrowLeft`)-!!ae(`KeyD`,`ArrowRight`)||B.turn,i=ae(`ShiftLeft`,`ShiftRight`)||B.fast,a=ue===`drive`?i?17:11:i?13:B.gas?B.top:7.5;if(t&&!a2&&!document.body.classList.contains(`pedalled`)&&document.body.classList.add(`pedalled`),ue===`walk`)k.v+=((t?i?3.5:1.65:n?-1.15:0)-k.v)*(1-Math.exp(-14*e)),k.a+=r*2.1*e;else{t&&k.v<a?k.v=Math.min(a,k.v+(k.v<0?6:3.2*(1.1-k.v/(a+1)))*e):n?k.v=k.v>.05?Math.max(0,k.v-7*e):Math.max(-1.6,k.v-1.5*e):k.v*=Math.exp(-(k.v>a?.9:.28)*e);let i=.62/(1+Math.abs(k.v)*.26);k.st+=(r*i-k.st)*(1-Math.exp(-e*5)),k.a+=k.v/(ue===`drive`?2.4:1.1)*Math.tan(k.st)*e,ue===`ride`&&(k.lean+=(Math.atan(k.v*k.v/1.1*Math.tan(k.st)/9.8)*.55-k.lean)*(1-Math.exp(-e*6)))}let o=Ce(),s=null,c=null,l=Math.abs(k.v),u=Math.ceil(l*e/.3)||1;for(let t=0;t<u;t++){let t={x:k.x+Math.sin(k.a)*k.v*e/u,z:k.z+Math.cos(k.a)*k.v*e/u},n=t.x,r=t.z;p.last=null;for(let e=0;e<2;e++)for(let n of o.reach?[o.reach,0,-o.reach]:[0]){let r=Math.sin(k.a)*n,i=Math.cos(k.a)*n,a={x:t.x+r,z:t.z+i};p.push(a,o.radius),e||(s=T.bump(a,o.extra)||s),t.x=a.x-r,t.z=a.z-i}c||(c=p.last),t.x=Math.max(-1560,Math.min(1680,t.x)),t.z=Math.max(-1420,Math.min(1560,t.z));let i=Math.hypot(t.x-n,t.z-r);if(i>.001){let e=(t.x-n)/i,a=(t.z-r)/i,o=-(e*Math.sin(k.a)+a*Math.cos(k.a))*Math.sign(k.v||1);o>.25&&(Math.abs(k.v)>2&&(k.shake=.25),k.v*=Math.max(0,1-o*.9),k.a+=(Math.sin(k.a)*a-Math.cos(k.a)*e>0?-1:1)*.03*(1-o*.5))}_2(t.x,t.z,d.land)&&(k.x=t.x,k.z=t.z)}rt.step(s,c,l,o.reach),k.dist+=k.v*e,k.shake*=Math.exp(-e*6),oe+=e,!lt&&oe>1.2&&Math.abs(k.v)>1&&(k.yaw*=Math.exp(-e*2),k.pitch*=Math.exp(-e*2))},dt=new Er(0,0,0,`YXZ`),ft=new q,pt=new xn,mt=new xn,ht=new J,gt=new q,_t=new q,vt=new q(0,1,0),yt=4.8,bt=()=>{O.root.position.set(k.x,0,k.z),O.root.rotation.set(0,k.a,-k.lean,`YXZ`),O.front.rotation.y=k.st*.9,O.wh.rotation.x=k.dist/.33;let e=Math.sin(k.dist*1.9)*.008*Math.min(1,Math.abs(k.v)/3),t=Math.sin(k.lean)*1.3;if(ft.set(k.x+Math.cos(k.a)*(t+e)-Math.sin(k.a)*.2,1.6+e*.6+(Math.random()-.5)*k.shake*.1,k.z-Math.sin(k.a)*(t+e)-Math.cos(k.a)*.2),dt.set(-.135-k.pitch,k.a+Math.PI+k.yaw+k.st*.25,k.lean*.55),ue===`drive`){z?he(ve.get(z.m),k,z.c):he(fe);let e=4.8;for(let t=.6;t<=5.4;t+=.4)if(v(k.x-t*Math.sin(k.a),k.z-t*Math.cos(k.a))){e=Math.max(.3,t-.9);break}yt=Math.min(e,yt+(e-yt)*.08),ft.set(k.x-yt*Math.sin(k.a),2.75,k.z-yt*Math.cos(k.a)),dt.set(-.23-k.pitch,k.a+Math.PI+k.yaw,0)}else ue===`walk`&&(ft.y=1.68+Math.sin(k.dist*4)*.025);pt.setFromEuler(dt)},xt=e=>{let t=2.05+Math.sin(e*.05)*.22;gt.set(806+Math.sin(t)*86,32,-734+Math.cos(t)*86);let n=Math.min(42,r.aspect*23);_t.set(806-Math.cos(t)*n,14,-734+Math.sin(t)*n),mt.setFromRotationMatrix(ht.lookAt(gt,_t,vt))},St=``,Ct=()=>{hx(`#speed`).style.setProperty(`--pace`,Math.min(1,Math.abs(k.v)/13)),hx(`#speed b`).textContent=Math.round(Math.abs(k.v)*3.6);let e=f(k.x,k.z,e=>e.k>0&&(e.lo||e.en)),t=e&&e.d<1?e:f(k.x,k.z,e=>e.lo||e.en),n=t&&t.d<14?t.r:null,r=n?n.lo+n.en:``;r!==St&&(St=r,hx(`#st`).textContent=n?n.lo||n.en:``,hx(`#en`).textContent=n?n.lo?n.en:``:`Vientiane`)},wt=[...document.querySelectorAll(`.hello`)],Tt=new q,Et=()=>{let e=[],t=L===`ride`&&E.greeting()?E.nearest(k.x,k.z,k.a+k.yaw):[];wt.forEach((n,i)=>{let a=t[i];if(a){Tt.set(a.x,1.95,a.z).project(r);let t=Tt.x*d2.w/2,n=Tt.y*d2.h/2;e.some(e=>Math.abs(e[0]-t)<110&&Math.abs(e[1]-n)<44)?a=null:e.push([t,n])}a&&(n.style.transform=`translate(${(Tt.x+1)/2*d2.w}px, ${(1-Tt.y)/2*d2.h}px) translate(-50%, -100%)`),n.classList.toggle(`show`,!!a)})};hx(`#view`).addEventListener(`webglcontextlost`,()=>{t.setAnimationLoop(null),document.hidden||c2(!0),window.stopped(`The graphics stopped. Try again, and the game will use a lighter picture if it needs to.`)});let en=new ym,tn=a2?3:2,nn=a2?26:42,rn=0,U=!1,W=nx({get:()=>o,set:e=>{o=e,c()},lite:e=>(e!==void 0&&(s.lite=e),s.lite),top:()=>a2?a(i?28e5:13e5):Math.min(2,a(u2?13e5:42e5)),...a2&&{slowAt:38,floor:()=>a(i?145e4:7e5)}}),an=e=>{en.update(e);let i=Math.max(0,en.getDelta());document.hidden||W(i);let a=Math.min(.05,i);k.t+=a,L===`ride`&&!xe.active&&!N.open&&ut(a),bt();let o=0;if(L===`ride`)r.position.copy(ft),r.quaternion.copy(pt);else{if(xt(k.t),L===`fly`){R+=Math.min(.25,i)/4.2;let e=R>=1?1:R*R*R*(R*(R*6-15)+10);r.position.lerpVectors(gt,ft,e);let t=Math.sin(Math.PI*e)*75;r.position.x+=t*.585,r.position.z+=t*.81,r.position.y=ft.y+(gt.y-ft.y)*(1-e)**1.5,r.quaternion.slerpQuaternions(mt,pt,e),R>=1&&(L=`ride`,document.body.classList.add(`on`))}else r.position.copy(gt),r.quaternion.copy(mt);o=r.position.y}xe.update(N.open?0:Math.min(i,.15),r,k,ue===`drive`&&(z==null?void 0:z.kind)===`scooter`),O.root.visible=L!==`cover`&&ue===`ride`,O.root.visible&&O.root.updateMatrixWorld();let c=r.position.x,l=r.position.z;(o>=20||rn%tn===1)&&b.follow(L===`cover`?790:c+Math.sin(k.a)*(o>20?0:nn),L===`cover`?-720:l+Math.cos(k.a)*(o>20?0:nn),k.t),w.update(c,l,o),rn%10==0&&(T.show(c,l,o),C.show(c,l,o),a2&&S.show(c,l,o,750));let u=L===`ride`?k.a+k.yaw:null;if(T.tick(a,k.x,k.z,u,E.walkers),I(r,k.t,a,F),ee(r,k,L===`ride`,a,ue!==`walk`),a>0&&E.tick(a,k.x,k.z,k.v,k.a,u),L===`ride`&&it.tick(a),Et(),rt.draw(i,r),L===`ride`&&!U)try{tt.tick(a,{gust:e4.value.y,rain:!!t4.value,sunset:P!==`day`,pedalling:ue!==`ride`||B.gas||ae(`KeyW`,`ArrowUp`),engine:ue===`drive`?/scooter|tuktuk/.test(z==null?void 0:z.kind)?`small`:`big`:null})}catch(e){U=!0,console.warn(e)}x.tick(k.t),rn++%3==0&&(N.draw(k.x,k.z,k.a),Ct(),Ee()),D(c,l,o),t.shadowMap.needsUpdate=o>=20||rn%tn===1%tn,s.render(n,r,k.t)};n.updateMatrixWorld(!0),n.matrixWorldAutoUpdate=!1,(a2||u2)&&(_x(n),s.lite=!0);let on=e=>new Promise(t=>setTimeout(t,e));bt(),xt(0);let sn=(e,t)=>{r.position.copy(e),r.quaternion.copy(t),r.updateMatrixWorld()};sn(gt,mt),b.follow(790,-720,0),w.update(gt.x,gt.z,gt.y),T.show(gt.x,gt.z,gt.y),C.show(gt.x,gt.z,gt.y),a2&&S.show(gt.x,gt.z,gt.y,750);let cn=n.children.filter(e=>e.visible&&!e.isLight),ln=()=>t.getContext().isContextLost();for(let e of cn)e.visible=!1;for(let e=0,i=4;e<cn.length&&!ln();){let a=cn.slice(e,e+i),o=performance.now();e+=i;for(let e of a)e.visible=!0;await Promise.race([t.compileAsync(n,r),on(4e3)]),t.shadowMap.needsUpdate=!0,s.render(n,r,0),sn(ft,pt),s.render(n,r,0),sn(gt,mt),t.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4));for(let e of a)e.visible=!1;let c=performance.now()-o;i=c<200?Math.min(96,i*2):c>500?Math.max(2,i>>1):i,hx(`#load i`).style.width=92+7*Math.min(1,e/cn.length)+`%`,await on(0)}for(let e of cn)e.visible=!0;ln()||(t.setAnimationLoop(an),window.started=!0,await gx(`Ready`,100),document.body.classList.add(`ready`))})().catch(e=>{console.error(e),window.stopped(/WebGL/i.test(e.message)?a2?window.elsewhere:`This browser can’t show 3D graphics. Turn on hardware acceleration in its settings, or use another browser.`:`The city didn’t load. Check your connection and try again.`)});