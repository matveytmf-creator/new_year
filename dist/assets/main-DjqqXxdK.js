import{D as e,E as t,S as h,T as S,_ as i,a,b as o,c as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n,o as g,s as _,t as v,w as y,x as b,y as x}from"./icons-ZB0ylL0Z.js";var r=t(),C=e(),w=[{id:`classic`,title:`Обычный`,ranked:!0,apply:()=>({})},{id:`training`,title:`Тренировка: без соседки, времени больше`,ranked:!1,apply:e=>({neighborEnabled:!1,roundSeconds:Math.min(1800,e.roundSeconds*1.5),fallChance:0,toeChance:0})}],T=e=>w.find(t=>t.id===e)??w[0],E={quality:`auto`,uiScale:1,safeX:0,safeY:0,sensitivity:1,music:1,sfx:1,voice:1,setupDone:!1,matvey:1,matveyOn:!0,animals:1,ambience:1,memes:1,cutscene:1,pip:!0,subtitles:!0,effects:!0,seen:[]},D=()=>{try{return{...E,...JSON.parse(localStorage.getItem(`m31.prefs`)??`{}`)}}catch{return{...E}}},O=e=>localStorage.setItem(`m31.prefs`,JSON.stringify(e)),k={low:{pixelRatio:.85,shadows:!1,lamps:2,mirrorHz:0,outside:0},medium:{pixelRatio:1.25,shadows:!1,lamps:5,mirrorHz:8,outside:1},high:{pixelRatio:2,shadows:!0,lamps:5,mirrorHz:20,outside:2}},A={auto:`Авто`,low:`Экономный`,medium:`Обычный`,high:`Красивый`},j=()=>{let e=matchMedia(`(pointer: coarse)`).matches;return(navigator.hardwareConcurrency??4)<=4?`low`:e?`medium`:`high`},ee=class{level;frames=0;time=0;good=0;fps=60;constructor(e){this.level=e}sample(e){if(this.frames++,this.time+=e,this.time<3)return null;this.fps=this.frames/this.time,this.frames=this.time=0;let t=[`low`,`medium`,`high`],n=t.indexOf(this.level);return this.good=this.fps>57?this.good+1:0,this.fps<45&&n>0?this.level=t[n-1]:this.good>=10&&n<t.indexOf(j())?(this.good=0,this.level=t[n+1]):null}},M=`attached`,te=1e3,ne=1001,re=1002,ie=1003,ae=1004,oe=1005,se=1006,ce=1007,le=1008,ue=1009,de=1010,fe=1011,pe=1012,me=1013,he=1014,ge=1015,_e=1016,ve=1017,ye=1018,be=1020,xe=35902,Se=35899,Ce=1021,we=1022,Te=1023,Ee=1026,et=1027,tt=1028,nt=1029,rt=1030,it=1031,at=1033,ot=33776,st=33777,ct=33778,lt=33779,ut=35840,dt=35841,ft=35842,N=35843,pt=36196,mt=37492,ht=37496,P=37488,gt=37489,F=37490,I=37491,_t=37808,vt=37809,yt=37810,bt=37811,xt=37812,St=37813,Ct=37814,wt=37815,Tt=37816,Et=37817,en=37818,tn=37819,nn=37820,rn=37821,an=36492,on=36494,sn=36495,cn=36283,ln=36284,un=36285,dn=36286,fn=2300,pn=2301,mn=2302,hn=2303,gn=2400,_n=2401,vn=2402,yn=3200,bn=`srgb`,xn=`srgb-linear`,Sn=`linear`,Cn=`srgb`,wn=7680,Tn=35044,En=2e3;function er(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var tr={};function nr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=rr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=rr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ir(...e){let t=e.join(` `);t in tr||(tr[t]=!0,L(...e))}var ar={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cr=1234567,lr=Math.PI/180,ur=180/Math.PI;function dr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sr[e&255]+sr[e>>8&255]+sr[e>>16&255]+sr[e>>24&255]+`-`+sr[t&255]+sr[t>>8&255]+`-`+sr[t>>16&15|64]+sr[t>>24&255]+`-`+sr[n&63|128]+sr[n>>8&255]+`-`+sr[n>>16&255]+sr[n>>24&255]+sr[r&255]+sr[r>>8&255]+sr[r>>16&255]+sr[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function fr(e,t){return(e%t+t)%t}function pr(e,t,n){return(1-n)*e+n*t}function mr(e){return 2**Math.floor(Math.log2(e))}function hr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _r(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vr={DEG2RAD:lr,RAD2DEG:ur,generateUUID:dr,clamp:z,euclideanModulo:fr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pr,damp:function(e,t,n,r){return pr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cr=e);let t=cr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*lr},radToDeg:function(e){return e*ur},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:mr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_r,denormalize:gr},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},br=new V,xr=new yr,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ir(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sr.makeScale(e,t)),this}rotate(e){return ir(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sr.makeRotation(-e)),this}translate(e,t){return ir(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sr=new H,Cr=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wr=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),U=function(){let e={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tr(e.r),e.g=Tr(e.g),e.b=Tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Er(e.r),e.g=Er(e.g),e.b=Er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Sn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xn]:{primaries:t,whitePoint:r,transfer:Sn,toXYZ:Cr,fromXYZ:wr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:r,transfer:Cn,toXYZ:Cr,fromXYZ:wr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),e}();function Tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ei,ti=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ei===void 0&&(ei=er(`canvas`)),ei.width=e.width,ei.height=e.height;let t=ei.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=er(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tr(t[e]/255)*255):t[e]=Tr(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ni=0,ri=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ii(r[t].image)):e.push(ii(r[t]))}else e=ii(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ii(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ai=0,oi=new V,si=class e extends or{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ne,i=ne,a=se,o=le,s=Te,c=ue,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=dr(),this.name=``,this.source=new ri(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oi).x}get height(){return this.source.getSize(oi).y}get depth(){return this.source.getSize(oi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case te:e.x-=Math.floor(e.x);break;case ne:e.x=e.x<0?0:1;break;case re:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case te:e.y-=Math.floor(e.y);break;case ne:e.y=e.y<0?0:1;break;case re:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=300,si.DEFAULT_ANISOTROPY=1;var ci=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},li=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ci(0,0,e,t),this.scissorTest=!1,this.viewport=new ci(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new si({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:se,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ri(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ui=class extends li{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},di=class extends si{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fi=class extends si{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mi.setFromMatrixColumn(e,0).length(),i=1/mi.setFromMatrixColumn(e,1).length(),a=1/mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gi,e,_i)}lookAt(e,t,n){let r=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),vi.crossVectors(n,bi),vi.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),vi.crossVectors(n,bi)),vi.normalize(),yi.crossVectors(bi,vi),r[0]=vi.x,r[4]=yi.x,r[8]=bi.x,r[1]=vi.y,r[5]=yi.y,r[9]=bi.y,r[2]=vi.z,r[6]=yi.z,r[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mi.set(r[0],r[1],r[2]).length(),o=mi.set(r[4],r[5],r[6]).length(),s=mi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hi.copy(this);let c=1/a,l=1/o,u=1/s;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=En,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=En,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mi=new V,hi=new pi,gi=new V(0,0,0),_i=new V(1,1,1),vi=new V,yi=new V,bi=new V,xi=new pi,Si=new yr,Ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Si.setFromEuler(this),this.setFromQuaternion(Si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER=`XYZ`;var wi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ti=0,Ei=new V,ea=new yr,ta=new pi,na=new V,ra=new V,ia=new V,aa=new yr,oa=new V(1,0,0),sa=new V(0,1,0),ca=new V(0,0,1),la={type:`added`},ua={type:`removed`},da={type:`childadded`,child:null},fa={type:`childremoved`,child:null},pa=!0,ma=!0,ha=class e extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ti++}),this.uuid=dr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Ci,r=new yr,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pi},normalMatrix:{value:new H}}),this.matrix=new pi,this.matrixWorld=new pi,this.matrixAutoUpdate=pa,this.matrixWorldAutoUpdate=ma,this.matrixWorldNeedsUpdate=!1,this.layers=new wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(oa,e)}rotateY(e){return this.rotateOnAxis(sa,e)}rotateZ(e){return this.rotateOnAxis(ca,e)}translateOnAxis(e,t){return Ei.copy(e).applyQuaternion(this.quaternion),this.position.add(Ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oa,e)}translateY(e){return this.translateOnAxis(sa,e)}translateZ(e){return this.translateOnAxis(ca,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(ra,na,this.up):ta.lookAt(na,ra,this.up),this.quaternion.setFromRotationMatrix(ta),r&&(ta.extractRotation(r.matrixWorld),ea.setFromRotationMatrix(ta),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,ia),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,aa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ir(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ir(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ir(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ma}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ir(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ma=e}};ha.DEFAULT_UP=new V(0,1,0);var ga=class extends ha{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_a={type:`move`},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ga,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ga,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ga,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_a)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ga;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ya={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ba={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,U.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=U.workingColorSpace){return this.r=e,this.g=t,this.b=n,U.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=U.workingColorSpace){if(e=fr(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sa(i,r,e+1/3),this.g=Sa(i,r,e),this.b=Sa(i,r,e-1/3)}return U.colorSpaceToWorking(this,r),this}setStyle(e,t=bn){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=ya[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return U.workingToColorSpace(Ca.copy(this),e),Math.round(z(Ca.r*255,0,255))*65536+Math.round(z(Ca.g*255,0,255))*256+Math.round(z(Ca.b*255,0,255))}getHexString(e=bn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=U.workingColorSpace){U.workingToColorSpace(Ca.copy(this),t);let n=Ca.r,r=Ca.g,i=Ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=U.workingColorSpace){return U.workingToColorSpace(Ca.copy(this),t),e.r=Ca.r,e.g=Ca.g,e.b=Ca.b,e}getStyle(e=bn){U.workingToColorSpace(Ca.copy(this),e);let t=Ca.r,n=Ca.g,r=Ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ba),this.setHSL(ba.h+e,ba.s+t,ba.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ba),e.getHSL(xa),ba.s===0&&(ba.h=xa.h),xa.s===0&&(xa.h=ba.h);let n=pr(ba.h,xa.h,t),r=pr(ba.s,xa.s,t),i=pr(ba.l,xa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ca=new W;W.NAMES=ya;var wa=class extends ha{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ta=new V,Ea=new V,eo=new V,to=new V,no=new V,ro=new V,io=new V,ao=new V,oo=new V,so=new V,co=new ci,lo=new ci,uo=new ci,fo=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ta.subVectors(e,t),r.cross(Ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ta.subVectors(r,t),Ea.subVectors(n,t),eo.subVectors(e,t);let a=Ta.dot(Ta),o=Ta.dot(Ea),s=Ta.dot(eo),c=Ea.dot(Ea),l=Ea.dot(eo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,to)!==null&&to.x>=0&&to.y>=0&&to.x+to.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,to)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,to.x),s.addScaledVector(a,to.y),s.addScaledVector(o,to.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return co.setScalar(0),lo.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,n),uo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(co,i.x),a.addScaledVector(lo,i.y),a.addScaledVector(uo,i.z),a}static isFrontFacing(e,t,n,r){return Ta.subVectors(n,t),Ea.subVectors(e,t),Ta.cross(Ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ta.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Ta.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;no.subVectors(r,n),ro.subVectors(i,n),ao.subVectors(e,n);let s=no.dot(ao),c=ro.dot(ao);if(s<=0&&c<=0)return t.copy(n);oo.subVectors(e,r);let l=no.dot(oo),u=ro.dot(oo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(no,a);so.subVectors(e,i);let f=no.dot(so),p=ro.dot(so);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ro,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return io.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(io,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(no,a).addScaledVector(ro,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},po=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ho.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ho.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ho.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ho):ho.fromBufferAttribute(r,t),ho.applyMatrix4(e.matrixWorld),this.expandByPoint(ho);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ho),ho.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Co),wo.subVectors(this.max,Co),_o.subVectors(e.a,Co),vo.subVectors(e.b,Co),yo.subVectors(e.c,Co),!ts(es,_o,vo,yo,wo)))return!1;bo.subVectors(vo,_o),xo.subVectors(yo,vo),So.subVectors(_o,yo);let t=[0,-bo.z,bo.y,0,-xo.z,xo.y,0,-So.z,So.y,bo.z,0,-bo.x,xo.z,0,-xo.x,So.z,0,-So.x,-bo.y,bo.x,0,-xo.y,xo.x,0,-So.y,So.x,0];return ts(t,_o,vo,yo,wo)?(To.crossVectors(bo,xo),t=[To.x,To.y,To.z],ts(t,_o,vo,yo,wo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ho).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ho).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mo=[new V,new V,new V,new V,new V,new V,new V,new V],ho=new V,go=new po,_o=new V,vo=new V,yo=new V,bo=new V,xo=new V,So=new V,Co=new V,wo=new V,To=new V,Eo=new V,es=[1,0,0,0,1,0,0,0,1];function ts(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Eo.fromArray(e,a);let o=i.x*Math.abs(Eo.x)+i.y*Math.abs(Eo.y)+i.z*Math.abs(Eo.z),s=t.dot(Eo),c=n.dot(Eo),l=r.dot(Eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ns=new V,rs=new B,is=0,as=class extends or{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:is++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tn,this.updateRanges=[],this.gpuType=ge,this.version=0,this._normalizationScale=e===void 0?void 0:hr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXY(t,rs.x,rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix4(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyNormalMatrix(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.transformDirection(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.array):Math.round(e*t)}},os=class extends as{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ss=class extends as{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cs=class extends as{constructor(e,t,n){super(new Float32Array(e),t,n)}},ls=new po,us=new V,ds=new V,fs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ls.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(us,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(ds)),this.expandByPoint(us.copy(e.center).sub(ds)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ps=0,ms=new pi,hs=new ha,gs=new V,_s=new po,vs=new po,ys=new V,bs=new V,xs=new V,Ss=class e extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=dr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ss:os)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ms.makeRotationFromQuaternion(e),this.applyMatrix4(ms),this}rotateX(e){return ms.makeRotationX(e),this.applyMatrix4(ms),this}rotateY(e){return ms.makeRotationY(e),this.applyMatrix4(ms),this}rotateZ(e){return ms.makeRotationZ(e),this.applyMatrix4(ms),this}translate(e,t,n){return ms.makeTranslation(e,t,n),this.applyMatrix4(ms),this}scale(e,t,n){return ms.makeScale(e,t,n),this.applyMatrix4(ms),this}lookAt(e){return hs.lookAt(e),hs.updateMatrix(),this.applyMatrix4(hs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_s.setFromBufferAttribute(n),this.morphTargetsRelative?(bs.addVectors(this.boundingBox.min,_s.min),xs.addVectors(this.boundingBox.max,_s.max),this.boundingBox.expandByPoint(bs),this.boundingBox.expandByPoint(xs)):(this.boundingBox.expandByPoint(_s.min),this.boundingBox.expandByPoint(_s.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(_s.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vs.setFromBufferAttribute(n),this.morphTargetsRelative?(bs.addVectors(_s.min,vs.min),xs.addVectors(_s.max,vs.max),_s.expandByPoint(bs),_s.expandByPoint(xs)):(_s.expandByPoint(vs.min),_s.expandByPoint(vs.max))}_s.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ys.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ys));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ys.fromBufferAttribute(a,t),o&&(gs.fromBufferAttribute(e,t),ys.add(gs)),r=Math.max(r,n.distanceToSquared(ys))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new as(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new as(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ys.fromBufferAttribute(e,t),ys.normalize(),e.setXYZ(t,ys.x,ys.y,ys.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new as(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cs=new V,ws=new V,Ts=new H,Es=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cs.subVectors(n,t).cross(ws.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ts.getNormalMatrix(e),r=this.coplanarPoint(Cs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ec=0,tc=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=dr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wn,this.stencilZFail=wn,this.stencilZPass=wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nc=new V,rc=new V,ic=new V,ac=new V,oc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nc.copy(this.origin).addScaledVector(this.direction,t),nc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rc.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(rc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ic),o=ac.dot(this.direction),s=-ac.dot(ic),c=ac.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rc).addScaledVector(ic,d),f}intersectSphere(e,t){if(e.radius<0)return null;nc.subVectors(e.center,this.origin);let n=nc.dot(this.direction),r=nc.dot(nc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sc=class extends tc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=new pi,lc=new oc,uc=new fs,dc=new V,fc=new V,pc=new V,mc=new V,hc=new V,gc=new V,_c=new V,vc=new B,yc=new B,bc=new B,xc=new ci,Sc=new ci,Cc=new V,wc=new V,Tc=class extends ha{constructor(e=new Ss,t=new sc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xc.fromBufferAttribute(a[e],t),o?Sc.addScaledVector(xc,r):Sc.addScaledVector(xc.sub(n),r))}n.add(Sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(i),lc.copy(e.ray).recast(e.near),uc.containsPoint(lc.origin)===!1&&(lc.intersectSphere(uc,dc)===null||lc.origin.distanceToSquared(dc)>(e.far-e.near)**2)||(cc.copy(i).invert(),lc.copy(e.ray).applyMatrix4(cc),(n.boundingBox===null||lc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,lc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ec(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ec(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ec(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ec(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ec(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fc),e.getVertexAttribute(`position`,c,pc),e.getVertexAttribute(`position`,l,mc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wc.copy(s),wc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wc);return c<n.near||c>n.far?null:{distance:c,point:wc.clone(),object:e}}(e,t,n,r,fc,pc,mc,Cc);if(u){let t=new V;fo.getBarycoord(Cc,fc,pc,mc,t),i&&(e.getVertexAttribute(`uv`,s,vc),e.getVertexAttribute(`uv`,c,yc),e.getVertexAttribute(`uv`,l,bc),u.uv=new B().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vc),e.getVertexAttribute(`uv1`,c,yc),e.getVertexAttribute(`uv1`,l,bc),u.uv1=new B().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z)),o&&(e.getVertexAttribute(`normal`,s,hc),e.getVertexAttribute(`normal`,c,gc),e.getVertexAttribute(`normal`,l,_c),u.normal=new V().addScaledVector(hc,t.x).addScaledVector(gc,t.y).addScaledVector(_c,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};fo.getNormal(fc,pc,mc,n.normal),u.face=n,u.barycoord=t}return u}var el=new ci,tl=new ci,nl=new ci,rl=new ci,il=new ci,al=new V,ol=new fs,sl=new pi,cl=new oc,ll=class extends Tc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=M,this.bindMatrix=new pi,this.bindMatrixInverse=new pi,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new po),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(r),e.ray.intersectsSphere(ol)!==!1&&(sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl),this.boundingBox===null||cl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(il.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,il),n.x=il.x,n.y=il.y,n.z=il.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ci,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tl.fromBufferAttribute(r.attributes.skinIndex,e),nl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(el.copy(t),t.set(0,0,0,0)):(el.set(t.x,t.y,t.z,1),t.set(0,0,0)),el.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nl.getComponent(e);if(r!==0){let i=tl.getComponent(e);rl.copy(el).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rl,r)}}return t.isVector4&&(t.w=el.w),t.applyMatrix4(this.bindMatrixInverse)}},ul=class extends ha{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dl=class extends si{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ie,l=ie,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fl=new pi,pl=new pi,ml=class e{constructor(e=[],t=[]){this.uuid=dr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new pi)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new pi;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pl;fl.multiplyMatrices(i,t[r]),fl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dl(t,e,e,Te,ge);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new ul),this.bones.push(i),this.boneInverses.push(new pi().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hl=new fs,gl=new B(.5,.5),_l=new V,vl=class{constructor(e=new Es,t=new Es,n=new Es,r=new Es,i=new Es,a=new Es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hl)}intersectsSprite(e){return hl.center.set(0,0,0),hl.radius=.7071067811865476+gl.distanceTo(e.center),hl.applyMatrix4(e.matrixWorld),this.intersectsSphere(hl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_l.x=r.normal.x>0?e.max.x:e.min.x,_l.y=r.normal.y>0?e.max.y:e.min.y,_l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yl=new pi,bl=class e{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vl),n[e].setFromProjectionMatrix(yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xl=class extends tc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new pi,Cl=new oc,wl=new fs,Tl=new V,El=class extends ha{constructor(e=new Ss,t=new xl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tl.fromBufferAttribute(l,n),eu(Tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tl.fromBufferAttribute(l,a),eu(Tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=Cl.distanceSqToPoint(e);if(s<n){let n=new V;Cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tu=class extends si{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ru=class extends si{constructor(e,t,n=he,r,i,a,o=ie,s=ie,c,l=Ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends ru{constructor(e,t=he,n=301,r,i,a=ie,o=ie,s,c=Ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},au=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ou=class e extends Ss{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cs(c,3)),this.setAttribute(`normal`,new cs(l,3)),this.setAttribute(`uv`,new cs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},su=class e extends Ss{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new cs(o,3)),this.setAttribute(`normal`,new cs(s,3)),this.setAttribute(`uv`,new cs(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cu=class e extends Ss{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new cs(a,3)),this.setAttribute(`normal`,new cs(o,3)),this.setAttribute(`uv`,new cs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lu=class e extends Ss{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new cs(u,3)),this.setAttribute(`normal`,new cs(d,3)),this.setAttribute(`uv`,new cs(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends lu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends Ss{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new cs(i,3)),this.setAttribute(`normal`,new cs(i.slice(),3)),this.setAttribute(`uv`,new cs(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fu=class e extends du{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pu=class e extends du{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mu=class e extends Ss{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cs(p,3)),this.setAttribute(`normal`,new cs(m,3)),this.setAttribute(`uv`,new cs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hu=class e extends Ss{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new cs(p,3)),this.setAttribute(`normal`,new cs(m,3)),this.setAttribute(`uv`,new cs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gu=class e extends Ss{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new cs(c,3)),this.setAttribute(`normal`,new cs(l,3)),this.setAttribute(`uv`,new cs(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _u(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yu(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vu(e){let t={};for(let n=0;n<e.length;n++){let r=_u(e[n]);for(let e in r)t[e]=r[e]}return t}function yu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:U.workingColorSpace}var xu={clone:_u,merge:vu},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wu=class extends tc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=Cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_u(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ci().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new pi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tu=class extends wu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Eu=class extends tc{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new W(0xffffff),this.specular=new W(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ed=class extends tc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},td=class extends tc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nd=class extends tc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function id(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ad=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},od=class extends ad{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gn,endingEnd:gn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _n:i=e,o=2*t-n;break;case vn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _n:a=e,s=2*n-t;break;case vn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sd=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cd=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ld=class extends ad{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fd(n,t,g,y,r);i[p]=ud(x,o,_,b,m)}return i}};function ud(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function dd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ud(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=dd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rd(t,this.TimeBufferType),this.values=rd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rd(e.times,Array),values:rd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),id(e.settings)&&(n.settings={inTangents:rd(e.settings.inTangents,Array),outTangents:rd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ld(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fn:t=this.InterpolantFactoryMethodDiscrete;break;case pn:t=this.InterpolantFactoryMethodLinear;break;case mn:t=this.InterpolantFactoryMethodSmooth;break;case hn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fn;case this.InterpolantFactoryMethodLinear:return pn;case this.InterpolantFactoryMethodSmooth:return mn;case this.InterpolantFactoryMethodBezier:return hn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;id(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;id(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,id(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function md(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pd.prototype.ValueTypeName=``,pd.prototype.TimeBufferType=Float32Array,pd.prototype.ValueBufferType=Float32Array,pd.prototype.DefaultInterpolation=pn;var gd=class extends pd{constructor(e,t,n){super(e,t,n)}};gd.prototype.ValueTypeName=`bool`,gd.prototype.ValueBufferType=Array,gd.prototype.DefaultInterpolation=fn,gd.prototype.InterpolantFactoryMethodLinear=void 0,gd.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`color`;var vd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}};vd.prototype.ValueTypeName=`number`;var yd=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yr.slerpFlat(i,0,a,c-o,a,c,s);return i}},bd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yd(this.times,this.values,this.getValueSize(),e)}};bd.prototype.ValueTypeName=`quaternion`,bd.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends pd{constructor(e,t,n){super(e,t,n)}};xd.prototype.ValueTypeName=`string`,xd.prototype.ValueBufferType=Array,xd.prototype.DefaultInterpolation=fn,xd.prototype.InterpolantFactoryMethodLinear=void 0,xd.prototype.InterpolantFactoryMethodSmooth=void 0;var Sd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}};Sd.prototype.ValueTypeName=`vector`;var Cd=class extends ha{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wd=class extends Cd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Td=new pi,Ed=new V,ef=new V,tf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=ue,this.map=null,this.mapPass=null,this.matrix=new pi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nf=new V,rf=new yr,af=new V,of=class extends ha{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new pi,this.projectionMatrix=new pi,this.projectionMatrixInverse=new pi,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nf,rf,af),af.x===1&&af.y===1&&af.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nf,rf,af.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nf,rf,af),af.x===1&&af.y===1&&af.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nf,rf,af.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sf=new V,cf=new B,lf=new B,uf=class extends of{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sf.x,sf.y).multiplyScalar(-e/sf.z),sf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sf.x,sf.y).multiplyScalar(-e/sf.z)}getViewSize(e,t){return this.getViewBounds(e,cf,lf),t.subVectors(lf,cf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},df=class extends tf{constructor(){super(new uf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ff=class extends Cd{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.target=new ha,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new df}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pf=class extends tf{constructor(){super(new uf(90,1,.5,500)),this.isPointLightShadow=!0}},mf=class extends Cd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hf=class extends of{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends tf{constructor(){super(new hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_f=class extends Cd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.target=new ha,this.shadow=new gf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vf=-90,yf=1,bf=class extends ha{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uf(vf,yf,e,t);r.layers=this.layers,this.add(r);let i=new uf(vf,yf,e,t);i.layers=this.layers,this.add(i);let a=new uf(vf,yf,e,t);a.layers=this.layers,this.add(a);let o=new uf(vf,yf,e,t);o.layers=this.layers,this.add(o);let s=new uf(vf,yf,e,t);s.layers=this.layers,this.add(s);let c=new uf(vf,yf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xf=class extends uf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cf=`[^\\[\\]\\.:\\/]`,wf=`((?:WC+[\\/:])*)`.replace(`WC`,Cf),Tf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cf),Ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cf),ep=RegExp(`^`+wf+`([^\\[\\]:\\/]+)?`+Tf+Ef+`$`),tp=[`material`,`materials`,`bones`,`map`],np=[`__proto__`,`constructor`,`prototype`],rp=class{constructor(e,t,n){let r=n||ip.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ip=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sf,``)}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(np.includes(r)||np.includes(n.objectIndex)||np.includes(i)||np.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ap(e,t,n,r){let i=function(e){switch(e){case ue:case de:return{byteLength:1,components:1};case pe:case fe:case _e:return{byteLength:2,components:1};case ve:case ye:return{byteLength:2,components:4};case he:case me:case ge:return{byteLength:4,components:1};case xe:case Se:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Ce:return e*t;case tt:case nt:return e*t/i.components*i.byteLength;case rt:case it:return e*t*2/i.components*i.byteLength;case we:return e*t*3/i.components*i.byteLength;case Te:case at:return e*t*4/i.components*i.byteLength;case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dt:case N:return Math.max(e,16)*Math.max(t,8)/4;case ut:case ft:return Math.max(e,8)*Math.max(t,8)/2;case pt:case mt:case P:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ht:case F:case I:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case en:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case an:case on:case sn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cn:case ln:return Math.ceil(e/4)*Math.ceil(t/4)*8;case un:case dn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ip.Composite=rp,ip.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ip.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ip.prototype.GetterByBindingType=[ip.prototype._getValue_direct,ip.prototype._getValue_array,ip.prototype._getValue_arrayElement,ip.prototype._getValue_toArray],ip.prototype.SetterByBindingTypeAndVersioning=[[ip.prototype._setValue_direct,ip.prototype._setValue_direct_setNeedsUpdate,ip.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_array,ip.prototype._setValue_array_setNeedsUpdate,ip.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_arrayElement,ip.prototype._setValue_arrayElement_setNeedsUpdate,ip.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_fromArray,ip.prototype._setValue_fromArray_setNeedsUpdate,ip.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function op(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},cp=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ou(5,5,5),i=new wu({name:`CubemapFromEquirect`,uniforms:_u(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Tc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=se),new bf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bf(1,10,null),this._boxMesh=new Tc(new ou(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function up(e,t,n){return new cp(e,{minFilter:le,generateMipmaps:t,type:_e,colorSpace:xn,depthBuffer:n})}function dp(e,t,n){return new wu({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fp(e){return dp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pp(e){return dp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mp=256,hp=256,gp=512,_p=class{constructor(e){this._cubeMapGenerator=new lp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mr(6/i),16),mp),o=Math.min(2*a,hp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=up(a,!1,!1),n.texture.minFilter=se);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mr(n),hp),gp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=up(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},vp={basic:{uniforms:vu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:vu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:vu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:vu([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:vu([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:vu([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:vu([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:vu([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:vu([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:vu([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:vu([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:vu([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:vu([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};vp.physical={uniforms:vu([vp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var yp={r:0,b:0,g:0},bp=new pi,xp=new H;xp.set(-1,0,0,0,1,0,0,0,1);function Sp(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _p(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(yp,bu(e)),n.buffers.color.setClear(yp.r,yp.g,yp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Tc(new ou(1,1,1),new wu({name:`BackgroundCubeMaterial`,uniforms:_u(vp.backgroundCube.uniforms),vertexShader:vp.backgroundCube.vertexShader,fragmentShader:vp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xp),l.material.toneMapped=U.getTransfer(i.colorSpace)!==Cn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Tc(new mu(2,2),new wu({name:`BackgroundMaterial`,uniforms:_u(vp.background.uniforms),vertexShader:vp.background.vertexShader,fragmentShader:vp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=U.getTransfer(i.colorSpace)!==Cn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ep(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Es,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var em=256,tm=3,nm=20,rm=256,im=16,am=3,om=new V,sm=new W,cm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=om}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sm));let h=new bf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(em,mr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?em:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=up(e,!1,!1),n=Math.log2(e)-tm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=up(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`),this._integrationMaterial=dp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/im);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-am)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new cm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function um(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ir(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ss:os)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function mm(e,t,n){let r=new WeakMap,i=new ci;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new di(h,p,m,u);g.type=ge,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _m(e,t,n,r,i,a){let o=new ui(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ss;u.setAttribute(`position`,new cs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new cs([0,2,0,0,2,0],2));let d=new Tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tc(u,d),p=new hf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ui(t,n,{type:_e,depthBuffer:!1,stencilBuffer:!1}),c=new ui(t,n,{type:_e,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ru(t,n),a===!0&&(l.format=et,l.type=be)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},U.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vm=new si,ym=new ru(1,1),bm=new iu(1),xm=new di,Sm=new fi,Cm=new tu,wm=[],Tm=[],Em=new Float32Array(16),eh=new Float32Array(9),th=new Float32Array(4);function nh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wm[i];if(a===void 0&&(a=new Float32Array(i),wm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ih(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ah(e,t){let n=Tm[t];n===void 0&&(n=new Int32Array(t),Tm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function oh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rh(n,t))return;e.uniform2fv(this.addr,t),ih(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rh(n,t))return;e.uniform3fv(this.addr,t),ih(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rh(n,t))return;e.uniform4fv(this.addr,t),ih(n,t)}}function uh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ih(n,t)}else{if(rh(n,r))return;th.set(r),e.uniformMatrix2fv(this.addr,!1,th),ih(n,r)}}function dh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ih(n,t)}else{if(rh(n,r))return;eh.set(r),e.uniformMatrix3fv(this.addr,!1,eh),ih(n,r)}}function fh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ih(n,t)}else{if(rh(n,r))return;Em.set(r),e.uniformMatrix4fv(this.addr,!1,Em),ih(n,r)}}function ph(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rh(n,t))return;e.uniform2iv(this.addr,t),ih(n,t)}}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rh(n,t))return;e.uniform3iv(this.addr,t),ih(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rh(n,t))return;e.uniform4iv(this.addr,t),ih(n,t)}}function _h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rh(n,t))return;e.uniform2uiv(this.addr,t),ih(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rh(n,t))return;e.uniform3uiv(this.addr,t),ih(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rh(n,t))return;e.uniform4uiv(this.addr,t),ih(n,t)}}function xh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xh(ym):vm,n.setTexture2D(t||a,i)}function Ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sm,i)}function wh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xh(bm):Cm,n.setTextureCube(t||a,i)}function Th(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xm,i)}function Eh(e,t){e.uniform1fv(this.addr,t)}function eg(e,t){let n=nh(t,this.size,2);e.uniform2fv(this.addr,n)}function tg(e,t){let n=nh(t,this.size,3);e.uniform3fv(this.addr,n)}function ng(e,t){let n=nh(t,this.size,4);e.uniform4fv(this.addr,n)}function rg(e,t){let n=nh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ig(e,t){let n=nh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ag(e,t){let n=nh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function og(e,t){e.uniform1iv(this.addr,t)}function sg(e,t){e.uniform2iv(this.addr,t)}function cg(e,t){e.uniform3iv(this.addr,t)}function lg(e,t){e.uniform4iv(this.addr,t)}function ug(e,t){e.uniform1uiv(this.addr,t)}function dg(e,t){e.uniform2uiv(this.addr,t)}function fg(e,t){e.uniform3uiv(this.addr,t)}function pg(e,t){e.uniform4uiv(this.addr,t)}function mg(e,t,n){let r=this.cache,i=t.length,a=ah(n,i),o;rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xh(ym):vm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hg(e,t,n){let r=this.cache,i=t.length,a=ah(n,i);rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sm,a[e])}function gg(e,t,n){let r=this.cache,i=t.length,a=ah(n,i),o;rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xh(bm):Cm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _g(e,t,n){let r=this.cache,i=t.length,a=ah(n,i);rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xm,a[e])}var vg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return oh;case 35664:return sh;case 35665:return ch;case 35666:return lh;case 35674:return uh;case 35675:return dh;case 35676:return fh;case 5124:case 35670:return ph;case 35667:case 35671:return mh;case 35668:case 35672:return hh;case 35669:case 35673:return gh;case 5125:return _h;case 36294:return vh;case 36295:return yh;case 36296:return bh;case 35678:case 36198:case 36298:case 36306:case 35682:return Sh;case 35679:case 36299:case 36307:return Ch;case 35680:case 36300:case 36308:case 36293:return wh;case 36289:case 36303:case 36311:case 36292:return Th}}(t.type)}},yg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Eh;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return rg;case 35675:return ig;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return sg;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}(t.type)}},bg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xg=/(\w+)(\])?(\[|\.)?/g;function Sg(e,t){e.seq.push(t),e.map[t.id]=t}function Cg(e,t,n){let r=e.name,i=r.length;for(xg.lastIndex=0;;){let a=xg.exec(r),o=xg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sg(n,l===void 0?new vg(s,e,t):new yg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bg(s),Sg(n,e)),n=e}}}var wg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Eg=37297,e_=0,t_=new H;function n_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i_=new V;function a_(e){return e!==``}function o_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function l_(e){return e.replace(c_,u_)}function u_(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l_(n)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f_(e){return e.replace(d_,p_)}function p_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var h_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g_={302:`ENVMAP_MODE_REFRACTION`},__={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:__[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a_).join(`
`)).length>0&&(g+=`
`)):(h=[m_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a_).join(`
`),g=[m_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){U._getMatrix(t_,U.workingColorSpace,e);let t=`mat3( ${t_.elements.map(e=>e.toFixed(4))} )`;switch(U.getTransfer(e)){case Sn:return[t,`LinearTransferOETF`];case Cn:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(U.getLuminanceCoefficients(i_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i_.x.toFixed(4)}, ${i_.y.toFixed(4)}, ${i_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a_).join(`
`)),o=l_(o),o=o_(o,n),o=s_(o,n),s=l_(s),s=o_(s,n),s=s_(s,n),o=f_(o),s=f_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tg(i,i.VERTEX_SHADER,v),x=Tg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n_(i,b,`vertex`),n=n_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Eg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y_=0,b_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x_(e),t.set(e,n)),n}},x_=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function S_(e,t,n,r,i,a){let o=new wi,s=new b_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,N=!!i.extensions,pt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:U.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?mt.length-1:null,envMapSize:ae?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&U.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&U.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vp[t];n=xu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w_),r.length>1&&r.sort(t||T_),i.length>1&&i.sort(t||T_)}}}function e1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E_,e.set(t,[i])):n>=r.length?(i=new E_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var n1=0;function r1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i1(e){let t=new t1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new pi,o=new pi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a1(e){let t=new i1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a1(e),t.set(n,[a])):r>=i.length?(a=new a1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
}`,l1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],u1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],d1=new pi,f1=new V,p1=new V;function m1(e,t,n){let r=new vl,i=new B,a=new B,o=new ci,s=new td,c=new nd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:s1,fragmentShader:c1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ss;m.setAttribute(`position`,new as(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Tc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ui(i.x,i.y,{format:rt,type:_e,minFilter:se,magFilter:se,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ru(i.x,i.y,ge),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie}else l.isPointLight?(d.map=new cp(i.x),d.map.depthTexture=new iu(i.x,he)):(d.map=new ui(i.x,i.y),d.map.depthTexture=new ru(i.x,i.y,he)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ee,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=se,d.map.depthTexture.magFilter=se):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f1.setFromMatrixPosition(l.matrixWorld),e.position.copy(f1),p1.copy(e.position),p1.add(l1[t]),e.up.copy(u1[t]),e.lookAt(p1),e.updateMatrixWorld(),n.makeTranslation(-f1.x,-f1.y,-f1.z),d1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ui(i.x,i.y,{format:rt,type:_e}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h1(e,t){let n=new function(){let t=!1,n=new ci,r=null,i=new ci(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ar[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ci().fromArray(ne),ae=new ci().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):er(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Sn:U.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(me(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===et,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let de={[te]:e.REPEAT,[ne]:e.CLAMP_TO_EDGE,[re]:e.MIRRORED_REPEAT},fe={[ie]:e.NEAREST,[ae]:e.NEAREST_MIPMAP_NEAREST,[oe]:e.NEAREST_MIPMAP_LINEAR,[se]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[le]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ir(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ie,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ae:ie),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Te(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===et,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ap(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ap(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(U.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _1(e,t){return{convert:function(n,r=``){let i,a=U.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`,b1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wu({vertexShader:v1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tc(new mu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x1=class extends or{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new uf;T.viewport=new ci;let E=new uf;E.viewport=new ci;let D=[T,E],O=new xf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new va,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new va,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new va,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?et:Ee,a=_.stencil?be:he);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:Te,type:ue,depthTexture:new ru(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ui(f.framebufferWidth,f.framebufferHeight,{format:Te,type:ue,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ur*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new op;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new uf,o.layers.enable(n),o.viewport=new ci,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new au,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},S1=new pi,C1=new H;C1.set(-1,0,0,0,1,0,0,0,1);function w1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function T1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e0=null,t0=class{constructor(e={}){let{canvas:t=function(){let e=er(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ue}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([at,it,nt]),g=new Set([ue,he,pe,be,ve,ye]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=bn;let j=0,ee=0,M=null,te=-1,re=null,ie=new ci,ae=new ci,oe=null,ce=new W(0),de=0,fe=t.width,me=t.height,ge=1,xe=null,Se=null,Ce=new ci(0,0,fe,me),we=new ci(0,0,fe,me),Te=!1,Ee=new vl,et=new bl,tt=!1,ot=!1,st=new pi,ct=new V,lt=new ci,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return M===null?ge:1}let N=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,P,gt,F,I,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),N===null){let t=`webgl2`;if((N=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),R(`WebGLRenderer: `+e.message),e}function cn(){mt=new um(N),mt.init(),an=new _1(N,mt),ht=new Tp(N,mt,e,an),P=new h1(N,mt),ht.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),gt=new pm(N),F=new C_,I=new g1(N,mt,P,F,ht,an,gt),_t=new lm(T),vt=new sp(N),on=new Cp(N,vt),yt=new dm(N,vt,gt,on),bt=new hm(N,yt,vt,on,gt),tn=new mm(N,ht,I),Tt=new Ep(F),xt=new S_(T,_t,mt,ht,on,Tt),St=new w1(T,F),Ct=new e1,wt=new o1(mt),en=new Sp(T,_t,P,bt,p,s),Et=new m1(T,bt,ht),sn=new T1(N,gt,ht,P),nn=new wp(N,mt,gt),rn=new fm(N,mt,gt),gt.programs=xt.programs,T.capabilities=ht,T.extensions=mt,T.properties=F,T.renderLists=Ct,T.shadowMap=Et,T.state=P,T.info=gt}m!==1009&&(w=new _m(m,t.width,t.height,o,r,i));let ln=new x1(T,N);function un(e){e.preventDefault(),nr(`WebGLRenderer: Context Lost.`),E=!0}function dn(){nr(`WebGLRenderer: Context Restored.`),E=!1;let e=gt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),gt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function mn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=ln,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(fe,me,!1))},this.getSize=function(e){return e.set(fe,me)},this.setSize=function(e,n,r=!0){ln.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,me=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*ge,me*ge).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,me=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),P.viewport(ie.copy(Ce).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.scissor(ae.copy(we).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){P.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),w!==null&&w.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),I.dispose(),F.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),on.dispose(),sn.dispose(),xt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:U.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(tt===!0&&(ot===!0||e!==re)){let t=e===re&&r.id===te;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):tr(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||re!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,I),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,I),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,I),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,I)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,I),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,I),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(e0===null&&(e0=new dl(E1,16,16,rt,_e),e0.name=`DFG_LUT`,e0.minFilter=se,e0.magFilter=se,e0.wrapS=ne,e0.wrapT=ne,e0.generateMipmaps=!1,e0.needsUpdate=!0),e0)),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&St.refreshFogUniforms(j,a),St.refreshMaterialUniforms(j,r,ge,me,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}wg.upload(N,rr(v),j,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wg.upload(N,rr(v),j,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=vt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*ft()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*ft()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=wt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ot=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,ot))===!0&&Tt.setGlobalState(this.clippingPlanes,t),D!==null&&Et.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new op;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=bt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,lt.z,s,t)}}else a.visible&&b.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),tt===!0&&Tt.setGlobalState(T.clippingPlanes,n),r&&P.viewport(ie.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ui(1,1,{generateMipmaps:!0,type:e?_e:ue,minFilter:le,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:U.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ie;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ce),(de=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),dt&&en.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),tt===!0&&Tt.setGlobalState(T.clippingPlanes,r),Cn(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ce,de),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=ut);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=xt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=wt.get(e,C.length),x.init(t),x.state.textureUnits=I.getTextureUnits(),C.push(x),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(st,En,t.reversedDepth),ot=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,ot),b=Ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,T.sortObjects)}yn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(xe,Se),(dt=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=x.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);dt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(b,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),dt&&en.render(e),xn(b,e,t)}M!==null&&ee===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),on.resetDefaultState(),te=-1,re=null,C.pop(),C.length>0?(x=C[C.length-1],I.setTextureUnits(x.state.textureUnits),tt===!0&&Tt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,P.viewport(ie),P.scissor(ae),P.setScissorTest(oe),te=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(Ce).multiplyScalar(ge).round(),ae.copy(we).multiplyScalar(ge).round(),oe=Te;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ie),P.scissor(ae),P.setScissorTest(oe),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=U._getDrawingBufferColorSpace(e),t.unpackColorSpace=U._getUnpackColorSpace()}},n0={catCalmed:{points:40,max:8},egg:{points:25,max:20},quiet:{points:100,max:1}},r0=[`music`,`alisa`,`matvey`,`animals`,`ambience`,`foley`,`memes`,`cutscene`],i0={cats:`animals`,mouse:`animals`,characters:`matvey`,ambience:`ambience`,memes:`memes`,scenes:`cutscene`,foley:`foley`},a0=`./assets/`,o0=`./`,s0=10,c0=150,l0=`data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==`,u0={step_wood:0,step_tile:0,step_carpet:0,stomp:1,meowLoud:3,radiator:4,gigachad:4,memeSad:5,memeBonk:5,memeHorn:5,win:5,lose:5},d0={bump:.35,meowLoud:1.2,meow:.6,scrub:.09,stir:.4,clink:.25,squeak:.4,scurry:.8,purr:2,hum:4,chop:.08},f0=class{ctx=null;registry={music:[],sounds:{},memes:{}};manifest={};volumes={music:.5,alisa:.9,matvey:.9,animals:.85,ambience:.6,foley:.8,memes:.8,cutscene:.9};muted=!1;missing=new Set;master;muffle;buses;active=[];lastPlayed=new Map;lastFile=new Map;buffers=new Map;listener={x:0,z:0,yaw:0};duck=0;trackIndex=0;playing=!1;element=new Audio;trackStatus=``;held=!1;onMusicChange=()=>{};async loadRegistry(){let e=e=>fetch(a0+e,{cache:`no-cache`}).then(e=>e.json());try{this.registry=await e(`registry.json`)}catch{console.warn(`registry.json не загрузился`)}try{this.manifest=await e(`sounds.json`)}catch{console.warn(`sounds.json не загрузился: эффектов не будет`)}}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let n=t.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=12,this.master=t.createGain(),this.muffle=t.createBiquadFilter(),this.muffle.type=`lowpass`,this.muffle.frequency.value=2e4,this.master.connect(this.muffle).connect(n).connect(t.destination),this.buses=Object.fromEntries(r0.map(e=>{let n=t.createGain();return n.connect(this.master),[e,n]})),t.createMediaElementSource(this.element).connect(this.buses.music),this.element.loop=!1,this.element.addEventListener(`ended`,()=>{this.element.src!==l0&&this.next()}),this.applyVolumes(),this.element.src=l0,this.element.play().catch(()=>{})}this.ctx.state!==`running`&&this.ctx.resume()}applyVolumes(){if(this.ctx){for(let e of r0){let t=e===`music`&&this.duck>0?.35:1,n=this.volumes[e]*t;this.buses[e].gain.setTargetAtTime(Number.isFinite(n)?n:.8,this.ctx.currentTime,.12)}this.master.gain.setTargetAtTime(+!this.muted,this.ctx.currentTime,.05)}}setDucked(e){this.duck=+!!e,this.applyVolumes()}setMuffled(e){this.ctx&&this.muffle.frequency.setTargetAtTime(e?350:2e4,this.ctx.currentTime,.2)}setListener(e,t,n){this.listener={x:e,z:t,yaw:n}}load(e){let t=performance.now(),n=this.buffers.get(e);return n||(n={used:t,seconds:0,data:fetch(e).then(e=>e.ok&&!e.headers.get(`content-type`)?.startsWith(`text/`)?e.arrayBuffer():Promise.reject()).then(e=>this.ctx.decodeAudioData(e)).then(t=>{let n=this.buffers.get(e);return n&&(n.seconds=t.duration*t.numberOfChannels),this.evict(),t}).catch(()=>null)},this.buffers.set(e,n)),n.used=t,n.data}evict(){let e=[...this.buffers.values()].reduce((e,t)=>e+t.seconds,0),t=[...this.buffers.entries()].sort((e,t)=>e[1].used-t[1].used);for(let[n,r]of t){if(e<=c0)break;this.buffers.delete(n),e-=r.seconds}}get cachedSeconds(){return Math.round([...this.buffers.values()].reduce((e,t)=>e+t.seconds,0))}get activeCount(){return this.active.length}files(e){let t=this.registry.sounds[e];return t?[].concat(t).map(e=>a0+e):(this.manifest[e]?.files??[]).map(e=>o0+e)}pick(e,t){let n=Math.floor(Math.random()*t.length);return t.length>1&&n===this.lastFile.get(e)&&(n=(n+1)%t.length),this.lastFile.set(e,n),t[n]}connect(e,t){let n=this.ctx,r=n.createGain(),i=e.volume??1,a=r;if(e.at){let t=e.at.x-this.listener.x,o=e.at.z-this.listener.z,s=Math.hypot(t,o);if(i*=1/(1+s*.28),n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=s<.3?0:Math.max(-.85,Math.min(.85,(t*Math.cos(this.listener.yaw)-o*Math.sin(this.listener.yaw))/s)),r.connect(e),a=e}}return r.gain.value=i,a.connect(this.buses[t]),r}play(e,t={}){let n=this.ctx;if(!n||n.state!==`running`)return;let r=this.files(e);if(!r.length){this.missing.add(e);return}let i=n.currentTime;if(i-(this.lastPlayed.get(e)??-9)<(d0[e]??.05))return;this.lastPlayed.set(e,i),this.active=this.active.filter(e=>e.end>i);let a=u0[e]??2;if(this.active.length>=s0){let e=this.active.reduce((e,t)=>t.priority<e.priority?t:e);if(e.priority>a)return;e.src?.stop(),e.gain.disconnect(),this.active.splice(this.active.indexOf(e),1)}let o=t.channel??i0[this.manifest[e]?.folder??`foley`]??`foley`,s=this.connect(t,o),c={gain:s,end:i+3,priority:a};this.active.push(c);let l=this.pick(e,r),u=i;this.load(l).then(r=>{if(!r)return void this.missing.add(e);if(n.currentTime-u>1.2)return;let i=n.createBufferSource();i.buffer=r,i.playbackRate.value=t.rate??.94+Math.random()*.12,i.connect(s),i.start(),c.src=i,c.end=n.currentTime+r.duration/i.playbackRate.value})}loop(e,t={}){let n=this.ctx,r=this.files(e);if(!n||!r.length)return()=>{};let i=t.channel??i0[this.manifest[e]?.folder??`foley`]??`foley`,a=this.connect(t,i),o=null,s=!1;return this.load(this.pick(e,r)).then(e=>{e&&!s&&(o=n.createBufferSource(),o.buffer=e,o.loop=!0,o.connect(a),o.start())}),()=>{s=!0,a.gain.setTargetAtTime(0,n.currentTime,.15),setTimeout(()=>{o?.stop(),a.disconnect()},600)}}async voice(e,t,n=1){let r=this.ctx;if(!r)return null;let i=await this.load(e);if(!i)return null;let a=r.createBufferSource();return a.buffer=i,a.playbackRate.value=n,a.connect(this.buses[t]),a}stopEffects(){for(let e of this.active)e.src?.stop(),e.gain.disconnect();this.active=[]}get track(){return this.registry.music[this.trackIndex]}select(e){let t=this.registry.music.findIndex(t=>t.id===e);t>=0&&(this.trackIndex=t)}gesture(){this.unlock(),this.playing&&!this.held&&this.element.paused&&this.element.play().then(()=>{this.trackStatus=``,this.onMusicChange()}).catch(()=>{})}async playMenu(e){this.unlock(),this.select(e),await this.playMusic()===!1&&(this.select(`track_02`),await this.playMusic())}async playMusic(){let e=this.track;if(!this.ctx||!e)return;this.held=!1,this.element.pause(),this.playing=!0,this.trackStatus=``;let t=await p0.get(e.id),n=t?URL.createObjectURL(t):null;if(!n&&e.file){let t=await fetch(a0+e.file,{method:`HEAD`}).catch(()=>null);t?.ok&&t.headers.get(`content-type`)?.startsWith(`audio`)&&(n=a0+e.file)}if(this.track===e&&this.playing)return n?(this.element.src=n,this.element.loop=!1,await this.element.play().catch(()=>this.trackStatus=`Браузер не дал включить музыку`)):this.trackStatus=`Файл песни ещё не добавлен — загрузите его в плеере`,this.onMusicChange(),!!n}pauseMusic(){this.playing=!1,this.element.pause(),this.onMusicChange()}holdMusic(e){this.held=e,e?this.element.pause():this.playing&&this.element.play().catch(()=>{})}next(e=1){let t=this.registry.music.length||1;this.trackIndex=(this.trackIndex+e+t)%t,this.playing&&this.playMusic(),this.onMusicChange()}},p0={db(){return new Promise((e,t)=>{let n=indexedDB.open(`matvey31`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`tracks`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})},async get(e){try{let t=await this.db();return await new Promise(n=>{let r=t.transaction(`tracks`).objectStore(`tracks`).get(e);r.onsuccess=()=>n(r.result??null),r.onerror=()=>n(null)})}catch{return null}},async put(e,t){(await this.db()).transaction(`tracks`,`readwrite`).objectStore(`tracks`).put(t,e)}},m0={matvey:`matvey`,guest:`matvey`,neighbor:`alisa`,alisa:`alisa`},h0=5,g0=class{audio;now;random;current=null;matveyEnabled=!0;chatter=1;onStart=()=>{};onEnd=()=>{};last=new Map;variant=new Map;lastMatvey=-99;sources=[];token=0;constructor(e,t=()=>performance.now()/1e3,n=Math.random){this.audio=e,this.now=t,this.random=n}reset(){this.stop(),this.last.clear(),this.lastMatvey=-99}choose(e,t){let n=Math.floor(this.random()*t);return t>1&&n===this.variant.get(e)&&(n=(n+1)%t),this.variant.set(e,n),n}say(e,t={}){let n=[].concat(e).filter(e=>u[e]);if(!n.length)return``;let r=n[0],i=u[r],a=x(r),o=t.priority??i.priority??2,s=this.now();if(a===`matvey`&&!t.force){if(!this.matveyEnabled||s-(this.last.get(r)??-999)<(i.cooldown??0)/this.chatter||o<3&&s-this.lastMatvey<h0/this.chatter||this.random()>(i.chance??1)*Math.min(1,this.chatter))return``}else if(a===`matvey`&&!this.matveyEnabled)return``;if(this.current&&this.current.until>s&&!t.force&&o<=this.current.priority)return``;this.stop(),this.last.set(r,s),a===`matvey`&&(this.lastMatvey=s);let c=n.map(e=>({id:e,i:this.choose(e,u[e].texts.length)})),l=c.map(e=>u[e.id].texts[e.i]).join(` `),d={speaker:a,text:l,ids:n,priority:o,until:s+1+l.length*.075};return this.current=d,this.audio.setDucked(!0),this.onStart(d),this.playChain(c.map(e=>`${a0}voices/${e.id}_${e.i}.mp3`),m0[a],d,++this.token),l}async playChain(e,t,n,r){let i=await Promise.all(e.map(e=>this.audio.voice(e,t))),a=this.audio.ctx;if(r!==this.token||!a)return;let o=a.currentTime;for(let e of i)e&&(e.start(o),o+=e.buffer.duration-.04,this.sources.push(e));this.sources.length&&(n.until=this.now()+(o-a.currentTime))}update(){if(this.current&&this.current.until<=this.now()){let e=this.current;this.current=null,this.sources=[],this.audio.setDucked(!1),this.onEnd(e)}}stop(){this.token++;for(let e of this.sources)try{e.stop()}catch{}if(this.sources=[],this.current){let e=this.current;this.current=null,this.audio.setDucked(!1),this.onEnd(e)}}get subtitle(){return this.current?`${i[this.current.speaker]}: ${this.current.text}`:``}},_0=class{canvas;keys=new Set;joy={x:0,y:0};touchSprint=!1;runToggle=!1;lookX=0;lookY=0;enabled=!1;onKey=()=>{};onClick=()=>{};listeners=[];constructor(e){this.canvas=e;let t=(e,t,n,r)=>{e.addEventListener(t,n,r),this.listeners.push(()=>e.removeEventListener(t,n,r))};t(window,`keydown`,e=>{e.target instanceof HTMLInputElement||(e.repeat||this.onKey(e.code),this.keys.add(e.code),this.enabled&&(e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault())}),t(window,`keyup`,e=>this.keys.delete(e.code)),t(window,`blur`,()=>this.keys.clear()),t(document,`mousemove`,e=>{document.pointerLockElement===this.canvas&&this.enabled&&(this.lookX+=e.movementX,this.lookY+=e.movementY)});let n=null;t(e,`pointerdown`,e=>{if(this.enabled){if(e.pointerType===`mouse`){if(document.pointerLockElement===this.canvas)return this.onClick();this.lock()}n={id:e.pointerId,x:e.clientX,y:e.clientY}}}),t(window,`pointermove`,e=>{if(!n||e.pointerId!==n.id||document.pointerLockElement)return;let t=e.pointerType===`mouse`?1:2.2;this.lookX+=(e.clientX-n.x)*t,this.lookY+=(e.clientY-n.y)*t,n.x=e.clientX,n.y=e.clientY});let r=e=>{n?.id===e.pointerId&&(n=null)};t(window,`pointerup`,r),t(window,`pointercancel`,r)}lock(){if(!matchMedia(`(pointer: coarse)`).matches)try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}has(...e){return e.some(e=>this.keys.has(e))}move(){let e=this.joy.x,t=this.joy.y;this.has(`KeyW`,`ArrowUp`)&&(t+=1),this.has(`KeyS`,`ArrowDown`)&&--t,this.has(`KeyD`,`ArrowRight`)&&(e+=1),this.has(`KeyA`,`ArrowLeft`)&&--e;let n=Math.hypot(e,t);return n>1?{x:e/n,y:t/n}:{x:e,y:t}}get sprint(){return this.touchSprint||this.has(`ShiftLeft`,`ShiftRight`)}takeLook(){let e={x:this.lookX,y:this.lookY};return this.lookX=this.lookY=0,e}clear(){this.keys.clear(),this.joy={x:0,y:0},this.touchSprint=!1,this.takeLook()}dispose(){this.listeners.forEach(e=>e())}};function v0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ss;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=y0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=y0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function y0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ge:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new as(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var b0=new ed({vertexColors:!0}),q=class{parts=[];extra=[];add(e,t,n=0,r=0,i=0,a={}){let o=e.index?e.toNonIndexed():e;o.applyMatrix4(new pi().compose(new V(n,r,i),new yr().setFromEuler(new Ci(a.rx??0,a.ry??0,a.rz??0)),new V(1,1,1)));let s=new W(t),c=o.getAttribute(`position`).count,l=new Float32Array(c*3);for(let e=0;e<c;e++)l.set([s.r,s.g,s.b],e*3);return o.setAttribute(`color`,new as(l,3)),o.deleteAttribute(`uv`),this.parts.push(o),this}box(e,t,n,r,i=0,a=0,o=0,s={}){return this.add(new ou(e,t,n),r,i,a+t/2,o,s)}cyl(e,t,n,r=0,i=0,a=0,o={}){return this.add(new lu(o.top??e,e,t,o.seg??12),n,r,i+t/2,a,o)}ball(e,t,n=0,r=0,i=0,a=[1,1,1]){let o=new hu(e,12,9);return o.scale(...a),this.add(o,t,n,r,i)}ring(e,t,n,r=0,i=0,a=0,o={}){return this.add(new gu(e,t,6,16),n,r,i,a,o)}legs(e,t,n,r,i=.06){for(let a of[-1,1])for(let o of[-1,1])this.box(i,n,i,r,a*(e/2-i),0,o*(t/2-i));return this}child(e,t){return e.name=t,this.extra.push(e),this}group(e=!0){let t=new ga;if(this.parts.length){let n=new Tc(v0(this.parts),b0);n.castShadow=e,n.receiveShadow=!0,t.add(n),this.parts.forEach(e=>e.dispose())}for(let e of this.extra)t.add(e);return t}};function x0(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new nu(i);return a.colorSpace=bn,r&&(a.wrapS=a.wrapT=te,a.repeat.set(...r)),a}function S0(e,t,n,r=!1){let i=r?new ed({map:n,transparent:!0}):new sc({map:n,transparent:!0});return new Tc(new mu(e,t),i)}function C0(e,t){return new Tc(new hu(t,8,6),new sc({color:e}))}var w0=[{id:`living`,name:`Гостиная`,x0:0,x1:5.5,z0:0,z1:4.5,floor:`wood`,wall:0xd9c9a3},{id:`kitchen`,name:`Кухня`,x0:5.5,x1:9.5,z0:0,z1:4.5,floor:`tile`,wall:0xc4d8c9},{id:`corridor`,name:`Коридор`,x0:0,x1:9.5,z0:4.5,z1:6,floor:`lino`,wall:0xd7b98f},{id:`bedroom`,name:`Спальня`,x0:0,x1:4.5,z0:6,z1:10,floor:`wood`,wall:0xaebdd4},{id:`toilet`,name:`Туалет`,x0:4.5,x1:6.5,z0:6,z1:8.4,floor:`tile`,wall:0xbcd9dd},{id:`balcony`,name:`Балкон`,x0:0,x1:4.5,z0:10,z1:11.4,floor:`concrete`,wall:0xcfc9bd}],T0=(e,t)=>w0.find(n=>e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1)?.id??`corridor`,E0=[{axis:`x`,at:0,from:0,to:9.5,openings:[[1.2,3.2,`window`],[6.6,8.2,`window`]]},{axis:`z`,at:0,from:0,to:11.4,openings:[[6.5,7.6,`window`]]},{axis:`z`,at:9.5,from:0,to:6},{axis:`z`,at:5.5,from:0,to:4.5,openings:[[1.4,2.7,`arch`]]},{axis:`x`,at:4.5,from:0,to:9.5,openings:[[2.2,3.3,`door`,`doorLiving`],[6.7,7.8,`door`,`doorKitchen`]]},{axis:`x`,at:6,from:0,to:9.5,openings:[[1.6,2.65,`door`,`doorBedroom`],[5,5.95,`door`,`doorToilet`],[7.9,8.9,`door`,`frontDoor`]]},{axis:`z`,at:4.5,from:6,to:11.4},{axis:`z`,at:6.5,from:6,to:8.4},{axis:`x`,at:8.4,from:4.5,to:6.5},{axis:`x`,at:10,from:0,to:4.5,openings:[[1.2,2.2,`door`,`balconyDoor`],[2.7,3.9,`window`]]},{axis:`x`,at:11.4,from:0,to:4.5,openings:[[.3,4.2,`window`]]}],J=(e,t,n,r,i,a,o={})=>({id:e,name:t,type:n,model:r,x:i,z:a,...o}),ev={solid:!0},tv=-Math.PI/2,nv=Math.PI/2,rv=Math.PI,iv=[J(`sofa`,`Диван`,`furniture`,`sofa`,.55,2.3,{rot:nv,...ev}),J(`tv`,`Телевизор`,`appliance`,`tv`,5.22,3.55,{rot:tv,...ev}),J(`radio`,`Радио`,`appliance`,`radio`,5.2,4.15,{y:.46,rot:tv}),J(`tree`,`Ёлка`,`decor`,`tree`,4.7,.75,ev),J(`garlandBox`,`Коробка с гирляндой`,`item`,`garlandBox`,3.75,.4),J(`table`,`Праздничный стол`,`furniture`,`table`,3.5,2.95,ev),J(`carpet`,`Ковёр`,`decor`,`carpet`,2.6,2.4),J(`shelf`,`Полки`,`furniture`,`shelf`,.62,.22,ev),J(`speaker`,`Алиса`,`appliance`,`speaker`,.35,3.8,ev),J(`plant`,`Фикус`,`decor`,`plant`,.3,4.2,ev),J(`chandelier`,`Люстра`,`decor`,`chandelier`,2.6,2.3,{y:2.2}),J(`underpants`,`Трусы на люстре`,`item`,`underpants`,2.84,2.3,{y:2.1,movable:!0}),J(`radiator`,`Батарея`,`appliance`,`radiator`,2.2,.14),J(`window_living`,`Окно гостиной`,`decor`,`none`,2.2,.12,{y:1.5}),J(`clockWall`,`Часы`,`decor`,`clockWall`,.6,4.41,{y:1.95,rot:rv}),J(`painting`,`Картина с котом`,`decor`,`painting`,.09,2.3,{y:1.75,rot:nv}),J(`candle`,`Свеча`,`item`,`candle`,3.02,3.2,{y:.775}),J(`fridge`,`Холодильник`,`appliance`,`fridge`,9.08,3.9,ev),J(`stove`,`Плита`,`appliance`,`stove`,9.1,2.95,ev),J(`board`,`Разделочная доска`,`item`,`board`,9.1,2.18,ev),J(`kitchenSink`,`Раковина`,`appliance`,`kitchenSink`,9.1,1.32,ev),J(`counter`,`Тумба`,`furniture`,`counter`,9.1,.55,ev),J(`microwave`,`Микроволновка`,`appliance`,`microwave`,9.18,.45,{y:.91}),J(`pepper`,`Острый перец`,`item`,`pepper`,8.95,.8,{y:.91}),J(`kettle`,`Чайник`,`appliance`,`kettle`,9.2,2.5,{y:.91}),J(`breadbox`,`Хлебница`,`item`,`breadbox`,9.2,1.78,{y:.91}),J(`kitchenTable`,`Кухонный стол`,`furniture`,`kitchenTable`,7.2,1.7,ev),J(`bowl`,`Миска с оливье`,`item`,`bowl`,7.35,1.7,{y:.79,movable:!0}),J(`mandarins`,`Мандарины`,`item`,`mandarins`,6.9,1.6,{y:.79}),J(`champagne`,`Шампанское`,`item`,`champagne`,6.82,1.93,{y:.79}),J(`bin`,`Мусорное ведро`,`item`,`bin`,5.85,4.1,ev),J(`calendar`,`Календарь`,`decor`,`calendar`,6.1,.09,{y:1.6}),J(`window_kitchen`,`Окно кухни`,`decor`,`none`,7.4,.12,{y:1.5}),J(`poster`,`Плакат`,`decor`,`poster`,5.59,3.5,{y:1.6,rot:nv}),J(`hallMirror`,`Зеркало в коридоре`,`decor`,`hallMirror`,.09,5.25,{rot:nv}),J(`basket`,`Корзина для вещей`,`item`,`basket`,.4,5.66,ev),J(`cactus`,`Кактус`,`decor`,`cactus`,3.55,5.82),J(`switch_hall`,`Выключатель`,`item`,`switch_hall`,4.1,4.6,{y:1.3}),J(`shoes`,`Обувь`,`item`,`shoes`,7.3,5.72),J(`slippers`,`Тапки`,`item`,`slippers`,6.5,5.45,{rot:.4,movable:!0}),J(`coatrack`,`Вешалка`,`furniture`,`coatrack`,9.2,5.65,ev),J(`umbrella`,`Зонт`,`item`,`umbrella`,9.3,4.75),J(`bed`,`Кровать`,`furniture`,`bed`,.9,8.65,ev),J(`desk`,`Стол`,`furniture`,`desk`,4.1,7.15,{rot:tv,...ev}),J(`computer`,`Компьютер`,`appliance`,`computer`,4.22,7.1,{y:.77,rot:tv}),J(`phone`,`Телефон`,`item`,`phone`,3.95,7.55,{y:.775,rot:tv}),J(`globe`,`Глобус`,`decor`,`globe`,4.2,6.65,{y:.77}),J(`piggybank`,`Копилка`,`item`,`piggybank`,3.95,6.7,{y:.77}),J(`chair`,`Стул`,`furniture`,`chair`,3.4,7.15,{rot:nv,...ev}),J(`mirror`,`Большое зеркало`,`decor`,`mirror`,4.41,8.6,{rot:tv}),J(`wardrobe`,`Шкаф`,`furniture`,`wardrobe`,3.85,9.62,{rot:rv,...ev}),J(`guitar`,`Гитара`,`item`,`guitar`,.25,6.4,{rot:nv}),J(`box`,`Коробка «разобрать в марте»`,`item`,`box`,.4,9.68,ev),J(`window_bedroom`,`Окно спальни`,`decor`,`none`,.12,7.05,{y:1.5}),J(`toilet`,`Унитаз`,`appliance`,`toilet`,5.5,8.02,{rot:rv,...ev}),J(`wcSink`,`Раковина в туалете`,`appliance`,`wcSink`,4.77,7.15,{rot:nv,...ev}),J(`duck`,`Резиновая уточка`,`item`,`duck`,4.73,7.3,{y:.86}),J(`litterbox`,`Кошачий лоток`,`item`,`litterbox`,6.17,6.55),J(`toiletPaper`,`Туалетная бумага`,`item`,`toiletPaper`,6.34,7.75,{y:.75,rot:tv}),J(`freshener`,`Освежитель`,`item`,`freshener`,6.28,8.22),J(`skis`,`Лыжи`,`item`,`skis`,.25,10.55,{rot:nv}),J(`sled`,`Санки`,`item`,`sled`,4.12,10.75),J(`jar`,`Банка огурцов`,`item`,`jar`,3.35,11.15),J(`balconyStool`,`Табурет с цветком`,`decor`,`balconyStool`,.75,11.1,ev),J(`balconyWindow`,`Окно балкона`,`decor`,`none`,2.2,11.3,{y:1.45})],av=[[1.5,1.2],[1.6,3.6],[3.2,1],[4.4,1.9],[4.3,4],[6.3,3.3],[8,3.2],[6.2,.8],[8.2,1],[1.3,5.3],[3.6,5.2],[6,5.1],[8.3,4.95],[2,6.9],[2.4,8.6],[2.7,9.4],[1,7],[5.1,6.8],[1.6,10.7],[3,10.5]],ov={living:[2.4,2],living2:[4.3,2],livingDoor:[2.75,4],arch:[5.5,2.05],kitchen:[6.2,2.4],kitchen2:[8.2,3],kitchenDoor:[7.25,3.9],hallWest:[1,5.25],hallA:[2.6,5.25],hallB:[5.45,5.25],hallC:[7.25,5.25],hallDoor:[8.4,5.3],bedDoor:[2.1,6.3],bedroom:[2.3,7.6],bedroom2:[2.5,9.3],balconyDoor:[1.7,9.8],balcony:[1.9,10.7],toilet:[5.45,6.9]},sv=[[`living`,`living2`],[`living`,`livingDoor`],[`living2`,`arch`],[`arch`,`kitchen`],[`kitchen`,`kitchen2`],[`kitchen`,`kitchenDoor`],[`kitchen2`,`kitchenDoor`],[`livingDoor`,`hallA`],[`kitchenDoor`,`hallC`],[`hallWest`,`hallA`],[`hallA`,`hallB`],[`hallB`,`hallC`],[`hallC`,`hallDoor`],[`hallA`,`bedDoor`],[`bedDoor`,`bedroom`],[`bedroom`,`bedroom2`],[`bedroom2`,`balconyDoor`],[`balconyDoor`,`balcony`],[`hallB`,`toilet`]],cv=()=>{let[e,t]=av[Math.floor(Math.random()*av.length)];return{x:e,z:t}},lv=class{node;path=[];speed=1;phase=0;constructor(e,t,n){this.node=e,e.position.set(t,0,n)}get pos(){return this.node.position}goTo(e){this.path=function(e,t){let n=e=>Object.keys(ov).reduce((t,n)=>Math.hypot(ov[n][0]-e.x,ov[n][1]-e.z)<Math.hypot(ov[t][0]-e.x,ov[t][1]-e.z)?n:t),r=n(e),i=n(t),a=new Map([[r,``]]),o=[r];for(;o.length;){let e=o.shift();for(let[t,n]of sv){let r=t===e?n:n===e?t:null;r&&!a.has(r)&&(a.set(r,e),o.push(r))}}let s=[t];for(let e=i;e;e=a.get(e))s.unshift({x:ov[e][0],z:ov[e][1]});return s}(this.pos,e)}get moving(){return this.path.length>0}dist(e){return Math.hypot(this.pos.x-e.x,this.pos.z-e.z)}face(e,t){let n=Math.atan2(e.x-this.pos.x,e.z-this.pos.z),r=Math.atan2(Math.sin(n-this.node.rotation.y),Math.cos(n-this.node.rotation.y));this.node.rotation.y+=r*Math.min(1,t*10)}walk(e){let t=this.path[0];if(!t)return!1;let n=this.dist(t),r=this.speed*e;return n<=r?(this.pos.x=t.x,this.pos.z=t.z,this.path.shift()):(this.face(t,e),this.pos.x+=(t.x-this.pos.x)/n*r,this.pos.z+=(t.z-this.pos.z)/n*r,this.phase+=r*14),!0}},uv=0xe08a3a,dv=0xb5642a,fv=0xf6e4c8,pv=0xd9607a;function mv(e,t,n=0,r=0,i=0){return e.name=t,e.position.set(n,r,i),e}var hv={wash:3.6,scratch:2.4,stretch:2.6,yawn:1.8,blink:2,headTurn:2.6,knock:2.2,jump:.8,slip:2.4,skid:.9,mouseWatch:2.5,beg:3,roll:4,watch:3,camera:3.5,dreamPaws:3,sofaTry:2.6,offerPaw:2.5,waltz:40,bow:1.6,loaf:4,splat:2},gv=[`wash`,`scratch`,`stretch`,`yawn`,`blink`,`headTurn`,`watch`,`camera`,`roll`,`loaf`],_v=class extends lv{sound;state=`sit`;act=null;actT=0;timer=3;fidget=4;height=0;wantHeight=0;pet=0;meowTimer=0;blinkTimer=2;wasMoving=!1;calm=0;onAct=()=>{};constructor(e){super(function(){let e=new ga,t=mv(new ga,`rig`);e.add(t);let n=new q().ball(.16,uv,0,0,0,[1,.96,1.5]).ball(.12,fv,0,-.05,.12,[.9,.9,1]);for(let e of[-.14,-.04,.06])n.box(.22,.025,.04,dv,0,.133,e);let r=mv(n.group(),`torso`,0,.27,0),i=new q().ball(.135,uv,0,0,0,[1.08,.96,.96]).ball(.068,fv,0,-.048,.092,[1.35,.8,1]).ball(.018,pv,0,-.022,.158);for(let e of[-1,1]){i.ball(.042,0xc8e04a,e*.056,.028,.106).ball(.019,1447450,e*.056,.028,.143,[.6,1.25,1]).ball(.006,0xffffff,e*.05,.04,.16);for(let t of[-.045,-.072])i.box(.13,.004,.004,0xffffff,e*.135,t,.11,{rz:e*(t+.058)*14})}let a=mv(i.group(),`head`,0,.42,.27);for(let e of[-1,1]){let t=new q().add(new uu(.055,.115,4),dv,0,.05).add(new uu(.03,.07,4),pv,0,.04,.022).group();a.add(mv(t,e<0?`earR`:`earL`,e*.078,.09,0));let n=new q().ball(.046,uv,0,-.022,0,[1,.62,.55]).group(!1);a.add(mv(n,e<0?`lidR`:`lidL`,e*.056,.075,.125))}let o=new q().ball(.026,8003376,0,0,0,[1,1,.5]).group(!1);a.add(mv(o,`mouth`,0,-.085,.135));let s=t;for(let e=0;e<3;e++){let t=new q().cyl(.03-e*.003,.14,e===2?dv:uv,0,0,0).ball(.03-e*.003,e===2?fv:uv,0,.14).group();s.add(mv(t,`tail`+e,0,e?.14:.3,e?0:-.22)),s=t}for(let e=0;e<4;e++){let n=e<2,r=new q().cyl(.042,.11,n?uv:dv,0,-.11).ball(n?.045:.065,uv,0,n?-.01:0,0,[1,1,1.2]).group(),i=new q().cyl(.033,.09,uv,0,-.09).ball(.043,fv,0,-.085,.015,[1,.62,1.25]).group();r.add(mv(i,`paw`+e,0,-.1,0)),t.add(mv(r,`leg`+e,e%2?.085:-.085,.2,n?.15:-.15))}return t.add(r,a),e.scale.setScalar(1.15),e}(),3,2),this.sound=e}reset(){this.state=`sit`,this.act=null,this.path=[],this.height=this.wantHeight=this.pet=0,this.calm=25,this.pos.set(2.6,0,6.6)}command(e,t){(this.state!==`meow`||e===`meow`||e===`roam`||e===`scene`)&&(this.state=e,this.act=null,this.wantHeight=0,this.path=[],this.timer=6,e===`table`?(this.goTo({x:3.5,z:2.95}),this.timer=12):e===`block`?this.goTo(t.player.z<4.5?{x:2.75,z:4.5}:{x:5.45,z:5.25}):e===`flee`||e===`mischief`?this.goTo(e===`mischief`?{x:3.5,z:2.9}:cv()):e===`chaseMouse`?this.goTo(t.mouse):e===`meow`?this.meowTimer=0:e===`sofa`?(this.goTo({x:1.6,z:1.55}),this.timer=14):e===`box`&&(this.goTo({x:.95,z:9.45}),this.timer=16))}perform(e){this.act=e,this.actT=0,this.onAct(e),e===`yawn`&&this.sound(`catYawn`,this.pos),e===`knock`&&this.sound(`catPlay`,this.pos),(e===`jump`||e===`sofaTry`)&&this.sound(`catJump`,this.pos),e===`slip`&&(this.sound(`catScare`,this.pos),this.sound(`slide`,this.pos)),(e===`roll`||e===`beg`)&&this.sound(`catPlay`,this.pos)}update(e,t,n){if(this.timer-=e,this.calm=Math.max(0,this.calm-e),this.speed=t*([`flee`,`chaseMouse`,`mischief`].includes(this.state)?2.4:1),this.state===`meow`)this.dist(n.player)>1.3&&this.pet<=0?this.moving||this.goTo({x:n.player.x,z:n.player.z}):this.path=[],this.meowTimer-=e,this.meowTimer<=0&&this.pet<=0&&(this.sound(`meowLoud`,this.pos),this.meowTimer=2.4,!this.moving&&Math.random()<.4&&this.perform(`beg`));else if(this.state===`chaseMouse`)this.moving||this.goTo(n.mouse),this.timer<=0&&(this.state=`sit`);else if([`roam`,`sit`,`sleep`,`sofa`,`box`].includes(this.state)&&this.timer<=0&&!this.moving&&!this.act){let e=Math.random();e<.45?(this.state=`roam`,this.goTo(cv()),Math.random()<.3&&this.sound(`meow`,this.pos)):e<.7?this.state=`sit`:e<.82?this.state=`sleep`:e<.91?this.command(`sofa`,n):this.command(`box`,n),this.wantHeight=0,this.state!==`sofa`&&this.state!==`box`&&(this.timer=6+Math.random()*8)}if(this.fidget-=e,this.fidget<=0){if(this.fidget=4+Math.random()*6,!this.moving&&!this.act&&this.pet<=0){if(this.state===`sleep`)this.perform(`dreamPaws`);else if(this.state===`sit`){let e=Math.hypot(n.mouse.x-this.pos.x,n.mouse.z-this.pos.z)<2.2;this.perform(e?`mouseWatch`:gv[Math.floor(Math.random()*gv.length)])}}this.state===`sleep`&&Math.random()<.4&&this.sound(`catSleep`,this.pos)}let r=this.walk(e);r&&this.state===`chaseMouse`&&Math.random()<e&&this.sound(`catRun`,this.pos),this.wasMoving&&!r&&this.arrive(),this.wasMoving=r,r||(this.state===`table`&&(this.wantHeight=.8),[`stare`,`block`,`sit`,`meow`,`table`].includes(this.state)&&this.act!==`waltz`&&this.face(n.player,e)),this.height+=(this.wantHeight-this.height)*Math.min(1,e*7),this.act&&(this.actT+=e,this.actT>=hv[this.act]&&this.endAct()),this.animate(e,r)}lift(e){this.height=this.wantHeight=e}sceneUpdate(e,t){this.speed=t||1;let n=this.walk(e);this.act&&(this.actT+=e,this.actT>=hv[this.act]&&(this.act=null)),this.animate(e,n)}arrive(){this.speed>2.5?this.perform(`skid`):this.state===`sofa`?this.perform(`sofaTry`):this.state===`box`?(this.wantHeight=.5,this.perform(`jump`)):this.state===`table`?this.perform(`jump`):this.state===`mischief`&&this.perform(`knock`)}endAct(){let e=this.act;this.act=null,e===`sofaTry`?Math.random()<.5?this.perform(`slip`):this.wantHeight=.48:e===`slip`&&(this.wantHeight=0,this.state=`sit`,this.timer=5)}animate(e,t){let n=this.node,r=e=>n.getObjectByName(e),i=r(`rig`),a=r(`torso`),o=r(`head`),s=[0,1,2,3].map(e=>r(`leg`+e)),c=[0,1,2,3].map(e=>r(`paw`+e)),l=[0,1,2].map(e=>r(`tail`+e));this.pet=Math.max(0,this.pet-e),this.phase+=e*(t?0:2);let u=this.actT,d=t?null:this.act,f=!t&&(this.state===`sleep`||this.state===`block`||d===`loaf`),p=!t&&!f,m=this.height-(f?.13:0);i.rotation.set(0,0,0),i.position.set(0,0,0),a.rotation.set(p&&this.state!==`meow`&&d!==`waltz`?-.45:0,0,0),a.scale.set(1,1-(this.pet>0?Math.sin(this.pet*12)*.18:0)+(t?0:Math.sin(this.phase*.9)*.02),1),o.position.set(0,f?.33:.42+(this.state===`meow`?Math.abs(Math.sin(this.phase*3))*.04:0),.27),o.rotation.set(this.state===`meow`&&this.pet<=0?-.35:this.pet>0?.3:0,0,this.pet>0?Math.sin(this.pet*9)*.25:0),s.forEach((e,n)=>{e.rotation.set(t?Math.sin(this.phase+(n%3?Math.PI:0))*.6:f?-1.4:0,0,0),c[n].rotation.set(t?Math.max(0,Math.cos(this.phase+(n%3?Math.PI:0)))*.7:f?.5:0,0,0)}),l.forEach((e,t)=>e.rotation.set(t===0?f?-1.5:-.75:.22,0,Math.sin(this.phase*(this.state===`meow`?3:.8)-t*.8)*.3));let h=this.state===`sleep`?1:this.pet>0?.85:0,g=this.state===`meow`&&this.pet<=0?.6+Math.sin(this.phase*6)*.4:0,_=0;this.blinkTimer-=e,this.blinkTimer<.15&&(h=Math.max(h,1)),this.blinkTimer<0&&(this.blinkTimer=2+Math.random()*3);let v=Math.sin,y=e=>Math.max(0,Math.min(1,e));switch(d){case`wash`:s[1].rotation.set(-2.1+v(u*7)*.2,0,-.35),c[1].rotation.x=-1.2,o.rotation.set(.45+v(u*7)*.14,-.25,.1),h=.7;break;case`scratch`:s[3].rotation.set(-2.35+v(u*26)*.3,0,.5),c[3].rotation.x=-.6,o.rotation.set(.1,.2,-.5+v(u*26)*.07),_=.5,h=.6;break;case`stretch`:{let e=y(u/.6)*y((hv.stretch-u)/.5);a.rotation.x=.45*e,s[0].rotation.x=s[1].rotation.x=-1.2*e,o.position.y-=.12*e,o.rotation.x=-.35*e,l[0].rotation.x=-.1,h=e,g=e*.5;break}case`yawn`:{let e=v(y(u/hv.yawn)*Math.PI);g=e*1.8,o.rotation.x=-.5*e,h=e,_=-.3*e;break}case`blink`:h=v(y(u/hv.blink)*Math.PI)**2*1.1,o.rotation.z=.15*v(u*1.6);break;case`headTurn`:o.rotation.y=v(u*2.4)*.9,o.rotation.z=v(u*1.2)*.2;break;case`watch`:o.rotation.z=.35*y(u/.4),l[2].rotation.z=v(u*5)*.5;break;case`camera`:{let e=y(u/.25);o.rotation.set(-.3*e,0,0),o.position.z+=.05*e,h=+(u>2.2&&u<2.6),_=.2;break}case`mouseWatch`:a.rotation.x=.12,m-=.06,o.position.y-=.08,i.position.x=v(u*22)*.012*y(u-1),_=-.15,l[1].rotation.z=v(u*9)*.6;break;case`knock`:{let e=y(u/.5);s[0].rotation.set(-1.7*e+(u>.9?v((u-.9)*8)*.8:0),0,.25*e),o.rotation.set(.2,u>1.5?.7:-.2,0);break}case`jump`:{let e=v(y(u/hv.jump)*Math.PI);m+=e*.45,a.rotation.x=-.4*e,s.forEach((t,n)=>t.rotation.x=(n<2?-1.1:.9)*e);break}case`sofaTry`:{let e=y(u/.8);a.rotation.x=-.9*e,i.position.y=.16*e+Math.abs(v(u*9))*.05,s[0].rotation.x=-2.3+v(u*14)*.5,s[1].rotation.x=-2.3-v(u*14)*.5,s[2].rotation.x=v(u*14)*.5,s[3].rotation.x=-v(u*14)*.5,o.rotation.x=-.3;break}case`slip`:{let e=y(u/.35);i.rotation.z=e*1.45,i.position.y=.1*v(y(u/.5)*Math.PI),m=this.height*(1-e),s.forEach((e,t)=>e.rotation.x=v(u*20+t*2)*.8*(1-y(u-1))),g=1-y(u-.6),h=u>1.4?.5:0;break}case`splat`:{let e=y(u/.2);a.scale.y=1-.5*e,m-=.12*e,s.forEach((t,n)=>t.rotation.z=(n%2?1:-1)*1.3*e),_=-.5;break}case`skid`:{let e=1-y(u/hv.skid);a.rotation.x=-.5*e,s[0].rotation.x=s[1].rotation.x=-1*e,l[0].rotation.x=-.1,_=-.6*e;break}case`beg`:s[0].rotation.x=-1.7+v(u*6)*.35,s[1].rotation.x=-1.7-v(u*6)*.35,a.rotation.x=-.9,o.position.y=.52,o.rotation.x=-.4,i.position.y=.06;break;case`roll`:{let e=y(u/.7)*y((hv.roll-u)/.6);i.rotation.z=2.6*e,i.position.y=.36*e,s.forEach((t,n)=>t.rotation.x=-.7*e+v(u*5+n)*.35*e),h=.6*e;break}case`dreamPaws`:s.forEach((e,t)=>e.rotation.x=-1.4+v(u*15+t*1.7)*.25*Math.max(0,v(u*2))),_=v(u*11)*.2,h=1;break;case`loaf`:s.forEach(e=>e.scale.setScalar(.55)),h=.55+v(u)*.2;break;case`offerPaw`:a.rotation.x=-1,i.position.y=.05,s[1].rotation.set(-1.55*y(u/.6),0,0),o.position.y=.52,o.rotation.set(.1,0,.18);break;case`bow`:{let e=v(y(u/hv.bow)*Math.PI);a.rotation.x=.5*e,o.rotation.x=.5*e,o.position.y-=.12*e;break}case`waltz`:a.rotation.x=-1.45,i.position.y=.1+Math.abs(v(u*4.8))*.07,o.position.set(0,.62,.06),o.rotation.set(0,v(u*1.6)*.3,v(u*1.6)*.25),s[0].rotation.set(-1.9,0,-.9),s[1].rotation.set(-2.1,0,.9),s[0].position.y=s[1].position.y=.46,s[0].position.z=s[1].position.z=0,s[2].rotation.x=v(u*4.8)*.5,s[3].rotation.x=-v(u*4.8)*.5,l[0].rotation.set(-1.3,0,v(u*1.6)*.7),h=.7}d!==`waltz`&&(s[0].position.set(-.085,.2,.15),s[1].position.set(.085,.2,.15)),d!==`loaf`&&s.forEach(e=>e.scale.setScalar(1)),n.position.y=m;for(let[e,t]of[[`earL`,1],[`earR`,-1]])r(e).rotation.z=-t*(.22+_);for(let e of[`lidL`,`lidR`]){let t=r(e);t.visible=h>.05,t.position.y=.092-Math.min(1,h)*.045}let b=r(`mouth`);b.visible=g>.05,b.scale.set(1,g,1)}},vv=[`bauble`,`cheese`,`sausage`,`mandarin`],yv=[{x:.6,z:1},{x:4.6,z:.7},{x:9,z:3.4},{x:.8,z:5},{x:.8,z:9.2},{x:6.1,z:7.8}],bv=class extends lv{sound;state=`hidden`;carrying=null;timer=8;freezeT=0;spotted=!1;t=0;dance=!1;onSpotted=()=>{};constructor(e){super(function(){let e=9145236,t=0xe39aa8,n=new ga,r=new ga;r.name=`rig`;let i=new q().ball(.07,e,0,.065,0,[.95,.88,1.4]);for(let e of[-1,1])for(let n of[-.05,.05])i.ball(.016,t,e*.045,.012,n,[1,.6,1.4]);let a=new q().ball(.048,e).add(new uu(.034,.06,8),e,0,-.006,.048,{rx:Math.PI/2}).ball(.012,t,0,-.008,.08);for(let e of[-1,1])a.ball(.031,t,e*.042,.048,-.008,[1,1,.3]).ball(.01,1118481,e*.024,.016,.037).ball(.003,0xffffff,e*.021,.021,.046).box(.06,.002,.002,0xffffff,e*.045,-.012,.055,{rz:e*.2});let o=a.group();o.name=`head`,o.position.set(0,.085,.095);let s=new q().cyl(.008,.11,t,0,0,0).group();s.name=`tail`,s.position.set(0,.045,-.085),s.rotation.x=-1.62;let c=new q().cyl(.005,.1,t,0,0,0).group();c.name=`tip`,c.position.y=.11,s.add(c),r.add(i.group(),o,s),n.add(r);let l=(e,t,n)=>{t.name=e,t.position.set(0,n,.04),t.visible=!1,r.add(t)};return l(`bauble`,new q().ball(.055,0xd9313a).box(.03,.025,.03,0xe0b04a,0,.055).group(),.17),l(`cheese`,new q().add(new lu(.09,.09,.06,3),0xf2c94c).ball(.018,0xd9a829,.02,.03,.01).group(),.17),l(`sausage`,new q().cyl(.055,.42,0xc96a55,.21,0,0,{rz:Math.PI/2}).ball(.055,0xc96a55,.21,0).ball(.055,0xc96a55,-.21,0).group(),.18),l(`mandarin`,new q().ball(.15,0xf08a24).ball(.025,4165973,0,.14).group(),.27),n}(),8.2,1),this.sound=e,this.node.visible=!1}nearest(e){return yv.reduce((t,n)=>Math.hypot(n.x-e.x,n.z-e.z)<Math.hypot(t.x-e.x,t.z-e.z)?n:t)}take(e){this.carrying=e;for(let t of vv)this.node.getObjectByName(t).visible=t===e}command(e,t){if(this.state=e,this.node.visible=e!==`hidden`,this.timer=8,this.spotted=!1,this.dance=!1,e!==`flee`&&e!==`freeze`&&this.take(e===`steal`?vv[Math.floor(Math.random()*vv.length)]:null),e===`table`)this.pos.set(6.8,.8,1.45),this.path=[{x:7.6,z:1.45},{x:7.6,z:1.95},{x:6.8,z:1.95}],this.sound(`squeak2`,this.pos);else{if(this.pos.y=0,e===`steal`)this.pos.set(4.3,0,1.3),this.goTo({x:8.2,z:4});else if(e===`chaseCat`){let e={x:t.x,z:t.z};this.pos.set(e.x-.6,0,e.z),this.goTo(e)}else if(e===`flee`)this.goTo(this.nearest(this.pos));else if(e===`roam`)this.goTo(cv());else if(e===`peek`){let e=yv[Math.floor(Math.random()*yv.length)];this.pos.set(e.x,0,e.z),this.path=[],this.timer=4}e!==`hidden`&&e!==`freeze`&&this.sound(e===`peek`?`mouseRustle`:`squeak`,this.pos)}}update(e,t){if(this.timer-=e,this.t+=e,this.state===`hidden`){if(this.timer<=0){if(Math.random()<.45)this.command(`peek`,t.cat);else{let e=this.nearest(cv());this.pos.set(e.x,0,e.z),this.command(`roam`,t.cat),Math.random()<.3&&this.take(vv[Math.floor(Math.random()*vv.length)])}this.timer=10+Math.random()*10}return}let n=this.dist(t.player),r=this.dist(t.cat);this.state!==`scene`&&(t.looking&&!this.spotted&&(this.state===`roam`||this.state===`peek`)&&n<3.5&&(this.spotted=!0,this.state=`freeze`,this.freezeT=.9,this.path=[],this.sound(`squeak2`,this.pos),this.onSpotted()),this.state===`freeze`&&(this.freezeT-=e,this.freezeT<=0&&(this.command(`flee`,t.cat),this.sound(`scurry`,this.pos))),this.state!==`flee`&&this.state!==`table`&&this.state!==`freeze`&&(n<1.1||r<.8&&this.state!==`chaseCat`)&&(this.command(`flee`,t.cat),this.sound(`scurry`,this.pos)));let i=this.carrying===`sausage`||this.carrying===`mandarin`?.45:1;this.speed=(this.state===`table`?.5:this.state===`flee`?3.2:this.state===`chaseCat`?2.9:1.6)*i;let a=this.state===`roam`&&Math.sin(this.t*1.7)>.72,o=!a&&this.walk(e);!o&&!a&&(this.state===`chaseCat`?this.goTo({x:t.cat.x,z:t.cat.z}):this.state===`roam`&&Math.random()<e?this.goTo(cv()):this.state===`flee`&&(this.timer=Math.min(this.timer,.3))),this.timer<=0&&this.state!==`scene`&&(this.state=`hidden`,this.node.visible=!1,this.take(null),this.timer=12+Math.random()*18),this.animate(o,a||this.state===`freeze`||this.state===`peek`)}animate(e,t){let n=this.node.getObjectByName(`rig`),r=this.node.getObjectByName(`head`),i=t&&this.state!==`freeze`&&Math.sin(this.t*2.2)>.2;n.rotation.x=i?-.75:0,n.position.y=e?Math.abs(Math.sin(this.phase))*.015:i?.045:0,n.rotation.z=e?Math.sin(this.phase*2)*(this.carrying===`sausage`||this.carrying===`mandarin`?.2:.06):0,r.rotation.y=t&&this.state!==`freeze`?Math.sin(this.t*4)*.8:0,r.rotation.x=i?.6:0,this.node.scale.set(1,this.state===`freeze`?.92:1,1),this.node.getObjectByName(`tail`).rotation.z=Math.sin(this.t*(e?14:3))*.35,this.node.getObjectByName(`tip`).rotation.z=Math.sin(this.t*(e?14:3)-1)*.6,this.dance?(n.rotation.x=-1.1,n.position.y=.09+Math.abs(Math.sin(this.t*4.8))*.06,n.rotation.y=Math.sin(this.t*1.6)*.5):n.rotation.y=0}},xv=9067067,Sv=5912613,Cv=0xe9e6dd,wv=0x9aa0a6,Tv=2303018,Ev=0xc2413b,ey=3111498,ty=4156574,ny=0xe0b04a,ry=0xd98ca0,iy=0xf1e3c6,ay=0xf08a24,Y=()=>new q,oy=(e,t=7312518)=>Y().box(.62,.86,e,t).box(.66,.05,e,0xd8cbb0,0,.86).box(.02,.7,e-.08,8299412,-.31,.08).box(.03,.16,.03,wv,-.33,.55),sy=(e,t,n,r,i=1)=>{e.cyl(.11*i,.18*i,0xb5623d,t,n,r,{top:.14*i});for(let a=0;a<7;a++)e.ball(.09*i,a%2?ey:4165973,t+Math.cos(a)*.09*i,n+(.26+a%3*.08)*i,r+Math.sin(a)*.09*i,[1,1.6,.5]);return e};function cy(e,t,n){let r=new Tc(new mu(e,t),new sc({color:789776}));return r.name=n,r}var ly={sofa:()=>{let e=Y().box(2.1,.32,.9,0x9c4a3c,0,.1).box(2.1,.55,.24,8861998,0,.4,-.33).box(.22,.35,.9,8861998,-1.05,.35).box(.22,.35,.9,8861998,1.05,.35).legs(2.1,.9,.1,Tv);for(let t of[-.62,0,.62])e.box(.6,.16,.62,0xaf5747,t,.42,.1);return e.box(.45,.35,.12,ny,-.7,.56,-.14,{rz:.2}).box(.4,.32,.12,ty,.72,.56,-.14,{rz:-.25}),e.group()},tv:()=>{let e=cy(1.12,.62,`screen`);return e.position.set(0,.95,.04),Y().box(1.6,.45,.42,Sv).box(.45,.3,.02,xv,-.5,.07,.22).box(.45,.3,.02,xv,.5,.07,.22).box(1.2,.7,.06,Tv,0,.6).box(.12,.16,.08,Tv,0,.45).child(e,`screen`).group()},radio:()=>Y().box(.34,.2,.14,8014634).cyl(.055,.02,iy,-.08,.1,.07,{rx:Math.PI/2}).box(.12,.05,.01,ny,.08,.1,.075).cyl(.006,.25,wv,.13,.2,0,{rz:-.4}).group(),speaker:()=>{let e=new Tc(new gu(.085,.012,6,20),new sc({color:3856127}));return e.rotation.x=Math.PI/2,e.position.y=.87,Y().box(.34,.05,.34,xv,0,.66).legs(.34,.34,.66,Sv,.04).cyl(.1,.15,3882826,0,.71).child(e,`ring`).group()},table:()=>Y().legs(1.2,.8,.72,Sv).box(1.2,.05,.8,xv,0,.72).box(1,.012,.6,Cv,0,.77).child(new ga,`spread`).group(),candle:()=>Y().cyl(.05,.015,ny).cyl(.022,.16,iy,0,.015).cyl(.004,.02,Tv,0,.175).ball(.016,ay,0,.21,0,[1,1.7,1]).group(),carpet:()=>{let e=S0(2.6,1.9,x0(256,192,e=>{e.fillStyle=`#8d2f36`,e.fillRect(0,0,256,192),e.strokeStyle=`#e3b65c`,e.lineWidth=6,e.strokeRect(12,12,232,168),e.strokeRect(26,26,204,140),e.fillStyle=`#e8d3a2`;for(let t=0;t<5;t++)for(let n=0;n<3;n++)e.save(),e.translate(56+t*36,56+n*40),e.rotate(Math.PI/4),e.fillRect(-7,-7,14,14),e.restore()}),!0);return e.rotation.x=-Math.PI/2,e.position.y=.012,new ga().add(e)},shelf:()=>{let e=Y().box(1.1,1.9,.04,Sv,0,0,-.14);for(let t of[.05,.55,1.05,1.55])e.box(1.1,.04,.32,xv,0,t);for(let t of[-.55,.55])e.box(.04,1.9,.32,xv,t,0);let t=[Ev,ty,ey,ny,iy,ry];for(let n=0;n<16;n++)e.box(.05,.22+n%3*.04,.2,t[n%6],-.45+n%8*.065,n<8?.59:1.09,0);e.ball(.11,iy,.3,1.21).box(.22,.28,.03,ny,.3,.59).box(.16,.21,.035,ty,.3,.63);let n=new Tc(new ou(1,.012,.28),new sc({color:0xa9a49a,transparent:!0,opacity:.85}));return n.position.y=1.6,e.child(n,`dust`).group()},clockWall:()=>{let e=new ga;return e.add(new Tc(new ou(.02,.12,.01),new sc({color:Tv})).translateY(.05)),e.add(new Tc(new ou(.15,.015,.01),new sc({color:Ev})).translateX(.06)),e.position.set(0,0,.045),Y().cyl(.22,.05,Sv,0,-.025,0,{rx:Math.PI/2,seg:24}).cyl(.19,.06,iy,0,-.03,0,{rx:Math.PI/2,seg:24}).child(e,`hands`).group(!1)},plant:()=>sy(Y().box(.3,.3,.3,xv),0,.3,0,1.6).group(),cactus:()=>Y().cyl(.09,.14,0xb5623d,0,0,0,{top:.11}).cyl(.06,.34,ey,0,.14).ball(.06,ey,0,.48).cyl(.03,.14,ey,.09,.26,0,{rz:-.5}).ball(.02,ry,0,.55).group(),chandelier:()=>{let e=Y().cyl(.01,.4,Tv,0,.1).cyl(.22,.04,ny,0,.1);for(let t=0;t<4;t++){let n=C0(0xffe4a8,.055);n.position.set(Math.cos(t*1.57)*.22,.07,Math.sin(t*1.57)*.22),e.child(n,`bulb`+t)}return e.group(!1)},underpants:()=>Y().box(.34,.07,.03,Cv,0,.14).box(.14,.17,.03,Cv,-.1,0).box(.14,.17,.03,Cv,.1,0).box(.1,.09,.03,Cv,0,.08).ball(.028,Ev,-.1,.09,.016,[1,1,.3]).ball(.028,Ev,.08,.06,.016,[1,1,.3]).ball(.028,Ev,.11,.17,.016,[1,1,.3]).group(),radiator:()=>{let e=Y().box(1.3,.04,.05,wv,0,.55).box(1.3,.04,.05,wv,0,.14);for(let t=0;t<14;t++)e.box(.06,.48,.09,Cv,-.62+t*.095,.12);return e.group()},tree:()=>{let e=new ga;e.name=`crown`;let t=Y().cyl(.08,.35,Sv,0,.1).cyl(.3,.1,Ev,0,0);[[.62,.62,.38],[.5,.58,.72],[.38,.52,1.07],[.25,.46,1.4]].forEach(([e,n,r],i)=>t.add(new uu(e,n,11),i%2?2912328:2318397,0,r+n/2)),t.add(new pu(.1),ny,0,1.95);let n=new ga;n.name=`balls`;let r=Y();for(let e=0;e<30;e++){let t=.45+e/30*1.35,n=e*1.7,i=.63-(t-.45)*.38;r.ball(.028,[0xff4d4d,0xffd23f,4054148,4892927][e%4],Math.cos(n)*i,t,Math.sin(n)*i)}let i=new Tc(v0(r.parts),new sc({vertexColors:!0}));return i.name=`lights`,i.visible=!1,e.add(t.group(),n,i),Y().child(e,`crown`).group()},garlandBox:()=>Y().box(.4,.22,.3,0xb08455).box(.42,.03,.14,0x9c7248,0,.22,.14,{rx:-.5}).ring(.09,.012,ey,-.05,.25,0,{rx:1.3}).ring(.07,.012,ey,.06,.26,.02,{rx:1.8}).ball(.025,Ev,.08,.28).ball(.025,ny,-.12,.28).group(),fridge:()=>Y().box(.66,1.85,.68,Cv).box(.02,.6,.66,0xdcd8ce,-.34,1.22).box(.04,.4,.03,wv,-.36,1.3,.22).box(.04,.55,.03,wv,-.36,.55,.22).box(.015,.11,.15,ty,-.355,1.5,-.1,{rx:.2}).box(.015,.09,.09,Ev,-.355,1.37,-.2).group(),stove:()=>{let e=Y().box(.62,.86,.6,Cv).box(.64,.04,.62,Tv,0,.86).box(.02,.38,.45,Tv,-.31,.24).box(.03,.03,.44,wv,-.34,.66);for(let t of[-.14,.14])for(let n of[-.14,.14])e.ring(.08,.012,wv,t,.91,n,{rx:Math.PI/2});return e.box(.06,.3,.62,Cv,.28,.9).cyl(.13,.14,Ev,.12,.9,-.12).group()},board:()=>{let e=oy(.9).box(.4,.035,.55,0xd9a860,-.02,.91);return e.box(.26,.02,.05,wv,-.02,.945,.14,{ry:.3}).box(.12,.03,.05,Tv,.16,.945,.08,{ry:.3}),e.cyl(.04,.07,0xf2c94c,-.08,.95,-.14).cyl(.035,.14,ay,.02,.98,-.1,{rz:1.57}).ball(.055,0xc98a6b,.08,.99,-.2).group()},kitchenSink:()=>oy(.8).box(.42,.02,.56,wv,-.02,.91).box(.32,.012,.44,6120555,-.03,.925).cyl(.022,.25,wv,.2,.91).box(.16,.03,.03,wv,.13,1.15).cyl(.13,.015,Cv,-.04,.94,.06).cyl(.13,.015,0xf3efe6,-.02,.956,.09).cyl(.05,.1,ty,-.05,.94,-.13).group(),counter:()=>oy(.7).group(),microwave:()=>Y().box(.4,.3,.52,4277324).box(.015,.22,.32,Tv,-.205,.04,.05).box(.015,.04,.09,5431434,-.205,.22,-.18).group(),kettle:()=>Y().cyl(.1,.18,wv,0,0,0,{top:.08}).ring(.07,.012,Tv,0,.2).cyl(.02,.12,wv,-.11,.09,0,{rz:.8}).group(),breadbox:()=>Y().box(.28,.18,.4,0xc99256).cyl(.09,.4,0xd9a866,0,.09,0,{rx:Math.PI/2}).group(),pepper:()=>Y().cyl(.06,.14,0xd9d4c8).cyl(.062,.025,Ev,0,.14).cyl(.012,.11,0xe1261c,-.02,.165,0,{rz:.9,top:.028}).cyl(.012,.11,0xe1261c,.02,.17,.02,{rz:-.7,top:.028}).box(.01,.06,.07,Tv,-.06,.04).group(),kitchenTable:()=>{let e=Y().legs(1.1,.75,.74,Cv).box(1.1,.05,.75,0xd6bd92,0,.74);for(let t of[-1,1]){let n=t*.8;e.box(.4,.05,.4,xv,n,.45).box(.05,.5,.4,xv,n+t*.18,.5);for(let t of[-.16,.16])for(let r of[-.16,.16])e.box(.04,.45,.04,Sv,n+t,0,r)}return e.group()},bowl:()=>{let e=Y().cyl(.1,.1,ty,0,0,0,{top:.19,seg:18});for(let t=0;t<22;t++)e.box(.04,.035,.04,[iy,ey,ay,0xf2c94c,ry][t%5],Math.cos(t*2.4)*.13*(t%4/4+.2),.085,Math.sin(t*2.4)*.13*(t%4/4+.2),{ry:t});return e.group()},mandarins:()=>Y().cyl(.14,.025,Cv).ball(.055,ay,-.06,.075).ball(.055,ay,.06,.075,.02).ball(.055,0xf7992f,0,.075,-.07).ball(.055,ay,0,.15).ball(.018,ey,0,.21).group(),champagne:()=>Y().cyl(.055,.22,2382906).cyl(.055,.08,2382906,0,.22,0,{top:.018}).cyl(.02,.07,ny,0,.3).box(.01,.09,.08,iy,-.054,.07).group(),bin:()=>Y().cyl(.17,.48,5989488,0,0,0,{top:.21}).ring(.21,.018,Tv,0,.48,0,{rx:Math.PI/2}).box(.18,.02,.2,0xd8d2c4,.03,.46,0,{rz:.4}).group(),calendar:()=>Y().box(.36,.46,.02,Cv,0,-.23).box(.36,.11,.025,Ev,0,.12).child((()=>{let e=S0(.32,.3,x0(128,120,e=>{e.fillStyle=`#222`,e.textAlign=`center`,e.font=`bold 74px sans-serif`,e.fillText(`31`,64,74),e.font=`20px sans-serif`,e.fillText(`ДЕКАБРЯ`,64,108)}));return e.position.set(0,-.06,.016),e})(),`page`).group(!1),bed:()=>{let e=Y().box(1.5,.3,2.05,xv).box(1.42,.18,1.96,Cv,0,.3).box(1.5,.8,.08,Sv,0,0,-1.04);return e.box(1.46,.06,1.25,ty,0,.47,.34).box(.6,.13,.36,Cv,-.3,.48,-.7,{ry:.15}).box(.55,.12,.36,iy,.38,.48,-.68,{ry:-.3}),e.box(.3,.04,.2,Ev,.2,.53,.3,{ry:.6}).group()},desk:()=>Y().box(1.3,.05,.65,xv,0,.72).box(.05,.72,.6,Sv,-.6,0).box(.35,.72,.6,Sv,.45,0).box(.02,.01,.01,ny,.45,.5,.31).cyl(.04,.1,Ev,-.45,.77,.1).group(),computer:()=>{let e=cy(.56,.32,`screen`);return e.position.set(0,.29,.022),Y().box(.62,.38,.035,Tv,0,.1).box(.04,.12,.03,Tv).box(.22,.015,.14,Tv).box(.42,.02,.14,3882826,0,0,.26).box(.06,.025,.09,3882826,.3,0,.26).child(e,`screen`).group()},phone:()=>{let e=cy(.075,.15,`screen`);return e.rotation.x=-Math.PI/2,e.position.y=.016,e.material.color.set(8378623),Y().box(.09,.014,.17,Tv).child(e,`screen`).group()},chair:()=>Y().box(.46,.06,.46,Tv,0,.45).box(.44,.55,.06,Tv,0,.55,-.22).cyl(.03,.42,wv,0,.05).box(.5,.04,.06,Tv,0,.03).box(.06,.04,.5,Tv,0,.03).group(),wardrobe:()=>Y().box(1.1,2.1,.6,0x9c6b46).box(.53,2,.02,0xae7b53,-.275,.05,.31).box(.53,2,.02,0xae7b53,.275,.05,.31).box(.02,.2,.03,ny,-.05,1,.33).box(.02,.2,.03,ny,.05,1,.33).box(.16,.5,.02,Ev,.02,1.3,.325,{rz:.2}).group(),mirror:()=>Y().box(.66,1.5,.04,ny,0,.25).group(!1),hallMirror:()=>Y().box(.62,.9,.04,Sv,0,.95).box(.7,.04,.16,Sv,0,.9,.05).group(!1),guitar:()=>Y().ball(.19,0xb9772f,0,.22,0,[1,1.15,.4]).ball(.15,0xb9772f,0,.45,0,[1,1,.45]).cyl(.05,.02,Tv,0,.3,.07,{rx:Math.PI/2}).box(.05,.55,.035,Sv,0,.55).box(.09,.14,.04,Sv,0,1.08).group(),globe:()=>{let e=Y().ball(.13,ty).ball(.06,ey,.08,.04,.06).ball(.05,ey,-.07,-.02,.08).ball(.06,ey,-.03,.05,-.1).group();return e.position.y=.2,Y().cyl(.08,.025,Sv).cyl(.012,.06,ny).child(e,`ball`).group()},piggybank:()=>Y().ball(.09,ry,0,.1,0,[1.25,1,1]).cyl(.035,.04,0xc77488,.12,.08,0,{rz:1.57}).ball(.02,Tv,.09,.14,.045).box(.06,.008,.012,Tv,0,.187).legs(.15,.1,.05,ry,.03).group(),basket:()=>Y().cyl(.22,.45,0xc8a15d,0,0,0,{top:.27}).ring(.27,.025,0xa67f42,0,.45,0,{rx:Math.PI/2}).ring(.245,.012,0xa67f42,0,.22,0,{rx:Math.PI/2}).group(),shoes:()=>{let e=Y().box(.9,.02,.4,Sv);return[[Tv,-.3],[7227954,0],[ry,.3]].forEach(([t,n])=>{for(let r of[-.07,.07])e.box(.11,.09,.26,t,n+r,.02).box(.11,.08,.1,t,n+r,.09,-.08)}),e.group()},slippers:()=>{let e=Y();for(let t of[-.09,.09])e.box(.13,.035,.29,4881077,t).ball(.075,ry,t,.05,.07,[.9,.7,1]).ball(.016,Tv,t-.025,.09,.13).ball(.016,Tv,t+.025,.09,.13);return e.group()},coatrack:()=>{let e=Y().ball(.15,7031349,0,0,0,[1,.7,1]).box(.06,.16,.16,9069384,-.15,-.14).box(.06,.16,.16,9069384,.15,-.14).group();return e.position.y=1.83,Y().cyl(.22,.03,Sv).cyl(.03,1.75,Sv).box(.5,.03,.03,Sv,0,1.55).box(.34,.75,.18,4152648,-.2,.8).box(.28,.65,.16,9056053,.21,.88).child(e,`hat`).group()},umbrella:()=>Y().cyl(.02,.8,Tv,0,0,0,{top:.008}).cyl(.015,.55,Ev,0,.12,0,{top:.07}).ring(.05,.012,Sv,.04,.82).group(),switch_hall:()=>Y().box(.12,.12,.02,Cv,0,-.06).box(.05,.06,.02,0xbdb8ac,0,-.03,.012).group(!1),toilet:()=>Y().cyl(.14,.32,Cv,0,0,.06,{top:.21}).ring(.17,.035,Cv,0,.42,.08,{rx:Math.PI/2}).cyl(.17,.02,8373472,0,.34,.08).box(.42,.42,.18,Cv,0,.42,-.22).cyl(.03,.02,wv,0,.84,-.22).group(),wcSink:()=>Y().cyl(.06,.78,Cv).cyl(.12,.14,Cv,0,.72,0,{top:.24}).cyl(.18,.012,0x9fc9da,0,.855).cyl(.015,.14,wv,0,.86,-.19).box(.03,.025,.11,wv,0,.98,-.14).group(),duck:()=>Y().ball(.06,0xf5cf2e,0,.05,0,[1.2,.85,1]).ball(.038,0xf5cf2e,.04,.12).box(.035,.015,.03,ay,.085,.105).ball(.007,Tv,.065,.135,.025).group(),litterbox:()=>{let e=Y().ball(.035,5915440,-.08,.1,.03,[1.4,.8,1]).ball(.03,5915440,.11,.1,-.06).ball(.025,7033152,.02,.1,.09).group();return Y().box(.46,.04,.55,ty).box(.46,.14,.03,ty,0,0,.27).box(.46,.14,.03,ty,0,0,-.27).box(.03,.14,.55,ty,.23).box(.03,.14,.55,ty,-.23).box(.43,.05,.51,0xcbbd9c,0,.04).child(e,`poop`).group()},toiletPaper:()=>Y().box(.16,.02,.1,wv,0,.09).cyl(.07,.11,Cv,0,0,0,{rz:Math.PI/2}).box(.11,.16,.005,Cv,0,-.1,.068).group(!1),freshener:()=>Y().cyl(.035,.2,ey).cyl(.02,.04,Cv,0,.2).box(.008,.08,.05,Cv,-.035,.07).group(),skis:()=>Y().box(.08,1.75,.025,Ev,-.06,0,0,{rz:.06}).box(.08,1.75,.025,Ev,.07,0,0,{rz:-.03}).cyl(.012,1.3,wv,.19,0).box(.14,.02,.03,Tv,-.06,.8).group(),sled:()=>Y().box(.4,.035,.75,xv,0,.16).box(.03,.16,.7,wv,-.18).box(.03,.16,.7,wv,.18).ring(.09,.015,wv,0,.16,.38,{ry:Math.PI/2}).group(),jar:()=>{let e=Y().cyl(.13,.3,9420698).cyl(.11,.04,ny,0,.3);for(let t=0;t<6;t++)e.ball(.035,5077546,Math.cos(t)*.11,.08+t*.03,Math.sin(t)*.11,[.8,1.8,.8]);return e.group()},balconyStool:()=>sy(Y().legs(.3,.3,.4,Sv,.04).box(.32,.04,.32,xv,0,.4),0,.44,0,.9).group(),box:()=>Y().box(.5,.35,.4,0xb08455).box(.1,.355,.405,iy).box(.36,.26,.3,0xa57b4f,.04,.35,0,{ry:.25}).group(),painting:()=>{let e=S0(.8,.56,x0(256,180,e=>{e.fillStyle=`#7fb4d8`,e.fillRect(0,0,256,180),e.fillStyle=`#f4f4ef`,e.beginPath(),e.ellipse(128,180,180,60,0,0,7),e.fill(),e.fillStyle=`#2f6b45`;for(let t of[40,80,210])e.beginPath(),e.moveTo(t,70),e.lineTo(t-24,140),e.lineTo(t+24,140),e.fill();e.fillStyle=`#d9772b`,e.beginPath(),e.ellipse(145,125,34,22,0,0,7),e.arc(174,105,17,0,7),e.fill(),e.beginPath(),e.moveTo(162,94),e.lineTo(165,76),e.lineTo(175,90),e.moveTo(178,89),e.lineTo(190,77),e.lineTo(188,97),e.fill(),e.fillStyle=`#222`,e.fillRect(169,102,4,4),e.fillRect(181,102,4,4)}));return e.position.z=.025,Y().box(.9,.66,.03,ny,0,-.33).child(e,`art`).group(!1)},poster:()=>{let e=S0(.55,.75,x0(200,272,e=>{e.fillStyle=`#f2e7c9`,e.fillRect(0,0,200,272),e.fillStyle=`#b3332d`,e.textAlign=`center`,e.font=`bold 30px sans-serif`,e.fillText(`СОХРАНЯЙ`,100,60),e.fillText(`СПОКОЙСТВИЕ`,100,96),e.font=`90px sans-serif`,e.fillText(`🥒`,100,190),e.font=`bold 22px sans-serif`,e.fillText(`И РЕЖЬ ДАЛЬШЕ`,100,245)}));return e.position.z=.012,new ga().add(e)}},uy=2.7,dy=.12,fy={doorLiving:`Дверь в гостиную`,doorKitchen:`Дверь на кухню`,doorBedroom:`Дверь в спальню`,doorToilet:`Дверь в туалет`,balconyDoor:`Балконная дверь`,frontDoor:`Входная дверь`};function py(e,t,n){return x0(256,256,t=>{if(t.fillStyle={wood:`#a8774a`,tile:`#d8d4c6`,lino:`#9a7a58`,concrete:`#8d8a84`}[e],t.fillRect(0,0,256,256),e===`wood`)for(let e=0;e<8;e++)t.fillStyle=`rgba(60,30,10,${.04+e*7%5*.035})`,t.fillRect(e*32,0,32,256),t.fillStyle=`rgba(40,20,5,.5)`,t.fillRect(e*32,0,1.5,256),t.fillRect(e*32,e*97%256,32,1.5);else if(e===`tile`){t.fillStyle=`#8fae9f`;for(let e=0;e<4;e++)for(let n=0;n<4;n++)(e+n)%2&&t.fillRect(e*64,n*64,64,64);t.strokeStyle=`#f4f1e8`,t.lineWidth=3;for(let e=0;e<=4;e++)t.strokeRect(e*64,-2,.1,260),t.strokeRect(-2,e*64,260,.1)}else for(let e=0;e<1400;e++)t.fillStyle=`rgba(${e%2?`255,240,210`:`40,25,10`},.12)`,t.fillRect(e*73%256,e*151%251,3,3)},[t/1.4,n/1.4])}var my=class{root=new ga;colliders=[];walls3d=[];objects=new Map;doors=new Map;lamps=[];hemi=new wd(0xffffff,7035464,1);sun=new _f(0xfff2dd,1);sky=new sc({color:547});garlands=[];garlandOn=[!1,!1,!1];mode=`evening`;flicker=!1;lampsOn=!0;wallParts=[];constructor(e=100){this.buildShell();let t=new Set([`painting`,`poster`,`box`,`balconyStool`,`carpet`]),n=0;for(let r of iv)t.has(r.id)&&r.id!==`carpet`&&n++%4*25>=e||this.addItem(r);this.buildLights(),this.buildGarlands()}wallPiece(e,t,n,r,i,a,o){let s=r-n;if(s<=.01||a<=i)return;let c=(n+r)/2,[l,u]=e===`x`?[s,dy]:[dy,s],[d,f]=e===`x`?[c,t]:[t,c];for(let o of[-1,1])for(let s=n;s<r-.001;){let n=(n=>w0.find(r=>{let i=e===`x`?n:t+o*.2,a=e===`x`?t+o*.2:n;return i>=r.x0&&i<r.x1&&a>=r.z0&&a<r.z1}))(s+.01),c=r;for(let t of w0)for(let n of e===`x`?[t.x0,t.x1]:[t.z0,t.z1])n>s+.001&&n<c&&(c=n);let l=new q().box(e===`x`?c-s:dy/2,a-i,e===`x`?dy/2:c-s,n?.wall??0xb9b2a5,e===`x`?(s+c)/2:t+o*dy/4,i,e===`x`?t+o*dy/4:(s+c)/2);i===0&&n&&l.box(e===`x`?c-s:.02,.09,e===`x`?.02:c-s,7162419,e===`x`?(s+c)/2:t+o*.06999999999999999,0,e===`x`?t+o*.06999999999999999:(s+c)/2),this.wallParts.push(...l.parts),s=c}this.walls3d.push(new po(new V(d-l/2,i,f-u/2),new V(d+l/2,a,f+u/2))),o&&this.colliders.push({minX:d-l/2,maxX:d+l/2,minZ:f-u/2,maxZ:f+u/2,tag:`wall`})}buildShell(){for(let e of w0){let t=e.x1-e.x0,n=e.z1-e.z0,r=new Tc(new mu(t,n),new ed({map:py(e.floor,t,n)}));r.rotation.x=-Math.PI/2,r.position.set(e.x0+t/2,0,e.z0+n/2),r.receiveShadow=!0;let i=new Tc(new mu(t,n),new ed({color:0xf1ede3,emissive:3354665}));i.rotation.x=Math.PI/2,i.position.set(r.position.x,uy,r.position.z),this.root.add(r,i)}for(let e of E0)this.buildWall(e);let e=new Tc(v0(this.wallParts),b0);e.receiveShadow=!0,this.root.add(e)}buildWall({axis:e,at:t,from:n,to:r,openings:i=[]}){let a=n;for(let[n,r,o,s]of i){this.wallPiece(e,t,a,n,0,uy,!0);let i=t===11.4?1:.85;o===`window`?(this.wallPiece(e,t,n,r,0,i,!0),this.wallPiece(e,t,n,r,2.25,uy,!1),this.colliders.push(e===`x`?{minX:n,maxX:r,minZ:t-dy/2,maxZ:t+dy/2,tag:`wall`}:{minX:t-dy/2,maxX:t+dy/2,minZ:n,maxZ:r,tag:`wall`}),this.buildWindow(e,t,n,r,i)):(this.wallPiece(e,t,n,r,2.1,uy,!1),o===`door`&&this.buildDoor(s,e,t,n,r)),a=r}this.wallPiece(e,t,a,r,0,uy,!0)}buildWindow(e,t,n,r,i){let a=r-n,o=2.25-i,s=new q;s.box(a,.06,.2,0xf4f1e8,0,i-.03).box(a,.06,.14,0xf4f1e8,0,2.21);for(let e of[-a/2+.03,0,a/2-.03])s.box(.05,o,.08,0xf4f1e8,e,i);t!==11.4&&s.box(.22,o+.2,.06,0xb14a4a,-a/2+.02,i-.1,.1).box(.22,o+.2,.06,0xb14a4a,a/2-.02,i-.1,.1);let c=s.group(!1),l=e===`x`?t<1?-1:1:-1,u=new Tc(new mu(a,o),this.sky);u.position.set(0,i+o/2,0),l>0&&(u.rotation.y=Math.PI),c.add(u);let d=S0(a,o*.55,x0(256,96,e=>{e.fillStyle=`#39415a`,e.fillRect(0,24,256,72);for(let t=0;t<70;t++)e.fillStyle=t%3?`#ffd97a`:`#1f2436`,e.fillRect(8+t%14*18,32+Math.floor(t/14)*13,7,8);e.fillStyle=`#fff`;for(let t=0;t<40;t++)e.fillRect(t*53%256,t*31%90,2,2)}));d.position.set(0,i+o*.3,-l*.005),l>0&&(d.rotation.y=Math.PI),c.add(d),e===`x`?c.position.set((n+r)/2,0,t):(c.position.set(t,0,(n+r)/2),c.rotation.y=Math.PI/2),this.root.add(c)}buildDoor(e,t,n,r,i){let a=i-r,o=e===`frontDoor`,s=e===`balconyDoor`,c=new q().box(a-.02,2.08,.05,o?5912613:s?0xf1ede3:0xd8b88a,a/2,.01);for(let e of[-.031,.031])c.ball(.035,0xe0b04a,a-.12,1,e*1.6),s?c.box(a*.7,1.1,.008,0x9fd0e6,a/2,.8,e):c.box(a*.65,.7,.008,o?7226928:0xc8a472,a/2,1.15,e).box(a*.65,.75,.008,o?7226928:0xc8a472,a/2,.2,e);o&&c.cyl(.025,.02,1118481,a/2,1.5,-.035,{rx:Math.PI/2});let l=c.group();l.position.set(t===`x`?r:n,0,t===`x`?n:r),t===`z`&&(l.rotation.y=-Math.PI/2),this.root.add(l);let u={minX:r,maxX:i,minZ:n-.04,maxZ:n+.04,tag:`door`,off:!1};this.colliders.push(u);let d=new po(new V(r,0,n-.1),new V(i,2.1,n+.1)),f={id:e,pivot:l,open:+!o,target:+!o,collider:u,box:d,name:fy[e]};this.doors.set(e,f),this.applyDoor(f)}applyDoor(e){let t=e.id===`doorBedroom`||e.id===`balconyDoor`||e.id===`frontDoor`?-1:1;e.pivot.rotation.y=t*e.open*(e.id===`frontDoor`?1.5:3.06),e.collider.off=e.open>.6}addItem(e){let t=ly[e.model]?.()??new ga;t.position.set(e.x,e.y??0,e.z),t.rotation.y=e.rot??0,this.root.add(t),t.updateMatrixWorld(!0);let n=e.model===`none`?new po().setFromCenterAndSize(t.position.clone(),e.id===`window_bedroom`?new V(.2,1.2,1.1):new V(1.6,1.2,.2)):new po().setFromObject(t),r={def:e,node:t,home:t.position.clone(),homeRot:t.rotation.clone(),box:n};e.solid&&(r.collider={minX:n.min.x,maxX:n.max.x,minZ:n.min.z,maxZ:n.max.z,tag:`furniture`,id:e.id},this.colliders.push(r.collider)),this.objects.set(e.id,r)}refreshBox(e){let t=this.objects.get(e);t&&t.def.model!==`none`&&(t.node.updateMatrixWorld(!0),t.box.setFromObject(t.node))}buildLights(){this.root.add(this.hemi),this.sun.position.set(6.5,7,3),this.sun.target.position.set(4.7,0,5.5);let e=this.sun.shadow;e.mapSize.set(1024,1024),Object.assign(e.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:18}),e.bias=-.002,this.root.add(this.sun,this.sun.target);for(let[e,t,n,r]of[[`living`,2.6,2.3,7],[`kitchen`,7.4,2.2,6],[`corridor`,4.6,5.25,4],[`bedroom`,2.2,8,5],[`toilet`,5.5,7.1,2]]){let i=new mf(0xffd9a0,r,7,1.4);if(i.position.set(t,2.15,n),i.userData.power=r,this.lamps.push({light:i,room:e}),this.root.add(i),e!==`living`){let e=C0(0xfff0cc,.11);e.position.set(t,2.66,n),e.scale.y=.4,this.root.add(e)}}}buildGarlands(){let e=[0xff4d4d,0xffd23f,4054148,4892927,0xff7ad9];[[.3,.12,5.3,.12],[5.7,.12,9.3,.12],[.2,11.28,4.3,11.28]].forEach(([t,n,r,i])=>{let a=[];for(let o=0;o<=24;o++){let s=o/24,c=new q().ball(.035,e[o%5],t+(r-t)*s,2.52-Math.abs(Math.sin(s*Math.PI*4))*.14,n+(i-n)*s);a.push(...c.parts)}let o=new Tc(v0(a),new sc({vertexColors:!0}));o.visible=!1,this.garlands.push(o),this.root.add(o)})}get skyColor(){return this.sky.color}setTime(e){this.mode=e;let t={day:{hemi:1.9,sun:1.8,sunColor:0xfff6e8,sky:0x9fd0f5,lamp:.35},evening:{hemi:1.15,sun:.7,sunColor:0xffc48a,sky:3880294,lamp:1},night:{hemi:.34,sun:.22,sunColor:9414911,sky:725028,lamp:.55}}[e]??{hemi:1.15,sun:.7,sunColor:0xffc48a,sky:3880294,lamp:1};this.hemi.intensity=t.hemi,this.sun.intensity=t.sun,this.sun.color.set(t.sunColor),this.sky.color.set(t.sky),this.lamps.forEach(e=>e.light.userData.scale=t.lamp),this.updateLamps(0)}setQuality(e){this.lamps.forEach((t,n)=>t.light.visible=n<e)}setFlicker(e){this.flicker=e}updateLamps(e){let t=this.lampsOn?1:.03;for(let{light:n}of this.lamps){let r=this.flicker?Math.sin(e*37+n.position.x)>.1?1:.05:1;n.intensity=n.userData.power*(n.userData.scale??1)*t*r}}update(e,t){for(let t of this.doors.values())t.open!==t.target&&(t.open+=Math.sign(t.target-t.open)*Math.min(Math.abs(t.target-t.open),e*2.5),this.applyDoor(t));this.updateLamps(t),this.garlands.forEach((e,n)=>{e.visible=this.garlandOn[n],e.visible&&e.material.color.setScalar(.72+Math.sin(t*4+n)*.28)})}get timeOfDay(){return this.mode}},hy=class{apartment;group=new ga;curtains=[];hanging=[];springs=[];falling=[];flaps=new Map;time=0;wind=1;constructor(e){this.apartment=e,this.group.name=`decor`,[[1.2,.13,0,0x9c3540,2],[3.2,.13,0,0x9c3540,2],[6.6,.13,0,3111514,1.6],[8.2,.13,0,3111514,1.6],[.13,6.5,Math.PI/2,4874142,1.7],[.13,7.6,Math.PI/2,4874142,1.7]].forEach(([e,t,n,r,i],a)=>{let o=new mu(.34,i,8,6),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setZ(e,Math.sin(s.getX(e)*40)*.025);o.computeVertexNormals();let c=new Tc(o,new ed({color:r,side:2}));c.position.set(e,2.3-i/2,t),c.rotation.y=n,this.group.add(c),this.curtains.push({mesh:c,base:Float32Array.from(s.array),phase:a*1.7});let l=new q().ball(.03,0xe0b04a,e,2.3,t).group(!1);this.group.add(l)}),[[1.4,.9,0xe63946],[4.1,3.4,0xffd166],[6.3,.8,5090295],[8.3,3.3,0xf783ac],[1.2,5.25,4054148],[6.2,5.25,0xe63946],[3.6,9.2,5090295],[1,6.7,0xffd166]].forEach(([e,t,n],r)=>{let i=.22+r%3*.09,a=new q().box(.004,i,.004,0xf4f1e8,0,-i).ball(.055,n,0,-i-.05).box(.025,.02,.025,0xe0b04a,0,-i-.005).group(!1);a.position.set(e,2.69,t),this.group.add(a),this.hanging.push({node:a,phase:r*.9,kick:0})});let t=(e,t,n,r,i,a,o,s)=>{let c=new ga,l=new q().box(a,o,.02,s,a/2,0).ball(.02,0x9aa0a6,a-.05,o*.6,.02).group(!1);c.add(l),c.position.set(t,n,r),c.rotation.y=i,c.userData.base=i,this.group.add(c),this.flaps.set(e,{pivot:c,open:0,side:1})};t(`counter`,8.775,.09,.3,Math.PI/2*-1+Math.PI,.42,.66,8299412),t(`kitchenSink`,8.775,.09,1.1,Math.PI/2,.42,.66,8299412),t(`wardrobe`,3.42,.1,9.3,Math.PI,.01,.01,9067067);for(let e=0;e<26;e++){let t=C0([0xff6b6b,0xffd23f,7332768,7651583][e%4],.022);t.position.set(.4+e*.34,2.55-Math.abs(Math.sin(e*.8))*.09,5.92),t.name=`fairy`,this.group.add(t)}e.root.add(this.group)}flap(e){let t=this.flaps.get(e);t&&(t.open=1)}wobble(e,t=1){let n=this.apartment.objects.get(e)?.node;if(!n)return;let r=this.springs.find(e=>e.node===n);r?(r.t=0,r.power=Math.max(r.power,t)):this.springs.push({node:n,base:n.rotation.clone(),t:0,power:t})}shockwave(e,t,n=1){for(let r of this.hanging)Math.hypot(r.node.position.x-e,r.node.position.z-t)<3&&(r.kick=n);for(let[r,i]of this.apartment.objects)i.def.solid&&i.def.type!==`item`||Math.hypot(i.node.position.x-e,i.node.position.z-t)<1.3&&this.wobble(r,n)}drop(e,t,n,r,i=.05){let a=new Tc(new ou(i,i,i*2),new ed({color:r}));if(a.position.set(e,t,n),this.group.add(a),this.falling.push({mesh:a,v:new V((Math.random()-.5)*.8,.6,(Math.random()-.5)*.8),t:0}),this.falling.length>6){let e=this.falling.shift();this.group.remove(e.mesh),e.mesh.geometry.dispose()}}update(e){this.time+=e;let t=this.time;for(let e of this.curtains){let n=e.mesh.geometry.attributes.position,r=e.mesh.geometry.parameters.height;for(let i=0;i<n.count;i++){let a=.5-e.base[i*3+1]/r;n.setZ(i,e.base[i*3+2]+Math.sin(t*1.6+e.phase+e.base[i*3+1]*2.4)*.022*a*this.wind)}n.needsUpdate=!0}for(let n of this.hanging)n.kick=Math.max(0,n.kick-e*.45),n.node.rotation.z=Math.sin(t*1.9+n.phase)*(.05+n.kick*.55),n.node.rotation.x=Math.cos(t*1.3+n.phase)*(.03+n.kick*.3);this.springs=this.springs.filter(t=>{t.t+=e;let n=Math.max(0,1-t.t/1.2);return t.node.rotation.z=t.base.z+Math.sin(t.t*24)*.09*t.power*n*n,n>0});for(let t of this.falling)t.mesh.position.y<=.03||(t.v.y-=6*e,t.mesh.position.addScaledVector(t.v,e),t.mesh.rotation.x+=e*9,t.mesh.position.y<=.03&&(t.mesh.position.y=.03));for(let n of this.flaps.values()){n.open=Math.max(0,n.open-e*.35);let r=n.open>0?Math.min(1,(1-n.open)*6,n.open*2)*1.5+Math.sin(t*9)*.07*n.open:0;n.pivot.rotation.y=n.pivot.userData.base-r*n.side}let n=0;for(let e of this.group.children)e.name===`fairy`&&e.scale.setScalar(.8+Math.abs(Math.sin(t*2.2+n++*.9))*.45);(this.apartment.objects.get(`tree`)?.node.getObjectByName(`balls`))?.children.forEach((e,n)=>{e.position.y=(e.userData.y??=e.position.y)+Math.sin(t*2.3+n)*.008});for(let e of this.apartment.doors.values())e.pivot.scale.x=e.open===e.target?1:1+Math.sin(t*30)*.006}},gy=[`dance`,`wave`,`light`,`tree`,`cat`,`argue`,`santa`,`run`];function _y(e,t,n){let r=t!==`light`||Math.floor(n/1.7)%2==0;e.fillStyle=r?`#ffd98a`:`#1a2036`,e.fillRect(0,0,64,64),e.fillStyle=`#5a3825`,e.strokeStyle=`#3b2a20`,e.lineWidth=5,e.lineCap=`round`;let i=(t,n,r,i=0)=>{e.beginPath(),e.arc(t,n,7,0,7),e.fill(),e.beginPath(),e.moveTo(t,n+8),e.lineTo(t,n+28),e.moveTo(t,n+14),e.lineTo(t-11,n+14-r),e.moveTo(t,n+14),e.lineTo(t+11,n+14+Math.min(0,r)-Math.max(0,-r)),e.moveTo(t,n+28),e.lineTo(t-7-i,n+42),e.moveTo(t,n+28),e.lineTo(t+7+i,n+42),e.stroke()};if(t===`dance`&&i(32+Math.sin(n*5)*8,22-Math.abs(Math.sin(n*10))*4,Math.sin(n*10)*10,Math.sin(n*5)*4),t===`wave`&&i(32,22,Math.floor(n/4)%2?0:10+Math.sin(n*9)*5),t===`light`&&r&&i(32,22,-6),t===`tree`){e.fillStyle=`#2c7048`,e.beginPath(),e.moveTo(44,8),e.lineTo(30,52),e.lineTo(58,52),e.fill();let t=Math.floor(n/2)%7;for(let n=0;n<t;n++)e.fillStyle=[`#e63946`,`#4dabf7`,`#ffd23f`][n%3],e.beginPath(),e.arc(38+n*7%16,24+n*11%24,3,0,7),e.fill();e.fillStyle=`#5a3825`,i(16,22,6+Math.sin(n*4)*6)}if(t===`cat`){let t=32+Math.sin(n*.7)*20;e.beginPath(),e.ellipse(t,48,13,8,0,0,7),e.arc(t+11,40,7,0,7),e.fill(),e.beginPath(),e.moveTo(t-12,46),e.quadraticCurveTo(t-24,30+Math.sin(n*4)*6,t-14,26),e.stroke()}if(t===`argue`&&(i(18,24,Math.sin(n*12)*9),i(46,24,Math.sin(n*12+3)*9),e.fillStyle=`#c2382f`,e.font=`bold 14px sans-serif`,Math.sin(n*3)>0&&e.fillText(`!?`,26,14)),t===`santa`){let t=Math.floor(n/6)%2?22:60-n%6*12;i(32,Math.max(22,t),8),e.fillStyle=`#c2382f`,e.beginPath(),e.moveTo(24,Math.max(22,t)-5),e.lineTo(40,Math.max(22,t)-5),e.lineTo(34+Math.sin(n*6)*3,Math.max(22,t)-20),e.fill()}t===`run`&&i(-10+n*30%84,22,Math.sin(n*16)*9,Math.sin(n*16)*7),e.strokeStyle=`#f4f1e8`,e.lineWidth=3,e.strokeRect(0,0,64,64),e.beginPath(),e.moveTo(32,0),e.lineTo(32,64),e.stroke()}var vy=class{host;group=new ga;windows=[];cars=[];walkers=[];snow;sparks;sparkV=new Float32Array(450);sparkT=9;nextBurst=4;redraw=0;time=0;nextSound=8;constructor(e){this.host=e;let t=new q;t.box(46,.1,9,0x9fb0c4,4.7,-3.6,-7.5).box(46,.12,3,2830141,4.7,-3.58,-8).box(9,.1,30,0x9fb0c4,-7.5,-3.6,5).box(30,.1,9,0x9fb0c4,3,-3.6,17.5);for(let e=0;e<12;e++)t.box(1,.02,.1,0xe0d9a0,-15+e*3.6,-3.45,-8);this.group.add(t.group(!1)),this.facade(4.7,-11,0,22),this.facade(-11,7,Math.PI/2,14),this.facade(2.2,20,Math.PI,14);let n=new q().box(2,.1,.9,7041672,0,0,0).box(2,.06,.06,2303018,0,.9,.42);for(let e=0;e<9;e++)n.box(.04,.9,.04,2303018,-.95+e*.237,0,.42);let r=n.group(!1);r.position.set(5.6,.1,-10.35);let i=new q().ball(.2,0xf2b990,0,1.45,0).cyl(.28,.6,0xc2413b,0,.6).cyl(.1,.6,0xf2b990,-.13,0).cyl(.1,.6,0xf2b990,.13,0).box(.6,.12,.1,0xf2b990,0,1).add(new uu(.2,.4,8),0xc2413b,0,1.78).ball(.06,0xffffff,0,2).ball(.14,0xffffff,0,1.34,.1,[1.2,.8,.7]).group(!1);i.name=`weirdo`,r.add(i),this.group.add(r);for(let e=0;e<3;e++){let t=new q().box(1.5,.35,.7,[0xc2413b,4156574,0xe0b04a][e],0,.15).box(.8,.32,.66,0xbcd9dd,-.05,.5).ball(.08,0xfff4b0,.76,.32,.24).ball(.08,0xfff4b0,.76,.32,-.24).cyl(.17,.74,1447450,-.45,.15,-.37,{rx:Math.PI/2}).cyl(.17,.74,1447450,.45,.15,-.37,{rx:Math.PI/2}).group(!1);t.position.set(-10+e*9,-3.55,e%2?-7.4:-8.6),e%2&&(t.rotation.y=Math.PI),this.cars.push({mesh:t,speed:(e%2?-1:1)*(2.6+e)}),this.group.add(t)}for(let e=0;e<4;e++){let t=new q().cyl(.17,.7,[3111498,8015779,2303018,0xc2413b][e],0,.35).ball(.15,0xf2b990,0,1.2).box(.3,.3,.2,0xe0b04a,.24,.45).cyl(.06,.35,2303018,-.08,0).cyl(.06,.35,2303018,.08,0).group(!1);t.position.set(-8+e*6,-3.55,-5.6-e%2*.5),this.walkers.push({mesh:t,speed:(e%2?-1:1)*(.5+e*.12)}),this.group.add(t)}let a=new Float32Array(2100);for(let e=0;e<700;e++)a.set(this.flakeSpot(e),e*3);let o=new Ss;o.setAttribute(`position`,new as(a,3)),this.snow=new El(o,new xl({color:0xffffff,size:.05}));let s=new Ss;s.setAttribute(`position`,new as(new Float32Array(450),3)),this.sparks=new El(s,new xl({size:.16,transparent:!0,blending:2,depthWrite:!1})),this.sparks.visible=!1,this.sparks.frustumCulled=!1,this.group.add(this.snow,this.sparks)}flakeSpot(e){let t=Math.random,n=e%7,r=t()*8-3;return n<4?[t()*13-1.7,r,-.3-t()*4]:n<6?[-.3-t()*4,r,4+t()*8]:[t()*6-.8,r,11.7+t()*4]}facade(e,t,n,r){let i=document.createElement(`canvas`);i.width=512,i.height=256;let a=i.getContext(`2d`);a.fillStyle=`#343c5a`,a.fillRect(0,0,512,256);for(let e=0;e<24;e++)for(let t=0;t<8;t++){let n=(e*7+t*13)%11;a.fillStyle=n<3?`#ffd98a`:n===3?`#8fd0ff`:`#1b2138`,a.fillRect(10+e*21,14+t*30,11,17)}for(let e=0;e<90;e++)a.fillStyle=[`#ff4d4d`,`#ffd23f`,`#3ddc84`,`#4aa8ff`][e%4],a.beginPath(),a.arc(e*5.8,70+Math.abs(Math.sin(e*.35))*9,2.5,0,7),a.fill();a.fillStyle=`#eef4fb`,a.fillRect(0,0,512,7);let o=new nu(i);o.colorSpace=bn;let s=new Tc(new mu(r,10),new sc({map:o}));s.position.set(e,1.4,t),s.rotation.y=n,this.group.add(s);let c=r>16?6:3;for(let r=0;r<c;r++){let i=document.createElement(`canvas`);i.width=i.height=64;let a=new nu(i);a.colorSpace=bn;let o=new Tc(new mu(1.25,1.25),new sc({map:a})),s=(r-(c-1)/2)*2.3;o.position.set(e+Math.cos(n)*s+Math.sin(n)*.03,.7+r%2*1.6,t-Math.sin(n)*s+Math.cos(n)*.03),o.rotation.y=n,this.group.add(o);let l={mesh:o,ctx:i.getContext(`2d`),tex:a,act:gy[this.windows.length%gy.length],t:r*1.3};_y(l.ctx,l.act,l.t),this.windows.push(l)}}update(e,t,n=!0){if(!this.group.visible)return;if(this.time+=e,this.redraw-=e,this.redraw<=0){this.redraw=t>1?.12:.3;for(let e of this.windows)e.t+=this.redraw,_y(e.ctx,e.act,e.t),e.tex.needsUpdate=!0}this.snow.visible=t>0;for(let t of this.cars)t.mesh.position.x+=t.speed*e,t.mesh.position.x>22&&(t.mesh.position.x=-14),t.mesh.position.x<-14&&(t.mesh.position.x=22);for(let[t,n]of this.walkers.entries())n.mesh.position.x+=n.speed*e,n.mesh.position.y=-3.55+Math.abs(Math.sin(this.time*7+t))*.07,n.mesh.position.x>18&&(n.mesh.position.x=-10),n.mesh.position.x<-10&&(n.mesh.position.x=18);let r=this.group.getObjectByName(`weirdo`);if(r&&(r.visible=Math.sin(this.time*.11)>-.4,r.rotation.z=Math.sin(this.time*2.4)*.14),t>0){let t=this.snow.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getY(n)-e*(.35+n%5*.06);r<-3.4&&(r=5),t.setY(n,r),t.setX(n,t.getX(n)+Math.sin(this.time+n)*e*.05)}t.needsUpdate=!0}if(this.nextBurst-=e,this.nextBurst<=0&&t>0&&(this.nextBurst=7+this.host.random()*12,this.burst()),this.updateSparks(e),this.nextSound-=e,this.nextSound<=0&&n){this.nextSound=7+this.host.random()*9;let e=[`car`,`voices`,`carHorn`,`dog`,`neighborMusic`,`wind`,`street`],t=e[Math.floor(this.host.random()*e.length)];this.host.sound(t,{x:t===`neighborMusic`?9.5:2.2,z:t===`neighborMusic`?2:-.5},.8)}}burst(e=!1){let t=this.sparks.geometry.attributes.position,n=()=>this.host.random(),r=n()<.3,i=r?n()*5:n()*9,a=2.2+n()*1.6,o=r?17:-8.5;for(let e=0;e<t.count;e++){let r=n()*6.283,s=Math.acos(2*n()-1),c=1.6+n()*.6;t.setXYZ(e,i,a,o),this.sparkV.set([Math.sin(s)*Math.cos(r)*c,Math.cos(s)*c,Math.sin(s)*Math.sin(r)*c],e*3)}this.sparks.material.color.setHSL(n(),.9,.62),this.sparkT=0,this.sparks.visible=!0,e||this.host.sound(`fireworks`,{x:2.2,z:r?11:-1},.9)}updateSparks(e){if(!this.sparks.visible)return;this.sparkT+=e;let t=this.sparks.geometry.attributes.position;for(let n=0;n<t.count;n++)this.sparkV[n*3+1]-=e*1.1,t.setXYZ(n,t.getX(n)+this.sparkV[n*3]*e,t.getY(n)+this.sparkV[n*3+1]*e,t.getZ(n)+this.sparkV[n*3+2]*e);t.needsUpdate=!0,this.sparks.material.opacity=Math.max(0,1-this.sparkT/1.8),this.sparkT>1.8&&(this.sparks.visible=!1)}};function yy(e,t,n,r,i,a){let o=Math.max(1,Math.ceil(Math.hypot(t,n)/(r*.4))),s=null;for(let c=0;c<o;c++){e.x+=t/o,e.z+=n/o;for(let o of i){if(o.off)continue;let i=Math.max(o.minX,Math.min(e.x,o.maxX)),c=Math.max(o.minZ,Math.min(e.z,o.maxZ)),l=e.x-i,u=e.z-c,d=Math.hypot(l,u);if(d>=r)continue;let f=r-d;if(d<1e-6){let t=[[e.x-o.minX,-1,0],[o.maxX-e.x,1,0],[e.z-o.minZ,0,-1],[o.maxZ-e.z,0,1]].sort((e,t)=>e[0]-t[0])[0];[l,u,d,f]=[t[1],t[2],1,t[0]+r]}let p=l/d,m=u/d;e.x+=p*f,e.z+=m*f;let h=a>0?Math.max(0,-(t*p+n*m))/a:0;(!s||h>s.speed)&&(s={collider:o,speed:h})}}return s}var by=(e,t,n,r,i,a,o=!0,s=0)=>{e.beginPath(),e.ellipse(t,n,r,i,s,0,Math.PI*2),a&&(e.fillStyle=a,e.fill()),o&&e.stroke()},xy=(e,...t)=>{e.beginPath(),e.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.stroke()};function Sy(e,t,n,r,i,a=0){e.save(),e.translate(n,r),e.scale(i/200,i/200),e.lineWidth=5,e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=`#2a1a12`;let o=t===`panic`?`#f7b7a0`:`#f4bd93`;e.fillStyle=`#a3282f`,e.fillRect(-72,70,144,40),e.fillStyle=`#fff`;for(let t=-64;t<70;t+=16)e.fillRect(t,92,8,5);by(e,-70,0,17,23,o),by(e,70,4,17,23,o),by(e,0,0,66,80,o),e.fillStyle=`#6b4226`,e.beginPath(),e.moveTo(-60,-34),e.quadraticCurveTo(-50,-92,10,-82),e.quadraticCurveTo(62,-78,60,-36),e.quadraticCurveTo(30,-66,4,-52),e.quadraticCurveTo(-30,-68,-60,-34),e.fill(),e.stroke(),xy(e,0,-80,-6,-100,4,-104),xy(e,12,-80,22,-96);let s=t===`surprise`||t===`panic`,c=t===`hurt`,l=t===`tired`||t===`annoyed`,u=[[-26,s?22:19],[26,s?18:14]];for(let[n,r]of u)c?xy(e,n-14,-20,n,-10,n+14,-20):t===`joy`?(e.beginPath(),e.arc(n,-10,13,Math.PI,0),e.stroke()):(by(e,n,-14,r,r,`#fff`),by(e,n+(t===`confused`?n<0?7:-7:n<0?3:-2)+Math.sin(a*2+n)*1.5,-12,s?3:5,s?3:5,`#2a1a12`,!1),l&&(e.fillStyle=o,e.fillRect(n-r-2,-14-r-2,r*2+4,r+(t===`annoyed`?0:3)),xy(e,n-r,-14+(t===`tired`?3:0),n+r,-14+(t===`tired`?3:0))));let d=t===`annoyed`?10:t===`panic`||t===`hurt`?-10:0;xy(e,-44,-44-d,-12,-44+d),xy(e,12,t===`confused`?-54:-44+d,44,t===`confused`?-44:-44-d),by(e,2,10,17,15,`#eaa07c`),e.fillStyle=`#5a1420`,t===`surprise`?by(e,0,46,13,17,`#5a1420`):t===`panic`||t===`hurt`?(by(e,0,46,32,19+Math.sin(a*20)*2,`#5a1420`),by(e,0,55,17,8,`#e56b7a`,!1),e.fillStyle=`#fff`,e.fillRect(-13,29,12,9),e.fillRect(2,29,12,9)):t===`joy`?(e.beginPath(),e.moveTo(-36,34),e.quadraticCurveTo(0,82,36,34),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.fillRect(-12,36,11,13),e.fillRect(2,36,11,11)):t===`annoyed`?xy(e,-26,50,-8,42,10,48,26,40):t===`tired`?(xy(e,-22,48,22,46),e.fillStyle=`#e56b7a`,by(e,12,56,9,11,`#e56b7a`)):(e.beginPath(),e.moveTo(-28,40),e.quadraticCurveTo(0,t===`confused`?46:66,28,t===`confused`?52:40),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.fillRect(-9,40,10,10),e.fillRect(3,41,10,9)),by(e,-46,24,11,7,`rgba(230,90,90,.45)`,!1),by(e,46,24,11,7,`rgba(230,90,90,.45)`,!1),e.restore()}var Cy=class{map=new Map;any=new Set;on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e).delete(t)}onAny(e){return this.any.add(e),()=>this.any.delete(e)}emit(e,t){this.map.get(e)?.forEach(e=>e(t)),this.any.forEach(n=>n(e,t))}},wy=class{time=0;reasons=new Set;timers=[];nextId=1;get paused(){return this.reasons.size>0}pause(e){this.reasons.add(e)}resume(e){this.reasons.delete(e)}has(e){return this.reasons.has(e)}reset(){this.time=0,this.timers=[],this.reasons.clear()}after(e,t,n){let r=this.nextId++;return this.timers.push({at:this.time+e,fn:t,id:r,tag:n}),r}cancel(e){this.timers=this.timers.filter(t=>t.id!==e&&t.tag!==e)}tick(e){if(this.paused)return 0;this.time+=e;let t=this.timers.filter(e=>e.at<=this.time).sort((e,t)=>e.at-t.at);return t.length&&(this.timers=this.timers.filter(e=>e.at>this.time),t.forEach(e=>e.fn())),e}},Ty=class{satiety=60;fatigue=0;mood=60;chaos=0;cleanliness=0;reset(){Object.assign(this,{satiety:60,fatigue:0,mood:60,chaos:0,cleanliness:0})}change(e,t){[`satiety`,`fatigue`,`mood`,`chaos`,`cleanliness`].includes(e)&&(this[e]=Math.max(0,Math.min(100,this[e]+t)))}update(e,t,n){this.change(`satiety`,-.12*e),this.change(`fatigue`,(n&&t!==`walk`?t===`sprint`?1.6:.5:-.6)*e),this.change(`chaos`,-.15*e)}get recovery(){return(1-this.fatigue/200)*(this.satiety<25?.6:1)}get trouble(){return 1+this.chaos/100}get face(){return this.mood>75?`joy`:this.mood<30?`annoyed`:this.fatigue>70?`tired`:`idle`}},Ey=class{bus;clock;host;rules;random;last=new Map;count=new Map;nextRandom=0;active=new Map;off;builtin;constructor(e,t,n,r=p,i=Math.random){this.bus=e,this.clock=t,this.host=n,this.rules=r,this.random=i,this.builtin=r,this.off=e.onAny(e=>{for(let t of this.matching(e))this.fire(t)})}setCustom(e){this.rules=[...this.builtin,...e]}matching(e){return this.rules.filter(t=>t.on===e).sort((e,t)=>(t.priority??0)-(e.priority??0))}reset(){this.last.clear(),this.count.clear(),this.active.clear(),this.nextRandom=20}dispose(){this.off()}eligible(e){let t=this.host.overrides()[e.id];if(t?.enabled===!1)return!1;let n=this.count.get(e.id)??0;if(e.max!==void 0&&n>=e.max)return!1;let r=t?.cooldown??e.cooldown??0;return n>0&&this.clock.time-this.last.get(e.id)<r?!1:(e.if??[]).every(([e,t,n])=>((e,t,n)=>t===`>`?e>n:t===`<`?e<n:t===`>=`?e>=n:t===`<=`?e<=n:t===`==`?e===n:e!==n)(this.host.param(e),t,n))}fire(e){if(!this.eligible(e)||e.chance!==void 0&&this.random()>e.chance)return!1;this.last.set(e.id,this.clock.time),this.count.set(e.id,(this.count.get(e.id)??0)+1);let t=()=>{e.do.forEach(t=>this.host.run(t,e));let t=(this.host.overrides()[e.id]?.duration??e.duration??0)*this.host.options().eventDurationScale;t>0&&e.end&&this.schedule(e,t)};return e.delay?this.clock.after(e.delay,t,e.id):t(),!0}schedule(e,t){let n,r=()=>{this.clock.cancel(i),n?.(),this.active.delete(e.id),e.end.forEach(t=>this.host.run(t,e))},i=this.clock.after(t,r,e.id);e.cancelOn&&(n=this.bus.on(e.cancelOn,r)),this.active.set(e.id,r)}cancel(e){this.clock.cancel(e),this.active.get(e)?.()}update(){let{randomEvents:e,eventEvery:t}=this.host.options();!e||this.clock.time<this.nextRandom||(this.nextRandom=this.clock.time+t*(.6+this.random()*.8),this.fireRandom())}fireRandom(){let e=e=>this.host.overrides()[e.id]?.weight??e.weight??1,t=this.rules.filter(e=>e.random&&this.eligible(e)).map(t=>[t,e(t)/(1+3*(this.count.get(t.id)??0))]),n=this.random()*t.reduce((e,[,t])=>e+t,0);for(let[e,r]of t)if((n-=r)<0)return this.fire(e)?e:null;return null}},e2=class{bus;clock;random;list=[];completed=[];constructor(e,t,n=Math.random){this.bus=e,this.clock=t,this.random=n}start(e,t,n={}){let r=m.filter(e=>n[e.id]?.enabled!==!1),i=e=>e.map(e=>[this.random(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),a=i(r.filter(e=>e.kind===`main`)).slice(0,e);for(let e of[...a]){let t=r.find(t=>t.id===e.after);t&&!a.includes(t)&&a.push(t)}let o=i(r.filter(e=>e.kind===`extra`)).slice(0,t),s=m.map(e=>e.id);a.sort((e,t)=>s.indexOf(e.id)-s.indexOf(t.id)),this.list=[...a,...o].map(e=>({def:e,done:!1,progress:0})),this.completed=[]}get(e){return this.list.find(t=>t.def.id===e)}open(e){let t=this.get(e);return!!t&&!t.done}isDone(e){return!!this.get(e)?.done}blocked(e){let t=this.get(e)?.def.after;return!!t&&this.open(t)}add(e){let t=d[e];if(!t)return;let n=this.get(e);if(n){if(n.done)return;n.progress=0}else this.list.push({def:t,done:!1,progress:0}),this.bus.emit(`TASK_ADDED`,t)}advance(e,t=1){let n=this.get(e);return!n||n.done||this.blocked(e)?!1:(n.progress+=t,n.progress>=(n.def.count??1)?this.complete(e):(this.bus.emit(`TASK_PROGRESS`,n),!0))}complete(e){let t=this.get(e);if(!t){let n=d[e];if(n?.kind!==`hidden`)return!1;t={def:n,done:!1,progress:0},this.list.push(t)}return t.done||this.blocked(e)?!1:(t.done=!0,t.progress=t.def.count??1,this.completed.push({id:e,t:Math.round(this.clock.time*10)/10}),this.bus.emit(`TASK_DONE`,t),this.mainsLeft()===0&&this.bus.emit(`ALL_MAIN_DONE`),!0)}undo(e){let t=this.get(e);if(!t||!t.done&&t.progress===0)return!1;let n=t.done;return t.done=!1,t.progress=0,this.completed=this.completed.filter(t=>t.id!==e),n&&this.bus.emit(`TASK_UNDONE`,t),n}mainsLeft(){return this.list.filter(e=>e.def.kind===`main`&&!e.done).length}},t2=class{bus;opts;level=0;strikes=0;coming=null;calm=0;recent=0;constructor(e,t){this.bus=e,this.opts=t}reset(){this.level=0,this.strikes=0,this.coming=null,this.calm=0,this.recent=0}add(e){let t=e*this.opts().noiseGain;this.level=Math.min(100,this.level+t),this.recent+=t}update(e){let t=this.opts();if(this.level=Math.max(0,this.level-t.noiseDecay*e),!t.neighborEnabled){this.coming=null;return}if(this.recent*=Math.exp(-e),this.coming!==null){this.coming-=e;let n=this.recent<4;this.calm=n?this.calm+e:0,this.calm>3||this.coming<=0&&n?(this.coming=null,this.strikes=1,this.level=Math.min(this.level,t.noiseWarn*.7),this.bus.emit(`NEIGHBOR_GONE`)):this.coming<=0&&(this.coming=null,this.bus.emit(`NEIGHBOR_ARRIVED`));return}let n=(t.noiseWarn+t.noiseArrive)/2;this.strikes===0&&this.level>=t.noiseWarn?this.strike(1):this.strikes===1&&this.level>=n?this.strike(2):this.strikes>=2&&this.level>=t.noiseArrive&&(this.coming=t.neighborPatience,this.calm=0,this.bus.emit(`NEIGHBOR_COMING`)),this.level<5&&this.strikes>0&&this.strikes--}strike(e){this.strikes=e,this.bus.emit(`NOISE_THRESHOLD_EXCEEDED`,e),this.bus.emit(`NOISE_WARN_${e}`)}},n2=.24,r2=1.62,i2={walk:.7,run:2.4,sprint:4.5},a2={walk:.68,run:.92,sprint:1.1},o2=class{input;host;pos={x:2.4,z:7.6};yaw=0;pitch=0;stamina=7;gait=`walk`;speed=0;exhausted=!1;travelled=0;running=0;turnRate=0;turnSigned=0;lean=0;fallLock=0;fallAnim=0;bob=0;shake=0;effects=!0;constructor(e,t){this.input=e,this.host=t}reset(){Object.assign(this.pos,{x:2.4,z:7.9}),this.yaw=.1,this.pitch=-.05,this.stamina=this.host.values.staminaMax,this.exhausted=!1,this.running=this.fallLock=this.fallAnim=this.shake=0}look(e,t){let n=this.input.takeLook(),r=-n.x*.0022*e;this.yaw+=r,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-n.y*.0022*e)),t>0&&(this.turnRate=this.turnRate*.7+Math.abs(r)/t*.3,this.turnSigned=this.turnSigned*.7+r/t*.3)}update(e,t){let n=this.host.values,r=this.host.effect(`stun`)||this.host.effect(`sleep`),i=this.host.effect(`rocket`),a=this.host.effect(`toe`),o=r?{x:0,y:0}:this.input.move(),s=Math.hypot(o.x,o.y)>.12,c=this.input.runToggle||Math.hypot(this.input.joy.x,this.input.joy.y)>.96?`run`:`walk`;this.input.sprint&&!this.exhausted&&(c=`sprint`),a&&(c=`walk`),i&&this.input.sprint&&(c=`sprint`),this.gait=c;let l=n[`${c}Speed`];i&&c===`sprint`&&(l*=n.rocketMultiplier),a&&(l*=.6),this.host.effect(`distracted`)&&(l*=.55),s&&c===`sprint`&&!i?(this.stamina-=e,this.stamina<=0&&(this.stamina=0,this.exhausted=!0,this.host.bus.emit(`EXHAUSTED`))):(this.stamina=Math.min(n.staminaMax,this.stamina+n.staminaRecover*this.host.recovery()*e*(s?.6:1)),this.exhausted&&this.stamina>n.staminaMax*.35&&(this.exhausted=!1));let u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),f=(u*o.y-d*o.x)*l*e,p=(d*o.y+u*o.x)*l*e,m={...this.pos},h=yy(this.pos,f,p,n2,t,e),g=Math.hypot(this.pos.x-m.x,this.pos.z-m.z);this.speed=e>0?g/e:0,this.fallLock=Math.max(0,this.fallLock-e),this.running=s&&c!==`walk`?this.running+e:Math.max(0,this.running-e*3),h&&h.speed>n.walkSpeed*1.25&&this.onHit(h,i),c===`sprint`&&this.running>2.5&&this.turnRate>3.2&&this.fallLock===0&&(this.fallLock=3,Math.random()<n.fallChance*(i?1.5:1)&&this.fall()),this.travelled+=g,this.travelled>a2[c]*(i?2.5:1)&&(this.travelled=0,this.host.step(this.surface(),c),this.host.noise(i2[c]*n.stepVolume)),i&&s&&this.host.noise(9*e),this.bob+=g*(c===`walk`?5:3.6),this.fallAnim=Math.max(0,this.fallAnim-e),this.shake=Math.max(0,this.shake-e*1.8)}onHit(e,t){let n=this.host.values,{collider:r}=e;if(this.fallLock>0||(this.fallLock=t?.6:1.5,this.host.sound(`bump`),this.host.noise(e.speed*(t?.8:2)),this.shake=Math.min(1,this.shake+e.speed*.08),this.host.bus.emit(`BUMP`,{id:r.id,speed:e.speed,rocket:t}),r.tag!==`furniture`))return;let i=Math.random();i<n.toeChance*(t?1.6:1)?this.host.bus.emit(`TOE_HIT`):this.gait===`sprint`&&e.speed>n.runSpeed&&i<n.toeChance+n.fallChance&&this.fall()}fall(){this.fallAnim=this.host.values.stunSeconds,this.running=0,this.host.bus.emit(`PLAYER_FELL`)}surface(){let{x:e,z:t}=this.pos;if(e>1.3&&e<3.9&&t>1.45&&t<3.35)return`step_carpet`;let n=w0.find(n=>n.id===T0(e,t)).floor;return n===`tile`||n===`concrete`?`step_tile`:`step_wood`}apply(e,t){let n=r2+Math.sin(this.bob)*(this.speed>.3?.025:0),r=0;if(this.fallAnim>0){let e=Math.min(1,this.fallAnim*1.6);n-=e*1.15,r=e*.55}this.host.effect(`sleep`)&&(n=.85),this.host.effect(`distracted`)&&(r=Math.sin(t*2)*.05);let i=this.host.effect(`rocket`),a=(this.shake*.05+(i?.012:0))*(this.effects?1:.25),o=+!!this.effects;if(this.host.effect(`toe`)&&this.speed>.3){let e=Math.sin(this.bob*.5);n-=Math.max(0,e)*.11*o,r+=e*.035*o}this.host.effect(`winded`)&&(n+=Math.sin(t*5.5)*.012*o),this.lean+=(Math.max(-.035,Math.min(.035,this.turnSigned*.012))-this.lean)*.08,r+=this.lean*o,e.position.set(this.pos.x+(Math.random()-.5)*a,n+(Math.random()-.5)*a,this.pos.z+(Math.random()-.5)*a),e.rotation.set(this.pitch,this.yaw,r,`YXZ`);let s=i&&this.speed>4?98:this.gait===`sprint`&&this.speed>2?80:72;e.fov+=(s-e.fov)*.12,e.updateProjectionMatrix()}},s2=2.3,c2=new oc,l2=new V,u2={tree:`Нарядить ёлку`,garland:`Распутать гирлянду`,salad:`Крошить`,stir:`Размешать`,cook:`Готовить курицу`,litter:`Почистить лоток`,dust:`Протереть пыль`,table:`Накрыть на стол`,dishes:`Мыть посуду`,eat:`Выбрать еду`,toilet:`Воспользоваться`,tiktok:`Листать ленту`,phone:`Разгрести уведомления`,mirrorwipe:`Протереть зеркало`};function d2(e){let{camera:t,apartment:n}=e;t.getWorldDirection(c2.direction),c2.origin.copy(t.position);let r=null,i=(e,t,n=s2)=>{if(!c2.intersectBox(e,l2))return;let i=l2.distanceTo(c2.origin);i<=n&&(!r||i<r.dist)&&(r={dist:i,make:t})};for(let t of n.objects.values())t.node.visible&&i(t.box,()=>({id:t.def.id,name:t.def.name,acts:m2(e,t.def.id)}),t.def.id===`chandelier`||t.def.id===`underpants`?3:s2);for(let t of n.doors.values())i(new po().setFromObject(t.pivot),()=>({id:t.id,name:t.name,acts:f2(e,t.id)}));for(let t of e.props)i(t.box,()=>({id:t.id,name:t.name,acts:[{id:t.id,label:t.verb,run:t.use}]}));let a=e.cat.pos;if(i(new po(new V(a.x-.35,a.y,a.z-.35),new V(a.x+.35,a.y+.7,a.z+.35)),()=>({id:`cat`,name:e.cat.state===`meow`?`Кот (орёт)`:`Кот`,acts:[{id:`stroke`,label:`Погладить`,run:()=>e.stroke()}]}),2.6),!r)return null;let o=r;for(let e of n.walls3d)if(c2.intersectBox(e,l2)&&l2.distanceTo(c2.origin)<o.dist-.12)return null;let s=o.make();return s.acts.length?s:null}function f2(e,t){let n=e.apartment.doors.get(t);return t===`frontDoor`?p2(e,`frontDoor`):[{id:t,label:n.target?`Закрыть`:`Открыть`,run:()=>e.toggleDoor(t)}]}var p2=(e,t)=>e.events.rules.filter(n=>n.detail&&n.object===t&&e.events.eligible(n)).map(t=>({id:t.id,label:t.label,run:()=>e.bus.emit(`DETAIL:${t.id}`)}));function m2(e,t){let n=[],{tasks:r,apartment:i}=e;for(let i of m){if(i.object!==t||!u2[i.id])continue;let a=[`eat`,`tiktok`,`toilet`].includes(i.id);(r.open(i.id)||a)&&n.push(r.blocked(i.id)?{id:i.id,label:`Сначала покрошите салат`,run:()=>e.toast(`Пока в миске нечего мешать: нужна нарезка.`)}:{id:i.id,label:u2[i.id],run:()=>e.openMinigame(i.id)})}let a=(e,r,i=e)=>n.push({id:`${t}:${i}`,label:e,run:r}),o=[`window_living`,`window_kitchen`,`balconyWindow`].indexOf(t);return o>=0&&a(i.garlandOn[o]?`Выключить гирлянду`:`Включить гирлянду`,()=>e.toggleGarland(o),`garland`),(t===`window_living`||t===`window_kitchen`||t===`window_bedroom`)&&e.carrying.trash>0&&a(`Выкинуть мусор в окно`,()=>e.throwOut(),`throw`),t===`bin`&&e.carrying.trash>0&&a(`Выбросить мусор (${e.carrying.trash})`,()=>e.binTrash(),`trash`),t===`basket`&&e.carrying.clutter>0&&a(`Сложить вещи (${e.carrying.clutter})`,()=>e.stash(),`stash`),t===`tree`&&e.treeDown&&a(`Поднять ёлку`,()=>e.raiseTree(),`raise`),t===`tree`&&!e.treeDown&&a(e.treeLights?`Погасить огоньки`:`Зажечь огоньки`,()=>e.toggleTreeLights(),`lights`),t===`candle`&&a(e.candle.intensity?`Задуть свечу`:`Зажечь свечу`,()=>e.toggleCandle(),`candle`),t===`speaker`&&a(`Поговорить с Алисой`,()=>e.openAlisa(),`talk`),t===`phone`&&a(`Взять телефон`,()=>e.openPhone(),`open`),t===`computer`&&a(`Сесть за компьютер`,()=>e.openComputer(),`open`),[...n,...p2(e,t)].slice(0,3)}var h2=[[`Носок`,()=>new q().box(.1,.04,.22,0xd94f4f).box(.16,.045,.09,0xd94f4f,.04,0,.1).box(.102,.046,.04,0xffffff,0,0,-.09).group()],[`Кружка с чайным камнем`,()=>new q().cyl(.06,.13,0xf1ede3).ring(.04,.012,0xf1ede3,.07,.07).cyl(.052,.005,7031338,0,.128).group()],[`Книга «Как всё успеть»`,()=>new q().box(.22,.05,.3,4156574).box(.2,.035,.29,0xf1e3c6,.012,.008).group()],[`Пульт`,()=>new q().box(.07,.03,.22,2303018).ball(.012,0xd94f4f,0,.035,-.07).box(.04,.006,.08,0x9aa0a6,0,.03,.02).group()],[`Носок (другой)`,()=>new q().box(.1,.04,.2,4165973).box(.14,.045,.09,4165973,-.04,0,.09).group()],[`Шарф`,()=>new q().box(.14,.03,.5,0xe0b04a,0,0,0,{ry:.4}).box(.45,.032,.13,0xe0b04a,.12,0,.2).group()]],g2=[[`Мандариновые корки`,()=>new q().ball(.07,0xf08a24,0,.02,0,[1,.3,.6]).ball(.05,0xf08a24,.08,.015,.05,[1,.3,1]).ball(.04,0xfbbf6a,-.06,.015,.06,[1,.3,1]).group()],[`Мятая мишура`,()=>new q().ring(.08,.025,0xc0c8d0,0,.03,0,{rx:1.4}).ring(.06,.022,0xd8b04a,.05,.05,.03,{rx:1.9}).group()],[`Пустая банка горошка`,()=>new q().cyl(.055,.12,6989903,0,.05,0,{rz:1.57}).cyl(.056,.02,0x9aa0a6,.06,.05,0,{rz:1.57}).group()],[`Комок бумаги`,()=>new q().ball(.07,0xeeeade,0,.06).ball(.05,0xdedacd,.03,.09,.02).group()]];function _2(e,t,n,r,i){let a=`Лужа`,o;if(e===`puddle`){let e=new Tc(new cu(.38,18),new ed({color:7321576,transparent:!0,opacity:.75}));e.rotation.x=-Math.PI/2,e.position.y=.02,e.scale.set(1.2,.8,1),o=new ga().add(e)}else if(e===`parcel`)a=`Вернувшийся пакет`,o=new q().ball(.16,2829619,0,.13,0,[1,.85,1]).ball(.05,2829619,0,.28,0,[1.3,.8,.6]).group();else{let n=e===`trash`?g2:h2,[r,i]=n[t%n.length];a=r,o=i()}o.position.set(n,0,r),o.rotation.y=t*1.7;let s={id:`${e}:${t}:${n}:${r}`,kind:e,name:a,node:o,hits:0,verb:e===`puddle`?`Вытереть`:`Подобрать`,box:new po(new V(n-.26,0,r-.26),new V(n+.26,.35,r+.26)),use:()=>i(s)};return s}var v2=[`hips`,`spine`,`chest`,`neck`,`head`,`armL`,`foreL`,`handL`,`armR`,`foreR`,`handR`,`thighL`,`shinL`,`footL`,`thighR`,`shinR`,`footR`],y2={hips:[null,0,.86,0],spine:[`hips`,0,.12,0],chest:[`spine`,0,.2,0],neck:[`chest`,0,.2,0],head:[`neck`,0,.09,0],armL:[`chest`,.23,.13,0],foreL:[`armL`,0,-.27,0],handL:[`foreL`,0,-.25,0],armR:[`chest`,-.23,.13,0],foreR:[`armR`,0,-.27,0],handR:[`foreR`,0,-.25,0],thighL:[`hips`,.11,-.02,0],shinL:[`thighL`,0,-.4,0],footL:[`shinL`,0,-.39,0],thighR:[`hips`,-.11,-.02,0],shinR:[`thighR`,0,-.4,0],footR:[`shinR`,0,-.39,0]},b2={matvey:{skin:0xf2b990,hair:7028514,shirt:3111498,pants:3820139,shoes:0xc2413b,accent:0xf6ecd2,hairStyle:`tuft`},chad:{skin:0xe0a878,hair:2759698,shirt:2303018,pants:2303018,shoes:1118481,accent:0xf6ecd2,hairStyle:`tuft`,width:1.45,chad:!0,beard:!0},lena:{skin:0xf4c6a2,hair:0xd9a03a,shirt:0xc2413b,pants:5910357,shoes:2303018,accent:0xffd23f,hairStyle:`long`,width:.9,skirt:!0},gena:{skin:0xe8ac85,hair:9145236,shirt:4156574,pants:4865845,shoes:5912613,accent:0xffffff,hairStyle:`bald`,belly:1.5,glasses:!0,beard:!0},dima:{skin:0xc98d68,hair:1447450,shirt:0xe0b04a,pants:2829619,shoes:0xffffff,accent:0xc2413b,hairStyle:`cap`,height:1.06},zina:{skin:0xf0b592,hair:8018586,shirt:0xb0508a,pants:0xb0508a,shoes:4156574,accent:6735833,hairStyle:`curlers`,belly:1.25,width:1.12,skirt:!0}},x2=new W;function S2(e,t,n,r,i,a,o=1,s=1,c=1,l=0,u=0){let d=e.index?e.toNonIndexed():e;d.deleteAttribute(`uv`),d.scale(o,s,c),l&&d.rotateX(l),u&&d.rotateZ(u),d.translate(r,i,a);let f=d.attributes.position.count,p=new Float32Array(f*3),m=new Uint16Array(f*4),h=new Float32Array(f*4);x2.set(t);for(let e=0;e<f;e++)x2.toArray(p,e*3),m[e*4]=v2.indexOf(n),h[e*4]=1;return d.setAttribute(`color`,new as(p,3)),d.setAttribute(`skinIndex`,new os(m,4)),d.setAttribute(`skinWeight`,new as(h,4)),d}var C2=e=>new hu(e,10,8),w2=(e,t)=>new su(e,t,3,8),T2=(e,t,n)=>new ou(e,t,n),E2=class{look;group=new ga;bones={};body=new ga;mouth;brows=[];shoeMeshes=[];mesh;constructor(e){this.look=e;let t={};for(let e of v2){let[n,r,i,a]=y2[e],o=new ul;o.name=e,o.position.set(r,i,a),this.bones[e]=o,n&&this.bones[n].add(o),t[e]=new V(r,i,a).add(n?t[n]:new V)}this.mesh=new ll(function(e,t){let n=[],r=e.width??1,i=e.belly??1,a=(e,r,i,a=0,o=0,s=0,c=1,l=1,u=1,d=0,f=0)=>{let p=t[i];n.push(S2(e,r,i,p.x+a,p.y+o,p.z+s,c,l,u,d,f))};if(a(C2(.16),e.pants,`hips`,0,.02,0,r*1.05,.8,.85),a(w2(.15,.12),e.shirt,`spine`,0,.08,(i-1)*.05,r,1,.8*i),a(w2(.17,.1),e.shirt,`chest`,0,.06,0,r*1.08,1,.78),e.chad)for(let t of[-1,1])a(C2(.09),e.skin,`chest`,t*.085,.09,.09,1.25,.8,.7);else a(T2(.08,.2,.02),e.accent,`chest`,0,.06,.135);e.skirt&&a(new lu(.17,.27,.34,12,1,!0),e.pants,`hips`,0,-.14,0,r,1,.85),a(w2(.052,.05),e.skin,`neck`,0,.04,0,e.chad?1.6:1,1,e.chad?1.4:1),a(C2(.17),e.skin,`head`,0,.13,0,1,1.05,.96),e.chad&&a(T2(.22,.09,.18),e.skin,`head`,0,.02,.05);for(let t of[-1,1])a(C2(.04),e.skin,`head`,t*.17,.12,0,.55,1,.8),a(C2(.042),0xfbfbf0,`head`,t*.062,.16,.135,1,e.chad?.55:1,.6),a(C2(.019),1907490,`head`,t*.062,.158,.163),e.glasses&&a(new gu(.047,.007,5,14),2303018,`head`,t*.064,.16,.166);a(C2(.032),e.skin===0xc98d68?0xb87d58:0xe59a78,`head`,0,.11,.165,1,1.15,1),e.beard&&a(C2(.11),e.hair,`head`,0,.025,.075,1.15,.6,.85);let o=e.hairStyle??`tuft`;if(o!==`bald`&&a(new hu(.178,12,8,0,Math.PI*2,0,Math.PI*.42),e.hair,`head`,0,.14,-.008,1.03,1.08,1.03,-.28),o===`tuft`&&(a(new uu(.07,.14,6),e.hair,`head`,.03,.34,.04,1,1,.8,.5,-.45),a(C2(.1),e.hair,`head`,0,.2,-.09,1.4,1,.9)),o===`long`&&(a(w2(.13,.18),e.hair,`head`,0,.04,-.1,1.3,1,.55),a(C2(.08),e.hair,`head`,0,.3,-.02,1.4,.6,1)),o===`bun`&&a(C2(.09),e.hair,`head`,0,.33,-.05),o===`cap`&&(a(new lu(.155,.175,.1,12),e.accent,`head`,0,.27,0),a(T2(.2,.025,.14),e.accent,`head`,0,.24,.19)),o===`bald`)for(let t of[-1,1])a(C2(.055),e.hair,`head`,t*.155,.17,-.05,.6,1,1.2);if(o===`curlers`)for(let e=0;e<7;e++)a(new lu(.035,.035,.11,8),e%2?6735833:0xf2a0c0,`head`,Math.cos(e/6*Math.PI)*.15,.24+Math.sin(e/6*Math.PI)*.09,-.02,1,1,1,Math.PI/2);for(let[t,n]of[[`L`,1],[`R`,-1]]){let i=e.chad?1.75:1;a(C2(.07),e.shirt,`arm${t}`,0,0,0,i,1,i),a(w2(.055,.19),e.chad?e.skin:e.shirt,`arm${t}`,0,-.13,0,i,1,i),a(w2(.045,.18),e.skin,`fore${t}`,0,-.12,0,e.chad?1.5:1,1,e.chad?1.5:1),a(C2(.055),e.shirt,`fore${t}`,0,0,0,i*.95,1,i*.95),a(C2(.055),e.skin,`hand${t}`,0,-.035,0,.9,1.2,.65),a(w2(.017,.04),e.skin,`hand${t}`,n*-.038,-.03,.025,1,1,1,-.5,n*-.5),a(w2(.078,.27),e.pants,`thigh${t}`,0,-.19,0,r,1,1),a(w2(.063,.27),e.skirt?e.skin:e.pants,`shin${t}`,0,-.19,0),a(C2(.072),e.pants,`shin${t}`,0,0,0),a(T2(.14,.085,.25),e.shoes,`foot${t}`,0,-.012,.055),a(C2(.072),e.shoes,`foot${t}`,0,-.012,.165,1,.65,1)}return v0(n)}(e,t),new ed({vertexColors:!0})),this.mesh.add(this.bones.hips),this.mesh.bind(new ml(v2.map(e=>this.bones[e]))),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0;let n=new sc({color:3806232});this.mouth=new Tc(new hu(.04,10,6),n),this.mouth.position.set(0,.062,.155),this.mouth.scale.set(1.2,.25,.4),this.bones.head.add(this.mouth);for(let t of[-1,1]){let n=new Tc(new ou(.085,.02,.02),new sc({color:e.hair}));n.position.set(t*.065,.213,.158),n.userData.side=t,this.brows.push(n),this.bones.head.add(n)}this.body.add(this.mesh),this.group.add(this.body);let r=e.height??1;this.group.scale.setScalar(r)}face(e,t=0){let n={angry:.45,annoyed:.35,surprise:-.05,panic:-.35,hurt:-.4,tired:-.2,joy:-.1,confused:.1}[e]??0;for(let t of this.brows){let r=t.userData.side;t.rotation.z=r*n+(e===`confused`&&r>0?-.3:0),t.position.y=.213+(e===`surprise`||e===`panic`?.025:0)}let r={surprise:.8,panic:1,hurt:.7,joy:.35}[e]??0,i=Math.max(t,r);this.mouth.scale.set(e===`joy`?1.7:1.2,.2+i*.9,.4)}takeShoes(e){if(!this.shoeMeshes.length)for(let t of[-1,1]){let n=new Tc(new ou(.14,.09,.27),new ed({color:this.look.shoes}));n.position.set(this.group.position.x+t*.12,.045,this.group.position.z+.3),e.add(n),this.shoeMeshes.push(n)}}apply(e){for(let t of v2){let n=e[t];n?this.bones[t].rotation.set(n[0],n[1],n[2]):this.bones[t].rotation.set(0,0,0)}this.body.position.set(0,e.y??0,e.z??0),this.body.rotation.set(e.pitch??0,e.yaw??0,e.roll??0)}dispose(){this.group.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),this.mesh.skeleton?.dispose()}},{sin:X,cos:e4,abs:t4,max:n4,min:r4,PI:i4}=Math,a4=(e,t,n=.25,r=.3)=>n4(0,r4(1,e/n,(t-e)/r)),o4=e=>{let t=n4(0,r4(1,e));return t*t*(3-2*t)};function s4(e,t,n){let r={};for(let i of v2){let a=e[i],o=t[i];(a||o)&&(r[i]=[0,1,2].map(e=>(a?.[e]??0)*(1-n)+(o?.[e]??0)*n))}for(let i of[`y`,`z`,`roll`,`pitch`,`yaw`])r[i]=(e[i]??0)*(1-n)+(t[i]??0)*n;return r}function c4(e){let t=X(e*1.9);return{chest:[t*.025,0,0],spine:[.02,0,0],head:[t*-.015,X(e*.37)*.08,0],armL:[.02,0,.09+t*.012],armR:[.02,0,-.09-t*.012],foreL:[-.15,0,0],foreR:[-.15,0,0]}}var l4={thighL:[-1.5,.1,.08],thighR:[-1.5,-.1,-.08],shinL:[1.5,0,0],shinR:[1.5,0,0]},u4=(e,t=0)=>({armL:[t,0,e],armR:[t,0,-e]}),Z=(e,t,n=!1)=>({len:e,pose:t,loop:n}),d4={shift:Z(3.5,e=>({...c4(e),hips:[0,0,X(e*1.8)*.09],spine:[.02,0,-X(e*1.8)*.07],thighL:[0,0,-X(e*1.8)*.06],thighR:[0,0,-X(e*1.8)*.06]})),lookAround:Z(3.6,e=>({...c4(e),neck:[0,X(e*1.75)*.55,0],head:[-.05,X(e*1.75)*.5,0],chest:[0,X(e*1.75)*.18,0]})),scratchHead:Z(2.8,e=>({...c4(e),armR:[-.4,0,-2.35],foreR:[-.3,0,-1.55+X(e*17)*.18],head:[.12,0,-.18]})),rubFace:Z(2.6,e=>({...c4(e),armL:[-1.15,0,-.15],armR:[-1.15,0,.15],foreL:[-2.1+X(e*8)*.14,0,-.35],foreR:[-2.1-X(e*8)*.14,0,.35],head:[.3,X(e*4)*.1,0]})),stretch:Z(3.2,e=>({...u4(2.85,X(e*2)*.1),foreL:[0,0,.25],foreR:[0,0,-.25],spine:[-.18,0,X(e*2.2)*.12],chest:[-.2,0,0],head:[-.3,0,0],y:.02})),shoulders:Z(2.6,e=>({...c4(e),armL:[X(e*6)*.45,0,.3+e4(e*6)*.2],armR:[X(e*6)*.45,0,-.3-e4(e*6)*.2],chest:[X(e*6)*.08,0,0],neck:[0,0,X(e*3)*.25]})),shrug:Z(2.2,()=>({armL:[-.35,0,.75],armR:[-.35,0,-.75],foreL:[-1.35,.9,.3],foreR:[-1.35,-.9,-.3],handL:[0,1.2,0],handR:[0,-1.2,0],head:[.05,0,.2],spine:[-.04,0,0]})),facepalm:Z(2.6,()=>({armR:[-1.25,0,.3],foreR:[-2.25,0,.3],head:[.42,.1,0],spine:[.1,0,0],armL:[0,0,.12]})),point:Z(2,e=>({armR:[-1.55+X(e*9)*.04,0,.02],foreR:[-.05,0,0],handR:[0,0,0],chest:[.05,-.12,0],head:[0,.05,0],armL:[.1,0,.2],foreL:[-.5,0,0]})),reachHigh:Z(3,e=>({armR:[-2.75+X(e*7)*.12,0,-.1],foreR:[-.05,0,0],armL:[-.3,0,.55],spine:[-.12,0,.08],head:[-.45,-.1,0],footL:[.5,0,0],footR:[.5,0,0],y:.07+X(e*7)*.02})),miss:Z(1.3,e=>({armR:[-1.5-X(e*5)*.3,0,.5*X(e*6)],foreR:[-.2,0,0],spine:[.35*a4(e,1.3),0,-.2*X(e*5)],head:[.1,-.2,0],armL:[.3,0,.7],thighL:[-.3*a4(e,1.3),0,0]})),tiredSlump:Z(3,e=>({spine:[.3,0,0],chest:[.18+X(e*3)*.06,0,0],head:[.3,0,0],armL:[-.25,0,.04],armR:[-.25,0,-.04],thighL:[-.18,0,0],thighR:[-.18,0,0],shinL:[.34,0,0],shinR:[.34,0,0],y:-.04})),relief:Z(2.4,e=>{let t=o4(e/.7),n=o4((e-.8)/.8);return{chest:[-.2*t+.38*n,0,0],head:[-.3*t+.55*n,0,0],armL:[0,0,.3*t-.2*n],armR:[0,0,-.3*t+.2*n],y:.03*t-.05*n}}),flinch:Z(.9,e=>{let t=a4(e,.9,.08,.5);return{spine:[-.3*t,0,0],head:[-.25*t,0,.1*t],armL:[-1.1*t,0,.6*t],armR:[-1.1*t,0,-.6*t],foreL:[-1.6*t,0,0],foreR:[-1.6*t,0,0],shinL:[.4*t,0,0],shinR:[.4*t,0,0],y:.09*t}}),interact:Z(.8,e=>{let t=a4(e,.8,.2,.35);return{armR:[-1.35*t,0,-.05],foreR:[-.45,0,0],spine:[.16*t,-.12*t,0],head:[.1*t,0,0],armL:[0,0,.12]}}),pickUp:Z(1.1,e=>{let t=a4(e,1.1,.4,.45);return{spine:[.95*t,0,0],chest:[.35*t,0,0],head:[-.35*t,0,0],armR:[-1.35*t,0,.05],armL:[-.5*t,0,.2],thighL:[-.65*t,0,0],thighR:[-.55*t,0,0],shinL:[+t,0,0],shinR:[.9*t,0,0],y:-.2*t}}),crouch:Z(2,e=>{let t=a4(e,2,.35,.4);return{thighL:[-1.75*t,0,.15*t],thighR:[-1.75*t,0,-.15*t],shinL:[2.2*t,0,0],shinR:[2.2*t,0,0],footL:[-.45*t,0,0],footR:[-.45*t,0,0],spine:[.5*t,0,0],head:[-.25*t,0,0],armL:[-.7*t,0,.15],armR:[-.7*t,0,-.15],y:-.5*t}}),lean:Z(1.8,e=>{let t=a4(e,1.8,.4,.4);return{spine:[.6*t,0,.1*t],chest:[.2*t,0,0],head:[-.4*t,0,0],armL:[.4*t,0,.3],armR:[.4*t,0,-.3],thighL:[.1*t,0,0],thighR:[.1*t,0,0]}}),inspect:Z(2.6,e=>({armR:[-.85,0,.1],foreR:[-1.55,-.3,0],handR:[0,X(e*3)*.9,0],head:[.34,-.12+X(e*2)*.12,X(e*1.5)*.14],spine:[.1,0,0],armL:[0,0,.15]})),use:Z(1.4,e=>({spine:[.25,0,0],armL:[-1+X(e*11)*.25,0,.1],armR:[-1-X(e*11)*.25,0,-.1],foreL:[-.8,0,-.2],foreR:[-.8,0,.2],head:[.3,0,0]})),sit:Z(4,e=>({...l4,spine:[-.08+X(e*1.8)*.015,0,0],armL:[-.45,0,.14],armR:[-.45,0,-.14],foreL:[-.75,0,-.1],foreR:[-.75,0,.1],head:[.04,X(e*.6)*.3,0],y:-.38}),!0),sleepSit:Z(4,e=>({...l4,spine:[-.3,0,.1],chest:[X(e*1.5)*.06,0,0],head:[-.35+X(e*1.5)*.08,.1,.5],armL:[-.2,0,.5],armR:[-.3,0,-.15],foreL:[-.3,0,0],foreR:[-.9,0,0],y:-.4}),!0),toeHop:Z(2.6,e=>{let t=a4(e,2.6,.12,.4),n=t4(X(e*9))*t;return{thighR:[-1.35*t,0,0],shinR:[1.9*t,0,0],spine:[.55*t,0,0],head:[-.1,0,.2*X(e*9)],armL:[-.95*t,0,.2],armR:[-.95*t,0,.1],foreL:[-.9*t,0,-.45],foreR:[-.9*t,0,.45],shinL:[.25*n,0,0],y:n*.14}}),fall:Z(1.6,e=>{let t=o4(e/.45);return{pitch:-1.45*t,y:.02*t+X(r4(1,e/.45)*i4)*.25,z:-.2*t,armL:[-1.8*t,0,1.1*t],armR:[-1.8*t,0,-1.1*t],thighL:[-.7*t*(1-o4((e-.5)/.5))-.1,0,.2*t],thighR:[-.3*t,0,-.2*t],shinL:[.6*t,0,0],head:[.3*t,.3*X(e*3),0]}}),lie:Z(3,e=>({pitch:-1.45,y:.02,z:-.2,armL:[-.1,0,1.2],armR:[-.1,0,-1.2],thighL:[-.1,0,.2],thighR:[-.3,0,-.2],shinR:[.5,0,0],head:[.2,X(e*1.3)*.5,0]}),!0),getUp:Z(1.8,e=>{let t=1-o4(e/1.4),n=X(r4(1,e/1.8)*i4);return{pitch:-1.45*t,y:-.12*n,z:-.2*t,spine:[.8*n,0,0],thighL:[-1.4*n,0,0],shinL:[1.6*n,0,0],armR:[-.9*n,0,-.6*n],armL:[.6*n,0,.5*n],head:[-.2*n,0,0]}}),wave:Z(2.2,e=>({...c4(e),armR:[-.2,0,-2.45],foreR:[0,0,-.35+X(e*11)*.5],head:[-.05,0,-.12]})),talk:Z(3,e=>({...c4(e),armL:[-.55+X(e*3.1)*.25,0,.3],foreL:[-1.2+X(e*5)*.4,.4,0],armR:[-.35+X(e*2.3+2)*.3,0,-.25],foreR:[-1+e4(e*4)*.45,-.4,0],head:[X(e*4)*.07,X(e*1.7)*.25,0]})),laugh:Z(2,e=>({spine:[-.2+t4(X(e*10))*.16,0,0],head:[-.35,0,X(e*5)*.08],armL:[-.6,0,-.1],armR:[-.6,0,.1],foreL:[-1.6,0,-.5],foreR:[-1.6,0,.5],y:t4(X(e*10))*.015})),clap:Z(2.4,e=>{let t=t4(X(e*11));return{armL:[-1.1,0,.05+t*.22],armR:[-1.1,0,-.05-t*.22],foreL:[-.7,0,-.55+t*.3],foreR:[-.7,0,.55-t*.3],head:[0,X(e*2)*.1,0]}}),dance:Z(4,e=>{let t=e*6.6;return{hips:[0,X(t/2)*.35,X(t)*.16],spine:[.05,-X(t/2)*.2,-X(t)*.14],armL:[-.6+X(t)*.9,0,1.1+e4(t)*.4],armR:[-.6-X(t)*.9,0,-1.1+e4(t)*.4],foreL:[-1.2,0,0],foreR:[-1.2,0,0],thighL:[-n4(0,X(t))*.5,0,0],shinL:[n4(0,X(t))*.9,0,0],thighR:[-n4(0,-X(t))*.5,0,0],shinR:[n4(0,-X(t))*.9,0,0],head:[t4(X(t))*.12,0,X(t/2)*.2],y:t4(X(t))*.05}},!0),takeShoes:Z(2.2,e=>{let t=a4(e,2.2,.4,.4);return{spine:[+t,0,0],chest:[.3*t,0,0],head:[-.4*t,0,0],thighR:[-.9*t,0,0],shinR:[1.4*t,0,0],armR:[-1.2*t+X(e*9)*.12*t,0,.2],armL:[-1.1*t,0,-.1],y:-.08*t}}),knock:Z(2,e=>({armR:[-1.4,0,-.1],foreR:[-1.5+n4(0,X(e*13))*.8,0,0],spine:[.12,0,0],head:[.05,.1,0],armL:[.1,0,.7],foreL:[-1.9,0,-.9]})),scold:Z(3,e=>({armR:[-2.5+n4(0,X(e*7))*1.4,0,-.2],foreR:[-.3,0,0],armL:[.15,0,.75],foreL:[-1.85,0,-.95],spine:[.18+X(e*7)*.06,0,0],head:[-.05,X(e*9)*.18,0],y:t4(X(e*7))*.03})),stepForward:Z(1.4,e=>{let t=a4(e,1.4,.5,.5);return{thighL:[-.6*t,0,0],shinL:[.3*t,0,0],thighR:[.25*t,0,0],armL:[.2*t,0,.1],armR:[-.2*t,0,-.1],chest:[-.06,0,0],y:-.02*t}}),clearThroat:Z(2.4,e=>({armR:[-.9,0,.25],foreR:[-2,0,.3],head:[.12+n4(0,X(e*9))*.12,0,0],chest:[-.05,0,0],armL:[0,0,.1]})),dab:Z(2,e=>{let t=o4(e/.18);return{armL:[-1.5*t,0,1.25*t],foreL:[-.1,0,0],armR:[-1.7*t,0,.65*t],foreR:[-2*t,0,.45*t],head:[.5*t,.6*t,0],spine:[.15*t,.2*t,0]}}),tpose:Z(2.5,()=>({armL:[0,0,i4/2],armR:[0,0,-i4/2]})),flex:Z(3,e=>{let t=X(e*4)*.08;return{armL:[0,0,1.55+t],armR:[0,0,-1.55-t],foreL:[0,0,1.75],foreR:[0,0,-1.75],chest:[-.16,0,0],head:[-.12,X(e*2)*.25,0]}},!0),sigma:Z(3,e=>({armL:[-.55,0,-.2],armR:[-.55,0,.2],foreL:[-1.5,0,-.95],foreR:[-1.62,0,.95],head:[-.16,X(e*.9)*.45,.06],chest:[-.1,0,0]})),griddy:Z(4,e=>{let t=e*8;return{thighL:[+-n4(0,X(t)),0,0],shinL:[n4(0,X(t))*.5,0,0],thighR:[+-n4(0,-X(t)),0,0],shinR:[n4(0,-X(t))*.5,0,0],armL:[-.9+X(t)*1,0,.35],armR:[-.9-X(t),0,-.35],foreL:[-1.6,0,0],foreR:[-1.6,0,0],head:[0,X(t/2)*.3,0],spine:[.12,X(t/2)*.2,0],y:t4(X(t))*.07}},!0),heart:Z(2.5,()=>({armL:[-.3,0,2.55],armR:[-.3,0,-2.55],foreL:[0,0,1.15],foreR:[0,0,-1.15],head:[0,0,.18]})),thinker:Z(3,()=>({armR:[-.75,0,.35],foreR:[-2.3,0,.3],armL:[-.5,0,-.25],foreL:[-1.4,0,-1.1],head:[.25,0,.12],spine:[.1,0,0]})),surrender:Z(2,e=>({armL:[0,0,2.6],armR:[0,0,-2.6],foreL:[0,0,.3+X(e*20)*.08],foreR:[0,0,-.3-X(e*20)*.08],head:[-.1,0,0]}))},f4=[`shift`,`lookAround`,`scratchHead`,`rubFace`,`stretch`,`shoulders`,`shift`,`lookAround`],p4=class{phase=0;time=0;gait=0;moveWeight=0;action=null;previous={};fade=1;actionWeight=0;lastActionPose={};tired=0;limp=!1;lookYaw=0;turn=0;get current(){return this.action?.name??null}play(e,t=0){this.action?.name===e&&d4[e].loop?this.action.hold=t:(this.previous=this.lastActionPose,this.fade=this.actionWeight>.05?0:1,this.action={name:e,t:0,hold:t})}stop(){this.action=null}update(e,t){this.time+=e;let n=t<.15?0:t<2.2?1:t<3.6?2:3;this.gait+=(n-this.gait)*r4(1,e*7);let r=n-this.gait;this.moveWeight+=(+!!n-this.moveWeight)*r4(1,e*9),this.phase+=e*(t>.15?2.6+r4(t,8)*1.9:0);let i=s4(c4(this.time),function(e,t){let n=n4(0,r4(1,t-1)),r=n4(0,r4(1,t-2)),i=.55+n*.3+r*.25,a=.05+n*.14+r*.18,o=-.3-n*1.1-r*.2,s=X(e),c=e4(e);return{hips:[0,s*.12,c*.04],spine:[a,-s*.1,0],chest:[a*.4,-s*.12,0],head:[-a*.9,s*.08,0],thighL:[-s*i,0,0],thighR:[s*i,0,0],shinL:[n4(0,c)*(.8+n*.9)+.06,0,0],shinR:[n4(0,-c)*(.8+n*.9)+.06,0,0],footL:[n4(0,-s)*.25,0,0],footR:[n4(0,s)*.25,0,0],armL:[s*i*.9,0,.1+r*.12],armR:[-s*i*.9,0,-.1-r*.12],foreL:[o-n4(0,-s)*.35,0,0],foreR:[o-n4(0,s)*.35,0,0],y:t4(c)*(.025+n*.045)-.02}}(this.phase,n4(1,this.gait)),this.moveWeight);if(i.spine&&(i.spine=[i.spine[0]+r*.09,i.spine[1],i.spine[2]-this.turn*.05]),this.limp&&this.moveWeight>.1){let e=n4(0,X(this.phase))*this.moveWeight;i.roll=e*.13,i.y=(i.y??0)-e*.09,i.shinR=[.12,0,0],i.thighR=[(i.thighR?.[0]??0)*.3,0,0]}if(this.tired>.01&&(i=s4(i,{...i,spine:[(i.spine?.[0]??0)+.28,0,0],head:[(i.head?.[0]??0)+.25,0,0],armL:[-.2,0,.03],armR:[-.2,0,-.03]},this.tired)),this.lookYaw){let e=n4(-1.1,r4(1.1,this.lookYaw));i.neck=[0,e*.45,0],i.head=[i.head?.[0]??0,e*.5,i.head?.[2]??0]}let a=this.action;if(a){a.t+=e;let t=d4[a.name],n=t.loop?a.hold||1/0:n4(t.len,a.hold);this.actionWeight=r4(1,this.actionWeight+e*6),this.fade=r4(1,this.fade+e*5);let r=t.pose(t.loop?a.t:r4(a.t,t.len),0);this.lastActionPose=this.fade<1?s4(this.previous,r,this.fade):r,a.t>=n&&(this.action=null)}else this.actionWeight=n4(0,this.actionWeight-e*4);return this.actionWeight>0?s4(i,this.lastActionPose,o4(this.actionWeight)):i}},m4=Uint8Array.from({length:256},(e,t)=>Math.round(255*(t/255)**(1/2.2))),h4=class{human=new E2(b2.matvey);anim=new p4;double=new E2(b2.matvey);chad=new E2(b2.chad);chadAnim=new p4;stage=new wa;stageCamera=new uf(32,1,.1,10);expr=`idle`;exprT=0;fidgetIn=6;talking=!1;show=0;enabled=!0;time=0;constructor(){this.stage.add(new wd(0xfff3df,5917280,2.2),this.double.group);let e=new _f(0xffe2b0,1.4);e.position.set(1.5,2,2),this.stage.add(e),this.human.group.visible=!1}reset(){this.anim=new p4,this.expr=`idle`,this.show=0,this.fidgetIn=6,this.human.group.visible=!1}react(e,t=`idle`,n=2.6,r=0){e&&this.anim.play(e,r),this.expr=t,this.exprT=Math.max(n,1.5),this.show=Math.max(this.show,n)}update(e,t,n){if(this.time+=e,this.exprT-=e,this.exprT<=0&&(this.expr=`idle`),this.show=Math.max(0,this.show-e),n&&t<.1&&!this.anim.current){if(this.fidgetIn-=e,this.fidgetIn<=0){this.fidgetIn=7+Math.random()*7;let e=this.anim.tired>.5?Math.random()<.5?`tiredSlump`:`rubFace`:f4[Math.floor(Math.random()*f4.length)];this.react(e,this.anim.tired>.5?`tired`:`idle`,3.4)}}else t>.1&&(this.fidgetIn=6);let r=this.anim.update(e,t),i=this.talking?Math.abs(Math.sin(this.time*14))*.8:0;for(let e of[this.human,this.double])e.apply(r),e.face(this.expr,i)}renderCam(e,t){this.stageCamera.aspect=t.w/t.h,this.stageCamera.position.set(.55,1.25,3.55),this.stageCamera.lookAt(0,.82,0),this.stageCamera.updateProjectionMatrix();let n=e.getSize(new B),r=n.y-t.y-t.h;e.setScissorTest(!0),e.setViewport(t.x,r,t.w,t.h),e.setScissor(t.x,r,t.w,t.h);let i=e.getClearColor(new W).getHex(),a=e.shadowMap.enabled;e.shadowMap.enabled=!1,e.setClearColor(2766160),e.clear(),e.render(this.stage,this.stageCamera),e.shadowMap.enabled=a,e.setClearColor(i),e.setScissorTest(!1),e.setViewport(0,0,n.x,n.y)}mirrorTarget=null;pixels=new Uint8Array;drawMirror(e,t,n,r){let i=Math.round(96*t.canvas.height/t.canvas.width);this.mirrorTarget??=new ui(96,i),this.mirrorTarget.setSize(96,i),this.pixels.length!==96*i*4&&(this.pixels=new Uint8Array(96*i*4));let a=this.double;if(n){a=this.chad;let e=[`flex`,`sigma`,`dab`,`flex`,`thinker`],t=e[Math.floor(r/1.2)%e.length];this.chadAnim.current!==t&&this.chadAnim.play(t,1.3),this.chad.apply(this.chadAnim.update(1/15,0)),this.chad.face(`joy`)}this.double.group.visible=!1,this.stage.add(this.chad.group),a.group.visible=!0,this.chad.group.visible=n,this.stageCamera.aspect=96/i,this.stageCamera.position.set(0,1.15,3.1),this.stageCamera.lookAt(0,.95,0),this.stageCamera.updateProjectionMatrix();let o=e.getClearColor(new W).getHex();e.setRenderTarget(this.mirrorTarget),e.setClearColor(n?3808330:9678520),e.clear(),e.render(this.stage,this.stageCamera),e.readRenderTargetPixels(this.mirrorTarget,0,0,96,i,this.pixels),e.setRenderTarget(null),e.setClearColor(o),this.double.group.visible=!0,this.stage.remove(this.chad.group);for(let e=0;e<this.pixels.length;e+=4)for(let t=0;t<3;t++)this.pixels[e+t]=m4[this.pixels[e+t]];let s=new ImageData(96,i);for(let e=0;e<i;e++)s.data.set(this.pixels.subarray((i-1-e)*96*4,(i-e)*96*4),e*96*4);let c=document.createElement(`canvas`);c.width=96,c.height=i,c.getContext(`2d`).putImageData(s,0,0);let l=t.canvas.width,u=t.canvas.height;t.save(),t.translate(l,0),t.scale(-1,1),t.filter=`brightness(1.08)`,t.drawImage(c,0,0,l,u),t.restore(),t.fillStyle=`rgba(255,255,255,.16)`,t.beginPath(),t.moveTo(l*.1,0),t.lineTo(l*.34,0),t.lineTo(0,u*.42),t.lineTo(0,u*.2),t.fill(),n&&(t.fillStyle=`#ffd23f`,t.textAlign=`center`,t.font=`bold ${Math.round(l*.12)}px sans-serif`,t.fillText(`GIGACHAD`,l/2,u*.08),t.font=`${Math.round(l*.08)}px sans-serif`,t.fillText(`✨ sigma reflection ✨`,l/2,u*.96))}},g4=class{scene;camera;t=0;hold=!1;done=new Set;constructor(e,t){this.scene=e,this.camera=t}at(e,t){this.t>=e&&!this.done.has(e)&&(this.done.add(e),t())}cam(e,t,n,r,i,a,o=60){this.camera.position.set(e,t,n),this.camera.lookAt(r,i,a),this.camera.fov!==o&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}},_4=class{game;run=null;accentNow=null;queued=null;played=new Map;eye=new uf;constructor(e){this.game=e}reset(){this.run=null,this.accentNow=null,this.queued=null,this.played.clear()}get active(){return!!this.run}count(e){return this.played.get(e)??0}play(e,t=!1){let n=this.game;return!n.ui.running||!t&&n.config.values.cutscenesEnabled===!1?!1:(this.run||n.ui.meme?this.queued=e:(this.accentNow=null,this.played.set(e.id,this.count(e.id)+1),n.clock.pause(`cutscene`),n.input.enabled=!1,n.input.clear(),document.exitPointerLock?.(),n.publish({overlay:null,cutscene:{id:e.id,title:e.title},syncMeme:null,target:null,cam:null}),this.run=new g4(e,n.camera),e.start?.(n,this.run),e.update?.(n,this.run,0,0)),!0)}skip(){this.finish(!0)}videoDone(){this.run?.hold&&(this.run.hold=!1,this.game.publish({video:null}))}finish(e){let t=this.run;if(!t)return;this.run=null;let n=this.game;n.publish({cutscene:null,video:null,fade:0,credits:!1}),n.clock.resume(`cutscene`),t.scene.end?.(n,e),n.ui.running&&!n.ui.paused&&!n.ui.result&&(n.input.enabled=!0,n.input.lock())}accent(e,t=1.6,n=14){this.game.prefs.effects&&!this.run&&(this.accentNow={target:e,t:0,length:t,zoom:n})}update(e){if(this.run){let t=this.run;t.hold||(t.t+=e),t.scene.update?.(this.game,t,t.t,e),this.run===t&&t.t>=t.scene.duration&&this.finish(!1)}else if(this.queued&&!this.game.ui.meme&&!this.game.ui.overlay){let e=this.queued;this.queued=null,this.play(e,!0)}}applyAccent(e,t){let n=this.accentNow;if(!n)return;if(n.t+=t,n.t>=n.length){this.accentNow=null;return}let r=Math.max(0,Math.min(1,n.t/.3,(n.length-n.t)/.45)),i=r*r*(3-2*r)*.85;this.eye.position.copy(e.position),this.eye.lookAt(n.target()),e.quaternion.slerp(this.eye.quaternion,i),e.fov-=n.zoom*i,e.updateProjectionMatrix()}},v4=class extends lv{look;human;anim=new p4;lookAt=null;seatY=0;thinkT=1;habits=[];constructor(e,t={x:0,z:0}){let n=new E2(e);super(n.group,t.x,t.z),this.look=e,this.human=n,this.speed=1.2}do(e,t=0){this.anim.play(e,t)}sit(e,t,n=!1){this.path=[],this.pos.set(e.x,t,e.z),this.seatY=t,this.anim.play(n?`sleepSit`:`sit`,999)}stand(){this.seatY=0,this.pos.y=0,this.anim.stop()}update(e){let t=!this.seatY&&this.walk(e);!t&&this.lookAt&&this.face(this.lookAt,e*.5),this.thinkT-=e,this.thinkT<=0&&(this.thinkT=2.5+Math.random()*4,!t&&!this.anim.current&&this.habits.length&&this.do(this.habits[Math.floor(Math.random()*this.habits.length)])),this.human.apply(this.anim.update(e,t?this.speed:0));let n=this.anim.current===`talk`||this.anim.current===`laugh`||this.anim.current===`scold`;this.human.face(this.anim.current===`sleepSit`?`tired`:this.anim.current===`scold`?`angry`:`joy`,n?Math.abs(Math.sin(performance.now()/90))*.7:0)}},y4=[b2.lena,b2.gena,b2.dima],b4=`./`,x4=new Map;function S4(e,t){let n=`${e}|${t??``}`,r=x4.get(n);if(!r){let i=b[e],a=t?[a0+t]:i?h[i.kind].map(t=>`${b4}${i.folder}/${e}.${t}`):[];r=(async()=>{for(let e of a){let t=await fetch(e,{method:`HEAD`}).catch(()=>null);if(t?.status===200&&!t.headers.get(`content-type`)?.startsWith(`text/`))return e}return null})(),x4.set(n,r)}return r}var C4=class{game;random;events=y;queue=[];timer=0;last=new Map;off;ids=0;constructor(e,t=Math.random){this.game=e,this.random=t,this.off=e.bus.onAny(e=>this.trigger(e))}dispose(){this.off()}reset(){this.queue=[],this.timer=0,this.last.clear()}override(e){return this.game.config.memes[e]??{}}trigger(e){if(!this.game.ui.running)return;let t=this.events.filter(t=>t.trigger===e).sort((e,t)=>t.priority-e.priority);for(let e of t)if(this.fire(e))return}fire(e,t=!1){let n=this.game.config.values,r=this.override(e.id);if(!t&&!e.required){if(!n.memesEnabled||r.enabled===!1)return!1;let t=this.game.clock.time,i=n.memeChance;if(i<=0||t-(this.last.get(e.id)??-999)<e.cooldown||t-(this.last.get(e.type)??-999)<(e.type===`card`?25:8)/i&&e.priority<3||this.random()>(r.chance??e.chance)*i)return!1;this.last.set(e.id,t),this.last.set(e.type,t)}return this.present(e,r,t),!0}async present(e,t,n){let r=this.game.audio.registry,i=r.memes[e.id],a=i?.image?a0+i.image:e.image?await S4(e.image,r.assets?.[e.image]):null,o=t.seconds??(e.type===`card`?this.game.config.values.memeSeconds:e.seconds),s={key:++this.ids,def:e,image:a,seconds:o};e.type===`sync`?(this.sound(e,t),this.game.showSync(s),n&&e.anim&&this.game.perform(e.actor,e.anim)):(this.queue.push(s),this.queue.sort((e,t)=>t.def.priority-e.def.priority),this.queue.length=Math.min(this.queue.length,2))}async sound(e,t=this.override(e.id)){let n=this.game.audio,r=(t.volume??1)*this.game.config.values.memeVolume,i=n.registry.memes[e.id]?.sound;if(b[i??e.sound]){let t=await S4(i??e.sound,n.registry.assets?.[i??e.sound]);if(t){(await n.voice(t,`memes`))?.start();return}e.fallback&&n.play(e.fallback,{volume:r,channel:`memes`})}else n.play(i??e.sound,{volume:r,channel:`memes`})}update(e){let{game:t}=this;if(!(t.clock.has(`menu`)||t.clock.has(`hidden`)||t.clock.has(`cutscene`))){if(this.timer>0)this.timer-=e,this.timer<=0&&(t.clock.resume(`meme`),t.publish({meme:null}));else if(this.queue.length&&!t.ui.overlay){let e=this.queue.shift();t.clock.pause(`meme`),t.input.clear(),this.timer=e.seconds,this.sound(e.def),t.publish({meme:e})}}}static async missing(e={}){let t=Object.keys(b),n=await Promise.all(t.map(t=>S4(t,e[t])));return t.filter((e,t)=>!n[t])}},w4=vr.lerp,T4=e=>vr.smoothstep(e,0,1);function E4(e,t,n,r){e.cat.path=[],e.cat.state=`scene`,e.cat.act=null,e.cat.pos.set(t,0,n),e.cat.node.rotation.set(0,r,0)}var e3=e=>{e.cat.state=`sit`,e.cat.act=null,e.cat.path=[],e.cat.pos.y=0},t3={id:`catStare`,title:`Кот всё видит`,duration:6.5,start(e){E4(e,2.3,1.7,0),e.audio.play(`sting`,{channel:`cutscene`})},update(e,t,n,r){let i=T4(Math.min(1,n/2.5));n<4.2?t.cam(2.3,w4(.95,.66,i),w4(3.6,2.55,i),2.3,.5,1.7,w4(60,36,i)):t.cam(2.3,.66,2.55,w4(2.3,e.cat.pos.x,.5),.45,w4(1.7,e.cat.pos.z,.5),40),t.at(1.6,()=>e.cat.perform(`camera`)),t.at(3.2,()=>{e.cat.perform(`blink`),e.audio.play(`crickets`,{channel:`cutscene`})}),t.at(4.4,()=>{e.cat.path=[{x:.9,z:1.2}]}),e.cat.sceneUpdate(r,.7)},end:e=>e3(e)},n3={id:`treeFall`,title:`Ёлка падает`,duration:9,start(e){e.audio.holdMusic(!0),E4(e,3.7,1.45,.2),e.cat.node.visible=!1,e.voice.say(`m_tree`,{force:!0})},update(e,t,n,r){if(n<4)e.updateAnimations(r*.24),t.cam(2.1,1.35,3.1,4.5,w4(1.35,.4,T4(n/4)),1,w4(62,48,T4(n/4))),t.at(2.6,()=>e.audio.play(`treeFall`,{channel:`cutscene`,rate:.7}));else{e.updateAnimations(r*2);let i=T4((n-4.4)/2.5);t.at(4,()=>{e.cat.node.visible=!0,e.scatterBaubles(3.7,1.45),e.audio.play(`bauble`,{channel:`cutscene`})}),t.cam(w4(2.1,3.1,i),w4(1.35,.8,i),w4(3.1,2.7,i),w4(4.3,3.7,i),w4(.4,.35,i),w4(1,1.45,i),w4(48,38,i)),t.at(5.2,()=>e.cat.perform(`wash`)),t.at(7.4,()=>{e.cat.perform(`camera`),e.audio.play(`boom`,{channel:`cutscene`}),e.voice.say(`m_catmischief`,{force:!0})}),e.cat.sceneUpdate(r,0)}},end(e){e.cat.node.visible=!0,e.updateAnimations(3),e3(e),e.audio.holdMusic(!1)}},r3={id:`gigachad`,title:`Отражение уровня сигма`,duration:7,start(e){e.showChad(8),e.audio.play(`gigachad`,{channel:`cutscene`}),S4(`CUTSCENE_VIDEO_01`,e.audio.registry.assets?.CUTSCENE_VIDEO_01).then(t=>{t&&e.director.run?.scene===r3&&(e.director.run.hold=!0,e.publish({video:{id:`CUTSCENE_VIDEO_01`,url:t}}))})},update(e,t,n){let r=T4(n/6);t.cam(w4(1.6,2.4,r),w4(1.45,1.15,r),8.6,4.41,1.02,8.6,w4(60,54,r)),e.updateMirrors(!0),t.at(3.4,()=>e.voice.say(`a_chad`,{force:!0}))},end:e=>e.showChad(3)},i3={id:`neighbor`,title:`Комичное появление соседки`,duration:8.5,start(e){let t=e.apartment.doors.get(`frontDoor`);t.target=0,t.open=0,e.apartment.applyDoor(t),e.apartment.lampsOn=!0,e.neighbor=function(){let e=new v4(b2.zina),t=new ga,n=new ed({color:0xd9a860}),r=new ed({color:9067067});t.add(new Tc(new lu(.055,.055,.34,12),n));for(let e of[-1,1]){let n=new Tc(new lu(.02,.02,.1,8),r);n.position.y=e*.22,t.add(n)}return t.position.set(0,-.06,.04),t.rotation.x=Math.PI/2,e.human.bones.handR.add(t),e}(),e.neighbor.pos.set(8.4,0,6.55),e.neighbor.node.rotation.y=Math.PI,e.scene.add(e.neighbor.node),e.audio.play(`knock`,{channel:`cutscene`})},update(e,t,n,r){let i=e.neighbor,a=e.apartment.doors.get(`frontDoor`);t.cam(6.3+Math.min(1.1,n*.12),1.5,5,8.4,1.15,5.9,n>3?52:62),t.at(.7,()=>e.audio.play(`knock`,{channel:`cutscene`})),t.at(1.6,()=>{a.open=1,a.target=1,e.apartment.applyDoor(a),e.audio.play(`boom`,{channel:`cutscene`}),e.audio.play(`door`,{channel:`cutscene`}),e.player.shake=1}),t.at(2,()=>{i.path=[{x:8.4,z:5.45}]}),t.at(3,()=>{e.voice.say(`n_arrive`,{force:!0}),i.do(`scold`,6),e.matvey.react(`surrender`,`panic`,6,3)}),t.at(5.6,()=>{e.audio.play(`rollingPin`,{channel:`cutscene`}),e.memes.fire(e.memes.events.find(e=>e.id===`neighbor`),!0)}),i.update(r)},end(e){e.neighbor&&=(e.scene.remove(e.neighbor.node),e.neighbor.human.dispose(),null),e.neighborFinished()}},a3={id:`alisaSong`,title:`Алиса выбрала трек`,duration:7.5,start(e){E4(e,1.5,3.3,-1.3),e.voice.say(`a_bad_song`,{force:!0}),e.matveyOnStage(2.3,2.2,.25),e.matvey.react(`lookAround`,`confused`,0)},update(e,t,n,r){n<2.6?t.cam(1.7,1.25,2.9,.35,.85,3.8,45):t.cam(2.5+Math.sin(n*2)*.15,1.3,4.3,2.3,.95,2.2,56),t.at(2.4,()=>{e.audio.select(`party`),e.audio.playMusic(),e.audio.play(`scratch`,{channel:`cutscene`}),e.cat.perform(`jump`)}),t.at(3.6,()=>e.matvey.react(`griddy`,`joy`,0,3.2)),t.at(6.3,()=>{e.audio.play(`scratch`,{channel:`cutscene`}),e.matvey.react(`sigma`,`idle`,0,1.2)}),e.cat.sceneUpdate(r,0)},end(e){e.matveyOffStage(),e3(e),e.tasks.complete(`music`)}},o3={x:2.1,z:1.55},s3={id:`catWaltz`,title:`Кошачий вальс`,duration:27,start(e){e.audio.holdMusic(!0),e.voice.say(`a_waltz`,{force:!0}),E4(e,o3.x-.75,o3.z,Math.PI/2),e.mouse.command(`scene`,e.cat.pos),e.mouse.pos.set(o3.x+.75,0,o3.z),e.mouse.node.rotation.y=-Math.PI/2,e.mouse.node.scale.setScalar(1),e.setMouseScale(1.9),e.apartment.objects.get(`carpet`).node.visible=!0},update(e,t,n,r){let i=Math.max(0,n-9)*.075,a=T4((n-7)/12),o=w4(1.7,2.6,a),s=w4(.75,1.75,a);if(t.cam(o3.x+Math.sin(i)*o*.8,s,o3.z+Math.cos(i)*o,o3.x,.32,o3.z,w4(46,56,a)),t.at(1.8,()=>{e.playSceneMusic(`WALTZ_SCENE_SOUND`,`waltz_cat`)}),t.at(3,()=>{e.cat.perform(`watch`)}),t.at(5,()=>{e.cat.pos.x=o3.x-.45,e.cat.perform(`offerPaw`)}),t.at(7,()=>{e.mouse.pos.x=o3.x+.14,e.audio.play(`squeak2`,{channel:`cutscene`})}),n>=8.2&&n<23){t.at(8.2,()=>{e.cat.perform(`waltz`),e.mouse.dance=!0});let r=(n-8.2)*1.25;e.cat.pos.set(o3.x+Math.cos(r)*.3,0,o3.z+Math.sin(r)*.3),e.cat.node.rotation.y=-r-Math.PI/2,e.mouse.pos.set(o3.x-Math.cos(r)*.3,.16+Math.abs(Math.sin(n*4.8))*.05,o3.z-Math.sin(r)*.3),e.mouse.node.rotation.y=-r+Math.PI/2}t.at(23,()=>{e.stopSceneMusic(),e.mouse.dance=!1,e.mouse.pos.y=0,e.cat.act=null,e.cat.perform(`bow`),e.audio.play(`applause`,{channel:`cutscene`})}),t.at(25,()=>{e.cat.path=[{x:.9,z:1.2}],e.mouse.path=[{x:4.6,z:.7}],e.audio.play(`crickets`,{channel:`cutscene`}),e.voice.say(`m_weird`,{force:!0})}),e.cat.sceneUpdate(r,.8),e.mouse.update(r,{player:{x:-9,z:-9},cat:{x:-9,z:-9}})},end(e,t){e.stopSceneMusic(),e.setMouseScale(1),e.mouse.command(`flee`,e.cat.pos),e3(e),e.audio.holdMusic(!1),e.album.add(`waltz`,`Кот и мышь станцевали вальс`,t?null:void 0)}},c3=[{x:1.5,z:1.25},{x:3,z:1.05},{x:4.2,z:2}],l3={x:2.45,z:3.45},u3={catStare:t3,treeFall:n3,gigachad:r3,neighbor:i3,alisaSong:a3,catWaltz:s3,finale:{id:`finale`,title:`Гости пришли`,duration:52,start(e,t){e.audio.pauseMusic(),e.apartment.lampsOn=!0,e.treeLights=!0,e.apartment.garlandOn=[!0,!0,!0],e.tv(`on`),function(e){e.clearGuests(),y4.forEach((t,n)=>{let r=new v4(t);r.pos.set(8.4,0,6.3+n*.5),r.node.rotation.y=Math.PI,r.node.visible=!1,e.guests.push(r),e.scene.add(r.node)})}(e),e.audio.play(`doorbell`,{channel:`cutscene`}),S4(`FINAL_GREETING_VIDEO`,e.audio.registry.assets?.FINAL_GREETING_VIDEO).then(e=>t.video=e)},update(e,t,n,r){let[i,a,o]=e.guests,s=t.video??null;if(e.apartment.update(r,t.t+e.clock.time),n<13)t.cam(5.6+n*.06,1.55,5.05,8.5,1,5.6,64),t.at(1.2,()=>{let t=e.apartment.doors.get(`frontDoor`);t.target=1,e.audio.play(`door`,{channel:`cutscene`}),e.voice.say(`m_guests`,{force:!0})}),e.guests.forEach((n,r)=>{t.at(2+r*1.6,()=>{n.node.visible=!0,n.path=[{x:8.4,z:5.4},{x:7.9-r*.65,z:5.15}]}),t.at(5+r*1.7,()=>{n.do(`takeShoes`),n.human.takeShoes(e.apartment.root),e.audio.play(`rustle`,{channel:`cutscene`})})}),t.at(4.4,()=>{i.do(`wave`),e.voice.say(`g_hello`,{force:!0})}),t.at(10.6,()=>{a.do(`lookAround`),o.do(`wave`),e.voice.say(`g_look`,{force:!0})});else if(n<25)t.at(13,()=>{e.guests.forEach((e,t)=>{e.node.visible=!0,e.path=[],e.pos.set(c3[t].x,0,c3[t].z),e.lookAt=l3,e.node.rotation.y=Math.atan2(l3.x-e.pos.x,l3.z-e.pos.z)}),e.matveyOnStage(l3.x,l3.z,Math.PI),E4(e,.6,2.3,Math.PI/2),e.cat.pos.y=.5,e.cat.perform(`loaf`),e.audio.select(`party`),e.audio.playMusic()}),t.cam(w4(4.9,3.9,T4((n-13)/12)),1.9,4.25,2.3,.8,1.6,66),t.at(13.4,()=>{i.do(`dance`,7),o.do(`clap`),a.sit({x:.75,z:1.75},.06,!0),a.node.rotation.y=Math.PI/2,a.lookAt=null}),t.at(15,()=>{e.audio.play(`snore`,{channel:`cutscene`}),e.voice.say(`g_party`,{force:!0}),e.matvey.react(`clap`,`joy`,0,2.4)}),t.at(17,()=>{o.do(`dance`,5),e.matvey.react(`dance`,`joy`,0,4)}),t.at(20,()=>{i.do(`heart`),e.audio.play(`partyHorn`,{channel:`cutscene`})}),t.at(22,()=>{a.stand(),a.pos.set(c3[1].x,0,c3[1].z),a.lookAt=l3,i.do(`clap`),o.do(`point`),e.voice.say(`g_speech`,{force:!0})});else if(n<33){t.at(25,()=>{e.audio.pauseMusic(),e.voice.stop(),e.guests.forEach(e=>{e.anim.stop(),e.habits=[],e.node.rotation.y=Math.atan2(l3.x-e.pos.x,l3.z-e.pos.z)}),e.matvey.anim.stop()});let r=T4((n-25)/4);t.cam(w4(3.9,2.45,r),w4(1.9,1.45,r),w4(4.25,1.55,r),w4(2.3,l3.x,r),w4(.8,1.15,r),w4(1.6,l3.z,r),w4(66,46,r)),t.at(28,()=>{e.matvey.react(`stepForward`,`idle`,0),e.stageStep(0,-.3)}),t.at(29.6,()=>e.matvey.react(`clearThroat`,`idle`,0)),t.at(31,()=>e.voice.say(`m_step`,{force:!0})),t.at(32.9,()=>{e.audio.play(`scratch`,{channel:`cutscene`}),e.publish({video:{id:`FINAL_GREETING_VIDEO`,url:s}}),t.hold=!0})}else n<41?(t.cam(3.9,1.6,4.2,2.2,.9,1.7,60),t.at(33.2,()=>{e.matvey.react(`shrug`,`confused`,0,2.2),e.guests.forEach((e,t)=>e.node.rotation.y=Math.atan2(3.9-e.pos.x,4.2-e.pos.z)+(t-1)*.15)}),t.at(34.5,()=>e.audio.play(`crickets`,{channel:`cutscene`})),t.at(37.6,()=>{o.do(`talk`,2),e.voice.say(`g_end`,{force:!0})}),t.at(40,()=>{e.audio.play(`gong`,{channel:`cutscene`}),e.audio.play(`fireworks`,{channel:`cutscene`})})):(t.at(41,()=>e.publish({fade:1})),t.at(42.6,()=>{e.publish({credits:!0}),e.audio.select(`track_03`),e.audio.playMusic()}));e.guests.forEach(e=>e.update(r)),e.cat.sceneUpdate(r,0)},end(e){e.audio.pauseMusic(),e.voice.stop(),e.finish(`win`)}}},d3=new Set([`on`,`off`,`next`,`quieter`,`louder`,`max`]),f3={hello:`a_hi`,how:`a_how`,doing:`a_doing`,tired:`a_tired`,boss:`a_boss`,who:`a_who`,love:`a_love`,rude:`a_rude`,thanks:`a_thanks`,bye:`a_bye`,weather:`a_weather`,catfood:`a_cat_fed`,help:`a_tip`,recipe:`a_recipe`,joke:`a_joke`,sing:`a_sing`,present:`a_present`,sleep:`a_sleepq`,secret:`a_secret`,robot:`a_robot`},p3=[`q_tea`,`q_cat`,`q_ready`],m3=class{random;counts=new Map;pending=null;constructor(e=Math.random){this.random=e}reset(){this.counts.clear(),this.pending=null}ask(){return this.pending=p3[Math.floor(this.random()*p3.length)],[this.pending]}answer(e,t){let n=o(e);if(this.pending&&(n===`yes`||n===`no`)){let e=`${this.pending}_${n}`;return this.pending=null,{say:[e]}}if(this.pending=null,n===`waltz`)return{say:[],scene:`catWaltz`};if(n===`badsong`)return{say:[],scene:`alisaSong`};if(d3.has(n))return{say:[],command:n};let r=(this.counts.get(n)??0)+1;return this.counts.set(n,r),r>=3&&n!==`unknown`&&this.random()<.6?(this.counts.set(n,0),{say:[`a_again`]}):this.random()<.03?{say:[`a_secret`]}:{say:this.reply(n,t)}}reply(e,t){if(f3[e])return[f3[e]];switch(e){case`cat`:{let e=t.cat.state===`meow`?[`c_meow`]:t.cat.state===`sleep`?[`c_sleep`]:t.cat.state===`table`?[`c_table`]:t.cat.state===`box`?[`c_box`]:[];return[`a_cat`,`r_${T0(t.cat.pos.x,t.cat.pos.z)}`,...e]}case`mouse`:return t.mouse.state===`hidden`?[`a_mouse_hidden`]:[`a_mouse`,`r_${T0(t.mouse.pos.x,t.mouse.pos.z)}`];case`where`:return[`a_you`,`r_${T0(t.player.x,t.player.z)}`];case`tasks`:{let e=t.openMains.length;if(!e)return[`a_done_all`];let n=`t_${t.openMains[Math.floor(this.random()*e)]}`;return[`a_tasks`,`n_${Math.min(12,e)}`,n]}case`timeleft`:{let e=t.timeLeft/t.round;return[t.timeLeft<=60?`a_left_min`:e<.25?`a_left_few`:e<.55?`a_left_half`:`a_left_many`]}case`time`:return[`a_timeq`];case`flat`:return[t.noise>.4?`a_noisy`:t.chaos>35?`a_chaos`:`a_quietflat`];case`guests`:return[t.guests?`a_guests_yes`:`a_guests_no`];case`nowplaying`:return t.track?[`a_song_on`,{track_01:`s_zlaya`,track_02:`s_chimes`,track_03:`s_waltz`,party:`s_party`}[t.track]??`a_song_other`]:[`a_song_off`];default:return[`a_nonsense`]}}},h3=(e,t)=>{try{return JSON.parse(localStorage.getItem(e)??``)}catch{return t}};function g3(e,t){for(;;)try{return localStorage.setItem(e,JSON.stringify(t))}catch{if(!t.length)return;t.shift()}}function _3(e,t=320,n=``){let r=document.createElement(`canvas`);r.width=t,r.height=Math.round(t*e.height/Math.max(1,e.width));let i=r.getContext(`2d`);return i.drawImage(e,0,0,r.width,r.height),n&&(i.fillStyle=`#f6ecd2`,i.fillRect(0,r.height-26,r.width,26),i.fillStyle=`#2b211c`,i.font=`17px Neucha, sans-serif`,i.textAlign=`center`,i.fillText(n,r.width/2,r.height-8)),r.toDataURL(`image/jpeg`,.72)}var v3=class{moments=[];seen=new Set;pending=[];ids=0;reset(){this.moments=[],this.pending=[],this.seen.clear()}add(e,t,n){this.seen.has(e)||this.moments.length+this.pending.length>=14||(this.seen.add(e),n===null?this.moments.push({id:++this.ids,title:t,image:null,time:Date.now()}):this.pending.push({title:t}))}capture(e){let t=this.pending.shift();t&&this.moments.push({id:++this.ids,title:t.title,image:_3(e,300),time:Date.now()})}},y3={all:()=>h3(`m31.photos`,[]),add(e,t){let n=this.all();n.push({id:Date.now(),title:e,image:t,time:Date.now()}),g3(`m31.photos`,n.slice(-18))}},b3={all:()=>h3(`m31.found`,[]),add(e){let t=this.all();t.includes(e)||g3(`m31.found`,[...t,e])}},x3=class{chats={};notes=[];calls=[];unread=0;sent=new Set;reset(){this.sent.clear(),this.unread=0,this.chats={Мама:[{from:`Мама`,text:`Ты ел сегодня?`,time:`18:02`}],Лена:[{from:`Лена`,text:`Мы к 11! Всё готово? 🎄`,time:`18:40`}],Гена:[{from:`Гена`,text:`Колбасу брать или у тебя есть колбаса?`,time:`19:15`}],"Чат дома":[{from:`Соседка`,text:`Напоминаю: после 23:00 НЕ ТОПАТЬ`,time:`12:00`}]},this.notes=[{icon:`🔋`,text:`Заряд 31%. Как и число.`,time:`18:00`},{icon:`📅`,text:`Напоминание: «купить подарки». Отложено 14 раз.`,time:`10:00`}],this.calls=[{name:`Мама`,kind:`missed`,time:`17:55`},{name:`Курьер (не ваш)`,kind:`in`,time:`16:10`},{name:`Начальник`,kind:`missed`,time:`15:31`},{name:`Начальник`,kind:`missed`,time:`15:32`}]}message(e,t,n,r,i){return!this.sent.has(e)&&(this.sent.add(e),(this.chats[t]??=[]).push({from:t,text:n,time:r,picture:i}),this.notes.unshift({icon:`💬`,text:`${t}: ${n}`,time:r}),this.unread++,!0)}reply(e,t,n){this.chats[e]?.push({from:`Я`,text:t,mine:!0,time:n})}},S3=[[`TREE_FELL`,`Лена`,`Мне показалось, или у тебя что-то упало? Я услышала из маршрутки`,`🎄💥`],[`CAT_CALMED`,`Мама`,`Пришли фото кота. Кота, не себя`,`🐈`],[`CAT_FAILED`,`Чат дома`,`Чей кот орёт?! Это уже вокал`,`🙀`],[`NOISE_WARN_1`,`Чат дома`,`КТО ТОПАЕТ. Я узнаю`,`👣`],[`NEIGHBOR_GONE`,`Чат дома`,`Ладно. В этот раз прощаю`,`🥖`],[`TOE_HIT`,`Гена`,`Почему я слышал крик? Мизинец?`,`🦶`],[`PLAYER_FELL`,`Лена`,`Ты там живой? 😂 Не лежи на полу, простынешь`,`🤸`],[`SPICY_FOOD_EATEN`,`Мама`,`Что ты там ешь?! У меня сердце-вещун`,`🌶️`],[`SALAD_HIT`,`Гена`,`Скажи, что оливье жив. СКАЖИ`,`🥗`],[`TASK_DONE:tree`,`Лена`,`Ёлка стоит?? Покажи!`,`🎄`],[`TASK_DONE:cook`,`Мама`,`Курицу в духовке не забудь`,`🍗`],[`TASK_DONE:stir`,`Гена`,`Майонеза побольше. Я серьёзно`,`🥣`],[`TASK_DONE:table`,`Лена`,`Стол накрыт? Всё, выезжаем!`,`🥂`],[`ALL_MAIN_DONE`,`Лена`,`Мы у подъезда! Открывай!`,`🚪🎁`],[`TIME_HALF`,`Мама`,`Половина времени. Надеюсь, ты хотя бы умылся`,`🕰️`],[`TIME_MINUTE`,`Гена`,`МИНУТА. Где шампанское`,`🍾`],[`TRASH_OUT_WINDOW`,`Чат дома`,`С пятого этажа летают пакеты. Это новогоднее чудо?`,`🗑️`]],C3=e=>t=>t.toast(e),w3=(e,t,n)=>r=>r.audio.play(e,{at:{x:t,z:n}}),T3=(e,t,n)=>r=>{let i=r.apartment.objects.get(e);i.node.position.x=t,i.node.position.z=n,r.apartment.refreshBox(e),r.decor.wobble(e)},E3=e=>t=>{let n=t.apartment.objects.get(e);T3(e,n.home.x,n.home.z)(t)},e6={conspiracy:[[0,e=>{e.cat.command(`scene`,e.context()),e.cat.pos.set(8.2,0,3.6),e.mouse.command(`scene`,e.cat.pos),e.mouse.pos.set(8.35,0,3.15)}],[.5,e=>{e.cat.face(e.player.pos,1),e.mouse.face(e.player.pos,1),e.audio.play(`sting`)}],[1.5,e=>{e.voice.say(`a_plot`,{force:!0}),e.director.accent(()=>e.cat.pos.clone().setY(.4),3,18)}],[5,e=>{e.decor.flap(`counter`),e.audio.play(`fridge`,{at:e.cat.pos}),e.toast(`Холодильник открылся сам. Внутри — записка: «Мы всё съели. С уважением, ваши».`),e.matvey.react(`facepalm`,`annoyed`),e.album.add(`conspiracy`,`Кошачий заговор раскрыт`)}],[8,e=>{e.cat.state=`sit`,e.mouse.command(`flee`,e.cat.pos),e.audio.play(`fridgeClose`,{at:{x:9,z:3.9}})}]],slipper:[[0,e=>{T3(`slippers`,2.6,5.4)(e),e.toast(`Тапок переехал в коридор. Сам.`)}],[25,e=>{T3(`slippers`,6.4,3.4)(e),e.audio.play(`scurry`,{at:{x:6.4,z:3.4}}),e.toast(`Тапок уже на кухне. Он проголодался?`)}],[55,e=>{T3(`slippers`,8.6,3.9)(e),e.toast(`Тапок лежит у холодильника с видом «а что такого».`),e.voice.say(`m_weird`),e.album.add(`slipper`,`Путешествие тапка`)}]],clocks:[[0,e=>{e.animate(`clockWall`,`spin`),e.audio.play(`clockStrike`),e.toast(`Настенные часы: без пяти вчера.`)}],[6,e=>e.voice.say(`a_timeq`)],[10,e=>{e.tv(`weird`),e.toast(`Телевизор уверен, что уже 2 января. Выключите его.`)}],[18,e=>e.tv(`off`)]],offtopic:[[0,e=>e.voice.say(`a_offtopic`,{force:!0})],[9,e=>e.voice.say(`a_offtopic`)],[19,e=>{e.voice.say(`a_offtopic`),e.matvey.react(`shrug`,`confused`)}]],doorbell:[[0,w3(`doorbell`,8.4,6)],[4,w3(`doorbell`,8.4,6)],[7,w3(`doorbell`,8.4,6)],[8.5,C3(`За дверью никого. Только мандарин с бантиком и подпись: «от тебя из будущего».`)]],dance:[[0,e=>e.playScene(`catWaltz`)]],chair:[[0,T3(`chair`,2.6,7.2)],[1,w3(`creak`,2.6,7.2)],[30,e=>{T3(`chair`,1.8,7.6)(e),e.toast(`Стул отодвинут. Кто-то явно собирался сесть.`)}],[75,E3(`chair`)]],shoes:[[0,T3(`shoes`,8.2,5.6)],[.2,w3(`step_wood`,8.2,5.6)],[1.2,T3(`shoes`,7.6,5.4)],[1.4,w3(`step_wood`,7.6,5.4)],[2.4,T3(`shoes`,7,5.3)],[2.6,w3(`step_wood`,7,5.3)],[3.5,C3(`Ботинки сделали несколько шагов без вас. Они тоже хотят на праздник.`)],[60,E3(`shoes`)]],remote:[[0,e=>{e.tv(`on`),e.audio.play(`static`)}],[1.2,e=>e.tv(`weird`)],[2.4,e=>e.tv(`static`)],[3.4,e=>e.tv(`weird`)],[4,C3(`Кто-то сидит на пульте. Кота на диване нет. Интересно.`)],[9,e=>e.tv(`off`)]],spoon:[[0,e=>{e.decor.flap(`counter`),e.audio.play(`cabinet`,{at:{x:9,z:.6}})}],[.5,e=>{e.decor.drop(8.7,.8,.55,0xc9ced4,.04),e.audio.play(`clink`,{at:{x:8.7,z:.6}}),e.toast(`Ложка выпрыгнула из ящика. К гостю. Торопливому.`)}],[6,e=>{e.decor.drop(8.6,.8,.7,0xc9ced4,.04),e.audio.play(`clink`,{at:{x:8.6,z:.7}}),e.voice.say(`m_miss`)}]],guard:[[0,e=>{e.cat.command(`scene`,e.context()),e.cat.pos.set(5.75,0,6.45),e.cat.face({x:6.2,z:6.55},1),e.toast(`Кот дежурит у лотка и проверяет качество уборки.`)}],[4,e=>e.cat.perform(`watch`)],[12,e=>{e.cat.state=`sit`}]],microwave:[[0,w3(`beep`,9.1,.5)],[3,w3(`beep`,9.1,.5)],[6,w3(`beep`,9.1,.5)],[9,e=>{e.audio.play(`microwave`,{at:{x:9.1,z:.5}}),e.toast(`ДЗЫНЬ! Готово. Что именно — науке неизвестно.`)}]],disco:[[0,e=>{e.apartment.setFlicker(!0),e.audio.play(`hum`,{at:{x:9,z:3.9}}),e.decor.wobble(`fridge`)}],[1,e=>{e.audio.play(`partyHorn`),e.toast(`Холодильник устроил дискотеку. Вход по мандаринам.`),e.matvey.react(`dance`,`joy`),e.album.add(`disco`,`Дискотека у холодильника`)}],[6,e=>e.apartment.setFlicker(!1)]],dash:[[0,e=>{e.dashMouse(),e.voice.say(`m_mouse`,{force:!0}),e.album.add(`dash`,`Мышь в кадре крупным планом`)}]],unknown:[[0,e=>{let t=1+Math.random()*7,n=1+Math.random()*3;e.audio.play(`clatter`,{at:{x:t,z:n}}),e.decor.shockwave(t,n),e.toast(`Где-то упал неизвестный предмет. Искать бесполезно.`),e.voice.say(`m_scare`)}]]};function t6(e,t){for(let[n,r]of e6[t]??[])n===0?r(e):e.clock.after(n,()=>e.ui.running&&r(e),`sc:${t}`)}var n6=()=>new q,r6=[{id:`goldMandarin`,name:`Золотой мандарин`,at:[.25,.06,.95],comment:`Легендарный мандарин. Есть нельзя, хвастаться можно.`,make:()=>n6().ball(.07,0xffd23f,0,.06).ball(.02,4165973,0,.13).group()},{id:`sock2019`,name:`Носок 2019 года`,at:[1.55,.03,4.3],comment:`Второй так и не нашёлся. Этот всё ещё ждёт.`,make:()=>n6().box(.07,.04,.2,8015779).box(.07,.04,.09,8015779,.05,0,.1).group()},{id:`floppy`,name:`Дискета «ДИПЛОМ_ФИНАЛ_ТОЧНО_2»`,at:[4.3,.79,7.45],comment:`Диплом внутри. Его никто уже не прочтёт. И слава богу.`,make:()=>n6().box(.1,.012,.1,2303018).box(.05,.014,.03,0x9aa0a6,0,0,-.03).group()},{id:`chicken`,name:`Резиновая курица`,at:[9.15,.93,1],comment:`Она всё видела. Она молчит. Пока не нажмёшь.`,make:()=>n6().ball(.07,0xffd23f,0,.07,0,[1,.9,1.5]).ball(.04,0xffd23f,0,.14,.09).ball(.015,0xc2413b,0,.19,.09).group()},{id:`santa`,name:`Карманный Дед Мороз`,at:[6.3,.05,.35],comment:`Следит за порядком на кухне. Недоволен.`,make:()=>n6().cyl(.05,.1,0xc2413b,0,0,0,{top:.03}).ball(.035,0xf2b990,0,.13).ball(.03,0xffffff,0,.11,.025).add(new uu(.035,.08,8),0xc2413b,0,.2).group()},{id:`pickle`,name:`Огурец в шапке`,at:[.35,.05,11],comment:`Начальник балкона. Зимует с комфортом.`,make:()=>n6().ball(.045,5077546,0,.1,0,[1,2.1,1]).add(new uu(.035,.07,8),0xc2413b,0,.23).ball(.008,1118481,-.015,.14,.042).ball(.008,1118481,.015,.14,.042).group()},{id:`letter`,name:`Письмо Деду Морозу (7 лет)`,at:[4.25,.02,9.2],comment:`«Хочу вырасти и никогда не убираться». Половина сбылась.`,make:()=>n6().box(.18,.008,.12,0xf6ecd2).box(.03,.01,.03,0xc2413b,.05,0,-.02).group()},{id:`oldRemote`,name:`Пульт от прошлого телевизора`,at:[.3,.05,3.35],comment:`Работает! Но неизвестно на чём.`,make:()=>n6().box(.06,.03,.19,2829619).ball(.012,0xc2413b,0,.035,-.06).group()},{id:`cassette`,name:`Кассета «Дискотека 2007»`,at:[8.9,.04,5.75],comment:`Внутри — вся ваша юность и зажёванная плёнка.`,make:()=>n6().box(.14,.03,.09,4156574).box(.09,.032,.03,0xf6ecd2).group()},{id:`gnome`,name:`Гном без объяснений`,at:[6.3,.03,8.2],comment:`Откуда в туалете гном? Гном спрашивает то же про вас.`,make:()=>n6().cyl(.05,.09,4165973).ball(.04,0xf2b990,0,.12).add(new uu(.045,.11,8),0xc2413b,0,.2).ball(.03,0xffffff,0,.09,.03).group()},{id:`cookie`,name:`Печенье с предсказанием`,at:[3.4,.8,2.75],comment:`Предсказание: «Вы успеете». Мелким шрифтом: «не всё».`,make:()=>n6().ball(.045,0xd9a860,0,.03,0,[1.4,.6,1]).box(.02,.005,.09,0xffffff,.04,.03).group()},{id:`catPassport`,name:`Паспорт кота`,at:[.3,.02,7.6],comment:`Имя: Начальник. Прописка: везде. Семейное положение: хозяин.`,make:()=>n6().box(.12,.012,.16,8003376).box(.05,.014,.05,0xe0b04a).group()}],i6=class{canvas;prefs;bus=new Cy;clock=new wy;audio=new f0;voice=new g0(this.audio);camera=new uf(72,1,.05,60);scene=new wa;renderer;input;player;apartment;decor;outside;matvey=new h4;director;memes;alice=new m3;album=new v3;phone=new x3;cat;mouse;guests=[];neighbor=null;events;tasks;noise;config=c();mode=`classic`;base=this.config;liveValues={};props=[];carrying={trash:0,clutter:0};treeDown=!1;treeBalls=0;treeLights=!1;bonus={};slowmo=0;stats={};effects=new Set;litOnce=new Set;slipLock=0;state=new Ty;candle=new mf(0xff9a3c,0,4,1.6);fridgeOpens=0;strokes=0;strokeAt=0;lastStroke=-9;stare={id:``,time:0};mirrors=[];mirrorTimer=0;flashlight=new ff(0xfff4d8,0,9,.55,.5,1);ending=null;quality;level=`medium`;raf=0;last=0;uiTimer=0;realTime=0;ids=0;flags={half:!1,minute:!1,sixseven:!1};delayed=[];alone=50;aliceAsk=110;photoFilter=``;photoRequest=null;sceneLoop=null;sceneMusic=null;listeners=new Set;ui={running:!1,paused:!1,overlay:null,meme:null,syncMeme:null,result:null,toasts:[],subtitle:``,face:null,timeLeft:600,tasks:[],stamina:1,noise:0,neighbor:null,target:null,room:``,gait:`walk`,effects:[],strokes:null,carrying:``,meowing:!1,night:!1,canFinish:!1,fps:60,cutscene:null,video:null,fade:0,credits:!1,cam:null,unread:0,clockText:`23:50`};constructor(e,t){this.canvas=e,this.prefs=t,this.renderer=new t0({canvas:e,antialias:devicePixelRatio<2,powerPreference:`high-performance`}),this.input=new _0(e),this.quality=new ee(j()),this.player=new o2(this.input,{bus:this.bus,values:this.liveValues,effect:e=>this.effects.has(e),recovery:()=>this.state.recovery,step:(e,t)=>this.audio.play(t===`sprint`?`stomp`:e,{volume:{walk:.35,run:.6,sprint:.9}[t]}),noise:e=>this.noise.add(e),sound:e=>this.audio.play(e)});let n=(e,t)=>this.audio.play(e,{at:t});this.cat=new _v(n),this.mouse=new bv(n),this.cat.onAct=e=>this.catActed(e),this.mouse.onSpotted=()=>this.bus.emit(`MOUSE_SPOTTED`),this.outside=new vy({sound:(e,t,n)=>this.ui.running&&this.audio.play(e,{at:t,volume:n}),random:Math.random}),this.director=new _4(this),this.tasks=new e2(this.bus,this.clock),this.noise=new t2(this.bus,()=>this.config.values),this.events=new Ey(this.bus,this.clock,{run:(e,t)=>this.run(e,t),param:e=>this.param(e),overrides:()=>this.overrides(),options:()=>{let e=this.config.values;return{...e,randomEvents:e.randomEvents&&e.incidentIntensity>0,eventEvery:e.eventEvery/this.state.trouble/Math.max(.1,e.incidentIntensity)}}}),this.memes=new C4(this),this.voice.onStart=e=>{this.publish({subtitle:this.prefs.subtitles?this.voice.subtitle:``}),e.speaker===`matvey`&&(this.matvey.talking=!0,this.matvey.show=Math.max(this.matvey.show,e.until-performance.now()/1e3))},this.voice.onEnd=()=>{this.matvey.talking=!1,this.publish({subtitle:``})},this.wire(),function(e){let t=e.bus,n=t=>e.voice.say(t),r=()=>e.cat.pos.clone().setY(e.cat.pos.y+.45);t.on(`TOE_HIT`,()=>{e.effect(`stun`,.7),e.matvey.react(`toeHop`,`hurt`,3.4),n(`m_toe`),e.slowmo=.9,e.director.accent(()=>new V(e.player.pos.x-Math.sin(e.player.yaw)*.55,.05,e.player.pos.z-Math.cos(e.player.yaw)*.55),1.4,20),e.album.add(`toe`,`Мизинец против мебели. 0:1`),e.decor.shockwave(e.player.pos.x,e.player.pos.z,.6)}),t.on(`PLAYER_FELL`,()=>{let t=e.liveValues.stunSeconds;e.matvey.react(`fall`,`hurt`,t+2),n(`m_fall`),e.clock.after(Math.min(.9,t*.4),()=>e.matvey.react(`lie`,`confused`,t,t*.6),`getup`),e.clock.after(t,()=>{e.matvey.react(`getUp`,`tired`,2),e.effect(`winded`,5),n(`m_getup`)},`getup`),e.album.add(`fall`,`Встреча с полом`),e.decor.shockwave(e.player.pos.x,e.player.pos.z,1)}),t.on(`BUMP`,({id:t,speed:r})=>{t&&(e.decor.wobble(t,Math.min(1.4,r/3)),t===`table`||t===`kitchenTable`||t===`shelf`)&&e.audio.play(`plate`),e.decor.shockwave(e.player.pos.x,e.player.pos.z,Math.min(1,r/4)),r>2.6&&(e.matvey.react(`flinch`,`surprise`,1.2),n(`m_bump`))}),t.on(`TASK_DONE`,r=>{let i=r.def.minTime>=3;e.matvey.react(i?`relief`:Math.random()<.25?`dab`:`interact`,`joy`,2.8),n(i&&Math.random()<.5?`m_hard`:`m_done`),t.emit(`TASK_DONE:${r.def.id}`),r.def.id===`tree`&&e.album.add(`tree-done`,`Ёлка наряжена`)}),t.on(`CAT_CALMED`,()=>{e.matvey.react(`heart`,`joy`,2.6),n(`m_catcalm`),e.album.add(`purr`,`Начальник доволен`)}),t.on(`CAT_FAILED`,()=>{e.matvey.react(`shrug`,`annoyed`,2.4),n(`m_catfail`)}),t.on(`EXHAUSTED`,()=>{e.matvey.react(`tiredSlump`,`tired`,3),e.audio.play(`pant`),n(`m_tired`)}),t.on(`HUNGRY`,()=>n(`m_hungry`)),t.on(`SPICY_FOOD_EATEN`,()=>{e.matvey.react(`surrender`,`panic`,3),n(`m_rocket`),e.audio.play(`memeHorn`,{channel:`memes`}),e.album.add(`rocket`,`Ракета на перце`)}),t.on(`EFFECT_END:rocket`,()=>{e.matvey.react(`tiredSlump`,`tired`,3),n(`m_rocketEnd`)}),t.on(`NOISE_WARN_1`,()=>{e.matvey.react(`flinch`,`surprise`,1.5),n(`m_neighbor`),e.decor.shockwave(e.player.pos.x,e.player.pos.z,.5)}),t.on(`NEIGHBOR_COMING`,()=>{e.matvey.react(`flinch`,`panic`,2),n(`m_neighbor`)}),t.on(`DETAIL:d_underpants`,()=>e.album.add(`pants`,`Трусы сняты с люстры`)),t.on(`TREE_FELL`,()=>{e.album.add(`treefall`,`Ёлка легла`),e.director.play(u3.treeFall)||(e.matvey.react(`flinch`,`panic`,2),n(`m_tree`),e.director.accent(r,2),t.emit(`TREE_FELL_CARD`))}),t.on(`GIGACHAD`,()=>{e.showChad(6),n(`m_chad`),e.album.add(`chad`,`Гигачад в зеркале`),e.director.play(u3.gigachad)}),t.on(`MIRROR_STARE`,()=>{e.matvey.react(`sigma`,`joy`,3),n(`m_mirror`)}),t.on(`SALAD_CHASE`,()=>e.clock.after(2.6,()=>{t.emit(`SALAD_HIT`),n(`m_salad`),e.album.add(`salad`,`Оливье пал смертью храбрых`)},`salad`)),t.on(`MOUSE_SPOTTED`,()=>{e.matvey.react(`point`,`surprise`,2.2),n(`m_mouse`)}),t.on(`MOUSE_LOOT`,()=>{e.director.accent(()=>e.mouse.pos.clone().setY(.12),1.8,16),e.album.add(`loot`,`Мышь с добычей больше себя`)}),t.on(`CAT_ACT:slip`,()=>{e.director.accent(r,1.8,18),n(`m_weird`),e.album.add(`slip`,`Кот и гравитация`)}),t.on(`CAT_ACT:knock`,()=>{e.decor.drop(e.cat.pos.x,.8,e.cat.pos.z,0xc9ced4),e.audio.play(`clink`,{at:e.cat.pos}),n(`m_catmischief`)}),t.on(`CAT_MEOW`,()=>{e.matvey.react(`lookAround`,`annoyed`,2.6),n(`m_catmeow`)}),t.on(`TIKTOK_LONG`,()=>{n(`m_catmischief`),t.emit(`LONG_SCROLL`)}),t.on(`FRIDGE_OPENED`,()=>{e.decor.flap(`counter`)}),t.on(`STREET_ANSWER`,()=>{e.audio.play(`cheer`,{at:{x:2,z:0},channel:`ambience`,volume:.8}),e.audio.play(`voices`,{at:{x:2,z:0}}),e.outside.burst(!0)}),t.on(`PHOTO_TAKEN`,()=>n(`m_photo`)),t.on(`INCIDENT`,()=>{Math.random()<.45&&(e.matvey.react(Math.random()<.5?`flinch`:`lookAround`,`surprise`,2),n(`m_weird`))});for(let[n,r,i,a]of S3)t.on(n,()=>{e.phone.message(n,r,i,e.clockText(),a)&&(e.audio.play(`notify`,{volume:.7}),e.publish({unread:e.phone.unread}))})}(this),this.setConfig(this.config),this.buildWorld(),this.applyPrefs(t),this.input.onKey=e=>this.key(e),this.input.onClick=()=>this.interact(0),window.addEventListener(`resize`,this.resize),document.addEventListener(`visibilitychange`,this.visibility),document.addEventListener(`pointerlockchange`,this.lockChange),this.resize(),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}dispose(){cancelAnimationFrame(this.raf),this.input.dispose(),this.events.dispose(),this.memes.dispose(),this.voice.stop(),this.audio.pauseMusic(),window.removeEventListener(`resize`,this.resize),document.removeEventListener(`visibilitychange`,this.visibility),document.removeEventListener(`pointerlockchange`,this.lockChange),this.renderer.dispose()}subscribe=e=>(this.listeners.add(e),()=>{this.listeners.delete(e)});snapshot=()=>this.ui;publish(e={}){this.ui={...this.ui,...e},this.listeners.forEach(e=>e())}later(e,t){this.delayed.push({at:e,fn:t})}toast(e){let t=++this.ids;this.publish({toasts:[...this.ui.toasts.slice(-2),{id:t,text:e}]}),this.later(4.5,()=>this.publish({toasts:this.ui.toasts.filter(e=>e.id!==t)}))}face(e){if(this.matvey.react(null,e,2.2),this.prefs.pip)return;let t=++this.ids;this.publish({face:{expr:e,id:t}}),this.later(2.2,()=>this.ui.face?.id===t&&this.publish({face:null}))}showSync(e){this.publish({syncMeme:e}),this.later(e.seconds,()=>this.ui.syncMeme?.key===e.key&&this.publish({syncMeme:null}))}clockText(){let e=Math.floor(this.clock.time/Math.max(1,this.liveValues.roundSeconds)*600);return`23:${50+Math.min(9,Math.floor(e/60))}`}setConfig(e){this.base=e;let t={...e,values:{...e.values,...T(this.mode).apply(e.values)}};this.config=t,this.events.setCustom(t.custom??[]);let n=t.values,r=this.ui.running?{roundSeconds:this.liveValues.roundSeconds,taskDifficulty:this.liveValues.taskDifficulty}:{};Object.assign(this.liveValues,n,r),this.apartment?.setTime(n.timeOfDay),this.apartment&&(this.scene.background=new W(this.apartment.skyColor)),this.applyVolumes(),this.publish({night:n.timeOfDay===`night`})}overrides(){let e=this.config.values,t={...this.config.events},n=e=>t[e]={...t[e],enabled:!1};for(let t of this.events?.rules??[])!e.scenariosEnabled&&t.id.startsWith(`sc_`)&&n(t.id),e.alisaChatter<=0&&(t.id===`r_alisaRandom`||t.id===`r_alisaSong`)&&n(t.id),!e.mouseEnabled&&t.id.startsWith(`r_mouse`)&&n(t.id);return t}applyVolumes(){let e=this.config.values,t=this.prefs;this.audio.volumes={music:e.musicVolume*t.music,alisa:e.voiceVolume*t.voice,matvey:e.voiceVolume*t.matvey,animals:e.sfxVolume*t.animals,ambience:e.sfxVolume*t.ambience*.8,foley:e.sfxVolume*t.sfx,memes:e.memeVolume*t.memes,cutscene:e.sfxVolume*t.cutscene},this.audio.applyVolumes(),this.voice.matveyEnabled=t.matveyOn&&e.matveyVoice!==!1,this.voice.chatter=e.matveyChatter||.01}applyPrefs(e){this.prefs=e,this.applyQuality(e.quality===`auto`?this.quality.level:e.quality),this.applyVolumes(),this.player.effects=e.effects}applyQuality(e){this.level=e;let t=k[e];this.renderer.setPixelRatio(Math.min(devicePixelRatio,t.pixelRatio)),this.renderer.shadowMap.enabled=t.shadows&&this.config.values.shadowsAllowed,this.apartment.sun.castShadow=this.renderer.shadowMap.enabled,this.apartment.setQuality(t.lamps),this.scene.traverse(e=>{let t=e.material;t&&(t.needsUpdate=!0)}),this.resize()}resize=()=>{let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()};visibility=()=>{document.hidden?(this.clock.pause(`hidden`),this.ui.running&&!this.ui.paused&&!this.director.active&&!this.ui.credits&&this.pause(!0),this.audio.ctx?.suspend()):(this.clock.resume(`hidden`),this.audio.ctx?.resume(),this.last=performance.now())};lockChange=()=>{document.pointerLockElement||!this.ui.running||this.ui.overlay||this.ui.meme||this.ending||this.director.active||this.pause(!0)};buildWorld(){this.disposeWorld(),this.clearGuests(),this.apartment=new my(this.config.values.decorDensity),this.decor=new hy(this.apartment),this.scene.clear(),this.scene.add(this.apartment.root,this.cat.node,this.mouse.node,this.camera,this.outside.group),this.matvey.human.group.visible=!1,this.scene.add(this.matvey.human.group),this.scene.background=new W(this.apartment.skyColor),this.candle.position.set(3.02,1.15,3.2),this.scene.add(this.candle),this.flashlight.position.set(.15,-.1,0),this.flashlight.target.position.set(0,-.1,-1),this.camera.add(this.flashlight,this.flashlight.target),this.mirrors=[`hall`,`bed`].map(e=>{let[t,n]=e===`hall`?[.54,.82]:[.56,1.4],r=x0(192,Math.round(192*n/t),e=>{e.fillStyle=`#a9c3cc`,e.fillRect(0,0,192,512)}),i=S0(t,n,r);return i.position.set(0,e===`hall`?1.4:1,.025),this.apartment.objects.get(e===`hall`?`hallMirror`:`mirror`).node.add(i),{canvas:r.image.getContext(`2d`),tex:r,kind:e,until:0,chad:0}}),this.apartment.setTime(this.config.values.timeOfDay)}disposeWorld(){this.apartment?.root.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[].concat(e.material))t!==b0&&(t.map?.dispose(),t.dispose())}})}clearGuests(){for(let e of this.guests)this.scene.remove(e.node),e.human.dispose();this.guests=[],this.neighbor&&=(this.scene.remove(this.neighbor.node),this.neighbor.human.dispose(),null)}ambient(){this.clock.after(6+Math.random()*8,()=>{let e=Math.random();e<.5?this.audio.play(`hum`,{at:{x:9,z:3.9},volume:.45,channel:`ambience`}):e<.7?this.audio.play(`tick`,{at:{x:.6,z:4.4},volume:.6}):e<.85&&this.audio.play(`creak`,{at:{x:Math.random()*9,z:Math.random()*10},volume:.35}),this.ambient()},`ambient`)}underfoot(e){let t=this.player.pos;if(this.cat.state===`block`&&!this.cat.moving){let n=t.x-this.cat.pos.x,r=t.z-this.cat.pos.z,i=Math.hypot(n,r);i<.45&&i>.001&&yy(t,n/i*(.45-i),r/i*(.45-i),n2,this.apartment.colliders,e)}if(this.slipLock-=e,this.slipLock>0||this.player.speed<.5)return;let n=(e,n)=>Math.hypot(t.x-e,t.z-n)<.36,r=this.apartment.objects.get(`slippers`).node.position;n(r.x,r.z)&&(this.slipLock=8,this.bus.emit(`DETAIL:d_slipper`)),this.props.some(e=>e.kind===`puddle`&&n(e.node.position.x,e.node.position.z))&&(this.slipLock=4,this.audio.play(`slide`),this.player.gait!==`walk`&&this.player.fall())}start(e=this.mode){this.mode=e,this.audio.unlock(),this.ui={...this.ui,running:!1},this.setConfig(this.base),this.clock.reset(),Object.assign(this.liveValues,this.config.values);let t=this.config.values;this.buildWorld(),this.applyQuality(this.prefs.quality===`auto`?this.quality.level:this.prefs.quality),this.effects.clear(),this.litOnce.clear(),this.delayed=[],this.slipLock=this.slowmo=0,this.audio.stopEffects(),this.stopSceneMusic(),this.audio.setMuffled(!1),this.voice.reset(),this.events.reset(),this.noise.reset(),this.player.reset(),this.input.clear(),this.input.enabled=!0,this.director.reset(),this.memes.reset(),this.matvey.reset(),this.alice.reset(),this.album.reset(),this.phone.reset(),this.tasks.start(t.mainTaskCount,t.extraTaskCount,this.config.tasks),this.props=[],this.carrying={trash:0,clutter:0},this.treeDown=!1,this.treeBalls=0,this.treeLights=!1,this.flying=[],this.animations=[],this.bonus={},this.stats={bumps:0,falls:0,toes:0,fridge:0,knocks:0,meows:0},this.state.reset(),this.fridgeOpens=this.strokes=0,this.lastStroke=-9,this.candle.intensity=0,this.candle.visible=!1,this.ending=null,this.alone=45,this.aliceAsk=100,this.flags={half:!1,minute:!1,sixseven:!1},this.tasks.get(`clutter`)&&this.spawnProps(`clutter`,6),this.tasks.get(`trash`)&&this.spawnProps(`trash`,4),t.odditiesEnabled&&function(e){let t=new Set(b3.all()),n=[...r6].sort((e,n)=>Number(t.has(e.id))-Number(t.has(n.id))||Math.random()-.5);for(let t of n.slice(0,7)){let n=t.make();n.position.set(...t.at),e.apartment.root.add(n);let[r,i,a]=t.at,o={id:`odd:${t.id}`,kind:`oddity`,name:t.name,verb:`Забрать странность`,node:n,hits:0,box:new po(new V(r-.16,i-.05,a-.16),new V(r+.16,i+.3,a+.16)),use:()=>{e.removeProp(o),b3.add(t.id),e.bonus.egg=(e.bonus.egg??0)+1,e.audio.play(t.id===`chicken`?`squeakToy`:`dazzle`),e.toast(`${t.name}. ${t.comment} (${b3.all().length}/${r6.length})`),e.matvey.react(`inspect`,`joy`,3),e.voice.say(`m_gift`),e.album.add(`odd:${t.id}`,t.name)}};e.props.push(o)}}(this),t.timeOfDay===`night`&&t.nightBlackout?(this.apartment.lampsOn=!1,this.flashlight.intensity=9):this.flashlight.intensity=0,this.cat.reset(),this.mouse.command(`hidden`,this.cat.pos),this.mouse.node.scale.setScalar(1),this.scheduleMeow(40),this.ambient(),this.publish({running:!0,paused:!1,overlay:null,meme:null,syncMeme:null,result:null,toasts:[],subtitle:``,face:null,cutscene:null,video:null,fade:0,credits:!1,unread:0,clockText:`23:50`}),this.input.lock(),this.audio.select(t.defaultTrack),this.audio.playMusic(),this.clock.after(1.2,()=>{this.matvey.react(`stretch`,`joy`,3.5),this.voice.say(`m_greet`,{force:!0})}),this.clock.after(5.5,()=>this.voice.say(`a_hello`)),this.toast(this.apartment.lampsOn?`31 декабря. Список дел слева. Поехали!`:`Выбило пробки! Фонарик включён, щиток — выключатель в коридоре.`),this.apartment.lampsOn||this.clock.after(4,()=>this.voice.say(`m_dark`))}pause(e){this.ui.running&&this.ui.paused!==e&&(e?(this.clock.pause(`menu`),this.input.clear(),this.voice.stop(),this.audio.holdMusic(!0),document.exitPointerLock?.()):(this.clock.resume(`menu`),this.audio.unlock(),this.audio.holdMusic(!1),this.director.active||this.input.lock(),this.last=performance.now()),this.input.enabled=!e&&!this.director.active,this.publish({paused:e}))}quit(){this.finish(`quit`)}finish(e){if(!this.ui.running)return;this.input.enabled=!1,this.input.clear(),document.exitPointerLock?.();let t=Math.round(Math.min(this.clock.time,this.liveValues.roundSeconds)*10)/10;this.stats.knocks===0&&t>120&&(this.bonus.quiet=1);let n={outcome:e,gameTime:t,tasks:[...this.tasks.completed],bonus:{...this.bonus}},r={...n,mode:this.mode,score:function(e,t){let n=0;for(let r of new Set(e.tasks.map(e=>e.id)))n+=t.tasks?.[r]?.points??d[r]?.points??0;for(let[t,r]of Object.entries(n0))n+=r.points*Math.min(r.max,Math.max(0,Math.floor(e.bonus?.[t]??0)));let r=t.values.roundSeconds;return e.outcome===`win`&&(n+=Math.max(0,Math.round(r-e.gameTime))*2),(e.outcome===`neighbor`||e.outcome===`deaf`)&&(n=Math.round(n/2)),n}(n,{...this.config,values:this.liveValues}),total:this.tasks.list.filter(e=>e.def.kind!==`hidden`).length,done:this.tasks.list.filter(e=>e.done&&e.def.kind!==`hidden`).length,stats:{...this.stats,cleanliness:Math.round(this.state.cleanliness),mood:Math.round(this.state.mood)}};this.director.reset(),this.voice.stop(),this.stopSceneMusic(),this.audio.setMuffled(!1),this.clearGuests(),this.matveyOffStage(),this.effects.clear(),this.audio.play(e===`win`?`win`:`lose`),this.audio.pauseMusic(),this.publish({running:!1,result:r,overlay:null,meme:null,syncMeme:null,paused:!1,cutscene:null,video:null,fade:0,credits:!1,cam:null,subtitle:``})}wire(){let e=this.bus;e.on(`TASK_DONE`,e=>{this.audio.play(`task`),this.toast(`✔ ${e.def.title}`),e.def.kind===`hidden`&&this.toast(`Секретное задание выполнено!`)}),e.on(`TASK_ADDED`,e=>{this.audio.play(`notify`),this.toast(`Новое поручение: ${e.title}`)}),e.on(`ALL_MAIN_DONE`,()=>this.toast(`Всё главное готово! Нажмите «Встретить Новый год» (Enter).`)),e.on(`NEIGHBOR_ARRIVED`,()=>{this.bus.emit(`NEIGHBOR_HIT_PREPARE`),this.director.play(u3.neighbor,!0)}),e.on(`NOISE_THRESHOLD_EXCEEDED`,()=>this.stats.knocks++),e.on(`LOSE_DEAF`,()=>{this.clock.pause(`scene`),this.ending={t:0,outcome:`deaf`},this.input.enabled=!1}),e.on(`EGG`,()=>this.bonus.egg=(this.bonus.egg??0)+1),e.on(`TIKTOK_DONE`,()=>this.tasks.complete(`tiktok`)),e.on(`MUSIC_NEXT`,()=>this.audio.next()),e.on(`FRIDGE_OPENED`,()=>{this.stats.fridge=++this.fridgeOpens,(this.fridgeOpens===3||this.fridgeOpens===6)&&e.emit(`FRIDGE_OPENED_${this.fridgeOpens}`)}),e.on(`SPICY_FOOD_EATEN`,()=>this.state.change(`satiety`,20)),e.on(`TOE_HIT`,()=>{this.state.change(`mood`,-15),this.stats.toes++}),e.on(`PLAYER_FELL`,()=>{this.state.change(`mood`,-12),this.stats.falls++,this.effect(`stun`,this.liveValues.stunSeconds),this.clock.after(this.liveValues.stunSeconds,()=>this.audio.play(`recover`),`recover`)}),e.on(`CAT_CALMED`,()=>this.state.change(`mood`,20)),e.on(`CAT_FAILED`,()=>this.state.change(`mood`,-10)),e.on(`TREE_FELL`,()=>{this.state.change(`chaos`,30),this.state.change(`mood`,-10)}),e.on(`TASK_DONE`,()=>{this.state.change(`mood`,6),this.state.change(`cleanliness`,8)}),e.on(`TASK_UNDONE`,()=>{this.state.change(`chaos`,15),this.state.change(`cleanliness`,-8)}),e.on(`DETAIL:d_sofaSit`,()=>this.state.change(`fatigue`,-60)),e.on(`DETAIL:d_bed`,()=>this.state.change(`fatigue`,-100)),e.on(`BUMP`,({id:e,speed:t,rocket:n})=>{this.stats.bumps++,e===`tree`&&!this.treeDown&&(n||t>this.liveValues.runSpeed&&Math.random()<.5)&&this.fellTree(),e===`table`&&n&&this.tasks.undo(`table`)}),e.on(`TASK_UNDONE`,e=>this.resetVisual(e.def.id))}param(e){return e.startsWith(`done:`)?this.tasks.isDone(e.slice(5)):{noise:this.noise.level,stamina:this.player.stamina,satiety:this.state.satiety,fatigue:this.state.fatigue,mood:this.state.mood,chaos:this.state.chaos,cleanliness:this.state.cleanliness,room:T0(this.player.pos.x,this.player.pos.z),timeLeft:this.liveValues.roundSeconds-this.clock.time}[e]}context(){return{player:this.player.pos,mouse:this.mouse.pos}}run([e,t,n],r){switch(r.random&&e!==`sound`&&this.incident(r),e){case`sound`:return this.audio.play(t);case`say`:case`alisa`:case`matvey`:this.voice.say(t,t.startsWith(`n_`)||e===`alisa`?{force:!0}:{});return;case`toast`:return this.toast(t);case`face`:return this.face(t);case`meme`:{let e=this.memes.events.find(e=>e.id===t);e&&this.memes.fire(e);return}case`emit`:return this.bus.emit(t);case`effect`:return this.effect(t,typeof n==`string`?this.liveValues[n]:n*this.liveValues.eventDurationScale);case`noise`:return this.noise.add(t);case`shake`:this.player.shake=this.prefs.effects?t:t*.25;return;case`param`:t===`stamina`?this.player.stamina=Math.min(this.liveValues.staminaMax,this.player.stamina+n):t===`catIrritation`?this.cat.calm=0:this.state.change(t,n);return;case`cat`:return t===`meow`?this.audio.play(`meow`,{at:this.cat.pos}):t===`stare`&&r.random&&this.director.count(`catStare`)===0&&this.director.play(u3.catStare)?void 0:this.cat.command(t===`look`?`stare`:t,this.context());case`mouse`:if(!this.config.values.mouseEnabled)return;t===`steal`&&this.treeBalls>0&&this.setTreeBalls(this.treeBalls-1),this.mouse.command(t,this.cat.pos),t===`steal`&&this.bus.emit(`MOUSE_LOOT`);return;case`task`:this.tasks.add(t),t===`floor`&&this.spawnProps(`puddle`,1),t===`neighborSorry`&&this.spawnProps(`parcel`,2);return;case`undo`:this.tasks.undo(t);return;case`obj`:return this.animate(t,n);case`anim`:return this.gesture(t);case`wobble`:return this.decor.wobble(t,n??1);case`flap`:return this.decor.flap(t);case`drop`:{let e=this.apartment.objects.get(t);if(e){let t=e.box.getCenter(new V);this.decor.drop(t.x,Math.max(.5,e.box.max.y),t.z,0xc9ced4)}return}case`album`:return this.album.add(r.id,t);case`scenario`:return t6(this,t);case`scene`:this.playScene(t);return;case`tv`:return this.tv(t);case`lights`:if(t===`flicker`)return this.apartment.setFlicker(!0);if(t===`normal`)return this.apartment.setFlicker(!1);this.apartment.lampsOn=!this.apartment.lampsOn,this.apartment.lampsOn&&(this.flashlight.intensity=0)}}lastIncident=-9;incident(e){this.clock.time-this.lastIncident<1||(this.lastIncident=this.clock.time,this.bus.emit(`INCIDENT`,e.id))}gesture(e){this.config.values.animationsEnabled&&this.matvey.react(e,this.state.face,e===`interact`||e===`pickUp`?1.3:3)}playScene(e){let t=u3[e];return t?this.director.play(t)?!0:(e===`catWaltz`&&this.toast(`Кат-сцены выключены: кот и мышь танцуют в вашем воображении.`),!1):!1}effect(e,t){if(this.clock.cancel(`fx:${e}`),this.effects.add(e),e===`deaf`&&this.audio.setMuffled(!0),e===`rocket`){let e=()=>{this.effects.has(`rocket`)&&(this.audio.play(`rocketLoop`),this.clock.after(.9,e,`fx:rocket`))};e()}this.clock.after(t,()=>{this.effects.delete(e),this.clock.cancel(`fx:${e}`),this.bus.emit(`EFFECT_END:${e}`)},`fx:${e}`)}scheduleMeow(e){let t=this.liveValues;if(t.catIrritation<=0)return;let n=e??t.catMeowEvery/t.catIrritation*(.75+Math.random()*.5);this.clock.after(n,()=>{if(this.cat.calm>0||this.cat.state===`meow`)return this.scheduleMeow(this.cat.calm+5);this.cat.command(`meow`,this.context()),this.stats.meows++,this.strokes=0,this.toast(`Кот орёт! Погладьте его ${t.catStrokes} раз за ${t.catStrokeWindow} секунд.`),this.bus.emit(`CAT_MEOW`)},`meow`)}stroke(){let e=this.clock.time;if(e-this.lastStroke<.45||this.clock.paused||(this.lastStroke=e,this.cat.pet=.45,this.gesture(`pickUp`),this.audio.play(`purr`,{at:this.cat.pos,volume:.7}),this.cat.state!==`meow`))return;let t=this.liveValues.catStrokes,n=this.liveValues.catStrokeWindow;this.strokes===0&&(this.strokeAt=e,this.clock.after(n,()=>{this.strokes=0,this.bus.emit(`CAT_FAILED`)},`strokes`)),this.strokes++,this.strokes<t||(this.clock.cancel(`strokes`),this.strokes=0,this.cat.state=`sit`,this.cat.calm=this.liveValues.catCalmSeconds,this.bonus.catCalmed=(this.bonus.catCalmed??0)+1,this.bus.emit(`CAT_CALMED`),this.tasks.complete(`catHug`),this.clock.cancel(`meow`),this.scheduleMeow())}inView(e,t=5){if(e.distanceTo(this.camera.position)>t)return!1;let n=e.clone().setY(e.y+.25).project(this.camera);return n.z<1&&Math.abs(n.x)<.85&&Math.abs(n.y)<.9}catActed(e){this.ui.running&&!this.director.active&&this.inView(this.cat.pos)&&this.bus.emit(`CAT_ACT:${e}`)}perform(e,t){if(this.ui.running){if(e===`cat`&&S.cat.includes(t)){let e=this.camera.getWorldDirection(new V).setY(0).normalize();this.cat.command(`scene`,this.context()),this.cat.pos.set(this.player.pos.x+e.x*1.4,0,this.player.pos.z+e.z*1.4),this.cat.face(this.player.pos,1),this.cat.perform(t),this.director.accent(()=>this.cat.pos.clone().setY(.35),3,14),this.later(4.5,()=>{this.cat.state===`scene`&&(this.cat.state=`sit`)})}e===`player`&&S.player.includes(t)&&this.matvey.react(t,`joy`,4,3.5)}}spawnProps(e,t,n){(n??[...av].sort(()=>Math.random()-.5)).slice(0,t).forEach(([t,n],r)=>{let i=_2(e,r,t,n,e=>this.useProp(e));this.props.push(i),this.apartment.root.add(i.node)})}removeProp(e){this.apartment.root.remove(e.node),this.props=this.props.filter(t=>t!==e)}useProp(e){e.kind===`puddle`?(this.audio.play(`scrub`),this.gesture(`pickUp`),e.hits++,e.node.scale.multiplyScalar(.7),e.hits>=3&&(this.removeProp(e),this.tasks.advance(`floor`))):(this.audio.play(`rustle`),this.gesture(`pickUp`),this.removeProp(e),e.kind===`parcel`?(this.carrying.trash++,this.stats.parcels=(this.stats.parcels??0)+1):(e.kind===`trash`||e.kind===`clutter`)&&this.carrying[e.kind]++,this.voice.say(`m_found`))}binTrash(){for(this.audio.play(`bin`),this.gesture(`interact`);this.carrying.trash>0;this.carrying.trash--)this.tasks.open(`neighborSorry`)?this.tasks.advance(`neighborSorry`):this.tasks.advance(`trash`)}stash(){for(this.audio.play(`thud`),this.gesture(`pickUp`);this.carrying.clutter>0;this.carrying.clutter--)this.tasks.advance(`clutter`)}throwOut(){let e=this.carrying.trash;this.carrying.trash=0,this.gesture(`wave`),this.tossBag(),this.stats.thrown=(this.stats.thrown??0)+1,this.spawnProps(`trash`,e,[[8.6,5.1],[8,5],[9,5.1],[7.6,5.3],[8.4,4.8],[8.9,4.8]]),this.bus.emit(`TRASH_OUT_WINDOW`)}flying=[];tossBag(){let e=new Tc(new fu(.17),new ed({color:2829619}));e.position.copy(this.camera.position).y-=.25;let t=this.camera.getWorldDirection(new V).multiplyScalar(2.6).setY(1.8);this.scene.add(e),this.flying.push({mesh:e,v:t,t:0})}updateFlying(e){for(let t of this.flying)t.t+=e,t.v.y-=4*e,t.mesh.position.addScaledVector(t.v,e),t.mesh.rotation.x+=e*8,t.mesh.rotation.z+=e*5,t.t>1.6&&this.scene.remove(t.mesh);this.flying=this.flying.filter(e=>e.t<=1.6)}toggleCandle(){this.candle.intensity=this.candle.intensity?0:3.5,this.candle.visible=this.candle.intensity>0,this.gesture(`interact`),this.audio.play(`click`)}toggleTreeLights(){this.treeLights=!this.treeLights,this.gesture(`interact`),this.audio.play(`click`)}toggleDoor(e){let t=this.apartment.doors.get(e),n=t.collider,r=this.player.pos;if(t.target&&r.x>n.minX-.3&&r.x<n.maxX+.3&&Math.abs(r.z-(n.minZ+n.maxZ)/2)<.4)return this.toast(`Отойдите из проёма.`);t.target=+!t.target,this.gesture(`interact`),this.audio.play(t.target?`door`:`doorClose`,{at:{x:n.minX,z:n.minZ}})}toggleGarland(e){let t=!this.apartment.garlandOn[e];this.apartment.garlandOn[e]=t,this.audio.play(`click`),this.gesture(`reachHigh`),t&&!this.litOnce.has(e)&&(this.litOnce.add(e),this.tasks.advance(`lights`))}tv(e){let t=this.apartment.objects.get(`tv`).node.getObjectByName(`screen`),n=t.material,r=e===`toggle`?!t.userData.on:e!==`off`;t.userData.on=r,n.map?.dispose(),n.map=r?x0(256,144,t=>{if(e===`static`)for(let e=0;e<2500;e++)t.fillStyle=Math.random()<.5?`#eee`:`#222`,t.fillRect(Math.random()*256,Math.random()*144,4,3);else if(t.textAlign=`center`,e===`weird`){let e=[[`#2f6b45`,`🥒`,`КАНАЛ «ОГУРЕЦ»`],[`#7a1f30`,`🐈`,`ПРЯМОЙ ЭФИР: КОТ СПИТ`],[`#3b2b6b`,`🥗`,`ОЛИВЬЕ. СЕЗОН 14`],[`#1f4a5c`,`🧦`,`ГДЕ ВТОРОЙ НОСОК?`]],[n,r,i]=e[Math.floor(Math.random()*e.length)];t.fillStyle=n,t.fillRect(0,0,256,144),t.font=`58px sans-serif`,t.fillText(r,128,78),t.fillStyle=`#fff`,t.font=`bold 18px sans-serif`,t.fillText(i,128,122)}else t.fillStyle=`#1c2a6b`,t.fillRect(0,0,256,144),t.fillStyle=`#ffd23f`,t.font=`bold 30px sans-serif`,t.fillText(`С НОВЫМ`,128,60),t.fillText(`ГОДОМ?`,128,96),t.fillStyle=`#fff`,t.font=`13px sans-serif`,t.fillText(`…ещё не сейчас`,128,126)}):null,n.color.set(r?0xffffff:789776),n.needsUpdate=!0}animations=[];animate(e,t){if(e===`sock_travel`){let e=_2(`clutter`,0,2.3,8.2,e=>{this.removeProp(e),this.audio.play(`rustle`),this.bus.emit(`EGG`)});e.node.position.y=1.9,e.box.translate(new V(0,1.9,0)),this.props.push(e),this.apartment.root.add(e.node);return}let n=this.apartment.objects.get(e);n&&(t===`ornamentFall`?(this.treeBalls>0&&this.setTreeBalls(this.treeBalls-1),this.decor.drop(n.home.x-.4,1.1,n.home.z+.3,0xe63946)):(t===`topple`&&(this.treeDown=!0,n.collider&&(n.collider.off=!0)),this.animations=this.animations.filter(t=>t.id!==e),this.animations.push({id:e,kind:t,t:0})))}updateAnimations(e){for(let t of this.animations){let n=this.apartment.objects.get(t.id),r=n.node,i=t.t+=e,a=Math.min(1,i/.8);if(t.kind===`fall`){let e=t.id===`skis`?.05:.02;r.position.y=Math.max(e,n.home.y-i*i*4),t.id===`skis`?r.rotation.x=a*1.4:r.rotation.z=a*(t.id===`bowl`?2.6:1.1),t.id===`bowl`&&(r.position.z=n.home.z+a*.6)}else if(t.kind===`fly`)r.position.set(n.home.x-a*2.6,Math.sin(a*Math.PI)*.8,n.home.z-a*.1),r.rotation.y=a*9;else if(t.kind===`shake`)r.rotation.z=i<.9?Math.sin(i*40)*.05*(1-i):0;else if(t.kind===`bounce`)r.position.y=n.home.y+Math.abs(Math.sin(i*9))*.12*Math.max(0,1-i);else if(t.kind===`spin`){let t=r.getObjectByName(`ball`)??r.getObjectByName(`hands`)??r;t.name===`hands`?t.rotation.z=i*8:t.rotation.y+=e*12*Math.max(0,1-i/2)}else t.kind===`topple`?r.rotation.x=a*a*1.45:t.kind===`rise`&&(r.rotation.x=1.45*(1-a));this.apartment.refreshBox(t.id)}this.animations=this.animations.filter(e=>e.t<2)}fellTree(){this.bus.emit(`TREE_FELL`)}scatterBaubles(e,t){for(let n=0;n<6;n++)this.decor.drop(e+Math.cos(n)*.45,.35,t+Math.sin(n*1.7)*.4,[0xe63946,0xffd166,5090295][n%3],.09)}raiseTree(){this.treeDown=!1;let e=this.apartment.objects.get(`tree`);this.animate(`tree`,`rise`),this.gesture(`pickUp`),this.audio.play(`creak`),this.clock.after(.9,()=>{e.collider&&(e.collider.off=!1)}),this.setTreeBalls(0),this.tasks.undo(`tree`)}setTreeBalls(e){this.treeBalls=e;let t=this.apartment.objects.get(`tree`).node.getObjectByName(`balls`);for(let e of t.children)e.geometry.dispose(),e.material.dispose();t.clear();let n=[0xe63946,0xffd166,5090295,0xf783ac,0xc0c0c0];for(let r=0;r<e;r++){let i=.55+r/Math.max(e,1)*1.1,a=r*2.4,o=.55-(i-.55)*.33,s=new Tc(new hu(.065,10,8),new Eu({color:n[r%5],shininess:90}));s.position.set(Math.cos(a)*o,i,Math.sin(a)*o),t.add(s)}}resetVisual(e){e===`tree`&&this.setTreeBalls(0),e===`table`&&this.apartment.objects.get(`table`).node.getObjectByName(`spread`).clear(),e===`garland`&&(this.apartment.garlandOn[0]=!1),(e===`salad`||e===`stir`)&&this.clock.after(4,()=>{let e=this.apartment.objects.get(`bowl`);e.node.position.copy(e.home),e.node.rotation.copy(e.homeRot),this.apartment.refreshBox(`bowl`)})}openMinigame(e){this.gesture(e===`tree`||e===`lights`?`reachHigh`:e===`litter`?`crouch`:`use`),e===`garland`&&this.voice.say(`m_garland`),(e===`tiktok`||e===`phone`)&&this.voice.say(e===`phone`?`m_pc`:`m_phone`),this.openOverlay({type:`minigame`,task:e,key:++this.ids})}openAlisa(){this.openOverlay({type:`alisa`})}openPhone(){this.ui.running&&!this.clock.paused&&(this.phone.unread=0,this.publish({unread:0}),this.openOverlay({type:`phone`}),this.voice.say(`m_phone`))}openComputer(){this.gesture(`use`),this.openOverlay({type:`computer`}),this.voice.say(`m_pc`)}openPhoto(){this.ui.running&&!this.clock.paused&&(this.photoFilter=``,this.matveyOnStage(this.player.pos.x,this.player.pos.z,this.player.yaw+Math.PI),this.matvey.react(`wave`,`joy`,3,2),this.openOverlay({type:`photo`}))}snapPhoto(e){this.photoRequest=e,this.audio.play(`shutter`)}takePhoto(e){let t=document.createElement(`canvas`);t.width=this.canvas.width,t.height=this.canvas.height;let n=t.getContext(`2d`);n.filter=this.photoFilter||`none`,n.drawImage(this.canvas,0,0),y3.add(e||`Матвей`,_3(t,420,e)),this.toast(`Снимок в телефоне, вкладка «Фото».`),this.bus.emit(`PHOTO_TAKEN`)}openOverlay(e){this.input.clear(),this.publish({overlay:e}),document.exitPointerLock?.()}closeOverlay(){this.ui.overlay?.type===`photo`&&(this.matveyOffStage(),this.photoFilter=``),this.publish({overlay:null}),this.ui.running&&!this.ui.paused&&!this.director.active&&this.input.lock()}minigameDone(e,t){this.closeOverlay(),e===`eat`&&(t===`pepper`?this.bus.emit(`SPICY_FOOD_EATEN`):(this.state.change(`satiety`,30),this.state.change(`mood`,5),this.audio.play(`crunch`),this.voice.say(`m_food`))),e===`dust`&&(this.apartment.objects.get(`shelf`).node.getObjectByName(`dust`).visible=!1),e===`tree`&&this.setTreeBalls(12),e===`garland`&&(this.apartment.garlandOn[0]=!0),e===`litter`&&(this.apartment.objects.get(`litterbox`).node.getObjectByName(`poop`).visible=!1),e===`table`&&this.spread(),e===`toilet`&&this.audio.play(`toilet`),this.tasks.complete(e)}spread(){let e=this.apartment.objects.get(`table`).node.getObjectByName(`spread`);e.clear();for(let[t,n,r,i]of[[-.35,-.15,4165973,.11],[.3,.12,0xf08a24,.07],[.05,-.18,0xd9a860,.13],[-.2,.2,0xe9e6dd,.09],[.38,-.18,2382906,.05]]){let a=new Tc(new lu(i,i*.8,i>.06?.07:.3,12),new ed({color:r}));a.position.set(t,i>.06?.82:.93,n),e.add(a)}}aliceWorld(){return{cat:this.cat,mouse:this.mouse,player:this.player.pos,openMains:this.tasks.list.filter(e=>e.def.kind===`main`&&!e.done).map(e=>e.def.id),noise:this.noise.level/100,chaos:this.state.chaos,guests:this.guests.length,timeLeft:this.liveValues.roundSeconds-this.clock.time,round:this.liveValues.roundSeconds,track:this.audio.playing?this.audio.track?.id??null:null}}ask(e){if(!e.trim())return;let t=this.alice.answer(e,this.aliceWorld());if(t.scene)this.closeOverlay(),this.playScene(t.scene);else{if(t.command)return this.command(t.command);this.voice.say(t.say,{force:!0})}}command(e){let t=e=>this.voice.say(e,{force:!0});if(e!==`max`&&e!==`unknown`&&Math.random()<this.config.values.alisaMishear)return void t(`a_mishear`);let n=this.prefs;switch(e){case`on`:this.audio.playMusic(),t(`a_play`),this.tasks.complete(`music`),this.bus.emit(`ALISA_MUSIC`);break;case`off`:this.audio.pauseMusic(),t(`a_stop`);break;case`next`:this.audio.next(),t(`a_next`),this.audio.playing&&this.tasks.complete(`music`);break;case`quieter`:n.music=Math.max(0,n.music-.25),this.applyVolumes(),t(`a_quieter`);break;case`louder`:n.music=Math.min(1.6,n.music+.25),this.applyVolumes(),t(`a_louder`);break;case`max`:this.closeOverlay(),this.audio.volumes.music=1,this.audio.applyVolumes(),this.audio.playing||this.audio.playMusic(),t(`a_max`),this.bus.emit(`VOLUME_MAX`);break;default:t(`a_nonsense`)}}matveyOnStage(e,t,n){let r=this.matvey.human.group;r.position.set(e,0,t),r.rotation.y=n,r.visible=!0}matveyOffStage(){this.matvey.human.group.visible=!1}stageStep(e,t){this.matvey.human.group.position.x+=e,this.matvey.human.group.position.z+=t}setMouseScale(e){this.mouse.node.scale.setScalar(e)}dashMouse(){let e=this.camera.getWorldDirection(new V).setY(0).normalize(),t={x:this.player.pos.x+e.x*.9,z:this.player.pos.z+e.z*.9};this.mouse.command(`scene`,this.cat.pos),this.mouse.pos.set(t.x+e.z*1.2,0,t.z-e.x*1.2),this.mouse.path=[{x:t.x-e.z*1.2,z:t.z+e.x*1.2}],this.director.accent(()=>this.mouse.pos.clone().setY(.05),1.6,10),this.clock.after(2.2,()=>this.mouse.command(`flee`,this.cat.pos))}playSceneMusic(e,t){this.stopSceneMusic();let n=!1;this.sceneLoop=()=>n=!0,(async()=>{let r=await S4(e,this.audio.registry.assets?.[e]),i=await this.audio.voice(r??`./assets/music/${t}.mp3`,`music`);i&&!n&&(i.start(),this.sceneMusic=i)})()}stopSceneMusic(){this.sceneLoop?.(),this.sceneLoop=null;try{this.sceneMusic?.stop()}catch{}this.sceneMusic=null}neighborFinished(){this.effects.clear(),this.audio.setMuffled(!1),this.finish(`neighbor`)}showChad(e){let t=this.mirrors.find(e=>e.kind===`bed`);t.chad=this.clock.time+e,this.mirrorTimer=0}celebrate(){this.ui.running&&this.tasks.mainsLeft()===0&&this.director.run?.scene!==u3.finale&&(this.director.play(u3.finale,!0)||this.finish(`win`))}key(e){if(this.ui.running&&!this.ui.meme){if(this.director.active)(e===`Escape`||e===`Enter`||e===`Space`)&&(this.ui.video?this.director.videoDone():this.director.skip());else{if(e===`Escape`)return this.ui.overlay?this.closeOverlay():this.pause(!this.ui.paused);this.ui.paused||this.ui.overlay||(e===`KeyE`&&this.interact(0),e===`KeyQ`&&this.interact(1),e===`KeyF`&&this.interact(2),e===`KeyR`&&this.toggleRun(),e===`KeyL`&&this.toggleFlashlight(),e===`KeyT`&&this.openAlisa(),e===`KeyP`&&this.openPhone(),e===`KeyC`&&this.openPhoto(),e===`Enter`&&this.celebrate())}}}interact(e){if(this.clock.paused||this.ui.overlay||this.effects.has(`sleep`))return;let t=d2(this)?.acts[e];t?(this.gesture(`interact`),t.run()):e===0&&Math.random()<.15&&(this.gesture(`miss`),this.voice.say(`m_miss`))}toggleRun(){this.input.runToggle=!this.input.runToggle}toggleFlashlight(){this.flashlight.intensity=this.flashlight.intensity?0:9,this.audio.play(`click`)}frame=e=>{this.raf=requestAnimationFrame(this.frame);let t=Math.max(0,(e-this.last)/1e3);if(this.last=e,this.step(Math.min(t,1)),this.ui.running&&!this.ui.paused&&this.prefs.quality===`auto`&&t<.5){let e=this.quality.sample(t);e&&this.applyQuality(e)}this.renderer.render(this.scene,this.camera),this.ui.running&&!this.ui.paused&&this.album.capture(this.canvas),this.canvas.style.filter=this.photoFilter,this.photoRequest!==null&&(this.takePhoto(this.photoRequest),this.photoRequest=null),this.ui.cam&&!this.director.active&&this.matvey.renderCam(this.renderer,this.ui.cam)};world(e){let t=this.config.values,n=k[this.level];this.outside.group.visible=t.outsideEnabled&&!(T0(this.player.pos.x,this.player.pos.z)===`toilet`&&!this.apartment.doors.get(`doorToilet`).target),this.outside.update(e,n.outside,this.ui.running&&!this.director.active),this.decor.wind=+!!n.outside,t.animationsEnabled&&this.decor.update(e)}camRect(){if(!this.prefs.pip||this.matvey.show<=0||this.ui.overlay||this.director.active||this.ui.paused||this.ui.meme)return null;let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=Math.round(Math.min(170,e*.19)*this.prefs.uiScale),r=Math.round(Math.min(n*1.3,t*.42));return{x:e-n-12-this.prefs.safeX,y:62+this.prefs.safeY,w:n,h:r}}step(e){if(this.realTime+=e,this.voice.update(),!this.ui.running){this.camera.position.set(3.6,1.7,4.1),this.camera.rotation.set(-.16,.25+Math.sin(this.realTime*.12)*.45,0,`YXZ`),this.apartment.update(e,this.realTime),this.cat.sceneUpdate(e,0),this.world(e);return}let t=this.clock.has(`menu`)||this.clock.has(`hidden`);if(!t){for(let t of this.delayed)t.at-=e;let t=this.delayed.filter(e=>e.at<=0);this.delayed=this.delayed.filter(e=>e.at>0),t.forEach(e=>e.fn())}if(this.memes.update(e),this.director.active){t||(this.director.update(e),this.ui.running&&(this.matvey.update(e,0,!1),this.world(e),this.apartment.update(e,this.realTime)));return}if(this.ending){if(!this.ui.meme&&!t&&(this.ending.t+=e,this.player.apply(this.camera,this.realTime),this.ending.t>4)){let{outcome:e}=this.ending;this.ending=null,this.clock.resume(`scene`),this.finish(e)}return}t||this.director.update(e),this.slowmo=Math.max(0,this.slowmo-(this.clock.paused?0:e));let n=this.clock.paused?0:e*(this.slowmo>0&&this.prefs.effects?.45:1);for(;n>1e-6&&!this.clock.paused&&this.ui.running&&!this.director.active;){let e=this.clock.tick(Math.min(n,.05));n-=Math.min(n,.05),this.simulate(e)}if(this.ui.running&&!this.director.active){if(this.player.apply(this.camera,this.realTime),this.director.applyAccent(this.camera,t?0:e),this.ui.overlay?.type===`photo`&&this.photoCamera(),!t){this.mirrorTimer-=e,this.updateMirrors(),this.idleTalk(e),this.matvey.anim.limp=this.effects.has(`toe`),this.matvey.anim.tired=Math.max(0,(this.state.fatigue-55)/45);let t=this.cat.pos,n=Math.hypot(t.x-this.player.pos.x,t.z-this.player.pos.z),r=Math.atan2(t.x-this.player.pos.x,t.z-this.player.pos.z)-(this.player.yaw+Math.PI);this.matvey.anim.lookYaw=n<2.5?Math.atan2(Math.sin(r),Math.cos(r)):0,this.matvey.update(e,this.ui.overlay?0:this.player.speed,this.config.values.animationsEnabled&&this.ui.overlay?.type!==`photo`)}this.uiTimer-=e,this.uiTimer<=0&&(this.uiTimer=.1,this.refreshHud())}}photoCamera(){let e=this.matvey.human.group,t=new V(Math.sin(e.rotation.y),0,Math.cos(e.rotation.y)),n=2.3,r=new oc(new V(e.position.x,1.1,e.position.z),t),i=new V;for(let e of this.apartment.walls3d)r.intersectBox(e,i)&&(n=Math.min(n,Math.max(.9,i.distanceTo(r.origin)-.15)));this.camera.position.set(e.position.x+t.x*n,1.25,e.position.z+t.z*n),this.camera.lookAt(e.position.x,.95,e.position.z);let a=n<1.7?78:60;this.camera.fov!==a&&(this.camera.fov=a,this.camera.updateProjectionMatrix())}idleTalk(e){if(this.ui.overlay)return;this.alone-=e,this.alone<=0&&(this.alone=45+Math.random()*40,Math.hypot(this.cat.pos.x-this.player.pos.x,this.cat.pos.z-this.player.pos.z)>2.5&&this.voice.say(`m_alone`));let t=this.config.values.alisaChatter;this.aliceAsk-=e*t,t>0&&this.aliceAsk<=0&&(this.aliceAsk=110+Math.random()*90,this.voice.say(this.alice.ask())?(this.toast(`Алиса что-то спросила. Ответьте у колонки или клавишей T: «да» или «нет».`),this.clock.after(25,()=>{this.alice.pending&&(this.alice.pending=null,this.voice.say(`a_noanswer`))},`alice`)):this.alice.pending=null)}simulate(e){let t=this.liveValues;this.player.look(this.prefs.sensitivity,e),this.ui.overlay||this.player.update(e,this.apartment.colliders),this.underfoot(e),this.events.update(),this.noise.update(e),this.state.update(e,this.player.gait,this.player.speed>.3),this.state.satiety<25&&this.bus.emit(`HUNGRY`);let n={player:this.player.pos,mouse:this.mouse.pos,cat:this.cat.pos};this.cat.state===`scene`?this.cat.sceneUpdate(e,t.catSpeed):this.cat.update(e,t.catSpeed,n),t.mouseEnabled?this.mouse.update(e,{...n,looking:this.mouse.node.visible&&this.inView(this.mouse.pos,3.5)}):this.mouse.node.visible=!1,this.mouse.carrying&&this.mouse.state===`roam`&&this.inView(this.mouse.pos,3)&&this.bus.emit(`MOUSE_LOOT_SEEN`),this.apartment.update(e,this.clock.time),this.world(e),this.updateAnimations(e),this.updateFlying(e),this.apartment.objects.get(`tree`).node.getObjectByName(`lights`).visible=this.treeLights&&Math.sin(this.clock.time*5)>-.6,this.candle.intensity&&(this.candle.intensity=3.2+Math.sin(this.clock.time*17)*.35),this.audio.setListener(this.player.pos.x,this.player.pos.z,this.player.yaw);let r=t.roundSeconds-this.clock.time;!this.flags.half&&r<=t.roundSeconds/2&&(this.flags.half=!0,this.bus.emit(`TIME_HALF`)),!this.flags.sixseven&&r<=367&&r>360&&(this.flags.sixseven=!0,this.bus.emit(`TIME_SIX_SEVEN`)),!this.flags.minute&&r<=60&&(this.flags.minute=!0,this.bus.emit(`TIME_MINUTE`),this.voice.say(`m_time`)),r<=10&&Math.ceil(r)!==Math.ceil(r+e)&&this.audio.play(`tick`,{volume:1}),r<=0&&(this.tasks.mainsLeft()===0?this.celebrate():this.finish(`timeout`))}updateMirrors(e=!1){let t=this.ui.target?.id,n=k[this.level].mirrorHz;if(this.mirrorTimer<=0||e){this.mirrorTimer=1/Math.max(2,n);for(let e of this.mirrors){let t=e.kind===`hall`?`hallMirror`:`mirror`,r=this.apartment.objects.get(t).home;if(Math.hypot(r.x-this.camera.position.x,r.z-this.camera.position.z)>3)continue;let{canvas:i}=e,a=i.canvas.width,o=i.canvas.height,s=e.kind===`bed`&&e.chad>this.clock.time;if(n>0||s?this.matvey.drawMirror(this.renderer,i,s,this.realTime):(i.fillStyle=`#a9c3cc`,i.fillRect(0,0,a,o),Sy(i,this.state.face,a/2,e.kind===`bed`?o*.36:o*.52,a*.82,this.clock.time)),e.kind===`hall`&&e.until>this.clock.time){i.fillStyle=`#d6336c`,i.font=`bold ${Math.round(a*.1)}px sans-serif`,i.textAlign=`center`;let e=[`surprise`,`panic`,`joy`,`annoyed`,`hurt`,`confused`];Sy(i,e[Math.floor(this.clock.time*2.5)%e.length],a/2,o*.3,a*.5,this.clock.time)}e.tex.needsUpdate=!0}}t!==this.stare.id&&(this.stare={id:t??``,time:this.clock.time});let r=this.clock.time-this.stare.time;t===`hallMirror`&&r>3&&this.lookAtMirror(`hall`,`MIRROR_STARE`,5),t===`mirror`&&r>1.6&&this.lookAtMirror(`bed`,`GIGACHAD`,6)}lookAtMirror(e,t,n){let r=this.mirrors.find(t=>t.kind===e);r.until>this.clock.time-20||(r.until=this.clock.time+n,this.bus.emit(t))}refreshHud(){let e=this.liveValues,t=this.ui.overlay?null:d2(this);if(!t){let e=this.camera.getWorldDirection(new V),n=new oc(this.camera.position,e);for(let e of[`mirror`,`hallMirror`]){let r=this.apartment.objects.get(e).box,i=n.intersectBox(r,new V);i&&i.distanceTo(this.camera.position)<2.3&&(t={id:e,name:`Зеркало`,acts:[]})}}let n=[this.carrying.trash&&`🗑 мусор: ${this.carrying.trash}`,this.carrying.clutter&&`🧦 вещи: ${this.carrying.clutter}`].filter(Boolean).join(`  `);this.publish({timeLeft:Math.max(0,e.roundSeconds-this.clock.time),tasks:this.tasks.list.map(e=>({id:e.def.id,icon:e.def.icon,title:e.def.title,hint:e.def.hint,kind:e.def.kind,done:e.done,progress:e.progress,count:e.def.count??1})),stamina:this.player.stamina/e.staminaMax,noise:this.noise.level/100,neighbor:this.noise.coming,target:t,room:w0.find(e=>e.id===T0(this.player.pos.x,this.player.pos.z)).name,gait:this.input.runToggle?`run`:this.player.gait,effects:[...this.effects],strokes:this.cat.state===`meow`?{n:this.strokes,need:e.catStrokes,left:this.strokes?Math.max(0,e.catStrokeWindow-(this.clock.time-this.strokeAt)):e.catStrokeWindow}:null,meowing:this.cat.state===`meow`,carrying:n,canFinish:this.tasks.mainsLeft()===0,fps:Math.round(this.quality.fps),cam:this.camRect(),clockText:this.clockText()})}},a6=()=>window.SpeechRecognition??window.webkitSpeechRecognition,o6=()=>!!a6(),Q=n();function s6({expr:e,size:t}){let n=C.useRef(null);return C.useEffect(()=>{let t=n.current.getContext(`2d`);t.clearRect(0,0,240,240),Sy(t,e,120,122,220)},[e]),Q.jsx(`canvas`,{ref:n,width:240,height:240,style:{width:t,height:t}})}function c6({game:e,ui:t}){return Q.jsxs(`div`,{className:`cinema`,"data-testid":`cutscene`,"data-scene":t.cutscene.id,children:[Q.jsx(`div`,{className:`bar top`,children:Q.jsx(`span`,{children:t.cutscene.title})}),Q.jsx(`div`,{className:`bar bottom`}),Q.jsx(`div`,{className:`fade`,style:{opacity:t.fade}}),t.video&&Q.jsx(l6,{game:e,video:t.video},t.video.id),t.credits&&Q.jsx(d6,{game:e}),t.subtitle&&Q.jsx(`div`,{className:`subtitle cine`,children:t.subtitle}),!t.video&&Q.jsx(`button`,{className:`btn small skip`,"data-testid":`skip`,onClick:()=>e.director.skip(),children:`Пропустить ▸▸`})]})}function l6({game:e,video:t}){let[n,r]=C.useState(!t.url),i=()=>e.director.videoDone();return C.useEffect(()=>{if(!n)return;let e=setTimeout(i,7e3);return()=>clearTimeout(e)},[n]),Q.jsxs(`div`,{className:`video`,"data-testid":`video`,children:[n?Q.jsxs(`div`,{className:`video-stub`,children:[Q.jsx(`b`,{children:`ЗДЕСЬ БУДЕТ ВАШЕ ВИДЕО`}),Q.jsxs(`p`,{children:[`Положите файл `,Q.jsxs(`code`,{children:[`public/videos/final/`,t.id,`.mp4`]}),` или загрузите его в админке.`]})]}):Q.jsx(`video`,{src:t.url,autoPlay:!0,playsInline:!0,onEnded:i,onError:()=>r(!0),ref:t=>{t&&(t.volume=Math.min(1,e.prefs.cutscene),t.play().catch(()=>{t.controls=!0}))}}),Q.jsx(`button`,{className:`btn small skip`,"data-testid":`skip-video`,onClick:i,children:`Пропустить видео ▸▸`})]})}var u6=[[`МАТВЕЙ: 31 ДЕКАБРЯ`,``],[`В главной роли`,`Матвей`],[`Кот`,`Начальник (играет сам себя)`],[`Мышь`,`Мышь (гонорар сыром)`],[`Гости`,`Лена, Гена и Дима`],[`Соседка`,`и её скалка`],[`Умная колонка`,`Алиса (всё поняла неправильно)`],[`Ёлка`,`выжила. В основном`],[`Оливье`,`светлая память`],[`Озвучка`,`открытые голоса Piper (ru_RU)`],[`Звуки и музыка`,`настоящие записи, список в SOUND_CREDITS.md`],[`Ни один носок`,`не был найден при съёмках`],[``,`С Новым годом, короче.`]];function d6({game:e}){let t=e.album.moments.filter(e=>e.image);return Q.jsx(`div`,{className:`credits`,"data-testid":`credits`,children:Q.jsxs(`div`,{className:`roll`,children:[u6.map(([e,t],n)=>Q.jsxs(`p`,{children:[Q.jsx(`small`,{children:e}),Q.jsx(`b`,{children:t})]},n)),t.map(e=>Q.jsxs(`figure`,{children:[Q.jsx(`img`,{src:e.image,alt:``}),Q.jsx(`figcaption`,{children:e.title})]},e.id)),Q.jsx(`p`,{children:Q.jsx(`b`,{children:`Конец`})})]})})}var f6=({meme:e,size:t})=>e.image?Q.jsx(`img`,{src:e.image,alt:e.def.title}):Q.jsx(s6,{expr:e.def.face,size:t}),p6=({meme:e})=>Q.jsx(`div`,{className:`meme`,"data-testid":`meme`,children:Q.jsxs(`div`,{className:`meme-card ${e.image?`photo`:``}`,style:{background:e.def.bg},children:[Q.jsx(`b`,{children:e.def.title}),Q.jsx(f6,{meme:e,size:220}),Q.jsx(`i`,{children:e.def.sub})]})},e.key),m6=({meme:e})=>Q.jsxs(`div`,{className:`sticker`,"data-testid":`sticker`,style:{background:e.def.bg,animationDuration:`${e.seconds}s`},children:[Q.jsx(`b`,{children:e.def.title}),Q.jsx(f6,{meme:e,size:96}),Q.jsx(`i`,{children:e.def.sub})]},e.key);function h6({shots:e,empty:t}){let[n,r]=C.useState(null);return e.length?Q.jsxs(Q.Fragment,{children:[Q.jsx(`div`,{className:`gallery`,children:e.map(e=>Q.jsxs(`button`,{onClick:()=>e.image&&r(e),children:[e.image?Q.jsx(`img`,{src:e.image,alt:e.title}):Q.jsx(`span`,{children:`📝`}),Q.jsx(`small`,{children:e.title})]},e.id))}),n&&Q.jsxs(`div`,{className:`lightbox`,onClick:()=>r(null),children:[Q.jsx(`img`,{src:n.image,alt:n.title}),Q.jsx(`b`,{children:n.title}),Q.jsx(`a`,{className:`btn small`,href:n.image,download:`matvey-${n.id}.jpg`,onClick:e=>e.stopPropagation(),children:`Сохранить`})]})]}):Q.jsx(`p`,{className:`muted`,children:t})}function g6(){let e=new Set(b3.all());return Q.jsxs(Q.Fragment,{children:[Q.jsxs(`p`,{children:[`Странности по углам квартиры: `,e.size,` из `,r6.length,`. Каждый раунд лежат в разных местах.`]}),Q.jsx(`ul`,{className:`oddities`,children:r6.map(t=>Q.jsxs(`li`,{className:e.has(t.id)?``:`locked`,children:[Q.jsx(`b`,{children:e.has(t.id)?t.name:`???`}),Q.jsx(`small`,{children:e.has(t.id)?t.comment:`ещё не найдено`})]},t.id))})]})}var _6=({game:e})=>Q.jsx(`button`,{className:`btn small`,"data-testid":`close-device`,onClick:()=>e.closeOverlay(),children:`Закрыть ✕`}),v6=[`Всё по плану`,`Почти (нет)`,`🎄👍`,`Кот виноват`];function y6({game:e}){let[t,n]=C.useState(`chats`),[r,i]=C.useState(null),[,a]=C.useState(0),{phone:o}=e,s=[[`chats`,`💬`,`Чаты`],[`notes`,`🔔`,`Уведомл.`],[`calls`,`📞`,`Звонки`],[`photos`,`🖼️`,`Фото`],[`finds`,`🧦`,`Находки`]],c=t=>{o.reply(r,t,e.clockText()),e.audio.play(`pop`),e.gesture(`talk`),a(e=>e+1)};return Q.jsx(`div`,{className:`modal`,children:Q.jsxs(`div`,{className:`phone`,"data-testid":`phone`,children:[Q.jsxs(`header`,{children:[Q.jsx(`b`,{children:e.clockText()}),Q.jsx(`span`,{children:`🔋31%`}),Q.jsx(_6,{game:e})]}),Q.jsxs(`div`,{className:`screen`,children:[t===`chats`&&!r&&Object.entries(o.chats).reverse().map(([e,t])=>Q.jsxs(`button`,{className:`row`,onClick:()=>i(e),children:[Q.jsx(`b`,{children:e}),Q.jsx(`small`,{children:t.at(-1)?.text})]},e)),t===`chats`&&r&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(`button`,{className:`btn small`,onClick:()=>i(null),children:[`← `,r]}),o.chats[r].map((e,t)=>Q.jsxs(`p`,{className:`bubble ${e.mine?`mine`:``}`,children:[e.picture&&Q.jsx(`span`,{className:`pic`,children:e.picture}),e.text,Q.jsx(`small`,{children:e.time})]},t)),Q.jsx(`div`,{className:`replies`,children:v6.map(e=>Q.jsx(`button`,{className:`btn small`,onClick:()=>c(e),children:e},e))})]}),t===`notes`&&o.notes.map((e,t)=>Q.jsxs(`p`,{className:`row`,children:[Q.jsxs(`b`,{children:[e.icon,` `,e.time]}),Q.jsx(`small`,{children:e.text})]},t)),t===`calls`&&o.calls.map((t,n)=>Q.jsxs(`button`,{className:`row`,onClick:()=>{e.audio.play(`beep`),e.toast(`${t.name}: абонент тоже режет салат.`)},children:[Q.jsxs(`b`,{children:[{in:`↙`,out:`↗`,missed:`✖`}[t.kind],` `,t.name]}),Q.jsxs(`small`,{children:[t.time,` · нажмите, чтобы перезвонить`]})]},n)),t===`photos`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`button`,{className:`btn primary`,"data-testid":`open-photo`,onClick:()=>e.openPhoto(),children:`📸 Новое фото`}),Q.jsx(h6,{shots:[...y3.all()].reverse(),empty:`Пока пусто. Сделайте первый кадр.`})]}),t===`finds`&&Q.jsx(g6,{})]}),Q.jsx(`nav`,{children:s.map(([e,r,a])=>Q.jsxs(`button`,{className:t===e?`on`:``,"data-testid":`tab-${e}`,onClick:()=>{n(e),i(null)},children:[Q.jsx(`span`,{children:r}),a]},e))})]})})}var b6=[[`Отдел кадров`,`График отпусков на 31 декабря`,`Отпуска нет. Есть оливье.`],[`Интернет-магазин`,`Ваш подарок приедет 14 января`,`Спасибо за понимание, которого у вас нет.`],[`Дед Мороз`,`Re: мой список`,`Велосипед в 2009-м отклонён окончательно. Заявку на «выспаться» рассмотрим.`],[`Банк`,`Итоги года`,`Главная категория трат: «мандарины».`],[`СПАМ`,`Горячие одинокие гирлянды рядом с вами`,`Распутаем за 1 клик.`]],x6=[[`как распутать гирлянду`,`Шаг 1: купите новую. Шаг 2: повторите через год.`],[`сколько майонеза много`,`Вопрос поставлен некорректно.`],[`кот смотрит в пустоту что делать`,`Не смотрите туда же. Просто не смотрите.`],[`курица внутри розовая это нормально`,`Нет. Верните её в духовку и закройте вкладку.`],[`как извиниться перед соседкой`,`Мандарины. Много мандаринов. Уходите на носочках.`]];function S6({game:e}){let[t,n]=C.useState(`desk`),[r,i]=C.useState(b6),[a,o]=C.useState(null),[s,c]=C.useState(``),[l,u]=C.useState([`отчёт_финал.docx`,`отчёт_финал2.docx`,`отчёт_точно_финал.docx`,`кот_в_шапке.jpg`]),d=[[`mail`,`✉️`,`Почта`],[`search`,`🔎`,`Поиск`],[`photos`,`🖼️`,`Фото`],[`music`,`🎵`,`Музыка`],[`bin`,`🗑️`,`Корзина`]];return Q.jsx(`div`,{className:`modal`,children:Q.jsxs(`div`,{className:`computer`,"data-testid":`computer`,children:[Q.jsxs(`header`,{children:[Q.jsx(`b`,{children:t===`desk`?`Рабочий стол`:d.find(e=>e[0]===t)[2]}),t!==`desk`&&Q.jsx(`button`,{className:`btn small`,onClick:()=>{n(`desk`),o(null)},children:`← Стол`}),Q.jsx(`span`,{children:e.clockText()}),Q.jsx(_6,{game:e})]}),Q.jsxs(`div`,{className:`screen`,children:[t===`desk`&&Q.jsx(`div`,{className:`icons`,children:d.map(([t,r,i])=>Q.jsxs(`button`,{"data-testid":`app-${t}`,onClick:()=>{e.audio.play(`click`),n(t)},children:[Q.jsx(`span`,{children:r}),i]},t))}),t===`mail`&&r.map((t,n)=>Q.jsxs(`div`,{className:`row`,children:[Q.jsxs(`button`,{onClick:()=>o(a===n?null:n),children:[Q.jsx(`b`,{children:t[0]}),` `,t[1]]}),a===n&&Q.jsxs(`p`,{children:[t[2],` `,Q.jsx(`button`,{className:`btn small`,onClick:()=>{i(r.filter(e=>e!==t)),o(null),e.audio.play(`rustle`)},children:`Удалить`})]})]},t[1])),t===`mail`&&!r.length&&Q.jsx(`p`,{children:`Входящих ноль. Впервые с 2014 года.`}),t===`search`&&Q.jsxs(Q.Fragment,{children:[x6.map(([t,n])=>Q.jsxs(`button`,{className:`row`,onClick:()=>{e.audio.play(`click`),e.gesture(`thinker`),c(n)},children:[`🔎 `,t]},t)),s&&Q.jsx(`p`,{className:`notice`,children:s})]}),t===`photos`&&Q.jsx(h6,{shots:[...y3.all()].reverse(),empty:`Фотографии из фотосессии появятся здесь.`}),t===`music`&&Q.jsxs(`div`,{className:`grid2`,children:[e.audio.registry.music.map(t=>Q.jsxs(`button`,{className:`btn`,onClick:()=>{e.audio.select(t.id),e.audio.playMusic(),e.tasks.complete(`music`)},children:[`▶ `,t.title]},t.id)),Q.jsx(`button`,{className:`btn`,onClick:()=>e.audio.pauseMusic(),children:`⏸ Тишина`})]}),t===`bin`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`ul`,{children:l.map(e=>Q.jsxs(`li`,{children:[`📄 `,e]},e))}),l.length?Q.jsx(`button`,{className:`btn`,onClick:()=>{u([]),e.audio.play(`bin`),e.toast(`Корзина очищена. Отчёт всё равно всплывёт 2 января.`)},children:`Очистить корзину`}):Q.jsx(`p`,{children:`Чисто. Хоть где-то.`})]})]})]})})}var C6={toeHop:`Мизинец`,fall:`Падение`,facepalm:`Фейспалм`,shrug:`Ну и что`,dab:`Дэб`,tpose:`Т-поза`,flex:`Бицуха`,sigma:`Сигма`,griddy:`Гридди`,dance:`Танец`,thinker:`Мыслитель`,heart:`Сердечко`,surrender:`Сдаюсь`,point:`Вон он!`,wave:`Привет`,scratchHead:`Задумался`,rubFace:`Умылся`,stretch:`Потянулся`,relief:`Уф`,flinch:`Ой`};function w6({game:e}){let[t,n]=C.useState(``),r=[``,`31 декабря, всё под контролем`,`POV: ты Матвей`,`Ждём гостей`,`Сигма уборки`],[i,a]=C.useState(1),o=t=>{n(t),e.photoFilter=t};return Q.jsxs(`div`,{className:`booth`,"data-testid":`booth`,children:[t===`frame`&&Q.jsx(`div`,{className:`booth-frame`}),Q.jsxs(`header`,{children:[Q.jsx(`b`,{children:`Фотосессия`}),Q.jsx(`button`,{className:`btn small`,"data-testid":`close-booth`,onClick:()=>e.closeOverlay(),children:`Готово ✕`})]}),Q.jsx(`div`,{className:`poses`,children:S.player.map(t=>Q.jsx(`button`,{className:`btn small`,onClick:()=>e.matvey.react(t,`joy`,6,5),children:C6[t]},t))}),Q.jsxs(`div`,{className:`shutter`,children:[Q.jsxs(`button`,{className:`btn small`,onClick:()=>a((i+1)%r.length),children:[`Подпись: `,r[i]||`без`]}),Q.jsx(`button`,{className:`round snap`,"data-testid":`snap`,"aria-label":`Сделать снимок`,onClick:()=>e.snapPhoto(r[i]),children:`📸`}),Q.jsxs(`button`,{className:`btn small`,onClick:()=>o({"":`sepia(0.8)`,"sepia(0.8)":`grayscale(1)`,"grayscale(1)":`saturate(2.2)`,"saturate(2.2)":``}[t]??``),children:[`Фильтр: `,{"":`нет`,"sepia(0.8)":`старое фото`,"grayscale(1)":`ч/б`,"saturate(2.2)":`тикток`}[t]]})]})]})}var T6=()=>matchMedia(`(pointer: coarse)`).matches||new URLSearchParams(location.search).has(`touch`),E6=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,eb=()=>matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches||navigator.standalone===!0,tb=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),nb=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);async function rb(){if(!tb()||nb())return;let e=document.documentElement;try{e.requestFullscreen?await e.requestFullscreen({navigationUI:`hide`}):e.webkitRequestFullscreen?.(),await screen.orientation.lock?.(`landscape`)}catch{}}function ib(){if(!nb())return void rb();let e=document;document.exitFullscreen?document.exitFullscreen():e.webkitExitFullscreen?.()}function ab(){let e=[[`Цель`,[`За 10 минут закрыть главные дела из списка слева и нажать «Встретить Новый год». Дополнительные дают очки.`]],[`Управление`,T6()?[`Джойстик слева — ходьба. Свайп справа — камера.`,`Кнопки под прицелом — действия. «Бегом» и «Спринт» — справа внизу.`,`Сверху: телефон, фотоаппарат, пауза.`]:[`WASD — ходьба, Shift — спринт, R — бег. Мышь — обзор.`,`E / Q / F — действия под прицелом, клик — первое из них.`,`T — Алиса, P — телефон, C — фото, L — фонарик, Esc — пауза.`]],[`Кот`,[`Орёт — погладьте 10 раз за 20 секунд. Иногда просто лежит поперёк прохода. Это тоже работа.`]],[`Шум`,[`Топот, удары и крики копят шум. Переполнится — придёт соседка. Замрите, когда она у двери.`]],[`Тело`,[`Мизинец — хромота, спринт отключён. Перец — ракета на несколько секунд. Упали — отлежитесь и вставайте.`]],[`Алиса`,[`Спрашивайте что угодно: «где кот?», «сколько времени?», «спой». Иногда она отвечает правильно.`]],[`Секреты`,[`Жмите на всё подряд: зеркала, банки, коробки, санки. Смотрите подолгу в зеркало в спальне. Ищите странности по углам.`]]];return Q.jsx(`div`,{className:`howto`,"data-testid":`howto`,children:e.map(([e,t])=>Q.jsxs(`section`,{children:[Q.jsx(`h3`,{children:e}),t.map(e=>Q.jsx(`p`,{children:e},e))]},e))})}var ob=[[`move`,e=>e?`Левый палец — идти, правый — смотреть по сторонам.`:`WASD — идти, мышь — смотреть. Клик захватывает курсор.`,e=>e.timeLeft>0],[`act`,e=>e?`Наведите белую точку на предмет и жмите кнопку действия.`:`Наведите прицел на предмет и нажмите E.`,e=>!!e.target?.acts.length],[`cat`,()=>`Кот орёт: подойдите и гладьте. Кнопка «Погладить» — много раз.`,e=>e.meowing],[`noise`,()=>`Шкала шума растёт. Идите шагом, пока снизу не постучали.`,e=>e.noise>.3],[`carry`,()=>`Мусор несите в ведро, вещи — в корзину. Окно — плохая идея.`,e=>!!e.carrying],[`tired`,()=>`Силы кончаются: спринт вернётся, если немного пройтись.`,e=>e.stamina<.15],[`phone`,e=>e?`Пришло сообщение: значок телефона сверху.`:`Пришло сообщение: нажмите P.`,e=>e.unread>0],[`finish`,()=>`Главное готово! Жмите «Встретить Новый год», когда будете готовы.`,e=>e.canFinish]];function sb({game:e,ui:t,setPrefs:n}){let[r,i]=C.useState(null),a=!!(t.overlay||t.paused||t.meme);return C.useEffect(()=>{if(r||a)return;let o=ob.find(([n,,r])=>!e.prefs.seen.includes(n)&&r(t));o&&(i(o),n({seen:[...e.prefs.seen,o[0]]}))},[t,r,a]),C.useEffect(()=>{if(!r||a)return;let e=setTimeout(()=>i(null),7e3);return()=>clearTimeout(e)},[r,a]),!r||a?null:Q.jsxs(`button`,{className:`hint`,"data-testid":`hint`,onClick:()=>i(null),children:[`💡 `,r[1](T6()),` `,Q.jsx(`small`,{children:`✕`})]})}function cb(){return!E6()||eb()||tb()?null:Q.jsxs(`div`,{className:`notice ios`,"data-testid":`ios-guide`,children:[Q.jsx(`b`,{children:`iPhone: как убрать панели Safari`}),Q.jsxs(`ol`,{children:[Q.jsxs(`li`,{children:[`Нажмите «Поделиться» `,Q.jsx(`span`,{"aria-hidden":!0,children:`⎋`}),` внизу Safari.`]}),Q.jsx(`li`,{children:`Выберите «На экран „Домой“».`}),Q.jsx(`li`,{children:`Запустите игру ярлыком и поверните телефон боком.`})]})]})}var $=(e,t,n,r,i,a,o=8)=>{e.fillStyle=a,e.beginPath(),e.roundRect(t,n,r,i,o),e.fill()},lb=(e,t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()},ub=(e,t,n,r,i=22,a=`#2b211c`,o=`center`)=>{e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,e.font=`${i}px Neucha, sans-serif`,e.fillText(t,n,r)},db=()=>{let e=0;return t=>{let n=e?Math.min(.1,t-e):0;return e=t,n}},fb=(e,t)=>{$(e,170,392,300,16,`#0004`),$(e,170,392,300*Math.min(1,t),16,`#3f9155`)};function pb(e,t){let n=t===`dishes`?3:1,r=0,i=[],a=0,o=()=>{i=Array.from({length:608},(e,n)=>+!!((e,n)=>t!==`dishes`||Math.hypot(e-320,n-195)<165)(n%32*20+10,Math.floor(n/32)*20+10))};o();let s=i.filter(Boolean).length,c={x:-99,y:-99},l={help:t===`dishes`?`Трите тарелки губкой (3 штуки)`:`Зажмите и водите тряпкой по грязи`,result:null,draw(e){if(t===`shelf`){$(e,0,0,640,420,`#8a5a3b`,0);for(let t=0;t<18;t++)$(e,30+t*33,90+t%3*18,26,190-t%3*18,[`#c2413b`,`#3f6c9e`,`#2f7a4a`,`#e0b04a`][t%4],3);$(e,0,280,640,18,`#5a3825`,0)}else t===`mirror`?($(e,0,0,640,420,`#a9c3cc`,0),Sy(e,`idle`,320,220,280)):($(e,0,0,640,420,`#8fae9f`,0),lb(e,320,195,170,`#f3efe6`),lb(e,320,195,112,`#e4dfd3`),ub(e,`тарелка ${r+1} из 3`,90,30,20));let n=t===`dishes`?`150,110,40`:t===`mirror`?`235,235,225`:`160,155,140`;i.forEach((t,r)=>{t&&lb(e,r%32*20+10+r%5-2,Math.floor(r/32)*20+10,13,`rgba(${n},${.55+r%4*.08})`)}),$(e,c.x-28,c.y-18,56,36,t===`dishes`?`#f2c94c`:`#d98ca0`,10),fb(e,1-i.filter(Boolean).length/s)},move(t,u,d){if(c={x:t,y:u},!d)return;let f=0;i.forEach((e,n)=>{e&&Math.hypot(n%32*20+10-t,Math.floor(n/32)*20+10-u)<34&&(i[n]=0,f++)}),f&&performance.now()-a>120&&(a=performance.now(),e.sound(`scrub`)),i.filter(Boolean).length<s*.06&&(++r>=n?l.result=`ok`:(e.sound(`plate`),o(),s=i.filter(Boolean).length))},down(e,t){this.move(e,t,!0)}};return l}function mb(e){let t=[[`морковь`,`#f08a24`],[`колбаса`,`#e58b8b`],[`огурец`,`#4f8a32`]],n=Math.round(6*e.difficulty),r=0,i=0,a=0,o=[],s={help:`Жмите по доске — каждый удар отрезает кусочек`,result:null,draw(e){if($(e,0,0,640,420,`#6f9486`,0),$(e,70,70,500,290,`#d9a860`,20),o.forEach(t=>{e.save(),e.translate(t.x,t.y),e.rotate(t.a),$(e,-12,-12,24,24,t.color,5),e.restore()}),r<t.length){let o=260*(1-i/n);$(e,120,170,o+16,58,t[r][1],26),ub(e,t[r][0],130,100,30,`#2b211c`,`left`);let s=136+o,c=170-a*70;$(e,s-6,c-80,14,110,`#cfd4da`,3),$(e,s-8,c-130,18,56,`#23242a`,6)}a=Math.max(0,a-.12),fb(e,(r+i/n)/t.length)},down(){s.result||(e.sound(`chop`),a=1,i++,o.push({x:450+Math.random()*90,y:130+Math.random()*200,color:t[r][1],a:Math.random()*3}),i>=n&&(i=0,++r===t.length&&(s.result=`ok`)))}};return s}function hb(e){let t=Math.PI*2*5*e.difficulty,n=[`#f1e3c6`,`#3f9155`,`#f08a24`,`#f2c94c`,`#e58b8b`],r=Array.from({length:130},(e,t)=>{let r=t%5;return{a:(r+t*.618%1*.86)*1.2566,r:16+Math.sqrt(t*.754877%1)*118,color:n[r],size:9+t%4*2,tilt:t*1.7}}),i=0,a=null,o={x:390,y:205},s=o,c=0,l=0,u=0,d=(e,t)=>{let n=Math.hypot(e-320,t-205);return n<=122?{x:e,y:t}:{x:320+(e-320)/n*122,y:205+(t-205)/n*122}},f=e=>{let t=Math.atan2(o.y-205,o.x-320),n=Math.hypot(o.x-320,o.y-205);r.forEach((r,i)=>{let a=Math.max(0,1-Math.hypot(Math.cos(r.a)*r.r-Math.cos(t)*n,Math.sin(r.a)*r.r-Math.sin(t)*n)/75);r.a+=e*(.25+a*(.9+i%7*.12)),r.r=Math.max(14,Math.min(134,r.r+a*Math.abs(e)*((i%2?1:-1)*(12+i%5*4)))),r.tilt+=e*a*3})},p={help:`Зажми и веди ложку по кругу`,result:null,draw(e){o={x:o.x+(s.x-o.x)*.45,y:o.y+(s.y-o.y)*.45};let n=Math.min(1,i/t);$(e,0,0,640,420,`#c4d8c9`,0),lb(e,320,213,174,`#0002`),lb(e,320,205,172,`#3f6c9e`),lb(e,320,205,150,`#fbf3df`),e.strokeStyle=`rgba(255,250,225,${.35+n*.3})`,e.lineWidth=16,e.lineCap=`round`,r.forEach(t=>{e.save(),e.translate(320+Math.cos(t.a)*t.r,205+Math.sin(t.a)*t.r),e.rotate(t.tilt),$(e,-t.size/2,-t.size/2,t.size,t.size,t.color,3),e.restore()}),e.beginPath();for(let t=0;t<90*n;t++){let n=t*.23+u,r=12+t*1.35;t?e.lineTo(320+Math.cos(n)*r,205+Math.sin(n)*r):e.moveTo(320+Math.cos(n)*r,205+Math.sin(n)*r)}e.stroke();let c=Math.atan2(o.y-205,o.x-320)-.5;e.strokeStyle=`#8a5a3b`,e.lineWidth=16,e.beginPath(),e.moveTo(o.x,o.y),e.lineTo(o.x+Math.cos(c)*120,o.y+Math.sin(c)*120-46),e.stroke(),e.fillStyle=`#a9764c`,e.beginPath(),e.ellipse(o.x,o.y,30,22,c,0,7),e.fill(),e.fillStyle=`#c69365`,e.beginPath(),e.ellipse(o.x,o.y,20,13,c,0,7),e.fill(),a===null&&!i?(e.setLineDash([10,10]),e.strokeStyle=`#2b211c88`,e.lineWidth=5,e.beginPath(),e.arc(320,205,80,.3,5.4),e.stroke(),e.setLineDash([]),ub(e,`↻ Зажми и веди ложку по кругу`,320,24,28)):ub(e,n<.34?`Пока это отдельные продукты…`:n<.7?`Уже дружат!`:`Это почти оливье`,320,24,26),fb(e,n)},move(n,r,o){s=d(n,r);let m=Math.atan2(r-205,n-320);if(o&&a!==null&&Math.hypot(n-320,r-205)>28){let o=Math.atan2(Math.sin(m-a),Math.cos(m-a));i+=Math.abs(o),u+=o*.6,f(o),i-c>2.6&&(c=i,e.sound(`stir`)),Math.hypot(n-320,r-205)>122&&i-l>3.3&&(l=i,e.sound(`clink`)),i>=t&&(p.result=`ok`)}a=o?m:null},down(t,n){s=o=d(t,n),a=Math.atan2(n-205,t-320),e.sound(`clink`)},up(){a=null}};return p}function gb(e){let t=0,n=0,r=``,i=.24/e.difficulty,a=()=>(Math.sin(n*(2.2+t*.8)*e.difficulty)+1)/2,o={help:`Жмите, когда стрелка в зелёной зоне (3 раза)`,result:null,draw(e,o){n=o,$(e,0,0,640,420,`#e9e6dd`,0),$(e,150,40,340,220,`#23242a`,18),$(e,175,65,290,170,`rgb(${120+t*40},60,20)`),lb(e,320,175,55,[`#f0c9a0`,`#dda15e`,`#bc6c25`,`#a4521a`][t]),lb(e,265,185,20,`#f1e3c6`),lb(e,375,185,20,`#f1e3c6`),$(e,100,300,440,34,`#c2413b`),$(e,100+440*(.5-i/2),300,440*i,34,`#3f9155`,0),$(e,96+440*a(),286,8,62,`#111`),ub(e,r,320,370,24),fb(e,t/3)},down(){Math.abs(a()-.5)<i/2?(e.sound(`click`),t++,r=[`Пахнет!`,`Почти!`,`Идеально!`][t-1],t===3&&(o.result=`ok`)):(e.sound(`buzz`),t=Math.max(0,t-1),r=`Мимо! Курица обиделась.`)}};return o}function _b(e){let t=Math.round(6+e.difficulty),n=t%3==0?4:3,r=Array.from({length:t},(e,r)=>{let i=r*(t%n===0?n+1:n)%t;return{x:320+Math.cos(i/t*6.28)*220,y:195+Math.sin(i/t*6.28)*150}}),i=null,a=(e,t,n)=>Math.sign((t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x)),o=()=>{let e=0;for(let n=0;n<t-1;n++)for(let i=n+2;i<t-1;i++){let[t,o,s,c]=[r[n],r[n+1],r[i],r[i+1]];a(t,o,s)!==a(t,o,c)&&a(s,c,t)!==a(s,c,o)&&e++}return e},s={help:`Перетаскивайте лампочки, пока провод не перестанет пересекаться`,result:null,draw(e){$(e,0,0,640,420,`#20263a`,0);let t=o();e.strokeStyle=t?`#5f8f5f`:`#8cff9a`,e.lineWidth=7,e.lineJoin=`round`,e.beginPath(),r.forEach((t,n)=>n?e.lineTo(t.x,t.y):e.moveTo(t.x,t.y)),e.stroke(),r.forEach((t,n)=>{lb(e,t.x,t.y,20,[`#ff4d4d`,`#ffd23f`,`#3ddc84`,`#4aa8ff`,`#ff7ad9`][n%5]),lb(e,t.x-6,t.y-6,5,`#fff9`)}),ub(e,`пересечений: ${t}`,320,398,26,`#fff`)},down(e,t){i=r.find(n=>Math.hypot(n.x-e,n.y-t)<36)??null},move(e,t){i&&(i.x=Math.max(24,Math.min(616,e)),i.y=Math.max(24,Math.min(360,t)))},up(){i&&o()===0&&(e.sound(`bells`),s.result=`ok`),i=null}};return s}function vb(e,t,n,r,i,a){let o=null,s=n.map(e=>({x:e.tx,y:e.ty,used:!1})),c={help:t,result:null,draw(e){r(e),e.setLineDash([6,6]),e.strokeStyle=`#fffc`,e.lineWidth=3,s.forEach(t=>{t.used||(e.beginPath(),e.arc(t.x,t.y,26,0,7),e.stroke())}),e.setLineDash([]),n.forEach(t=>t.paint(e,t.x,t.y)),fb(e,n.filter(e=>e.placed).length/n.length)},down(e,t){o=n.find(n=>!n.placed&&Math.hypot(n.x-e,n.y-t)<40)??null},move(e,t){o&&(o.x=e,o.y=t)},up(){if(!o)return;let t=o,r=s.find(e=>!e.used&&Math.hypot(e.x-t.x,e.y-t.y)<40&&(a||e.x===t.tx&&e.y===t.ty));r&&(r.used=!0,t.x=r.x,t.y=r.y,t.placed=!0,e.sound(i)),o=null,n.every(e=>e.placed)&&(c.result=`ok`)}};return c}function yb(e){let t=[[245,90],[215,160],[290,155],[180,240],[260,230],[315,245],[150,320],[285,320],[345,325],[220,315]],n=Math.min(10,Math.round(8*e.difficulty));return vb(e,`Развесьте игрушки по пунктирным кружкам`,t.slice(0,n).map(([e,t],n)=>({x:470+n%3*55,y:90+Math.floor(n/3)*75,tx:e,ty:t,placed:!1,paint:(e,t,r)=>{$(e,t-6,r-28,12,10,`#e0b04a`,2),lb(e,t,r,21,[`#e63946`,`#ffd166`,`#4dabf7`,`#f783ac`,`#c0c0c0`][n%5]),lb(e,t-7,r-7,6,`#fff8`)}})),e=>{$(e,0,0,640,420,`#7a4a55`,0),$(e,232,340,32,40,`#5a3825`),e.fillStyle=`#23603d`;for(let[t,n,r]of[[30,80,170],[100,130,265],[180,170,355]])e.beginPath(),e.moveTo(248,t),e.lineTo(248-n,r),e.lineTo(248+n,r),e.fill();ub(e,`★`,248,32,48,`#ffd23f`)},`plate`,!0)}function bb(e){return vb(e,`Расставьте угощение по местам на скатерти`,[[`🥗`,200,180],[`🍊`,310,130],[`🍗`,330,250],[`🍾`,440,160],[`🥒`,220,280]].map(([e,t,n],r)=>({x:60+r*130,y:45,tx:t,ty:n,placed:!1,paint:(t,n,i)=>{lb(t,n,i,30,`#fff`),ub(t,e,n,i+2,34),ub(t,[`оливье`,`мандарины`,`курица`,`шампанское`,`огурчики`][r],n,i+44,18,`#fff`)}})),e=>{$(e,0,0,640,420,`#8a5a3b`,0),$(e,120,90,400,260,`#a3282f`,16),[[`салат`,200,180],[`фрукты`,310,130],[`горячее`,330,250],[`напиток`,440,160],[`закуска`,220,280]].forEach(([t,n,r])=>ub(e,t,n,r,17,`#fffa`))},`plate`,!1)}function xb(e){let t=0,n=0,r=!1,i=null,a=db(),o=[{x:140,y:180},{x:230,y:260},{x:290,y:170}],s={help:`1. Комочки в пакет  2. Завяжите пакет  3. Насыпьте свежий наполнитель`,result:null,draw(e,i){let c=a(i);$(e,0,0,640,420,`#bcd9dd`,0),$(e,70,100,300,230,`#3f6c9e`,16),$(e,90,120,260,190,t===2?`#a79a7c`:`#cbbd9c`),t===2&&$(e,90,310-190*n,260,190*n,`#e7dcc0`),lb(e,500,260,t>=2?46:70,`#2b2d33`),$(e,478,t>=2?200:180,44,30,`#2b2d33`),o.forEach(t=>{lb(e,t.x,t.y,22,`#5a4330`),lb(e,t.x+14,t.y+6,14,`#6b5140`)}),ub(e,[`Перетащите комочки в пакет →`,`Нажмите на пакет, чтобы завязать`,`Зажмите лоток, чтобы насыпать`][t],320,55,28),t===2&&(r&&(n+=c*.45),fb(e,n),n>=1&&(s.result=`ok`))},down(n,a){t===0?i=o.find(e=>Math.hypot(e.x-n,e.y-a)<36)??null:t===1&&Math.hypot(n-500,a-250)<80?(e.sound(`rustle`),t=2):t===2&&(r=!0,e.sound(`water`))},move(e,t){i&&(i.x=e,i.y=t)},up(){r=!1,i&&Math.hypot(i.x-500,i.y-250)<90&&(o=o.filter(e=>e!==i),e.sound(`rustle`),o.length||(t=1)),i=null}};return s}function Sb(e){let t=0,n=0,r=!1,i=0,a=db(),o={help:`Сосредоточьтесь, оторвите бумагу, смойте`,result:null,draw(o,s){let c=a(s);$(o,0,0,640,420,`#bcd9dd`,0),t===0?(n=r?Math.min(1,n+c*.4):Math.max(0,n-c*.2),Sy(o,r?`panic`:`tired`,320,180,250,performance.now()/1e3),ub(o,`Зажмите и держите. Думайте о важном.`,320,355,26),fb(o,n),n>=1&&(t=1,e.sound(`bells`))):t===1?(lb(o,320,130,80,`#fff`),lb(o,320,130,24,`#c9c4b8`),$(o,370,130,36,60+i*40,`#fff`,2),ub(o,`Потяните бумагу: ${i} из 4`,320,390,26)):($(o,230,120,180,100,`#fff`,20),lb(o,320,170,40,`#4aa8ff`),ub(o,`СМЫТЬ`,320,170,28,`#fff`),ub(o,`Нажмите кнопку`,320,300,26))},down(n,a){t===0?r=!0:t===1?(e.sound(`paper`),++i>=4&&(t=2)):Math.hypot(n-320,a-170)<70&&(o.result=`ok`)},up(){r=!1}};return o}var Cb=[[`Дед варит холодец 14 часов`,`🫕`,`#7a4a55`],[`Кот против ёлки. Раунд 7`,`🐈`,`#2f6b45`],[`Как нарезать оливье за 3 секунды`,`🔪`,`#3a6ea5`],[`Мандарин. Просто мандарин. 2 часа`,`🍊`,`#c8641e`],[`Бабушка разоблачает майонез`,`👵`,`#7a4fa3`],[`ASMR: сосед сверлит`,`🛠️`,`#4a5568`],[`Топ-5 тапков этого года`,`🥿`,`#b0508a`],[`Он открыл шкаф. Шкаф ответил`,`🚪`,`#5a3825`]];function wb(e){let t=Math.floor(Math.random()*Cb.length),n=0,r=0,i=0,a=!1,o=null,s=0;return{help:`Листайте свайпом вверх (или тапом). «Закрыть» — вернуться к делам.`,result:null,draw(o,c){i&&(r+=c-i),i=c,r>9&&!a&&(a=!0,e.emit(`TIKTOK_LONG`));let[l,u,d]=Cb[t];$(o,0,0,640,420,`#111`,0),$(o,200,10+s*300,240,400,d,20),ub(o,u,320+Math.sin(c*3)*40,175+Math.abs(Math.sin(c*5))*-30+s*300,100+Math.sin(c*7)*10,`#fff`);let f=l.split(` `);for(let e=0;e<f.length;e+=3)ub(o,f.slice(e,e+3).join(` `),320,300+e*8+s*300,24,`#fff`);ub(o,`♥ ${(t+1)*13}К`,410,240,18,`#fff`),ub(o,`прошло ${Math.round(r)} с`,90,30,22,`#fff8`),ub(o,`${Math.min(n,3)} / 3`,560,30,22,`#fff`),s*=.82},down(e,t){o=t},up(r,i){o===null||i>o+30||(o=null,t=(t+1)%Cb.length,s=1,e.sound([`boing`,`squeak`,`pop`,`coin`][t%4]),++n===3&&e.emit(`TIKTOK_DONE`))}}}function Tb(e){let t=[`Тётя Зина: с наступающим!!! 🎄🎄🎄`,`Курьер: я у двери (не вашей)`,`Банк: вам одобрен мандарин`,`Чат дома: чей кот орёт?`,`Начальник: маленькая правочка`,`Мама: надень шапку`,`Игра: ваши 5 жизней восстановлены`,`Друг: ты режешь или уже всё?`],n=0,r=120,i=100,a={help:`Смахните все уведомления (жмите по каждому)`,result:null,draw(e){$(e,0,0,640,420,`#1f2a44`,0),ub(e,`осталось: ${t.length-n}`,320,30,26,`#fff`),n<t.length&&($(e,r,i,400,90,`#fff`,14),ub(e,t[n],r+200,i+45,22)),fb(e,n/t.length)},down(o,s){o<r||o>r+400||s<i||s>i+90||(e.sound(`notify`),++n>=t.length&&(a.result=`ok`),r=20+Math.random()*200,i=60+Math.random()*230)}};return a}function Eb(e){let t=[[`olivier`,`🥗`,`Оливье (пробный)`],[`mandarin`,`🍊`,`Мандарин`],[`sausage`,`🌭`,`Колбаса «для стола»`],[`pepper`,`🌶️`,`ОЧЕНЬ острый перец`]],n={help:`Что съесть?`,result:null,draw(e,n){$(e,0,0,640,420,`#e9e6dd`,0),t.forEach(([t,r,i],a)=>{let o=25+a*152;$(e,o,90,138,220,t===`pepper`?`#f6c6bf`:`#fff`,16),ub(e,r,o+69,170+(t===`pepper`?Math.sin(n*20)*3:0),70),i.split(` `).forEach((t,n)=>ub(e,t,o+69,250+n*23,21))}),ub(e,`Холодильник смотрит с осуждением`,320,370,24)},down(r,i){if(i<90||i>310)return;let a=t[Math.floor((r-25)/152)];a&&(e.sound(`crunch`),n.result=a[0])}};return n}var e8=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function t8({game:e,task:t}){let n=d[t],r=C.useRef(null),[i]=C.useState(()=>function(e,t){switch(e){case`wipe`:return pb(t,t.art===`mirror`?`mirror`:`shelf`);case`dishes`:return pb(t,`dishes`);case`chop`:return mb(t);case`stir`:return hb(t);case`cook`:return gb(t);case`garland`:return _b(t);case`tree`:return yb(t);case`serve`:return bb(t);case`litter`:return xb(t);case`toilet`:return Sb(t);case`tiktok`:return wb(t);case`phone`:return Tb(t);default:return Eb(t)}}(n.mechanic,{sound:t=>e.audio.play(t),difficulty:e.config.values.taskDifficulty*(e.config.tasks[t]?.difficulty??1),emit:t=>e.bus.emit(t),art:n.art}));C.useEffect(()=>{let n=0,a=!1,o=0,s=performance.now(),c=r.current.getContext(`2d`),l=r=>{e.clock.paused||(o+=Math.min(.1,(r-s)/1e3)),s=r,i.draw(c,o),i.result&&!a&&(a=!0,setTimeout(()=>e.minigameDone(t,i.result),250)),n=requestAnimationFrame(l)};return n=requestAnimationFrame(l),()=>cancelAnimationFrame(n)},[e,i,t]);let a=e=>{let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*640,(e.clientY-t.top)/t.height*420]},o=t=>!e.clock.paused&&t?.();return Q.jsx(`div`,{className:`modal`,children:Q.jsxs(`div`,{className:`sheet mini`,children:[Q.jsxs(`header`,{children:[Q.jsxs(`h2`,{children:[Q.jsx(v,{id:t}),` `,n.title]}),Q.jsx(`button`,{className:`btn small`,"data-testid":`close-mini`,onClick:()=>e.closeOverlay(),children:`Закрыть ✕`})]}),Q.jsx(`p`,{children:i.help}),Q.jsx(`canvas`,{ref:r,width:640,height:420,"data-testid":`minigame`,onPointerDown:e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}o(()=>i.down?.(...a(e)))},onPointerMove:e=>o(()=>i.move?.(...a(e),e.buttons>0)),onPointerUp:e=>o(()=>i.up?.(...a(e))),onPointerCancel:e=>o(()=>i.up?.(...a(e)))})]})})}var n8=[[`on`,`Включи музыку`],[`off`,`Выключи музыку`],[`next`,`Следующая песня`],[`quieter`,`Сделай потише`],[`louder`,`Сделай погромче`],[`max`,`Громкость на максимум`]],r8=[`Который час?`,`Что мне делать?`,`Где кот?`,`Где мышь?`,`Я красивый?`,`Расскажи шутку`,`Спой песню`,`Какая погода?`];function i8({game:e}){let[t,n]=C.useState(``),[r,i]=C.useState(!1),[a,o]=C.useState(``),s=C.useRef(null);return C.useEffect(()=>()=>s.current?.(),[]),Q.jsx(`div`,{className:`modal`,children:Q.jsxs(`div`,{className:`sheet alisa`,children:[Q.jsxs(`header`,{children:[Q.jsx(`h2`,{children:`Алиса слушает`}),Q.jsx(`button`,{className:`btn small`,onClick:()=>e.closeOverlay(),children:`Закрыть ✕`})]}),e.alice.pending&&Q.jsxs(`div`,{className:`grid2 answer`,children:[Q.jsx(`button`,{className:`btn primary`,onClick:()=>e.ask(`да`),children:`Да`}),Q.jsx(`button`,{className:`btn`,onClick:()=>e.ask(`нет`),children:`Нет`})]}),Q.jsx(`div`,{className:`grid2`,children:n8.map(([t,n])=>Q.jsxs(`button`,{className:`btn`,"data-testid":`cmd-${t}`,onClick:()=>e.command(t),children:[`«`,n,`»`]},t))}),Q.jsx(`div`,{className:`chips`,children:r8.map(t=>Q.jsx(`button`,{className:`btn small`,"data-testid":`question`,onClick:()=>e.ask(t),children:t},t))}),Q.jsxs(`form`,{onSubmit:r=>{r.preventDefault(),e.ask(t),n(``)},children:[Q.jsx(`input`,{value:t,onChange:e=>n(e.target.value),placeholder:`Спросите что-нибудь…`,"aria-label":`Вопрос Алисе`}),Q.jsx(`button`,{className:`btn small`,children:`Сказать`})]}),o6()?r?Q.jsx(`button`,{className:`btn`,onClick:()=>{s.current?.(),o(`Слушаю… спросите или скажите «включи музыку»`),s.current=function(e,t){if(!o6())return t(`Этот браузер не умеет распознавать речь — используйте кнопки.`),()=>{};let n=new(a6());n.lang=`ru-RU`,n.continuous=!0,n.interimResults=!1;let r=!1;n.onresult=t=>{for(let n=t.resultIndex;n<t.results.length;n++)e(t.results[n][0].transcript)},n.onerror=e=>{e.error!==`no-speech`&&e.error!==`aborted`&&(r=!0,t(e.error===`not-allowed`?`Нет доступа к микрофону — используйте кнопки.`:`Распознавание речи недоступно — используйте кнопки.`))},n.onend=()=>{if(!r)try{n.start()}catch{r=!0}};try{n.start()}catch{t(`Не удалось включить микрофон.`)}return()=>{r=!0,n.stop()}}(t=>{o(`Услышано: ${t}`),e.ask(t)},o)},children:`🎤 Говорить`}):Q.jsxs(`label`,{className:`consent`,children:[Q.jsx(`input`,{type:`checkbox`,onChange:e=>i(e.target.checked)}),` Разрешаю микрофон. Браузер может отправлять звук своему сервису распознавания; игра его не записывает.`]}):Q.jsx(`p`,{className:`muted`,children:`Голос в этом браузере не поддерживается — кнопки и текст работают.`}),Q.jsx(`p`,{className:`muted`,children:a})]})})}function a8({game:e,ui:t}){let[n,r]=C.useState({x:0,y:0}),i=C.useRef(null),a=t=>{if(t.pointerId!==i.current)return;let n=t.currentTarget.getBoundingClientRect(),a=(t.clientX-n.left-n.width/2)/(n.width/2.4),o=(t.clientY-n.top-n.height/2)/(n.height/2.4),s=Math.hypot(a,o);s>1&&(a/=s,o/=s),r({x:a,y:o}),e.input.joy={x:a,y:-o}},o=()=>{i.current=null,r({x:0,y:0}),e.input.joy={x:0,y:0}};C.useEffect(()=>o,[]);let s=t=>()=>e.input.touchSprint=t,c=t.effects.includes(`toe`);return Q.jsxs(Q.Fragment,{children:[Q.jsx(`div`,{className:`joystick`,"data-testid":`joystick`,onPointerDown:e=>{i.current=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}a(e)},onPointerMove:a,onPointerUp:o,onPointerCancel:o,onLostPointerCapture:o,children:Q.jsx(`span`,{style:{transform:`translate(${n.x*40}px, ${n.y*40}px)`}})}),Q.jsxs(`div`,{className:`touch-buttons`,children:[Q.jsx(`button`,{className:`round sprint ${c?`locked`:``}`,onPointerDown:s(!0),onPointerUp:s(!1),onPointerLeave:s(!1),onPointerCancel:s(!1),children:c?`Ай!`:`Спринт`}),Q.jsx(`button`,{className:`round ${t.gait===`run`?`on`:``}`,onClick:()=>e.toggleRun(),children:t.gait===`walk`?`Шагом`:`Бегом`}),t.night&&Q.jsx(`button`,{className:`round`,onClick:()=>e.toggleFlashlight(),children:`🔦`})]})]})}var o8={rocket:`🚀 РАКЕТНАЯ ТЯГА`,toe:`🦶 Хромаем`,stun:`💫 Ой`,sleep:`💤 Спим`,distracted:`❓ Задумался`,deaf:`🔇 ОГЛОХ`,winded:`😮‍💨 Отходим`};function s8({game:e,setPrefs:t}){let n=C.useSyncExternalStore(e.subscribe,e.snapshot),r=T6(),[i,a]=C.useState(!r);if(!n.running)return null;if(n.cutscene)return Q.jsx(c6,{game:e,ui:n});if(n.overlay?.type===`photo`)return Q.jsx(w6,{game:e});let o=n.timeLeft<=60,s=n.tasks.filter(e=>e.kind===`main`),c=n.tasks.filter(e=>e.kind!==`main`&&!e.done);return Q.jsxs(`div`,{className:`hud`,children:[n.effects.includes(`rocket`)&&Q.jsx(`div`,{className:`speedlines`}),n.effects.includes(`toe`)&&Q.jsx(`div`,{className:`ouch`}),n.effects.includes(`sleep`)&&Q.jsx(`div`,{className:`blackout`,children:`Zzz…`}),Q.jsxs(`div`,{className:`timer ${o?`urgent`:``}`,"data-testid":`timer`,children:[Q.jsx(`small`,{children:n.clockText}),e8(n.timeLeft)]}),Q.jsxs(`div`,{className:`corner`,children:[Q.jsxs(`button`,{className:`btn small`,"data-testid":`phone-button`,onClick:()=>e.openPhone(),"aria-label":`Телефон`,children:[`📱`,n.unread>0&&Q.jsx(`em`,{children:n.unread})]}),Q.jsx(`button`,{className:`btn small`,"data-testid":`photo-button`,onClick:()=>e.openPhoto(),"aria-label":`Фото`,children:`📸`}),Q.jsx(`button`,{className:`btn small pause`,onClick:()=>e.pause(!0),"aria-label":`Пауза`,children:`❚❚`})]}),Q.jsxs(`aside`,{className:`note ${i?``:`closed`}`,children:[Q.jsxs(`button`,{className:`note-title`,onClick:()=>a(!i),children:[`Дела `,s.filter(e=>e.done).length,`/`,s.length,` `,i?`▾`:`▸`]}),i&&Q.jsx(`ul`,{children:[...s,...c].map(e=>Q.jsxs(`li`,{className:`${e.done?`done`:``} ${e.kind}`,title:e.hint,children:[Q.jsx(v,{id:e.id}),` `,e.title,e.count>1&&!e.done?` ${e.progress}/${e.count}`:``]},e.id))})]}),n.canFinish&&Q.jsxs(`button`,{className:`btn big finish`,"data-testid":`finish`,onClick:()=>e.celebrate(),children:[`🥂 Встретить Новый год `,!r&&Q.jsx(`kbd`,{children:`Enter`})]}),Q.jsx(`div`,{className:`crosshair ${n.target?.acts.length?`hot`:``}`}),n.target&&n.target.acts.length>0&&Q.jsxs(`div`,{className:`target`,"data-testid":`target`,children:[Q.jsx(`b`,{children:n.target.name}),n.target.acts.map((t,n)=>Q.jsxs(`button`,{className:`btn act`,onClick:()=>e.interact(n),children:[!r&&Q.jsx(`kbd`,{children:`EQF`[n]}),` `,t.label]},t.id))]}),Q.jsxs(`div`,{className:`status`,children:[Q.jsxs(`div`,{className:`meter`,title:`Выносливость`,children:[Q.jsx(`label`,{children:`силы`}),Q.jsx(`i`,{style:{width:`${n.stamina*100}%`}})]}),Q.jsxs(`div`,{className:`meter noise ${n.noise>.45?`hot`:``}`,title:`Шум`,children:[Q.jsx(`label`,{children:`шум`}),Q.jsx(`i`,{style:{width:`${n.noise*100}%`}})]}),Q.jsxs(`small`,{children:[n.room,` · `,{walk:`шагом`,run:`бегом`,sprint:`СПРИНТ`}[n.gait],!r&&` · R бег · T Алиса · P телефон · C фото · Esc пауза`,n.night&&!r&&` · L фонарик`]}),n.carrying&&Q.jsx(`small`,{className:`carry`,children:n.carrying})]}),n.neighbor!==null&&Q.jsxs(`div`,{className:`warning`,children:[`СОСЕДКА У ДВЕРИ ЧЕРЕЗ `,Math.ceil(n.neighbor),` — ЗАМРИТЕ!`]}),n.strokes&&Q.jsxs(`div`,{className:`strokes`,children:[Q.jsxs(`b`,{children:[`🐈 Погладить: `,n.strokes.n,`/`,n.strokes.need]}),Q.jsx(`span`,{children:n.strokes.n?`${Math.ceil(n.strokes.left)} с`:`подойдите к коту`}),Q.jsx(`i`,{style:{width:`${n.strokes.n/n.strokes.need*100}%`}})]}),Q.jsx(`div`,{className:`effects`,children:n.effects.map(e=>o8[e]&&Q.jsx(`span`,{children:o8[e]},e))}),Q.jsxs(`div`,{className:`toasts`,children:[n.toasts.map(e=>Q.jsx(`div`,{children:e.text},e.id)),n.subtitle&&Q.jsx(`div`,{className:`subtitle`,"data-testid":`subtitle`,children:n.subtitle})]}),n.cam&&Q.jsx(`div`,{className:`pip`,"data-testid":`pip`,style:{left:n.cam.x,top:n.cam.y,width:n.cam.w,height:n.cam.h},children:Q.jsx(`span`,{children:`● Матвей`})}),n.face&&Q.jsx(`div`,{className:`reaction`,children:Q.jsx(s6,{expr:n.face.expr,size:r?80:130})},n.face.id),n.syncMeme&&Q.jsx(m6,{meme:n.syncMeme}),Q.jsx(sb,{game:e,ui:n,setPrefs:t}),r&&!n.overlay&&!n.paused&&Q.jsx(a8,{game:e,ui:n}),n.overlay?.type===`minigame`&&Q.jsx(t8,{game:e,task:n.overlay.task},n.overlay.key),n.overlay?.type===`alisa`&&Q.jsx(i8,{game:e}),n.overlay?.type===`phone`&&Q.jsx(y6,{game:e}),n.overlay?.type===`computer`&&Q.jsx(S6,{game:e}),n.meme&&Q.jsx(p6,{meme:n.meme})]})}var c8=({title:e,back:t,children:n})=>Q.jsx(`div`,{className:`page`,children:Q.jsxs(`div`,{className:`sheet`,children:[Q.jsxs(`header`,{children:[Q.jsx(`h2`,{children:e}),t&&Q.jsx(`button`,{className:`btn small`,onClick:t,children:`← Назад`})]}),n]})}),l8=({label:e,value:t,min:n,max:r,step:i,onChange:a,show:o})=>Q.jsxs(`label`,{className:`slider`,children:[Q.jsx(`span`,{children:e}),Q.jsx(`input`,{type:`range`,min:n,max:r,step:i,value:t,onChange:e=>a(+e.target.value)}),Q.jsx(`em`,{children:o??`${Math.round(t*100)}%`})]});function u8({go:e,game:t}){let n=g.current(),r=(r=`classic`)=>{t.audio.unlock(),e(n?`game`:`profiles`,r)};return Q.jsxs(`div`,{className:`menu`,children:[Q.jsxs(`div`,{className:`calendar`,children:[Q.jsx(`div`,{className:`rings`}),Q.jsx(`small`,{children:`декабрь`}),Q.jsx(`b`,{children:`31`}),Q.jsx(`small`,{children:`Матвей`})]}),Q.jsxs(`nav`,{children:[Q.jsxs(`h1`,{children:[`Матвей:`,Q.jsx(`br`,{}),`31 ДЕКАБРЯ`]}),Q.jsx(`button`,{className:`btn big primary`,"data-testid":`play`,onClick:()=>r(),children:`Начать игру`}),w.slice(1).map(e=>Q.jsx(`button`,{className:`btn`,"data-testid":`mode-${e.id}`,onClick:()=>r(e.id),children:e.title.split(`:`)[0]},e.id)),Q.jsxs(`button`,{className:`btn`,onClick:()=>e(`profiles`),children:[`Игрок: `,n?.nickname??`не выбран`]}),Q.jsx(`button`,{className:`btn`,onClick:()=>e(`settings`),children:`Настройки`}),Q.jsx(`button`,{className:`btn`,onClick:()=>{t.audio.unlock(),e(`music`)},children:`Музыка`}),Q.jsx(`button`,{className:`btn`,onClick:()=>e(`board`),children:`Таблица лидеров`}),Q.jsx(`button`,{className:`btn`,"data-testid":`howto-button`,onClick:()=>e(`howto`),children:`Как тут жить`}),Q.jsx(`button`,{className:`btn`,onClick:()=>e(`about`),children:`О проекте`}),tb()&&Q.jsx(`button`,{className:`btn`,"data-testid":`fullscreen`,onClick:ib,children:`⛶ Во весь экран`})]})]})}function d8({go:e,prefs:t,setPrefs:n,game:r}){let[i,a]=C.useState(0),[o,s]=C.useState([]),[c,l]=C.useState(``),u=[`Звук`,`Изображение`,`Управление`,`Графика`];C.useEffect(()=>{if(i!==2)return;let e=e=>s(t=>[...new Set([...t,e.code])]),t=()=>s(e=>[...new Set([...e,`Mouse`])]);return window.addEventListener(`keydown`,e),window.addEventListener(`mousedown`,t),()=>{window.removeEventListener(`keydown`,e),window.removeEventListener(`mousedown`,t)}},[i]);let d=e=>{r.audio.unlock(),r.applyVolumes(),setTimeout(e,60)},f=()=>{n({setupDone:!0}),e(`menu`)};return Q.jsxs(c8,{title:`Перед стартом: ${u[i]} (${i+1}/4)`,children:[i===0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`p`,{children:`Нажмите кнопки и проверьте, что всё слышно.`}),Q.jsxs(`div`,{className:`grid2`,children:[Q.jsx(`button`,{className:`btn`,"data-testid":`test-sfx`,onClick:()=>d(()=>r.audio.play(`meow`)),children:`🐈 Эффект`}),Q.jsx(`button`,{className:`btn`,"data-testid":`test-voice`,onClick:()=>d(()=>void r.voice.say(`a_hello`,{force:!0})),children:`🗣 Алиса`}),Q.jsx(`button`,{className:`btn`,onClick:()=>d(()=>void r.voice.say(`m_greet`,{force:!0})),children:`🧑 Матвей`}),Q.jsx(`button`,{className:`btn`,onClick:()=>d(()=>{r.audio.select(`track_02`),r.audio.playMusic()}),children:`🎵 Музыка`}),Q.jsx(`button`,{className:`btn`,onClick:()=>r.audio.pauseMusic(),children:`Тихо`})]}),Q.jsx(l8,{label:`Эффекты`,min:0,max:1,step:.05,value:t.sfx,onChange:e=>n({sfx:e})}),Q.jsx(l8,{label:`Музыка`,min:0,max:1.6,step:.05,value:t.music,onChange:e=>n({music:e})}),Q.jsx(l8,{label:`Голос`,min:0,max:1,step:.05,value:t.voice,onChange:e=>n({voice:e})})]}),i===1&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`p`,{children:`Четыре жёлтых уголка должны быть видны целиком, а текст — читаться. Если нет, отодвиньте края.`}),Q.jsxs(`div`,{className:`safe-frame`,children:[Q.jsx(`i`,{}),Q.jsx(`i`,{}),Q.jsx(`i`,{}),Q.jsx(`i`,{})]}),tb()&&Q.jsx(`button`,{className:`btn`,onClick:ib,children:`⛶ Во весь экран`}),Q.jsx(cb,{}),Q.jsx(l8,{label:`Отступ по бокам`,min:0,max:80,step:2,value:t.safeX,onChange:e=>n({safeX:e}),show:`${t.safeX}px`}),Q.jsx(l8,{label:`Отступ сверху/снизу`,min:0,max:50,step:2,value:t.safeY,onChange:e=>n({safeY:e}),show:`${t.safeY}px`}),Q.jsx(l8,{label:`Размер интерфейса`,min:.7,max:1.4,step:.05,value:t.uiScale,onChange:e=>n({uiScale:e})})]}),i===2&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(`p`,{children:[Q.jsx(`b`,{children:`Компьютер:`}),` нажмите W, A, S, D, Shift, E и кнопку мыши — клавиши загорятся.`]}),Q.jsx(`div`,{className:`keys`,children:[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ShiftLeft`,`KeyE`,`Mouse`].map(e=>Q.jsx(`kbd`,{className:o.includes(e)?`on`:``,children:e.replace(`Key`,``).replace(`ShiftLeft`,`Shift`).replace(`Mouse`,`Мышь`)},e))}),Q.jsxs(`p`,{children:[Q.jsx(`b`,{children:`Телефон:`}),` поводите пальцем по площадке. В игре слева — джойстик, справа — свайп камеры и кнопки. Держите телефон горизонтально.`]}),Q.jsx(`div`,{className:`pad`,onPointerDown:()=>l(`касание есть`),onPointerMove:e=>e.buttons&&l(`свайп работает ✔`),children:c||`поводите здесь`}),Q.jsx(l8,{label:`Чувствительность камеры`,min:.3,max:2.5,step:.1,value:t.sensitivity,onChange:e=>n({sensitivity:e})})]}),i===3&&Q.jsx(f8,{prefs:t,setPrefs:n}),Q.jsxs(`footer`,{children:[i>0&&Q.jsx(`button`,{className:`btn`,onClick:()=>a(i-1),children:`← Назад`}),Q.jsx(`button`,{className:`btn`,onClick:f,children:`Пропустить`}),i<3?Q.jsx(`button`,{className:`btn primary`,"data-testid":`setup-next`,onClick:()=>{r.audio.pauseMusic(),a(i+1)},children:`Дальше →`}):Q.jsx(`button`,{className:`btn primary`,"data-testid":`setup-done`,onClick:f,children:`Готово, в меню`})]})]})}function f8({prefs:e,setPrefs:t}){return Q.jsxs(Q.Fragment,{children:[Q.jsxs(`p`,{children:[`Графика. «Авто» подбирает качество под устройство (сейчас: `,A[j()].toLowerCase(),`) и снижает его, если падают кадры.`]}),Q.jsx(`div`,{className:`grid4`,children:Object.keys(A).map(n=>Q.jsx(`button`,{"data-testid":`quality-${n}`,className:`btn ${e.quality===n?`primary`:``}`,onClick:()=>t({quality:n}),children:A[n]},n))})]})}var p8=[[`music`,`Музыка`,1.6],[`matvey`,`Голос Матвея`,1],[`voice`,`Алиса и соседка`,1],[`animals`,`Кот и мышь`,1],[`sfx`,`Предметы и шаги`,1],[`ambience`,`Атмосфера`,1],[`memes`,`Мемы`,1],[`cutscene`,`Кат-сцены`,1]],m8=[[`matveyOn`,`Матвей разговаривает`],[`subtitles`,`Субтитры`],[`pip`,`Камера Матвея в углу`],[`effects`,`Эффекты камеры: тряска, замедление, наезды`]];function h8({prefs:e,setPrefs:t}){return Q.jsxs(Q.Fragment,{children:[Q.jsx(`h3`,{children:`Звук`}),p8.map(([n,r,i])=>Q.jsx(l8,{label:r,min:0,max:i,step:.05,value:e[n],onChange:e=>t({[n]:e})},n)),Q.jsx(`h3`,{children:`Картинка и управление`}),m8.map(([n,r])=>Q.jsxs(`label`,{className:`toggle`,children:[Q.jsx(`input`,{type:`checkbox`,"data-testid":`toggle-${n}`,checked:e[n],onChange:e=>t({[n]:e.target.checked})}),` `,r]},n)),Q.jsx(l8,{label:`Чувствительность`,min:.3,max:2.5,step:.1,value:e.sensitivity,onChange:e=>t({sensitivity:e})}),Q.jsx(l8,{label:`Размер интерфейса`,min:.7,max:1.4,step:.05,value:e.uiScale,onChange:e=>t({uiScale:e})}),Q.jsx(f8,{prefs:e,setPrefs:t})]})}function g8({go:e,prefs:t,setPrefs:n}){return Q.jsxs(c8,{title:`Настройки`,back:()=>e(`menu`),children:[Q.jsx(h8,{prefs:t,setPrefs:n}),Q.jsx(cb,{}),Q.jsxs(`footer`,{children:[Q.jsx(`button`,{className:`btn`,onClick:()=>n({seen:[]}),children:`Показать подсказки заново`}),Q.jsx(`button`,{className:`btn`,onClick:()=>e(`setup`),children:`Проверить звук, экран и управление`}),tb()&&Q.jsx(`button`,{className:`btn`,onClick:ib,children:`⛶ Во весь экран`})]})]})}function _8({go:e}){return Q.jsx(c8,{title:`Как тут жить`,back:()=>e(`menu`),children:Q.jsx(ab,{})})}function v8({go:e,game:t,prefs:n,setPrefs:r}){let[,i]=C.useState(0),a=t.audio;C.useEffect(()=>(a.onMusicChange=()=>i(e=>e+1),()=>{a.onMusicChange=()=>{}}),[a]);let o=async(e,t)=>{t&&(await p0.put(e,t),a.select(e),await a.playMusic())};return Q.jsxs(c8,{title:`Музыка`,back:()=>e(`menu`),children:[Q.jsx(`ul`,{className:`tracks`,children:a.registry.music.map(e=>Q.jsxs(`li`,{className:a.track?.id===e.id?`current`:``,children:[Q.jsxs(`button`,{className:`btn`,onClick:()=>{a.select(e.id),a.playMusic()},children:[a.playing&&a.track?.id===e.id?`♫`:`▶`,` `,e.id,` «`,e.title,`»`]}),Q.jsxs(`label`,{className:`btn small`,children:[`Свой файл`,Q.jsx(`input`,{type:`file`,accept:`audio/*`,hidden:!0,onChange:t=>void o(e.id,t.target.files?.[0])})]})]},e.id))}),a.trackStatus&&Q.jsx(`p`,{className:`notice`,children:a.trackStatus}),Q.jsxs(`div`,{className:`grid2`,children:[Q.jsx(`button`,{className:`btn`,onClick:()=>a.next(-1),children:`⏮ Назад`}),Q.jsx(`button`,{className:`btn`,onClick:()=>a.playing?a.pauseMusic():void a.playMusic(),children:a.playing?`⏸ Стоп`:`▶ Играть`}),Q.jsx(`button`,{className:`btn`,onClick:()=>a.next(1),children:`Дальше ⏭`}),Q.jsx(`button`,{className:`btn`,onClick:()=>r({music:+!n.music}),children:n.music?`🔇 Выключить звук музыки`:`🔊 Включить звук музыки`})]}),Q.jsx(l8,{label:`Громкость`,min:0,max:1.6,step:.05,value:n.music,onChange:e=>r({music:e})}),Q.jsx(`p`,{className:`muted`,children:`Выбранный файл остаётся только на этом устройстве.`})]})}var y8={newyear:`🥂 Встретил Новый год`,quiet:`🤫 Тише мыши`,catfriend:`😻 Друг кота`,eggs:`🥚 Искатель пасхалок`,neighbor:`🥖 Знакомство со скалкой`,deaf:`🔇 Алиса, громче!`,fast:`⚡ Успел с запасом`};function b8({go:e}){let[t,n]=C.useState(``),[,r]=C.useState(0),i=g.all(),a=g.current(),o=async e=>{t.trim()&&(await g.rename(e,t.trim().slice(0,20)),n(``),r(e=>e+1))};return Q.jsxs(c8,{title:`Кто сегодня Матвей?`,back:()=>e(`menu`),children:[Q.jsxs(`form`,{onSubmit:n=>{n.preventDefault(),t.trim()&&g.create(t.trim().slice(0,20)).then(()=>e(`menu`))},children:[Q.jsx(`input`,{"data-testid":`nickname`,value:t,maxLength:20,onChange:e=>n(e.target.value),placeholder:`Никнейм`,"aria-label":`Никнейм`}),Q.jsx(`button`,{className:`btn small primary`,"data-testid":`create-profile`,children:`Создать`}),a&&Q.jsx(`button`,{type:`button`,className:`btn small`,onClick:()=>void o(a),children:`Переименовать текущего`})]}),Q.jsx(`ul`,{className:`profiles`,children:i.map(e=>Q.jsxs(`li`,{children:[Q.jsx(`button`,{className:`btn ${e.id===a?.id?`primary`:``}`,onClick:()=>{g.select(e.id),r(e=>e+1)},children:e.nickname}),Q.jsxs(`span`,{children:[`попыток `,e.attempts,` · лучший `,e.best,` · с `,new Date(e.createdAt).toLocaleDateString(`ru`),e.secret?``:` · только на этом устройстве`]}),Q.jsx(`small`,{children:e.achievements.map(e=>y8[e]).join(` · `)})]},e.id))})]})}function x8({go:e}){let[t,n]=C.useState(`score`),[r,i]=C.useState(null);return C.useEffect(()=>void a(t).then(i),[t]),Q.jsxs(c8,{title:`Таблица лидеров`,back:()=>e(`menu`),children:[r&&!r.online&&Q.jsx(`p`,{className:`notice`,children:`Сервер недоступен: показаны результаты только этого устройства.`}),Q.jsxs(`table`,{children:[Q.jsx(`thead`,{children:Q.jsxs(`tr`,{children:[Q.jsx(`th`,{children:`Место`}),Q.jsx(`th`,{children:`Имя`}),[[`score`,`Очки`],[`done`,`Задания`],[`time`,`Время`],[`date`,`Дата`]].map(([e,r])=>Q.jsx(`th`,{children:Q.jsx(`button`,{className:`sort ${t===e?`on`:``}`,onClick:()=>n(e),children:r})},e))]})}),Q.jsx(`tbody`,{children:r?.rows.map((e,t)=>Q.jsxs(`tr`,{children:[Q.jsx(`td`,{children:t+1}),Q.jsx(`td`,{children:e.name}),Q.jsx(`td`,{children:e.score}),Q.jsx(`td`,{children:e.done}),Q.jsx(`td`,{children:e8(e.time)}),Q.jsx(`td`,{children:new Date(e.date).toLocaleDateString(`ru`)})]},t))})]}),r?.rows.length===0&&Q.jsx(`p`,{children:`Пока пусто. Кто-то должен первым не успеть.`})]})}function S8({go:e}){return Q.jsxs(c8,{title:`О проекте`,back:()=>e(`menu`),children:[Q.jsx(`p`,{children:`Обычная квартира, 31 декабря. Нужно успеть всё за 10 минут. Квартира против.`}),Q.jsxs(`p`,{children:[Q.jsx(`b`,{children:`Как играть:`}),` ходите, наводите прицел на предметы, жмите E (или кнопку). Обязательные дела — в списке слева. Не топайте: внизу соседка. Кота гладьте, когда орёт.`]}),Q.jsx(`p`,{className:`muted`,children:`Голоса — открытая офлайн-озвучка Piper (ru_RU). Звуки и музыка — настоящие записи (список авторов в SOUND_CREDITS.md). Картинки и модели нарисованы кодом.`})]})}function C8({result:e,saved:t,again:n,menu:r,game:i}){let a={win:`С Новым годом!`,timeout:`Куранты пробили…`,neighbor:`Пришла соседка`,deaf:`Вы оглохли`,quit:`Раунд прерван`},o=e.bonus.egg??0,s=[e.bonus.quiet&&`🤫 Ни одного стука по батарее`,e.bonus.catCalmed&&`😻 Кот успокоен ×${e.bonus.catCalmed}`,o&&`🥚 Пасхалки: ${o}`].filter(Boolean);return Q.jsxs(c8,{title:a[e.outcome],children:[Q.jsxs(`div`,{className:`result`,children:[Q.jsx(s6,{expr:e.outcome===`win`?`joy`:e.outcome===`timeout`?`tired`:`hurt`,size:150}),Q.jsxs(`div`,{children:[Q.jsx(`b`,{className:`score`,"data-testid":`score`,children:e.score}),Q.jsx(`span`,{children:`очков`})]}),Q.jsx(`p`,{children:e.outcome===`neighbor`?`Скалка — весомый аргумент. Новый год встречаем на цыпочках.`:e.outcome===`deaf`?`С НОВЫМ ГОДОМ! ГОВОРЮ, С НОВЫМ!.. А, не слышно.`:e.outcome===`quit`?`Матвей ушёл из Нового года по-английски.`:e.stats.thrown?`Квартира почти готова. Двор — не очень.`:e.stats.falls>=3?`Вы провели праздник преимущественно на полу.`:e.stats.fridge>=6?`Холодильник открывали чаще, чем убирали.`:e.outcome===`win`?e.gameTime<420?`Успели с запасом. Подозрительно. Вы точно Матвей?`:`Куранты бьют, оливье стоит, кот цел. Чудо.`:e.done===0?`Отличный отдых. Квартира осталась в первозданном виде.`:e.done>e.total/2?`Чуть-чуть не хватило. Гости пока топчутся в подъезде.`:`Новый год наступил раньше, чем закончился старый бардак.`})]}),Q.jsxs(`p`,{children:[`Заданий выполнено: `,e.done,` из `,e.total,` · время `,e8(e.gameTime)]}),Q.jsx(`ul`,{className:`done-list`,children:e.tasks.map(e=>Q.jsx(`li`,{children:i.tasks.get(e.id)?.def.title},e.id))}),Q.jsx(`p`,{children:s.join(` · `)}),Q.jsxs(`p`,{className:`muted`,children:[`Ударов о мебель: `,e.stats.bumps??0,` · падений: `,e.stats.falls??0,` · стуков снизу: `,e.stats.knocks??0,` · открытий холодильника: `,e.stats.fridge??0,` · порядок: `,e.stats.cleanliness,`% · настроение: `,e.stats.mood,`%`]}),Q.jsx(`p`,{className:`notice`,children:t}),Q.jsx(`h3`,{children:`Альбом этого вечера`}),Q.jsx(h6,{shots:i.album.moments,empty:`Вечер прошёл без фотографий. Подозрительно спокойно.`}),Q.jsxs(`footer`,{children:[Q.jsx(`button`,{className:`btn big primary`,"data-testid":`again`,onClick:n,children:`Ещё раз`}),Q.jsx(`button`,{className:`btn`,onClick:r,children:`В меню`})]})]})}var w8={main:`Пауза`,howto:`Как тут жить`,album:`Альбом вечера`,settings:`Настройки`};function T8({game:e,prefs:t,setPrefs:n,restart:r}){let[i,a]=C.useState(`main`);return Q.jsx(`div`,{className:`modal`,children:Q.jsxs(`div`,{className:`sheet`,"data-testid":`pause`,children:[Q.jsxs(`header`,{children:[Q.jsx(`h2`,{children:w8[i]}),i!==`main`&&Q.jsx(`button`,{className:`btn small`,onClick:()=>a(`main`),children:`← Назад`})]}),i===`main`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`p`,{children:`Таймер стоит. Кот тоже (делает вид).`}),Q.jsxs(`div`,{className:`grid2`,children:[Q.jsx(`button`,{className:`btn primary`,"data-testid":`resume`,onClick:()=>e.pause(!1),children:`Продолжить`}),Q.jsx(`button`,{className:`btn`,"data-testid":`pause-howto`,onClick:()=>a(`howto`),children:`Как тут жить`}),Q.jsxs(`button`,{className:`btn`,"data-testid":`pause-album`,onClick:()=>a(`album`),children:[`Альбом (`,e.album.moments.length,`)`]}),Q.jsx(`button`,{className:`btn`,"data-testid":`pause-settings`,onClick:()=>a(`settings`),children:`Настройки`}),tb()&&Q.jsx(`button`,{className:`btn`,onClick:ib,children:`⛶ Во весь экран`}),Q.jsx(`button`,{className:`btn`,onClick:()=>n({music:+!t.music}),children:t.music?`Выключить музыку`:`Включить музыку`}),Q.jsx(`button`,{className:`btn`,onClick:r,children:`Начать заново`}),Q.jsx(`button`,{className:`btn`,onClick:()=>e.quit(),children:`Сдаться`})]}),Q.jsx(cb,{})]}),i===`howto`&&Q.jsx(ab,{}),i===`album`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(h6,{shots:e.album.moments,empty:`Пока нечего вспомнить. Ударьтесь обо что-нибудь.`}),Q.jsx(g6,{})]}),i===`settings`&&Q.jsx(h8,{prefs:t,setPrefs:n})]})})}var E8=new URLSearchParams(location.search).has(`preview`);function ex({game:e}){let[t,n]=C.useState(e.prefs),[r,i]=C.useState(e.prefs.setupDone||E8?`menu`:`setup`),[a,o]=C.useState(``),s=C.useSyncExternalStore(e.subscribe,e.snapshot);C.useEffect(()=>{let e=document.documentElement.style;e.setProperty(`--ui`,String(t.uiScale)),e.setProperty(`--safe-x`,`${t.safeX}px`),e.setProperty(`--safe-y`,`${t.safeY}px`)},[t]);let c=t=>{let r={...e.prefs,...t};O(r),e.applyPrefs(r),n(r)},l=t=>{let n=g.current();if(!n)return i(`profiles`);o(`Сохраняем результат…`),e.start(t??e.mode),i(`game`),T(e.mode).ranked&&_(n),T6()&&rb()},u=(e,t)=>e===`game`?l(t):i(e);C.useEffect(()=>{let t=()=>e.audio.gesture(),n=[`pointerup`,`touchend`,`click`,`keydown`];return n.forEach(e=>window.addEventListener(e,t,!0)),()=>n.forEach(e=>window.removeEventListener(e,t,!0))},[e]);let d=C.useRef(!0);C.useEffect(()=>{r===`game`&&(d.current=!0),r===`menu`&&!E8&&d.current&&(d.current=!1,e.applyVolumes(),e.audio.playMenu(e.config.values.defaultTrack).then(()=>e.applyVolumes()))},[r,e]),C.useEffect(()=>{let e=s.result,t=g.current();if(!e||!t)return;if(!T(e.mode).ranked)return o(`Тренировка: результат в таблицу не идёт.`);let n={name:t.nickname,score:e.score,done:e.done,time:e.gameTime,date:new Date().toISOString(),outcome:e.outcome},r={outcome:e.outcome,gameTime:e.gameTime,tasks:e.tasks,bonus:e.bonus};f(t,r,n).then(e=>o(e.verified?`Сервер проверил результат: ${e.score} очков, место ${e.rank}.`:`Не в общей таблице: ${e.reason}.`))},[s.result]),C.useEffect(()=>{if(!E8)return;let t=t=>{if(t.origin!==location.origin||t.data?.type!==`m31-rehearse`)return;let{action:n,id:r}=t.data;e.ui.running||(e.start(`classic`),i(`game`)),setTimeout(()=>{if(n===`meme`){let t=e.memes.events.find(e=>e.id===r);t&&e.memes.fire(t,!0)}else if(n===`scene`){let t=u3[r];t&&e.director.play(t,!0)}else(n===`cat`||n===`player`)&&e.perform(n,r)},300)};return window.addEventListener(`message`,t),window.parent.postMessage({type:`m31-ready`},location.origin),()=>window.removeEventListener(`message`,t)},[e]);let p={go:u,prefs:t,setPrefs:c,game:e},m={menu:u8,setup:d8,profiles:b8,settings:g8,music:v8,board:x8,about:S8,howto:_8,game:null}[r];return Q.jsxs(`div`,{className:`ui`,children:[r!==`game`&&m&&Q.jsx(m,{...p}),r===`game`&&Q.jsx(s8,{game:e,setPrefs:c}),r===`game`&&s.paused&&Q.jsx(T8,{game:e,prefs:t,setPrefs:c,restart:()=>l()}),r===`game`&&s.result&&!s.running&&Q.jsx(C8,{result:s.result,saved:a,game:e,again:()=>l(),menu:()=>i(`menu`)}),Q.jsx(`div`,{className:`rotate`,children:`Поверните телефон горизонтально ↻`})]})}r.createRoot(document.getElementById(`root`)).render(Q.jsx(function(){let e=C.useRef(null),[t,n]=C.useState(null),[r,i]=C.useState(``);return C.useEffect(()=>{let t,r=()=>{},a=!1,o=e=>{e.origin===location.origin&&e.data?.type===`m31-preview`&&t?.setConfig(l(e.data.config).config)};try{t=new i6(e.current,D())}catch(e){console.error(e),i(`Не удалось запустить 3D. Нужен браузер с поддержкой WebGL.`);return}return t.audio.loadRegistry().then(()=>{a||(E8?window.addEventListener(`message`,o):r=s(e=>t.setConfig(l(e).config)),n(t))}),()=>{a=!0,r(),window.removeEventListener(`message`,o),t.dispose()}},[]),Q.jsxs(Q.Fragment,{children:[Q.jsx(`canvas`,{ref:e,className:`world`}),r&&Q.jsx(`div`,{className:`loading`,children:r}),!t&&!r&&Q.jsx(`div`,{className:`loading`,children:`Матвей ищет носки…`}),t&&Q.jsx(ex,{game:t})]})},{})),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{});