(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,L=35840,R=35841,ee=35842,te=35843,ne=36196,z=37492,re=37496,B=37488,ie=37489,ae=37490,oe=37491,se=37808,ce=37809,le=37810,ue=37811,de=37812,fe=37813,pe=37814,me=37815,he=37816,ge=37817,_e=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,et=36286,tt=2300,V=2301,nt=2302,rt=2303,it=2400,H=2401,at=2402,U=2500,ot=3200,st=3201,ct=`srgb`,lt=`srgb-linear`,ut=`linear`,dt=`srgb`,ft=7680,pt=35044,mt=35048,ht=2e3;function gt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _t(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yt(){let e=vt(`canvas`);return e.style.display=`block`,e}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,W(...e))}function wt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function on(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:on,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new q,gn=new mn,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new J,vn=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:lt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ut:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[lt]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=vt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new q,rr=class e extends Et{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=an(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=on(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this.w=on(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this.w=on(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new q,ur=new Y,dr=new q(0,0,0),fr=new q(1,1,1),pr=new q,mr=new q,hr=new q,gr=new Y,_r=new mn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-on(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(on(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new q,Sr=new mn,Cr=new Y,wr=new q,Tr=new q,Er=new q,ei=new mn,ti=new q(1,0,0),ni=new q(0,1,0),ri=new q(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new vr,r=new mn,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new J}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new q(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=sn(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ct){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=mi[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return bn.workingToColorSpace(vi.copy(this),e),Math.round(on(vi.r*255,0,255))*65536+Math.round(on(vi.g*255,0,255))*256+Math.round(on(vi.b*255,0,255))}getHexString(e=ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ct){bn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=cn(hi.h,gi.h,t),r=cn(hi.s,gi.s,t),i=cn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new X;X.NAMES=mi;var yi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new q,xi=new q,Si=new q,Ci=new q,wi=new q,Ti=new q,Ei=new q,ea=new q,ta=new q,na=new q,ra=new ir,ia=new ir,aa=new ir,oa=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new q,new q,new q,new q,new q,new q,new q,new q],la=new q,ua=new sa,da=new q,fa=new q,pa=new q,ma=new q,ha=new q,ga=new q,_a=new q,va=new q,ya=new q,ba=new q,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new q,wa=new K,Ta=0,Ea=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},no=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new sa,io=new q,ao=new q,oo=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new Y,lo=new ui,uo=new q,fo=new sa,po=new sa,mo=new q,ho=new q,go=new q,_o=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(gt(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new no(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=pt,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=an()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bo=new q,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:un(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ea(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.round(e*t)}},So=new q,Co=new q,wo=new J,To=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ft,this.stencilZFail=ft,this.stencilZPass=ft,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new q,ns=new q,rs=new q,is=new q,as=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,z=M-F*N,re=ne*te-z*ee,B=L*z-R*ne,ie=ee*R-te*L;if(r){if(re<0||B<0||ie<0)return null}else if((re<0||B<0||ie<0)&&(re>0||B>0||ie>0))return null;let ae=re+B+ie;if(ae===0)return null;let oe=I*(re*D+B*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new Y,cs=new as,ls=new oo,us=new q,ds=new q,fs=new q,ps=new q,ms=new q,hs=new q,gs=new q,_s=new K,vs=new K,ys=new K,bs=new ir,xs=new ir,Ss=new q,Cs=new q,ws=class extends ui{constructor(e=new _o,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bs.fromBufferAttribute(a[e],t),o?xs.addScaledVector(bs,r):xs.addScaledVector(bs.sub(n),r))}n.add(xs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ts(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cs.copy(s),Cs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cs);return c<n.near||c>n.far?null:{distance:c,point:Cs.clone(),object:e}}function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ds),e.getVertexAttribute(`position`,c,fs),e.getVertexAttribute(`position`,l,ps);let u=Ts(e,t,n,r,ds,fs,ps,Ss);if(u){let t=new q;oa.getBarycoord(Ss,ds,fs,ps,t),i&&(e.getVertexAttribute(`uv`,s,_s),e.getVertexAttribute(`uv`,c,vs),e.getVertexAttribute(`uv`,l,ys),u.uv=new K().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_s),e.getVertexAttribute(`uv1`,c,vs),e.getVertexAttribute(`uv1`,l,ys),u.uv1=new K().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),o&&(e.getVertexAttribute(`normal`,s,ms),e.getVertexAttribute(`normal`,c,hs),e.getVertexAttribute(`normal`,l,gs),u.normal=new q().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};oa.getNormal(ds,fs,ps,n.normal),u.face=n,u.barycoord=t}return u}var ec=new ir,tc=new ir,nc=new ir,rc=new ir,ic=new ir,ac=new q,oc=new oo,sc=new Y,cc=new as,lc=class extends ws{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(r),e.ray.intersectsSphere(oc)!==!1&&(sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc),this.boundingBox===null||cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ic.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ic),n.x=ic.x,n.y=ic.y,n.z=ic.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tc.fromBufferAttribute(r.attributes.skinIndex,e),nc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ec.copy(t),t.set(0,0,0,0)):(ec.set(t.x,t.y,t.z,1),t.set(0,0,0)),ec.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nc.getComponent(e);if(r!==0){let i=tc.getComponent(e);rc.copy(ec).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rc,r)}}return t.isVector4&&(t.w=ec.w),t.applyMatrix4(this.bindMatrixInverse)}},uc=class extends ui{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dc=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fc=new Y,pc=new Y,mc=class e{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pc;fc.multiplyMatrices(i,t[r]),fc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new uc),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hc=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gc=new Y,_c=new Y,vc=[],yc=new sa,bc=new Y,xc=new ws,Sc=new oo,Cc=class extends ws{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),yc.copy(e.boundingBox).applyMatrix4(gc),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),Sc.copy(e.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xc.geometry=this.geometry,xc.material=this.material,xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gc),_c.multiplyMatrices(n,gc),xc.matrixWorld=_c,xc.raycast(e,vc);for(let e=0,n=vc.length;e<n;e++){let n=vc[e];n.instanceId=i,n.object=this,t.push(n)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wc=new oo,Tc=new K(.5,.5),Ec=new q,el=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ht,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wc)}intersectsSprite(e){return wc.center.set(0,0,0),wc.radius=.7071067811865476+Tc.distanceTo(e.center),wc.applyMatrix4(e.matrixWorld),this.intersectsSphere(wc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new Y,nl=class e{constructor(){this.coordinateSystem=ht,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new el),n[e].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rl=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new q,al=new q,ol=new Y,sl=new as,cl=new oo,ll=new q,ul=new q,dl=class extends ui{constructor(e=new _o,t=new rl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)il.fromBufferAttribute(t,e-1),al.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=il.distanceTo(al);e.setAttribute(`lineDistance`,new no(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=i,e.ray.intersectsSphere(cl)===!1)return;ol.copy(r).invert(),sl.copy(e.ray).applyMatrix4(ol);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fl(this,e,sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fl(this,e,sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fl(this,e,sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fl(this,e,sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(il.fromBufferAttribute(s,i),al.fromBufferAttribute(s,a),n.distanceSqToSegment(il,al,ll,ul)>r)return;ll.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ll);if(!(c<t.near||c>t.far))return{distance:c,point:ul.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pl=new q,ml=new q,hl=class extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pl.distanceTo(ml);e.setAttribute(`lineDistance`,new no(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gl=class extends dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},_l=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vl=new Y,yl=new as,bl=new oo,xl=new q,Sl=class extends ui{constructor(e=new _o,t=new _l){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xl.fromBufferAttribute(l,n),Cl(xl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xl.fromBufferAttribute(l,a),Cl(xl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=yl.distanceSqToPoint(e);if(s<n){let n=new q;yl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},iu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new Y;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(on(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(on(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},au=class extends iu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ou=class extends au{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function su(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cu=new q,lu=new q,uu=new su,du=new su,fu=new su,pu=class extends iu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(lu.subVectors(r[0],r[1]).add(r[0]),c=lu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(cu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=cu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),uu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),du.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),fu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(uu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),du.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),fu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(uu.calc(s),du.calc(s),fu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function gu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var _u=class extends iu{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gu(e,r.x,i.x,a.x,o.x),gu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends iu{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gu(e,r.x,i.x,a.x,o.x),gu(e,r.y,i.y,a.y,o.y),gu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yu=class extends iu{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends iu{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends iu{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hu(e,r.x,i.x,a.x),hu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends iu{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hu(e,r.x,i.x,a.x),hu(e,r.y,i.y,a.y),hu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends iu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(mu(o,s.x,c.x,l.x,u.x),mu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:ou,CatmullRomCurve3:pu,CubicBezierCurve:_u,CubicBezierCurve3:vu,EllipseCurve:au,LineCurve:yu,LineCurve3:bu,QuadraticBezierCurve:xu,QuadraticBezierCurve3:Su,SplineCurve:Cu}),Tu=class extends iu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new wu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new wu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Eu=class extends Tu{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yu(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new xu(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _u(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Cu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new au(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ed=class extends Eu{constructor(e){super(e),this.uuid=an(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Eu().fromJSON(n))}return this}};function td(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=nd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=ld(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return id(a,o,n,s,c,l,0),o}function nd(e,t,n,r,i){let a;if(i===sf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=rf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=rf(i/r|0,e[i],e[i+1],a);return a&&Sd(a,a.next)&&(af(a),a=a.next),a}function rd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sd(n,n.next)||xd(n.prev,n,n.next)===0)){if(af(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function id(e,t,n,r,i,a,o){if(!e)return;!o&&a&&md(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?od(e,r,i,a):ad(e))t.push(c.i,e.i,l.i),af(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sd(rd(e),t),id(e,t,n,r,i,a,2)):o===2&&cd(e,t,n,r,i,a):id(rd(e),t,n,r,i,a,1);break}}}function ad(e){let t=e.prev,n=e,r=e.next;if(xd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&yd(i,s,a,c,o,l,m.x,m.y)&&xd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function od(e,t,n,r){let i=e.prev,a=e,o=e.next;if(xd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=gd(p,m,t,n,r),v=gd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yd(s,u,c,d,l,f,y.x,y.y)&&xd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yd(s,u,c,d,l,f,b.x,b.y)&&xd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yd(s,u,c,d,l,f,y.x,y.y)&&xd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yd(s,u,c,d,l,f,b.x,b.y)&&xd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sd(r,i)&&Cd(r,n,n.next,i)&&ef(r,i)&&ef(i,r)&&(t.push(r.i,n.i,i.i),af(n),af(n.next),n=e=i),n=n.next}while(n!==e);return rd(n)}function cd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bd(o,e)){let s=nf(o,e);o=rd(o,o.next),s=rd(s,s.next),id(o,t,n,r,i,a,0),id(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ld(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=nd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_d(o))}i.sort(ud);for(let e=0;e<i.length;e++)n=dd(i[e],n);return n}function ud(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function dd(e,t){let n=fd(e,t);if(!n)return t;let r=nf(n,e);return rd(r,r.next),rd(n,n.next)}function fd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sd(e,n))return n;do{if(Sd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ef(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function pd(e,t){return xd(e.prev,e,t.prev)<0&&xd(t.next,e,e.next)<0}function md(e,t,n,r){let i=e;do i.z===0&&(i.z=gd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,hd(i)}function hd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function gd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _d(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vd(e,t,n,r,i,a,o,s)}function bd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ed(e,t)&&(ef(e,t)&&ef(t,e)&&tf(e,t)&&(xd(e.prev,e,t.prev)||xd(e,t.prev,t))||Sd(e,t)&&xd(e.prev,e,e.next)>0&&xd(t.prev,t,t.next)>0)}function xd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sd(e,t){return e.x===t.x&&e.y===t.y}function Cd(e,t,n,r){let i=Td(xd(e,t,n)),a=Td(xd(e,t,r)),o=Td(xd(n,r,e)),s=Td(xd(n,r,t));return!!(i!==a&&o!==s||i===0&&wd(e,n,t)||a===0&&wd(e,r,t)||o===0&&wd(n,e,r)||s===0&&wd(n,t,r))}function wd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Td(e){return e>0?1:e<0?-1:0}function Ed(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ef(e,t){return xd(e.prev,e,e.next)<0?xd(e,t,e.next)>=0&&xd(e,e.prev,t)>=0:xd(e,t,e.prev)<0||xd(e,e.next,t)<0}function tf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function nf(e,t){let n=of(e.i,e.x,e.y),r=of(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function rf(e,t,n,r){let i=of(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function af(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function of(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var cf=class{static triangulate(e,t,n=2){return td(e,t,n)}},lf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];uf(e),df(n,e);let a=e.length;t.forEach(uf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,df(n,t[e]);let o=cf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function uf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function df(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ff=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pf=class e extends _o{constructor(e=new ed([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new no(r,3)),this.setAttribute(`normal`,new no(i,3)),this.setAttribute(`uv`,new no(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;lf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];lf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=lf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function mf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function hf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_f(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_f(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gf(e){let t={};for(let n=0;n<e.length;n++){let r=hf(e[n]);for(let e in r)t[e]=r[e]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var bf={clone:hf,merge:gf},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cf=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hf(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wf=class extends Cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tf=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends Tf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ep=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tp=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ot,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},np=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ip(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ap(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function op(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function sp(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var cp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lp=class extends cp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:it,endingEnd:it}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case H:i=e,o=2*t-n;break;case at:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case H:a=e,s=2*n-t;break;case at:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},up=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fp=class extends cp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hp(n,t,g,y,r);i[p]=pp(x,o,_,b,m)}return i}};function pp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rp(t,this.TimeBufferType),this.values=rp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rp(e.times,Array),values:rp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ip(e.settings)&&(n.settings={inTangents:rp(e.settings.inTangents,Array),outTangents:rp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tt:t=this.InterpolantFactoryMethodDiscrete;break;case V:t=this.InterpolantFactoryMethodLinear;break;case nt:t=this.InterpolantFactoryMethodSmooth;break;case rt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tt;case this.InterpolantFactoryMethodLinear:return V;case this.InterpolantFactoryMethodSmooth:return nt;case this.InterpolantFactoryMethodBezier:return rt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ip(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ip(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_t(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ip(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gp.prototype.ValueTypeName=``,gp.prototype.TimeBufferType=Float32Array,gp.prototype.ValueBufferType=Float32Array,gp.prototype.DefaultInterpolation=V;var yp=class extends gp{constructor(e,t,n){super(e,t,n)}};yp.prototype.ValueTypeName=`bool`,yp.prototype.ValueBufferType=Array,yp.prototype.DefaultInterpolation=tt,yp.prototype.InterpolantFactoryMethodLinear=void 0,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`color`;var xp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`number`;var Sp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sp(this.times,this.values,this.getValueSize(),e)}};Cp.prototype.ValueTypeName=`quaternion`,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends gp{constructor(e,t,n){super(e,t,n)}};wp.prototype.ValueTypeName=`string`,wp.prototype.ValueBufferType=Array,wp.prototype.DefaultInterpolation=tt,wp.prototype.InterpolantFactoryMethodLinear=void 0,wp.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};Tp.prototype.ValueTypeName=`vector`;var Ep=class{constructor(e=``,t=-1,n=[],r=U){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=an(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(tm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(gp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ap(o);o=op(o,1,c),s=op(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new xp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function em(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return xp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Tp;case`color`:return bp;case`quaternion`:return Cp;case`bool`:case`boolean`:return yp;case`string`:return wp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function tm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=em(e.type),n;if(e.times===void 0){let t=[],n=[];sp(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ip(e.settings)&&(n.settings={inTangents:rp(e.settings.inTangents,Float32Array),outTangents:rp(e.settings.outTangents,Float32Array)}),n}var nm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var im=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},am=class{constructor(e){this.manager=e===void 0?im:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};am.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var om={},sm=class extends Error{constructor(e,t){super(e),this.response=t}},cm=class extends am{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=nm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(om[e]!==void 0){om[e].push({onLoad:t,onProgress:n,onError:r});return}om[e]=[],om[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=om[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new sm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{nm.add(`file:${e}`,t);let n=om[e];delete om[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=om[e];if(n===void 0)throw this.manager.itemError(e),t;delete om[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lm=new WeakMap,um=class extends am{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lm.get(a);e===void 0&&(e=[],lm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),nm.remove(`image:${e}`);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dm=class extends am{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new um(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fm=class extends ui{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=new Y,mm=new q,hm=new q,gm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(mm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_m=new q,vm=new mn,ym=new q,bm=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=ht,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_m,vm,ym),ym.x===1&&ym.y===1&&ym.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_m,vm,ym.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_m,vm,ym),ym.x===1&&ym.y===1&&ym.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_m,vm,ym.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xm=new q,Sm=new K,Cm=new K,wm=class extends bm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xm.x,xm.y).multiplyScalar(-e/xm.z),xm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xm.x,xm.y).multiplyScalar(-e/xm.z)}getViewSize(e,t){return this.getViewBounds(e,Sm,Cm),t.subVectors(Cm,Sm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tm=class extends gm{constructor(){super(new wm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Em=class extends fm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Tm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},eh=class extends gm{constructor(){super(new wm(90,1,.5,500)),this.isPointLightShadow=!0}},th=class extends fm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nh=class extends bm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends gm{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ih=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ah=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},oh=class extends _o{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sh=new WeakMap,ch=class extends am{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{sh.has(a)===!0?(r&&r(sh.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return nm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),sh.set(s,t),nm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});nm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lh=-90,uh=1,dh=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wm(lh,uh,e,t);r.layers=this.layers,this.add(r);let i=new wm(lh,uh,e,t);i.layers=this.layers,this.add(i);let a=new wm(lh,uh,e,t);a.layers=this.layers,this.add(a);let o=new wm(lh,uh,e,t);o.layers=this.layers,this.add(o);let s=new wm(lh,uh,e,t);s.layers=this.layers,this.add(s);let c=new wm(lh,uh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fh=class extends wm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ph=RegExp(`[\\[\\]\\.:\\/]`,`g`),mh=`[^\\[\\]\\.:\\/]`,hh=`((?:WC+[\\/:])*)`.replace(`WC`,mh),gh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mh),_h=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mh),vh=RegExp(`^`+hh+`([^\\[\\]:\\/]+)?`+gh+_h+`$`),yh=[`material`,`materials`,`bones`,`map`],bh=[`__proto__`,`constructor`,`prototype`],xh=class{constructor(e,t,n){let r=n||Sh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ph,``)}static parseTrackName(e){let t=vh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bh.includes(r)||bh.includes(n.objectIndex)||bh.includes(i)||bh.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sh.Composite=xh,Sh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sh.prototype.GetterByBindingType=[Sh.prototype._getValue_direct,Sh.prototype._getValue_array,Sh.prototype._getValue_arrayElement,Sh.prototype._getValue_toArray],Sh.prototype.SetterByBindingTypeAndVersioning=[[Sh.prototype._setValue_direct,Sh.prototype._setValue_direct_setNeedsUpdate,Sh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sh.prototype._setValue_array,Sh.prototype._setValue_array_setNeedsUpdate,Sh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sh.prototype._setValue_arrayElement,Sh.prototype._setValue_arrayElement_setNeedsUpdate,Sh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sh.prototype._setValue_fromArray,Sh.prototype._setValue_fromArray_setNeedsUpdate,Sh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ch=new Y,wh=class{constructor(e,t,n=0,r=1/0){this.ray=new as(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(Th),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Eh(e[r],this,n,t);return n.sort(Th),n}};function Th(e,t){return e.distance-t.distance}function Eh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Eh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function eg(e,t,n,r){let i=tg(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:case te:return Math.max(e,16)*Math.max(t,8)/4;case L:case ee:return Math.max(e,8)*Math.max(t,8)/2;case ne:case z:case B:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ae:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function tg(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ng(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ig={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ag=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new Cf({name:`CubemapFromEquirect`,uniforms:hf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ws(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new dh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},og=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dh(1,10,null),this._boxMesh=new ws(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sg(e,t,n){return new ag(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:lt,depthBuffer:n})}function cg(e,t,n){return new Cf({name:e,uniforms:t,vertexShader:ig.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lg(e){return cg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ug(e){return cg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dg=256,fg=256,pg=512,mg=class{constructor(e){this._cubeMapGenerator=new og(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),dg),o=Math.min(2*a,fg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sg(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),fg),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hg(){return cg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Z={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},gg={basic:{uniforms:gf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:ig.meshbasic_vert,fragmentShader:ig.meshbasic_frag},lambert:{uniforms:gf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:ig.meshlambert_vert,fragmentShader:ig.meshlambert_frag},phong:{uniforms:gf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ig.meshphong_vert,fragmentShader:ig.meshphong_frag},standard:{uniforms:gf([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ig.meshphysical_vert,fragmentShader:ig.meshphysical_frag},toon:{uniforms:gf([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new X(0)}}]),vertexShader:ig.meshtoon_vert,fragmentShader:ig.meshtoon_frag},matcap:{uniforms:gf([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:ig.meshmatcap_vert,fragmentShader:ig.meshmatcap_frag},points:{uniforms:gf([Z.points,Z.fog]),vertexShader:ig.points_vert,fragmentShader:ig.points_frag},dashed:{uniforms:gf([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ig.linedashed_vert,fragmentShader:ig.linedashed_frag},depth:{uniforms:gf([Z.common,Z.displacementmap]),vertexShader:ig.depth_vert,fragmentShader:ig.depth_frag},normal:{uniforms:gf([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:ig.meshnormal_vert,fragmentShader:ig.meshnormal_frag},sprite:{uniforms:gf([Z.sprite,Z.fog]),vertexShader:ig.sprite_vert,fragmentShader:ig.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ig.background_vert,fragmentShader:ig.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:ig.backgroundCube_vert,fragmentShader:ig.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ig.cube_vert,fragmentShader:ig.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ig.equirect_vert,fragmentShader:ig.equirect_frag},distance:{uniforms:gf([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ig.distance_vert,fragmentShader:ig.distance_frag},shadow:{uniforms:gf([Z.lights,Z.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:ig.shadow_vert,fragmentShader:ig.shadow_frag}};gg.physical={uniforms:gf([gg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:ig.meshphysical_vert,fragmentShader:ig.meshphysical_frag};var _g={r:0,b:0,g:0},vg=new Y,yg=new J;yg.set(-1,0,0,0,1,0,0,0,1);function bg(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(_g,yf(e)),n.buffers.color.setClear(_g.r,_g.g,_g.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ws(new nu(1,1,1),new Cf({name:`BackgroundCubeMaterial`,uniforms:hf(gg.backgroundCube.uniforms),vertexShader:gg.backgroundCube.vertexShader,fragmentShader:gg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yg),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==dt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ws(new ff(2,2),new Cf({name:`BackgroundMaterial`,uniforms:hf(gg.background.uniforms),vertexShader:gg.background.vertexShader,fragmentShader:gg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==dt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function xg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Sg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Cg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function wg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tg=256,Eg=3,e_=20,t_=256,n_=16,r_=3,i_=new q,a_=new X,o_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new og(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=i_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(a_));let h=new dh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tg,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Tg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sg(e,!1,!1),n=Math.log2(e)-Eg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=c_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/n_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-r_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(t_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function s_(){return cg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t_}u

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
	`)}function c_(){return cg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n_}},`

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
	`)}function l_(){return cg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function u_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ag(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new o_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new o_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function h_(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new K(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var __={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v_(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new no([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new no([0,2,0,0,2,0],2));let d=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ws(u,d),p=new nh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=__[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var y_=new rr,b_=new El(1,1),x_=new eu(1),S_=new sr,C_=new cr,w_=new wl,T_=[],E_=[],e1=new Float32Array(16),t1=new Float32Array(9),n1=new Float32Array(4);function r1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T_[i];if(a===void 0&&(a=new Float32Array(i),T_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o1(e,t){let n=E_[t];n===void 0&&(n=new Int32Array(t),E_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2fv(this.addr,t),a1(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i1(n,t))return;e.uniform3fv(this.addr,t),a1(n,t)}}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4fv(this.addr,t),a1(n,t)}}function d1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;n1.set(r),e.uniformMatrix2fv(this.addr,!1,n1),a1(n,r)}}function f1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;t1.set(r),e.uniformMatrix3fv(this.addr,!1,t1),a1(n,r)}}function p1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;e1.set(r),e.uniformMatrix4fv(this.addr,!1,e1),a1(n,r)}}function m1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2iv(this.addr,t),a1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i1(n,t))return;e.uniform3iv(this.addr,t),a1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4iv(this.addr,t),a1(n,t)}}function v1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2uiv(this.addr,t),a1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i1(n,t))return;e.uniform3uiv(this.addr,t),a1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4uiv(this.addr,t),a1(n,t)}}function S1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S1(b_):y_,n.setTexture2D(t||a,i)}function w1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C_,i)}function T1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S1(x_):w_,n.setTextureCube(t||a,i)}function E1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S_,i)}function e0(e){switch(e){case 5126:return s1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return h1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}function t0(e,t){e.uniform1fv(this.addr,t)}function n0(e,t){let n=r1(t,this.size,2);e.uniform2fv(this.addr,n)}function r0(e,t){let n=r1(t,this.size,3);e.uniform3fv(this.addr,n)}function i0(e,t){let n=r1(t,this.size,4);e.uniform4fv(this.addr,n)}function a0(e,t){let n=r1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function o0(e,t){let n=r1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function s0(e,t){let n=r1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function c0(e,t){e.uniform1iv(this.addr,t)}function l0(e,t){e.uniform2iv(this.addr,t)}function u0(e,t){e.uniform3iv(this.addr,t)}function d0(e,t){e.uniform4iv(this.addr,t)}function f0(e,t){e.uniform1uiv(this.addr,t)}function p0(e,t){e.uniform2uiv(this.addr,t)}function m0(e,t){e.uniform3uiv(this.addr,t)}function h0(e,t){e.uniform4uiv(this.addr,t)}function g0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i),o;i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S1(b_):y_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i);i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C_,a[e])}function v0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i),o;i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S1(x_):w_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function y0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i);i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S_,a[e])}function b0(e){switch(e){case 5126:return t0;case 35664:return n0;case 35665:return r0;case 35666:return i0;case 35674:return a0;case 35675:return o0;case 35676:return s0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}var x0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}},S0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b0(t.type)}},C0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w0=/(\w+)(\])?(\[|\.)?/g;function T0(e,t){e.seq.push(t),e.map[t.id]=t}function E0(e,t,n){let r=e.name,i=r.length;for(w0.lastIndex=0;;){let a=w0.exec(r),o=w0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T0(n,l===void 0?new x0(s,e,t):new S0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C0(s),T0(n,e)),n=e}}}var ev=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nv=37297,rv=0;function iv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var av=new J;function ov(e){bn._getMatrix(av,bn.workingColorSpace,e);let t=`mat3( ${av.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case ut:return[t,`LinearTransferOETF`];case dt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function sv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+iv(e.getShaderSource(t),r)}return i}var cv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},lv=new q;function uv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fv(e){return e!==``}function pv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gv(e){return e.replace(hv,_v)}function _v(e,t){let n=ig[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gv(n)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yv(e){return e.replace(vv,bv)}function bv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cv={302:`ENVMAP_MODE_REFRACTION`},wv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Tv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fv).join(`
`),p=uv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fv).join(`
`)).length>0&&(g+=`
`)):(h=[xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fv).join(`
`),g=[xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ig.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=cv[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ig.colorspace_pars_fragment,function(e,t){let n=ov(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(lv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${lv.x.toFixed(4)}, ${lv.y.toFixed(4)}, ${lv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fv).join(`
`)),o=gv(o),o=pv(o,n),o=mv(o,n),s=gv(s),s=pv(s,n),s=mv(s,n),o=yv(o),s=yv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tv(i,i.VERTEX_SHADER,v),x=tv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=sv(i,b,`vertex`),n=sv(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ev(i,m),w=dv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ev=0,ey=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ty(e),t.set(e,n)),n}},ty=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function ny(e,t,n,r,i,a){let o=new yr,s=new ey,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=gg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,re=!!i.displacementMap,B=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,et=pe&&!!i.thicknessMap,tt=!!i.gradientMap,V=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,H=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(H=e.toneMapping);let at=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,U={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?at.length-1:null,envMapSize:R?at[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:z,displacementMap:re,emissiveMap:B,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:V,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:V&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||V),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:H,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=gg[t];n=bf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Tv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ry(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function iy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ay(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||iy),r.length>1&&r.sort(t||ay),i.length>1&&i.sort(t||ay)}}}function sy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new oy,e.set(t,[i])):n>=r.length?(i=new oy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new X};break;case`SpotLight`:n={position:new q,direction:new q,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function ly(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uy=0;function dy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fy(e){let t=new cy,n=ly(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new Y,o=new Y;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function py(e){let t=new fy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function my(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new py(e),t.set(n,[a])):r>=i.length?(a=new py(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`,_y=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],vy=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],yy=new Y,by=new q,xy=new q;function Sy(e,t,n){let r=new el,a=new K,o=new K,c=new ir,l=new tp,u=new np,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:hy,fragmentShader:gy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ws(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new ag(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),by.setFromMatrixPosition(d.matrixWorld),e.position.copy(by),xy.copy(e.position),xy.add(_y[t]),e.up.copy(vy[t]),e.lookAt(xy),e.updateMatrixWorld(),n.makeTranslation(-by.x,-by.y,-by.z),yy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(yy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cy(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new ir().fromArray(F),R=new ir().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),ne(e.CULL_FACE),ie(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let B={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(B[r],B[i],B[o],B[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?z(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wy(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):vt(`canvas`)}function O(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?ut:bn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),ne(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),re(e)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&z(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function z(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function re(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ee(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let B=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let se={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ce={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,se[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,se[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,se[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ce[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ce[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,le[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ie(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=fe(r.start,n.width,4),c=fe(t.start,n.width,4);r.start<=i+1&&s===c&&fe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function me(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=de(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=n.colorSpace===``?null:bn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=Ce(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=M(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);ue(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=P(n,c);if(n.isDepthTexture)f=N(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&pe(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=eg(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=eg(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=we(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=we(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function he(t,n,r){if(n.image.length!==6)return;let i=de(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=bn.getPrimaries(bn.workingColorSpace),s=n.colorSpace===``?null:bn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ce(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h),C;if(ue(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=we(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,xe(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?oe(n.depthTexture,0):ae(n.depthTexture,0);let s=a.__webglTexture,c=xe(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ve(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(n.__webglFramebuffer[0],t,0):ve(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),_e(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(p.maxSamples,e.samples)}function Se(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=B;return e>=p.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?me(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?me(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=oe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ge(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ye(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,R),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Se(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ue(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ge(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ge(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ue(s,i),ge(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ue(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ge(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ge(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}}function Ty(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,t2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cf({vertexShader:Ey,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ws(new ff(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n2=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new t2,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new K,k=null,A=null,j=new wm;j.viewport=new ir;let M=new wm;M.viewport=new ir;let N=[j,M],P=new fh,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()};function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let z=null,re=new ng;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new wm,o.layers.enable(n),o.viewport=new ir,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},r2=new Y,i2=new J;i2.set(-1,0,0,0,1,0,0,0,1);function a2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function o2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c2=null;function l2(){return c2===null&&(c2=new dc(s2,16,16,A,_),c2.name=`DFG_LUT`,c2.minFilter=s,c2.magFilter=s,c2.wrapS=n,c2.wrapT=n,c2.generateMipmaps=!1,c2.needsUpdate=!0),c2}var u2=class{constructor(e={}){let{canvas:t=yt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,A=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=ct;let z=0,re=0,B=null,ie=-1,ae=null,oe=new ir,se=new ir,ce=null,le=new X(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new ir(0,0,de,fe),_e=new ir(0,0,de,fe),ve=!1,ye=new el,be=new nl,xe=!1,Se=!1,Ce=new Y,we=new q,Te=new ir,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return B===null?pe:1}let V=n;function nt(e,n){return t.getContext(e,n)}let rt,it,H,at,U,ot,st,lt,ut,dt,ft,pt,mt,gt,_t,vt,bt,St,Ct,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,an,!1),t.addEventListener(`webglcontextrestored`,on,!1),t.addEventListener(`webglcontextcreationerror`,sn,!1),V===null){let t=`webgl2`;if((V=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),G(`WebGLRenderer: `+e.message),e}function nn(){rt=new d_(V),rt.init(),Et=new Ty(V,rt),it=new Cg(V,rt,e,Et),H=new Cy(V,rt),it.reversedDepthBuffer&&m&&H.buffers.depth.setReversed(!0),ee=V.createFramebuffer(),te=V.createFramebuffer(),ne=V.createFramebuffer(),at=new m_(V),U=new ry,ot=new wy(V,rt,H,U,it,Et,at),st=new u_(I),lt=new rg(V),en=new xg(V,lt),ut=new f_(V,lt,at,en),dt=new g_(V,ut,lt,en,at),St=new h_(V,it,ot),_t=new wg(U),ft=new ny(I,st,rt,it,en,_t),pt=new a2(I,U),mt=new sy,gt=new my(rt),bt=new bg(I,st,H,dt,x,s),vt=new Sy(I,dt,it),tn=new o2(V,at,it,H),Ct=new Sg(V,rt,at),Tt=new p_(V,rt,at),at.programs=ft.programs,I.capabilities=it,I.extensions=rt,I.properties=U,I.renderLists=mt,I.shadowMap=vt,I.state=H,I.info=at}S!==1009&&(F=new v_(S,t.width,t.height,o,r,i));let rn=new n2(I,V);this.xr=rn,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&e!==pe&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){rn.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.viewport(oe.copy(ge).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),H.scissor(se.copy(_e).multiplyScalar(tt()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){H.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=C.has(t)}if(e){let e=B.texture.type,t=w.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,V.clearBufferuiv(V.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferiv(V.COLOR,0,E))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),F!==null&&F.dispose(),bt.dispose(),mt.dispose(),gt.dispose(),ot.dispose(),U.dispose(),st.dispose(),dt.dispose(),ut.dispose(),en.dispose(),tn.dispose(),ft.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,dn),rn.removeEventListener(`sessionend`,fn),pn.stop()};function an(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),L=!0}function on(){xt(`WebGLRenderer: Context Restored.`),L=!1;let e=at.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;nn(),at.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function sn(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cn(e){let t=e.target;t.removeEventListener(`dispose`,cn),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ft.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=lt.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*tt()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ln(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),xe===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vn(e,t,r),e.side=0,e.needsUpdate=!0,vn(e,t,r),e.side=2):vn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),A=gt.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),R!==null&&R.updateLights(A.state.lightsArray),Se=this.localClippingEnabled,(xe=_t.init(this.clippingPlanes,Se))===!0&&_t.setGlobalState(this.clippingPlanes,t),R!==null&&vt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ln(o,n,t,e),r.add(o)}else ln(i,n,t,e),r.add(i)}}),A=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let un=null;function dn(){pn.stop()}function fn(){pn.start()}let pn=new ng;pn.setAnimationLoop(function(e){un&&un(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){un=e,rn.setAnimationLoop(e),e===null?pn.stop():pn.start()},rn.addEventListener(`sessionstart`,dn),rn.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=F!==null&&(B===null||n)&&F.begin(I,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,B),A=gt.get(e,P.length),A.init(t),A.state.textureUnits=ot.getTextureUnits(),P.push(A),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ce,ht,t.reversedDepth),Se=this.localClippingEnabled,xe=_t.init(this.clippingPlanes,Se),O=mt.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&K(e,t,-1/0,I.sortObjects)}K(e,t,0,I.sortObjects),O.finish(),R!==null&&R.updateLights(A.state.lightsArray),I.sortObjects===!0&&O.sort(me,he),(et=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&bt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&_t.beginShadows();let i=A.state.shadowsArray;if(vt.render(i,e,t),xe===!0&&_t.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);et&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(O,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),et&&bt.render(e),mn(O,e,t)}B!==null&&re===0&&(ot.updateMultisampleRenderTarget(B),ot.updateRenderTargetMipmap(B)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),en.resetDefaultState(),ie=-1,ae=null,P.pop(),P.length>0?(A=P[P.length-1],ot.setTextureUnits(A.state.textureUnits),xe===!0&&_t.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,R!==null&&R.renderEnd()};function K(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=dt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Te.z,s,t)}}else a.visible&&O.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)K(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),xe===!0&&_t.setGlobalState(I.clippingPlanes,n),r&&H.viewport(oe.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(le),(ue=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),et&&bt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),xe===!0&&_t.setGlobalState(I.clippingPlanes,r),gn(e,n,r),ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,J(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(le,ue),p!==void 0&&(r.viewport=p),I.toneMapping=f}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&J(o,t,n,s,l,c)}}function J(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function vn(e,t,n){t.isScene!==!0&&(t=Ee);let r=U.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=ft.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=vn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ev.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=Ee),ot.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=st.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=A.state.lights;if(xe===!0&&(Se===!0||e!==ae)){let t=e===ae&&r.id===ie;_t.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?yn(r,t,i,s,h):vn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(H.useProgram(S.program)&&(T=w=C=!0),r.id!==ie&&(ie=r.id,w=!0),C||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(V,`projectionMatrix`,e.projectionMatrix),E.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(V,we.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&E.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(V,`sunShadowMap`,y.state.sunShadowMap,ot),y.state.directionalShadowMap.length>0&&E.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,ot),y.state.spotShadowMap.length>0&&E.setValue(V,`spotShadowMap`,y.state.spotShadowMap,ot),y.state.pointShadowMap.length>0&&E.setValue(V,`pointShadowMap`,y.state.pointShadowMap,ot)),i.isSkinnedMesh){E.setOptional(V,i,`bindMatrix`),E.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(V,`boneTexture`,e.boneTexture,ot))}i.isBatchedMesh&&(E.setOptional(V,i,`batchingTexture`),E.setValue(V,`batchingTexture`,i._matricesTexture,ot),E.setOptional(V,i,`batchingIdTexture`),E.setValue(V,`batchingIdTexture`,i._indirectTexture,ot),E.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(V,`batchingColorTexture`,i._colorsTexture,ot));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&St.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=l2()),w){if(E.setValue(V,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&wn(O,T),a&&r.fog===!0&&pt.refreshFogUniforms(O,a),pt.refreshMaterialUniforms(O,r,pe,fe,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}ev.upload(V,xn(v),O,ot)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ev.upload(V,xn(v),O,ot),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(V,`center`,i.center),E.setValue(V,`modelViewMatrix`,i.modelViewMatrix),E.setValue(V,`normalMatrix`,i.normalMatrix),E.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,S),tn.bind(n,S)}}return S}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,z=t,re=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,H.viewport(oe),H.scissor(se),H.setScissorTest(ce),ie=-1;return}if(o.__webglFramebuffer===void 0)ot.setupRenderTarget(e);else if(o.__hasExternalTextures)ot.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ot.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ot.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(ge).multiplyScalar(pe).round(),se.copy(_e).multiplyScalar(pe).round(),ce=ve;if(n!==0&&(r=ee),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(oe),H.scissor(se),H.setScissorTest(ce),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function Tn(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,Et.convert(u),Et.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wt(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ot.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(ot.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ot.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(ot.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,te),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&ot.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ot.setTextureCube(e,0):e.isData3DTexture?ot.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ot.setTexture2DArray(e,0):ot.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){z=0,re=0,B=null,H.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}};new Int32Array(new Float64Array(1).buffer);function d2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function f2(e){let t=new Map,n=new Map,r=e.clone();return p2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function p2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)p2(e.children[r],t.children[r],n)}var m2=class extends am{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new x2(e)}),this.register(function(e){return new S2(e)}),this.register(function(e){return new C2(e)}),this.register(function(e){return new a4(e)}),this.register(function(e){return new o4(e)}),this.register(function(e){return new s4(e)}),this.register(function(e){return new T2(e)}),this.register(function(e){return new E2(e)}),this.register(function(e){return new e4(e)}),this.register(function(e){return new t4(e)}),this.register(function(e){return new b2(e)}),this.register(function(e){return new n4(e)}),this.register(function(e){return new w2(e)}),this.register(function(e){return new i4(e)}),this.register(function(e){return new r4(e)}),this.register(function(e){return new v2(e)}),this.register(function(e){return new c4(e,_2.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new c4(e,_2.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new l4(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ah.extractUrlBase(e);a=ah.resolveURL(t,this.path)}else a=ah.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new cm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===u4){try{a[_2.KHR_BINARY_GLTF]=new p4(e)}catch(e){r&&r(e);return}i=JSON.parse(a[_2.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new f3(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case _2.KHR_MATERIALS_UNLIT:a[t]=new y2;break;case _2.KHR_DRACO_MESH_COMPRESSION:a[t]=new m4(i,this.dracoLoader);break;case _2.KHR_TEXTURE_TRANSFORM:a[t]=new h4;break;case _2.KHR_MESH_QUANTIZATION:a[t]=new g4;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function h2(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function g2(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var _2={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},v2=class{constructor(e){this.parser=e,this.name=_2.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new X(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],lt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new ih(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new th(s),o.distance=c;break;case`spot`:o=new Em(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),i3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},y2=class{constructor(){this.name=_2.KHR_MATERIALS_UNLIT}getMaterialType(){return os}extendParams(e,t,n){let r=[];e.color=new X(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],lt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ct))}return Promise.all(r)}},b2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},x2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},S2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},C2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_DISPERSION}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},w2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},T2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_SHEEN}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new X(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],lt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ct)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},E2=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},e4=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_VOLUME}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new X().setRGB(i[0],i[1],i[2],lt),Promise.all(r)}},t4=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_IOR}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},n4=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_SPECULAR}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new X().setRGB(i[0],i[1],i[2],lt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ct)),Promise.all(r)}},r4=class{constructor(e){this.parser=e,this.name=_2.EXT_MATERIALS_BUMP}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},i4=class{constructor(e){this.parser=e,this.name=_2.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return g2(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=g2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},a4=class{constructor(e){this.parser=e,this.name=_2.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},o4=class{constructor(e){this.parser=e,this.name=_2.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},s4=class{constructor(e){this.parser=e,this.name=_2.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},c4=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},l4=class{constructor(e){this.name=_2.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==b4.TRIANGLES&&e.mode!==b4.TRIANGLE_STRIP&&e.mode!==b4.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Y,n=new q,a=new mn,s=new q(1,1,1),c=new Cc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new hc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new _o,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new hc(t.array,t.itemSize,t.normalized))}ui.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},u4=`glTF`,d4=12,f4={JSON:0x4e4f534a,BIN:5130562},p4=class{constructor(e){this.name=_2.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,d4),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==u4)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-d4,i=new DataView(e,d4),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===f4.JSON){let r=new Uint8Array(e,d4+a,t);this.content=n.decode(r)}else if(r===f4.BIN){let n=d4+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},m4=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=_2.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=T4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=T4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=x4[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,lt,n)})})}},h4=class{constructor(){this.name=_2.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},g4=class{constructor(){this.name=_2.KHR_MESH_QUANTIZATION}},_4=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},v4=new mn,y4=class extends _4{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return v4.fromArray(i).normalize().toArray(i),i}},b4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},x4={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},S4={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},C4={33071:n,33648:r,10497:t},w4={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},T4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},E4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},e3={CUBICSPLINE:void 0,LINEAR:V,STEP:tt},t3={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function n3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Tf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function r3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function i3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function a3(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function o3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function s3(e){let t,n=e.extensions&&e.extensions[_2.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+c3(n.attributes):e.indices+`:`+c3(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+c3(e.targets[n]);return t}function c3(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function l3(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function u3(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var d3=new Y,f3=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new dm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ch(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return r3(i,a,r),i3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_2.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ah.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=w4[r.type],t=x4[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ea(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=w4[r.type],o=x4[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new vo(f,u/s),t.cache.add(n,c)),p=new xo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ea(f,a,d);if(r.sparse!==void 0){let t=w4.SCALAR,n=x4[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ea(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=S4[n.magFilter]||1006,t.minFilter=S4[n.minFilter]||1008,t.wrapS=C4[n.wrapS]||1e3,t.wrapT=C4[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new rr(e);t.needsUpdate=!0,n(t)}),t.load(ah.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),i3(e,a),e.userData.mimeType=a.mimeType||u3(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[_2.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[_2.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[_2.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _l,es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rl,es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Tf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[_2.KHR_MATERIALS_UNLIT]){let e=r[_2.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new X(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],lt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ct)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||t3.OPAQUE;if(l===t3.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===t3.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==os&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==os&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==os){let e=i.emissiveFactor;o.emissive=new X().setRGB(e[0],e[1],e[2],lt)}return i.emissiveTexture!==void 0&&a!==os&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ct)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),i3(n,i),t.associations.set(n,{materials:e}),i.extensions&&r3(r,n,i),n})}createUniqueName(e){let t=Sh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[_2.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return m3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=s3(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[_2.KHR_DRACO_MESH_COMPRESSION]?i(o):m3(new _o,o,t),o.mode===b4.TRIANGLE_STRIP?e=e.then(e=>d2(e,1)):o.mode===b4.TRIANGLE_FAN&&(e=e.then(e=>d2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?n3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===b4.TRIANGLES||u.mode===b4.TRIANGLE_STRIP||u.mode===b4.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new lc(l,f):new ws(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===b4.LINES)d=new hl(l,f);else if(u.mode===b4.LINE_STRIP)d=new dl(l,f);else if(u.mode===b4.LINE_LOOP)d=new gl(l,f);else if(u.mode===b4.POINTS)d=new Sl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&o3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),i3(d,i),u.extensions&&r3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&r3(r,c[0],i),c[0];let l=new di;i.extensions&&r3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new wm(pn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new nh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),i3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Y;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new mc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ep(i,void 0,l);return i3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,d3)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new uc:t.length>1?new di:t.length===1?t[0]:new ui)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),i3(o,i),i.extensions&&r3(n,o,i),i.matrix!==void 0){let e=new Y;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new di;n.name&&(i.name=r.createUniqueName(n.name)),i3(i,n),n.extensions&&r3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(f2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof es||e instanceof rr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(E4[i.path]===E4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),E4[i.path]){case E4.weights:c=xp;break;case E4.rotation:c=Cp;break;case E4.translation:case E4.scale:c=Tp;break;default:c=n.itemSize===1?xp:Tp}let u=r.interpolation===void 0?V:e3[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+E4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=l3(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Cp?y4:_4)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function p3(e,t,n){let r=t.attributes,i=new sa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=l3(x4[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=l3(x4[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new oo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function m3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=T4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return bn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bn.workingColorSpace}" not supported.`),i3(e,t),p3(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:a3(e,t.targets,n)})}var h3=null;function g3(){if(h3)return h3;let e=new Float32Array(65536),n=12345,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,i=(t,n,r,i)=>{let a=Math.ceil(r*2);for(let o=-a;o<=a;o++)for(let s=-a;s<=a;s++){let a=(s*s+o*o)/(r*r);e[((n+o|0)+256)%256*256+((t+s|0)+256)%256]+=i*Math.exp(-a*1.4)}};for(let e=0;e<1500;e++)i(r()*256,r()*256,1.2+r()*1.6,-.5-r()*.7);for(let e=0;e<420;e++)i(r()*256,r()*256,5+r()*9,(r()-.5)*.7);for(let e=0;e<260;e++){let e=r()*256,t=r()*256,n=r()*6.283,a=8+r()*16;for(let r=0;r<a;r++)i(e+=Math.cos(n),t+=Math.sin(n),1,-.16)}let a=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(t,n)=>e[(n+256)%256*256+(t+256)%256],i=(r(n+1,t)-r(n-1,t))*.9,o=(r(n,t+1)-r(n,t-1))*.9,s=1/Math.hypot(i,o,1),c=(t*256+n)*4;a[c]=(-i*s*.5+.5)*255,a[c+1]=(-o*s*.5+.5)*255,a[c+2]=(s*.5+.5)*255,a[c+3]=Math.max(0,Math.min(255,150+r(n,t)*60))}let o=h3=new dc(a,256,256);return o.wrapS=o.wrapT=t,o.magFilter=s,o.minFilter=l,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var _3=`
  float dotNLs = dot( geometryNormal, directLight.direction );
  vec3 sssW = uScatter;
  vec3 sssD = clamp( ( dotNLs + sssW ) / ( 1.0 + sssW ), 0.0, 1.0 );
  vec3 irradianceS = sssD * sssD * ( 3.0 - 2.0 * sssD ) * 0.35 + sssD * 0.65;
  irradianceS *= directLight.color;
  float back = pow( clamp( dot( geometryViewDir, -directLight.direction ) * 0.5 + 0.5, 0.0, 1.0 ), 4.0 ) * clamp( -dotNLs + 0.35, 0.0, 1.0 );
  irradianceS += directLight.color * vec3( 0.9, 0.22, 0.1 ) * back * vThin * 0.8;
`;function v3(e,t=`head`,n){let r=n??{uScatter:{value:new q(.36,.13,.07)},uScalp:{value:new X(1708560)},uScalpA:{value:.5},uBeard:{value:new X(1708560)},uBeardA:{value:0},uWet:{value:0},uBlush:{value:0},uSore:{value:new ir(0,0,0,0)}},i=new Ef({map:e,roughness:.52,metalness:0,specularIntensity:.7,sheen:.1,sheenRoughness:.45,sheenColor:new X(0xffe2d4),clearcoat:.14,clearcoatRoughness:.3,envMapIntensity:.9});e&&(e.anisotropy=8);let a={value:g3()};return i.defines={...i.defines,...t===`head`?{SKIN_HEAD:1}:{}},i.onBeforeCompile=e=>{Object.assign(e.uniforms,r,{uPores:a}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 _region; varying vec4 vRegion; varying float vThin; varying vec3 vRest;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
 vRegion = _region; vThin = _region.w * 0.9 + 0.05; vRest = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec4 vRegion; varying float vThin; varying vec3 vRest; uniform vec4 uSore;
        uniform vec3 uScatter, uScalp, uBeard; uniform float uScalpA, uBeardA, uWet, uBlush; uniform sampler2D uPores;
        float blob( vec2 p, vec2 c, vec2 r ) { p = ( p - c ) / r; return exp( -dot( p, p ) ); }`).replace(`#include <map_pars_fragment>`,`#include <map_pars_fragment>
        float skinH( vec2 p ) { return log( dot( texture2D( map, p ).rgb, vec3( 0.25, 0.65, 0.1 ) ) + 0.004 ); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        #ifdef SKIN_HEAD
          bool onFace = vMapUv.x < 0.6667; vec2 fuv = vec2( vMapUv.x * 1.5, vMapUv.y );
          vec2 puv = onFace ? fuv * 8.0 : vec2( ( vMapUv.x - 0.6667 ) * 3.0, vMapUv.y * 2.0 ) * 11.0;
          vec2 lp = ( fuv - vec2( 0.5, 0.436 ) ) / vec2( 0.112, 0.074 );
          float lipM = onFace ? smoothstep( 1.12, 0.86, length( vec2( lp.x, lp.y * ( 1.0 + 0.45 * lp.x * lp.x ) ) ) ) : 0.0;
          float oil = onFace ? clamp( blob( fuv, vec2( 0.5, 0.62 ), vec2( 0.05, 0.075 ) ) + 0.75 * blob( fuv, vec2( 0.5, 0.86 ), vec2( 0.15, 0.06 ) ) + 0.5 * blob( fuv, vec2( 0.5, 0.3 ), vec2( 0.06, 0.035 ) ) + 0.35 * blob( vec2( abs( fuv.x - 0.5 ), fuv.y ), vec2( 0.16, 0.62 ), vec2( 0.05, 0.05 ) ), 0.0, 1.0 ) : 0.1;
        #else
          vec2 puv = vMapUv * 26.0; float lipM = 0.0, oil = 0.0;
        #endif
        vec4 pore = texture2D( uPores, puv );
        float stub = smoothstep( 0.32, 0.78, texture2D( uPores, puv * 1.6 + 0.3 ).a );
        diffuseColor.rgb *= mix( 0.95, 1.035, pore.a );
        float sore = uSore.w > 0.0 ? smoothstep( uSore.w, uSore.w * 0.45, distance( vRest, uSore.xyz ) ) : 0.0;
        diffuseColor.rgb = mix( diffuseColor.rgb, uScalp, vRegion.x * uScalpA * mix( 0.62, 1.0, stub ) * ( 1.0 - 0.85 * sore ) ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 1.15, 0.55, 0.5 ), sore * 0.8 );
        // 刮过或刚冒头的胡子：皮肤底下透出来的青灰色
        vec3 shade = mix( diffuseColor.rgb * vec3( 0.52, 0.6, 0.66 ), uBeard, 0.18 );
        diffuseColor.rgb = mix( diffuseColor.rgb, shade, vRegion.y * uBeardA * mix( 0.6, 1.0, stub ) );
        diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 1.12, 0.72, 0.68 ), uBlush );
        diffuseColor.rgb *= mix( vec3( 0.7, 0.5, 0.45 ), vec3( 1.0 ), smoothstep( 0.0, 0.7, vRegion.z ) );`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix( roughnessFactor - oil * 0.1, 0.38, lipM * 0.7 );
        roughnessFactor = clamp( roughnessFactor + ( 0.55 - pore.a ) * 0.24 + vRegion.x * 0.12 - uWet * 0.26, 0.12, 1.0 );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec2 pn = pore.xy * 2.0 - 1.0;
          vec3 q0 = dFdx( -vViewPosition ), q1 = dFdy( -vViewPosition );
          vec2 s0 = dFdx( vMapUv ), s1 = dFdy( vMapUv );
          vec3 Tn = normalize( q0 * s1.t - q1 * s0.t ), Bn = normalize( -q0 * s1.s + q1 * s0.s );
          float near = clamp( 1.7 - length( vViewPosition ) * 0.055, 0.0, 1.0 );
          pn *= 0.16 * ( 1.0 - 0.7 * lipM );
          #ifdef SKIN_HEAD
            // 照片里的皱纹、唇纹、毛孔本来就有明暗，拿来当高低起伏
            vec2 ex = vec2( 1.3 / 3072.0, 0.0 ), ey = vec2( 0.0, 1.3 / 2048.0 );
            if ( onFace ) pn += clamp( vec2( skinH( vMapUv - ex ) - skinH( vMapUv + ex ), skinH( vMapUv - ey ) - skinH( vMapUv + ey ) ) * ( 0.62 + 0.6 * lipM ), -0.4, 0.4 );
          #endif
          normal = normalize( normal + ( Tn * pn.x + Bn * pn.y ) * near );
        }`).replace(`#include <clearcoat_normal_fragment_maps>`,`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
 clearcoatNormal = normal;
#endif`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat *= 0.35 + 1.5 * oil + 1.6 * lipM + 2.0 * uWet;
#endif`).replace(`#include <lights_physical_pars_fragment>`,ig.lights_physical_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`vec3 irradiance = dotNL * directLight.color;`+_3).replace(`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );`,`reflectedLight.directDiffuse += irradianceS * BRDF_Lambert( material.diffuseColor );`)).replace(`#include <aomap_fragment>`,`
        float aoS = smoothstep( 0.0, 0.85, vRegion.z );
        reflectedLight.indirectDiffuse *= mix( vec3( aoS ), pow( vec3( aoS ), vec3( 0.55, 0.9, 1.0 ) ), 0.8 );
        reflectedLight.indirectSpecular *= aoS * aoS; reflectedLight.directSpecular *= mix( 0.2, 1.0, aoS );`)},i.customProgramCacheKey=()=>`skin3`+t,{mat:i,u:r}}var y3={dark:[2890253,1116421],brown:[4664086,1838856],green:[8358485,3029542],blue:[8298424,2902627],grey:[0x98a3a6,4016720]};function b3(e,t){let n=new Ef({roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.55,specularIntensity:.4});return n.onBeforeCompile=n=>{n.uniforms.uR={value:e},n.uniforms.uIn={value:new X(y3[t][0])},n.uniforms.uOut={value:new X(y3[t][1])},n.uniforms.uPores={value:g3()},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vEye; varying vec3 vEyeV;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vEye = position; vEyeV = ( inverse( modelViewMatrix ) * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz - position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEye; varying vec3 vEyeV; uniform float uR; uniform vec3 uIn, uOut; uniform sampler2D uPores;`).replace(`#include <map_fragment>`,`
        vec3 ed = vEye / uR; vec2 ev = normalize( vEyeV ).xy;
        float R = 0.0585 / uR, rr = length( ed.xy ), lim = smoothstep( R * 1.06, R * 0.93, rr );
        // 虹膜在角膜后面一点
        vec2 ip = ed.xy - ev * R * 0.16 * smoothstep( R, R * 0.5, rr ); float ir = length( ip ) / R, ia = atan( ip.y, ip.x ) / 6.2832;
        float fib = texture2D( uPores, vec2( ia * 5.0, ir * 0.22 + 0.1 ) ).a * 0.6 + texture2D( uPores, vec2( ia * 11.0, ir * 0.35 ) ).a * 0.4;
        vec3 irc = mix( uIn, uOut, smoothstep( 0.35, 1.0, ir + ( fib - 0.55 ) * 0.5 ) ) * ( 0.55 + 0.9 * fib );
        irc *= mix( 1.0, 0.28, smoothstep( 0.76, 1.0, ir ) ); irc *= 1.0 + 0.7 * smoothstep( 0.2, -0.8, ip.y / R );
        irc = mix( irc, vec3( 0.004 ), smoothstep( 0.44, 0.36, ir ) );
        float vein = smoothstep( 0.62, 0.35, texture2D( uPores, ed.xy * vec2( 0.7, 2.2 ) + 0.4 ).a ) * smoothstep( 0.45, 0.95, rr );
        vec3 scl = mix( vec3( 0.62, 0.565, 0.53 ), vec3( 0.58, 0.36, 0.31 ), clamp( smoothstep( 0.55, 1.0, abs( ed.x ) ) * 0.75 + vein * 0.22, 0.0, 1.0 ) );
        diffuseColor.rgb = mix( scl, irc, lim );
        // 眼皮、睫毛投在眼球上的影
        diffuseColor.rgb *= mix( 0.34, 1.0, smoothstep( 0.52, 0.12, ed.y ) ) * mix( 0.7, 1.0, smoothstep( -0.62, -0.3, ed.y ) ) * mix( 1.0, 0.62, smoothstep( 0.6, 0.98, abs( ed.x ) ) );`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor = mix( 0.32, 0.5, lim );`)},n.customProgramCacheKey=()=>`eye3`,n}function x3(e){let t=e.repeat??6,n=new X(e.color),r=!!e.folds,i=e.fold??1.2,a=e.normalScale??.8,o=new Ef({color:n,map:e.photo??null,normalMap:e.folds??e.weave,roughness:e.rough??.92,sheen:e.sheen??.3,sheenRoughness:.55,sheenColor:n.clone().lerp(new X(0xffffff),.4),side:2,envMapIntensity:.8});return o.onBeforeCompile=n=>{n.uniforms.uWeave={value:e.weave},n.uniforms.uFab={value:new q(t,i,a)},n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uWeave; uniform vec3 uFab;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        ${r?`diffuseColor.rgb *= mix( 0.5, 1.06, smoothstep( 0.12, 0.9, texture2D( normalMap, vNormalMapUv ).b ) );`:``}`).replace(`#include <normal_fragment_maps>`,`
        vec3 fn = vec3( 0.0, 0.0, 1.0 ); ${r?`fn.xy = ( texture2D( normalMap, vNormalMapUv ).xy * 2.0 - 1.0 ) * uFab.y;`:``}
        float wf = 1.0 - smoothstep( 0.15, 0.6, fwidth( vNormalMapUv.x * uFab.x ) * 24.0 );
        fn.xy += ( texture2D( uWeave, vNormalMapUv * uFab.x ).xy * 2.0 - 1.0 ) * uFab.z * mix( 0.25, 1.0, wf );
        normal = normalize( tbn * normalize( fn ) );`)},o.customProgramCacheKey=()=>`fabric3`+r,o}var S3={chen:`dark`,lin:`dark`,zhao:`dark`,marcus:`dark`,mila:`green`,ivan:`blue`,helen:`grey`},C3=new dm,w3=new Map;function T3(e,t=!1){let n=`wear/`+e,r=w3.get(n);return r||(r=C3.load(`tex/${n}.jpg`),r.flipY=!1,r.anisotropy=8,t&&(r.colorSpace=ct),w3.set(n,r)),r}var E3={tee:{weave:`cotton_jersey_nor_gl`,repeat:16,grain:.6,sheen:.3,gain:0,fold:2.2},shirt:{weave:`crepe_satin_nor_gl`,repeat:14,grain:.35,sheen:.15,gain:1,fold:1.4},cable:{weave:`cotton_jersey_nor_gl`,repeat:16,grain:0,sheen:.45,gain:1.9,fold:1.3},jeans:{weave:`denim_fabric_nor_gl`,repeat:24,grain:.5,sheen:.1,gain:0,fold:1.4},jacket:{weave:`denim_fabric_nor_gl`,repeat:22,grain:.55,sheen:.2,gain:1.9,fold:1.4}},e6=new X(4154500);function t6(e,t,n=!1){let r=E3[e],i=new X(t),a={weave:n6(r.weave),folds:T3(e+`_n`),repeat:r.repeat,normalScale:r.grain,sheen:r.sheen,fold:r.fold};return n?(i.setRGB(...[`r`,`g`,`b`].map(e=>Math.min(1.6,.2+.8*(i[e]/e6[e])))),x3({...a,color:i,photo:T3(e,!0)})):(e===`shirt`&&i.lerp(new X(0xffffff),.5),r.gain?x3({...a,color:i.multiplyScalar(r.gain),photo:T3(e,!0)}):x3({...a,color:i}))}function n6(e,n=!1){let r=e+n,i=w3.get(r);return i||(i=C3.load(`tex/${e}.jpg`),i.wrapS=i.wrapT=t,i.anisotropy=8,n&&(i.colorSpace=ct),w3.set(r,i)),i}var r6=new Map;function i6(e){let t=r6.get(e);return t||r6.set(e,t=a6(e)),t}async function a6(e){let t=`models/people/${e}`,[n,r,i]=await Promise.all([new m2().loadAsync(t+`.glb`),fetch(t+`.json`).then(e=>e.json()),fetch(t+`.bin`).then(e=>e.arrayBuffer())]),a=e=>new Float32Array(i,e[0],e[1]),o=e=>({n:e.pos[1]/3,pos:a(e.pos),nor:a(e.nor),morph:a(e.morph),dir:e.dir&&a(e.dir)}),s=e=>({lo:e.lo,n:e.n,cell:e.cell,range:e.range,data:new Int16Array(i,e.data[0],e.data[1])});return{id:e,gender:r.gender,center:new q(...r.center),height:r.height,morphs:r.morphs,beard:r.beard,skin:new X().setRGB(r.skin[0],r.skin[1],r.skin[2],ct),roots:{scalp:o(r.arrays.scalp),beard:r.arrays.beard&&o(r.arrays.beard),brow:o(r.arrays.brow)},grids:{head:s(r.grids.head),torso:s(r.grids.torso)},wear:r.wear??{shirt:`tee`,pants:`jeans`},eyes:r.eyes,joints:r.joints,scene:n.scene}}var o6={stand:{dir:{upperarm:[.2,-1,-.02],lowerarm:[.08,-1,.2],hand:[0,-1,.12]},curl:24},sit:{rot:{spine_01:[-3,0,0],spine_02:[2,0,0]},dir:{thigh:[.08,-.1,1],calf:[-.02,-1,.16],foot:[.12,-.36,1],upperarm:[.36,-1,.1],lowerarm:[.17,-.2,1],hand:[.02,-.3,1]},twist:{lowerarm:40,hand:38},curl:26},wait:{rot:{spine_01:[-6,0,0],spine_02:[4,0,0],neck_01:[6,0,0]},dir:{thigh:[.12,-.04,1],calf:[.02,-1,.05],foot:[.12,-.42,1],upperarm:[.12,-1,.1],lowerarm:[-.16,-.52,1],hand:[-.12,-.24,1]},twist:{lowerarm:40,hand:38},curl:20},lounge:{rot:{spine_01:[-8,0,0],neck_01:[6,0,0]},dir:{thigh:[.1,-.05,1],calf:[.02,-.14,1],foot:[.16,.75,.7],upperarm:[.36,-1,-.3],lowerarm:[.06,-1,.12],hand:[.05,-.6,.8]},curl:14},wash:{rot:{pelvis:[-62,0,0],spine_01:[-4,0,0],neck_01:[-8,0,0],head:[-8,0,0]},dir:{thigh:[.12,-.2,1],calf:[.02,-.2,1],foot:[.16,.75,.7],upperarm:[.3,-.75,.55],lowerarm:[-.45,-.1,.9],hand:[-.7,-.2,.7]},curl:28},work:{rot:{spine_02:[6,0,0],neck_01:[12,0,0],head:[8,0,0]},dir:{upperarm:[.32,-.8,.5],lowerarm:[-.12,.25,1],hand:[-.2,0,1]},curl:38}},s6=new mn,c6=new mn,l6=new vr,u6=new q,d6=new q,f6=new mn,p6=Math.PI/180,m6=class{root=new di;model;rig={};head;spine;headFrame=new Y;chestFrame=new Y;face={};u;eyes=[];gaze={yaw:0,pitch:0};headInv;chestInv;morphIdx=[];names;eyeRest=[];materials={};pelvisRest=new q;lift=0;data;constructor(e,t){this.data=e,this.model=f2(e.scene),this.root.add(this.model),this.root.updateMatrixWorld(!0);let{mat:n,u:r}=v3(null),i=v3(null,`body`,r).mat;this.u=r;let a=new X(1380366);r.uScalp.value.copy(e.skin).lerp(a,.8),r.uBeard.value.copy(r.uScalp.value),this.names=e.morphs,this.model.traverse(r=>{let a=r;if(r.isBone){let e=r.parent.getWorldQuaternion(new mn);this.rig[r.name]={bone:r,L:r.quaternion.clone(),Bp:e,BpI:e.clone().invert(),pos:r.position.clone(),q:new mn,target:new mn}}if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material,s=o.name.replace(/\.\d+$/,``);if(s===`skin`||s===`bodyskin`){let e=s===`skin`?n:i;if(e.map||(e.map=o.map,e.map&&(e.map.anisotropy=8)),!a.geometry.attributes._region){let e=a.geometry.attributes.position.count,t=new Float32Array(e*4);for(let n=0;n<e;n++)t[n*4+2]=1;a.geometry.setAttribute(`_region`,new Ea(t,4))}a.material=e}else s===`eye`?a.material=b3(e.eyes.L.r,S3[e.id]??`brown`):s===`shirt`?a.material=t6(e.wear.shirt,t.shirt):s===`pants`?a.material=t6(e.wear.pants,t.pants,t.jeans):s===`lashes`?(a.material=new os({map:o.map,color:5915192,transparent:!0,depthWrite:!1,alphaTest:.03,side:2}),a.castShadow=a.receiveShadow=!1):s===`teeth`?a.material=new Ef({map:o.map,roughness:.3,color:o.map?0xcfc6ba:0xb8ab98,envMapIntensity:.25,clearcoat:.4}):s===`tongue`?a.material=new Ef({map:o.map,roughness:.35,color:o.map?0xb0756c:8206901,envMapIntensity:.25}):s===`shoes`&&(a.material=new Ef({map:o.map,roughness:.55,side:2}));this.materials[s]=a.material,a.morphTargetDictionary&&this.morphIdx.push({mesh:a,idx:this.names.map(e=>a.morphTargetDictionary[e]??-1)}),/^eye[LR]/.test(r.name)&&(this.eyes.push(r),this.eyeRest.push(r.quaternion.clone()))});for(let e of this.names)this.face[e]=0;this.head=this.rig.head.bone,this.spine=this.rig.spine_03.bone;let o=new Y().makeTranslation(e.center);this.headInv=this.head.matrixWorld.clone().invert().multiply(o),this.chestInv=this.spine.matrixWorld.clone().invert().multiply(o),this.pelvisRest.copy(this.rig.pelvis.bone.position),this.setPose(o6.stand,!0)}setPose(e,t=!1){let n={};for(let r in this.rig){let i=this.rig[r],a=n[i.bone.parent.name]??f6,o=r.endsWith(`_l`)?1:r.endsWith(`_r`)?-1:0,s=o?r.slice(0,-2):r,c=e.rot?.[r]??e.rot?.[s],l=e.dir?.[r]??e.dir?.[s];if(i.target.identity(),c&&i.target.setFromEuler(l6.set(c[0]*p6,c[1]*p6*(o||1),c[2]*p6*(o||1),`XYZ`)),l){let t=this.data.joints[r];u6.set(t.tail[0]-t.head[0],t.tail[1]-t.head[1],t.tail[2]-t.head[2]).normalize().applyQuaternion(a),d6.set(l[0]*(e.dir[r]?1:o||1),l[1],l[2]).normalize(),s6.setFromUnitVectors(u6,d6);let n=e.twist?.[s];n&&s6.premultiply(c6.setFromAxisAngle(d6,n*p6*(o||1))),i.target.copy(a).invert().multiply(s6).multiply(a)}e.curl&&this.curlFinger(r,s,e.curl,i.target),n[r]=new mn().multiplyQuaternions(a,i.target),t&&i.q.copy(i.target)}t&&this.applyBones()}curlFinger(e,t,n,r){let i=/^(index|middle|ring|pinky|thumb)_0([123])$/.exec(t);if(!i)return;let a=e.slice(-2),o=this.data.joints,s=(e,t)=>new q(...o[e+a][t]),c=s(`hand`,`head`),l=s(`index_01`,`head`).sub(s(`pinky_01`,`head`)).normalize(),u=s(`middle_01`,`head`).sub(c).normalize(),d=new q().crossVectors(u,l).normalize();s(`thumb_03`,`tail`).sub(c).dot(d)<0&&d.negate();let f=l;new q().crossVectors(f,u).dot(d)<0&&f.negate();let p=i[1]===`thumb`?.35:{index:.8,middle:.95,ring:1.05,pinky:1.1}[i[1]];r.premultiply(s6.setFromAxisAngle(f,n*p*p6))}blendPose(e,t=7){let n=1-Math.exp(-e*t);for(let e in this.rig)this.rig[e].q.slerp(this.rig[e].target,n)}extra={};addRot(e,t,n,r){(this.extra[e]??=new mn).multiply(c6.setFromEuler(l6.set(t,n,r,`YXZ`)))}applyBones(){for(let e in this.rig){let t=this.rig[e],n=this.extra[e];s6.copy(t.q),n&&s6.premultiply(n),t.bone.quaternion.copy(t.BpI).multiply(s6).multiply(t.Bp).multiply(t.L)}for(let e in this.extra)this.extra[e].identity();let e=this.rig.pelvis;e.bone.position.copy(this.pelvisRest).add(new q(0,this.lift,0).applyQuaternion(e.BpI)),this.root.updateMatrixWorld(!0),this.headFrame.multiplyMatrices(this.head.matrixWorld,this.headInv),this.chestFrame.multiplyMatrices(this.spine.matrixWorld,this.chestInv)}applyFace(){for(let{mesh:e,idx:t}of this.morphIdx)for(let n=0;n<t.length;n++)t[n]>=0&&(e.morphTargetInfluences[t[n]]=this.face[this.names[n]]);let e=s6.copy(this.rig.head.Bp).multiply(this.rig.head.L),t=c6.copy(e).invert(),n=new mn().setFromEuler(l6.set(this.gaze.pitch,this.gaze.yaw,0,`YXZ`)),r=t.multiply(n).multiply(e);for(let e=0;e<this.eyes.length;e++)this.eyes[e].quaternion.copy(r).multiply(this.eyeRest[e])}joint(e,t=new q){return t.setFromMatrixPosition(this.rig[e].bone.matrixWorld)}headWorld(e=new q){return e.set(0,0,0).applyMatrix4(this.headFrame)}dispose(){this.root.removeFromParent();for(let e in this.materials)this.materials[e].dispose()}},h6=new Float64Array(3),g6=class{n;pos;prev;vel;w;ea;eb;rest;soft;mask;goal;pull;thick=.07;gravity=70;drag=1.6;mu=.35;floorY=.03;speed=0;ignore=1;balls=new Float64Array(8);held=[];heldOff=[];hand=new Float64Array(3);constructor(e,t){let n=this.n=e.length/3;this.pos=e.slice(),this.prev=e.slice(),this.vel=new Float32Array(n*3),this.w=new Float32Array(n).fill(1),this.goal=e.slice(),this.pull=new Float32Array(n),this.mask=new Uint32Array(n),this.ea=new Uint16Array(t.map(e=>e[0])),this.eb=new Uint16Array(t.map(e=>e[1])),this.soft=new Float32Array(t.map(e=>e[2])),this.rest=new Float32Array(t.length),this.measure(e)}measure(e,t=1){for(let n=0;n<this.rest.length;n++){let r=this.ea[n]*3,i=this.eb[n]*3;this.rest[n]=Math.hypot(e[r]-e[i],e[r+1]-e[i+1],e[r+2]-e[i+2])*t}}grab(e,t){this.release();for(let n=0;n<this.n;n++){let r=this.pos[n*3]-e[0],i=this.pos[n*3+1]-e[1],a=this.pos[n*3+2]-e[2];r*r+i*i+a*a<t*t&&(this.held.push(n),this.heldOff.push(r*.55,i*.55,a*.55))}for(let t=0;t<3;t++)this.hand[t]=e[t];return this.held.length}release(){this.held.length=this.heldOff.length=0}update(e,t,n,r=9){e=Math.min(e,1/30);let i=e/r,{pos:a,prev:o,vel:s,w:c,n:l,ea:u,eb:d,rest:f,soft:p,goal:m,pull:h,mask:g}=this;t&&this.findNear(t,e);let _=Math.exp(-this.drag*i),v=1/i,y=v*v,b=0,x=0,S=0,C=n?.active?n:null;for(let e=0;e<r;e++){for(let t=0;t<l;t++){let n=t*3;if(o[n]=a[n],o[n+1]=a[n+1],o[n+2]=a[n+2],c[t]===0){let t=1/(r-e);a[n]+=(m[n]-a[n])*t,a[n+1]+=(m[n+1]-a[n+1])*t,a[n+2]+=(m[n+2]-a[n+2])*t;continue}if(C){let e=a[n]-C.p[0],t=a[n+1]-C.p[1],r=a[n+2]-C.p[2],i=e*C.d[0]+t*C.d[1]+r*C.d[2];if(b=x=S=0,i>0){let n=.3+i*.3,a=e*e+t*t+r*r-i*i,o=420*Math.exp(-1.4*a/(n*n))/(1+i*i/6);b=C.d[0]*o,x=C.d[1]*o,S=C.d[2]*o}}s[n]=(s[n]+b*i)*_,s[n+1]=(s[n+1]+(x-this.gravity)*i)*_,s[n+2]=(s[n+2]+S*i)*_,a[n]+=s[n]*i,a[n+1]+=s[n+1]*i,a[n+2]+=s[n+2]*i;let l=h[t];l>0&&(a[n]+=(m[n]-a[n])*l,a[n+1]+=(m[n+1]-a[n+1])*l,a[n+2]+=(m[n+2]-a[n+2])*l)}this.held.forEach((e,t)=>{let n=e*3;for(let e=0;e<3;e++)a[n+e]+=(this.hand[e]+this.heldOff[t*3+e]-a[n+e])*.5});for(let e=0;e<f.length;e++){let t=u[e],n=d[e],r=c[t],i=c[n],o=r+i;if(o===0)continue;let s=t*3,l=n*3,m=a[s]-a[l],h=a[s+1]-a[l+1],g=a[s+2]-a[l+2],_=Math.sqrt(m*m+h*h+g*g)+1e-9,v=(_-f[e])/_/(o+p[e]*y),b=m*v,x=h*v,S=g*v;a[s]-=b*r,a[s+1]-=x*r,a[s+2]-=S*r,a[l]+=b*i,a[l+1]+=x*i,a[l+2]+=S*i}for(let e=0;e<l;e++){let n=e*3;if(c[e]!==0){if(t){let r=g[e];for(;r;){let e=31-Math.clz32(r&-r);r&=r-1;let i=t.distance(e,a[n],a[n+1],a[n+2],h6)+t.inflate[e]-this.thick;i<0&&this.contact(n,-i,h6[0],h6[1],h6[2])}}for(let e=0;e<8;e+=4){let t=this.balls,r=t[e+3]+this.thick,i=a[n]-t[e],o=a[n+1]-t[e+1],s=a[n+2]-t[e+2],c=i*i+o*o+s*s;if(r>.2&&c<r*r){let e=Math.sqrt(c)+1e-6;this.contact(n,r-e,i/e,o/e,s/e)}}a[n+1]<this.floorY&&this.contact(n,this.floorY-a[n+1],0,1,0)}}for(let e=0;e<l*3;e++){let t=(a[e]-o[e])*v;s[e]=t>60?60:t<-60?-60:t}}let w=0;for(let e=0;e<l*3;e++)w=Math.max(w,Math.abs(s[e]));this.speed=w}setHead(e){let t=e.elements,n=this.balls;[[0,.02,-.05,.95],[0,-.72,.25,.52]].forEach(([e,r,i,a],o)=>{for(let a=0;a<3;a++)n[o*4+a]=t[a]*e+t[4+a]*r+t[8+a]*i+t[12+a];n[o*4+3]=a})}contact(e,t,n,r,i){let{pos:a,prev:o}=this,s=Math.max(0,(a[e]-o[e])*n+(a[e+1]-o[e+1])*r+(a[e+2]-o[e+2])*i);a[e]+=n*t,a[e+1]+=r*t,a[e+2]+=i*t;let c=a[e]-o[e],l=a[e+1]-o[e+1],u=a[e+2]-o[e+2],d=c*n+l*r+u*i;c-=n*d,l-=r*d,u-=i*d;let f=Math.hypot(c,l,u),p=this.mu*t*2.2+1e-5,m=f<=p?1:p/f;a[e]-=c*m,a[e+1]-=l*m,a[e+2]-=u*m;let h=d-s;h>0&&(o[e]+=n*h,o[e+1]+=r*h,o[e+2]+=i*h)}findNear(e,t){let{pos:n,vel:r,mask:i}=this;for(let a=0;a<this.n;a++){let o=a*3,s=.25+(Math.abs(r[o])+Math.abs(r[o+1])+Math.abs(r[o+2]))*t,c=0;for(let t=0;t<e.n;t++){if(!e.on[t]||this.ignore>>t&1)continue;let r=n[o]-e.bc[t*3],i=n[o+1]-e.bc[t*3+1],a=n[o+2]-e.bc[t*3+2],l=e.br[t]+s;r*r+i*i+a*a<l*l&&e.distance(t,n[o],n[o+1],n[o+2],h6)<s&&(c|=1<<t)}i[a]=c}}raycast(e,t,n){let r=this.pos,i=1/0;for(let a=0;a<n.length;a+=3){let o=n[a]*3,s=n[a+1]*3,c=n[a+2]*3,l=r[s]-r[o],u=r[s+1]-r[o+1],d=r[s+2]-r[o+2],f=r[c]-r[o],p=r[c+1]-r[o+1],m=r[c+2]-r[o+2],h=t[1]*m-t[2]*p,g=t[2]*f-t[0]*m,_=t[0]*p-t[1]*f,v=l*h+u*g+d*_;if(Math.abs(v)<1e-9)continue;let y=1/v,b=e[0]-r[o],x=e[1]-r[o+1],S=e[2]-r[o+2],C=y*(b*h+x*g+S*_);if(C<0||C>1)continue;let w=x*d-S*u,T=S*l-b*d,E=b*u-x*l,D=y*(t[0]*w+t[1]*T+t[2]*E);if(D<0||C+D>1)continue;let O=y*(f*w+p*T+m*E);O>.01&&O<i&&(i=O)}return i}},_6=new q,v6=new Map,y6=e=>{let t=v6.get(e);return t||v6.set(e,t=new m2().loadAsync(`models/people/${e}_coat.glb`).then(e=>e.scene,()=>null)),t},b6=class{state=`off`;hook=null;tearAt=1.9;cloth;mesh=null;skin=null;idx=new Uint16Array;map=new Uint16Array;first=new Uint16Array;tri=new Uint16Array;live=!1;calm=0;fall=0;person=null;scene;constructor(e){this.scene=e,this.cloth=new g6(new Float32Array(9),[])}get worn(){return this.state===`on`}async wear(e,t){this.remove();let n=await y6(e.data.id);if(!n)return!1;let r=null;if(n.traverse(e=>{e.isSkinnedMesh&&(r=e)}),!r)return!1;let i=r,a=i.skeleton.bones.map(t=>e.rig[t.name].bone),o=t6(`jacket`,t),s=new lc(i.geometry,o);return s.bind(new mc(a,i.skeleton.boneInverses),i.bindMatrix),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,e.model.add(s),this.skin=s,this.person=e,this.state=`on`,this.live=!1,this.calm=0,this.fall=0,this.build(i.geometry),!0}build(e){let t=e.attributes.position,n=t.count,r=new Map,i=[];this.map=new Uint16Array(n),this.idx=e.index.array;for(let e=0;e<n;e++){let n=`${t.getX(e).toFixed(3)},${t.getY(e).toFixed(3)},${t.getZ(e).toFixed(3)}`,a=r.get(n);a===void 0&&(a=i.length,r.set(n,a),i.push(e)),this.map[e]=a}this.first=new Uint16Array(i),this.tri=new Uint16Array(this.idx.length);for(let e=0;e<this.idx.length;e++)this.tri[e]=this.map[this.idx[e]];let a=new Float32Array(i.length*3);i.forEach((e,n)=>{a[n*3]=t.getX(e),a[n*3+1]=t.getY(e),a[n*3+2]=t.getZ(e)});let o=new Map,s=[],c=i.length;for(let e=0;e<this.tri.length;e+=3)for(let t=0;t<3;t++){let n=this.tri[e+t],r=this.tri[e+(t+1)%3],i=this.tri[e+(t+2)%3];if(n===r)continue;let a=Math.min(n,r)*c+Math.max(n,r),l=o.get(a);l===void 0?(o.set(a,i),s.push([n,r,1e-7])):l!==i&&s.push([l,i,12e-6])}this.cloth=new g6(a,s),this.cloth.thick=.06,this.cloth.gravity=60,this.cloth.drag=2.4}skinned(e){let t=this.skin;for(let n=0;n<this.first.length;n++)t.getVertexPosition(this.first[n],_6),_6.applyMatrix4(t.matrixWorld).toArray(e,n*3)}wakeUp(){if(this.live||!this.skin)return;let e=this.cloth;if(this.skinned(e.pos),e.prev.set(e.pos),e.goal.set(e.pos),e.vel.fill(0),e.measure(e.pos),e.w.fill(1),e.pull.fill(.12),this.live=!0,this.calm=0,!this.mesh){let e=new _o,t=this.map.length;e.setAttribute(`position`,new Ea(new Float32Array(t*3),3).setUsage(mt)),e.setAttribute(`uv`,this.skin.geometry.attributes.uv),e.setIndex(new Ea(this.idx,1)),this.mesh=new ws(e,this.skin.material),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}this.mesh.visible=!0,this.skin.visible=!1,this.draw()}draw(){let e=this.mesh.geometry.attributes.position.array,t=this.cloth.pos,n=this.map;for(let r=0;r<n.length;r++){let i=n[r]*3;e[r*3]=t[i],e[r*3+1]=t[i+1],e[r*3+2]=t[i+2]}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}raycast(e,t){return this.state===`off`||this.state===`hung`||!this.skin?1/0:(this.live||this.skinned(this.cloth.pos),this.cloth.raycast(e,t,this.tri))}grab(e){this.wakeUp();let t=this.cloth,n=t.grab(e,.6);for(let n=0;n<t.n;n++){let r=n*3,i=Math.hypot(t.pos[r]-e[0],t.pos[r+1]-e[1],t.pos[r+2]-e[2]);t.pull[n]=this.state===`on`?.16*Math.min(1,Math.max(0,(i-1)/3))**1.5:0}return this.calm=0,n}release(){this.cloth.release(),this.calm=0}get strain(){let e=this.cloth;if(!e.held.length)return 0;let t=0;for(let n of e.held){let r=n*3;t+=Math.hypot(e.hand[0]-e.goal[r],e.hand[1]-e.goal[r+1],e.hand[2]-e.goal[r+2])}return Math.max(0,t/e.held.length-.6)*.8}tear(){this.state===`on`&&(this.state=`loose`,this.cloth.pull.fill(0),this.fall=0)}hang(e,t){let n=this.cloth,r=n.pos;this.skinned(r);let i=0,a=0;for(let e=0;e<n.n;e++)i+=r[e*3]/n.n,a+=r[e*3+2]/n.n;let o=Math.cos(Math.PI-t),s=Math.sin(Math.PI-t),c=0,l=-1/0;for(let e=0;e<n.n;e++){let t=e*3,n=r[t]-i,u=r[t+2]-a;r[t]=n*o+u*s,r[t+2]=-n*s+u*o;let d=r[t+1]+r[t+2]*.5-Math.abs(r[t])*.6;d>l&&(l=d,c=t)}let u=e.x-r[c],d=e.y-r[c+1],f=e.z-r[c+2];for(let e=0;e<n.n;e++){let t=e*3;r[t]+=u,r[t+1]+=d,r[t+2]+=f}n.prev.set(r),n.vel.fill(0),n.pull.fill(0),n.balls.fill(0),n.grab([e.x,e.y,e.z],.45),this.state=`hung`,this.fall=0,this.draw()}putOn(){this.state===`hung`&&this.skin&&(this.cloth.release(),this.state=`on`,this.live=!1,this.mesh&&(this.mesh.visible=!1),this.skin.visible=!0)}update(e,t,n){if(!this.live||this.state===`off`)return;let r=this.cloth;if(this.state===`hung`){if((this.fall+=e)>4)return;r.update(e,null,null,7);let t=this.hook.z+.9;for(let e=0;e<r.n;e++)r.pos[e*3+2]>t&&(r.pos[e*3+2]=t);this.draw()}else{if(this.state===`on`&&this.skinned(r.goal),this.state===`on`&&!r.held.length)for(let t=0;t<r.n;t++)r.pull[t]=Math.min(.3,r.pull[t]+e*.16);r.update(e,this.state===`on`?t:null,n,7),this.draw(),r.held.length?this.calm=this.fall=0:(this.calm+=e,this.state===`on`&&this.calm>2&&(this.live=!1,this.mesh.visible=!1,this.skin.visible=!0),this.state===`loose`&&(this.fall+=e)>(this.hook?.55:1.6)&&(this.hook?this.hang(this.hook,this.person.root.rotation.y):this.remove()))}}remove(){this.skin?.removeFromParent(),this.mesh?.removeFromParent(),this.mesh?.geometry.dispose(),(this.skin?.material)?.dispose(),this.skin=null,this.mesh=null,this.person=null,this.state=`off`,this.live=!1,this.cloth.release(),this.person}},x6={a:[780,1220,2550],e:[560,1780,2500],i:[300,2250,2950],o:[480,860,2450],u:[330,780,2300],m:[250,1050,2200],y:[520,1450,2450]},S6={hello:[[`a`,1.05,1.25,.13],[`i`,1.25,1,.2]],bye:[[`a`,1.2,1.05,.15],[`a`,1,1.2,.24]],happy:[[`m`,1,1.15,.1],[`a`,1.25,1.45,.16],[`a`,1.4,1.1,.28]],wow:[[`u`,1,1.25,.12],[`a`,1.35,1.6,.22],[`o`,1.5,1,.3]],ouch:[[`a`,1.75,2.05,.09],[`i`,1.95,1.25,.24]],hmm:[[`m`,.95,.9,.16],[`m`,.92,1.02,.28]],laugh:[[`e`,1.35,1.3,.08],[`e`,1.45,1.35,.08],[`e`,1.4,1.25,.08],[`e`,1.3,1.1,.1]],sigh:[[`e`,1.05,.72,.5]],angry:[[`e`,1,1.25,.12],[`a`,1.4,1.2,.14],[`o`,1.3,.85,.26]],scream:[[`a`,1.7,2.7,.1],[`a`,2.75,2.5,.34],[`e`,2.4,1.5,.3]],sad:[[`o`,1,1.05,.16],[`u`,1,.7,.42]],talk:[[`e`,1,1.05,.1],[`a`,1.08,1,.12],[`i`,1.1,1.05,.1],[`o`,1,.92,.15]],yawn:[[`a`,.8,1.2,.5],[`a`,1.2,.6,.6]],ask:[[`y`,1,1.05,.12],[`a`,1.05,1,.12],[`e`,1.1,1.45,.22]]},C6=e=>{try{return localStorage.getItem(e)}catch{return null}},w6=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},T6=class{ctx=null;master;room;noise;loops={};_muted=C6(`mute`)===`1`;volume=Number(C6(`vol`)??.8);radioTimer=0;beat=0;radioOn=!0;last={};get muted(){return this._muted}set muted(e){this._muted=e,w6(`mute`,e?`1`:`0`),this.applyVolume()}setVolume(e){this.volume=e,w6(`vol`,String(e)),this.applyVolume()}applyVolume(){this.ctx&&this.master.gain.setTargetAtTime(this._muted?0:this.volume,this.ctx.currentTime,.03)}start(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=this._muted?0:this.volume;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.18,this.master.connect(t).connect(e.destination);let n=e.sampleRate*2,r=(this.noise=e.createBuffer(1,n,e.sampleRate)).getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;let i=e.createBuffer(2,e.sampleRate*.5,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*Math.exp(-e/t.length*7.5)*(e<200?e/200:1)}let a=e.createConvolver();a.buffer=i;let o=e.createGain();o.gain.value=.32,this.room=e.createGain(),this.room.connect(this.master),this.room.connect(a).connect(o).connect(this.master),this.buildLoops(),this.radioTimer=window.setInterval(()=>this.radio(),430)}src(e=!1){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=e,t}hiss(e,t,n,r,i,a,o,s=.002){let c=this.ctx,l=this.src(!0),u=c.createBiquadFilter(),d=c.createGain();u.type=n,u.Q.value=a,u.frequency.setValueAtTime(r,e),u.frequency.exponentialRampToValueAtTime(Math.max(30,i),e+t),d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(o,e+s),d.gain.exponentialRampToValueAtTime(4e-4,e+t),l.connect(u).connect(d).connect(this.room),l.start(e,Math.random()*1.5),l.stop(e+t+.02)}tone(e,t,n,r,i,a=`sine`,o=this.room){let s=this.ctx,c=s.createOscillator(),l=s.createGain();c.type=a,c.frequency.setValueAtTime(n,e),c.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+t),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(i,e+.004),l.gain.exponentialRampToValueAtTime(3e-4,e+t),c.connect(l).connect(o),c.start(e),c.stop(e+t+.02)}gate(e,t){if(!this.ctx||this._muted)return!1;let n=this.ctx.currentTime;return n-(this.last[e]??-9)<t?!1:(this.last[e]=n,!0)}snip(e){if(!this.gate(`snip`,.05))return;let t=this.ctx.currentTime,n=Math.min(1,e/40),r=1+(Math.random()-.5)*.12;if(this.hiss(t,.05,`bandpass`,5200*r,3800,2.5,.13),this.hiss(t+.055,.035,`highpass`,6500,7500,1,.2),this.tone(t+.058,.09,4300*r,4100*r,.03),this.tone(t+.058,.13,6900*r,6700*r,.014),e){this.hiss(t+.035,.05+.06*n,`bandpass`,2600,1500,1.2,.18+.32*n);for(let e=0;e<2+n*5;e++)this.hiss(t+.04+Math.random()*.05,.012,`highpass`,3e3,5e3,1,.12*n)}}comb(e){this.gate(`comb`,.045)&&this.hiss(this.ctx.currentTime,.06,`bandpass`,2100+e*900,3300,1.6,Math.min(.1,e*.05),.012)}brush(e){this.gate(`brush`,.07)&&this.hiss(this.ctx.currentTime,.12,`bandpass`,1500,2600,.8,Math.min(.12,e*.06),.03)}razor(e){this.gate(`razor`,.05)&&this.hiss(this.ctx.currentTime,.075,`bandpass`,3600+Math.random()*900,4600,3,Math.min(.14,.04+e*.06),.01)}spray(){if(this.gate(`spray`,.16)){let e=this.ctx.currentTime;this.tone(e,.03,240,120,.06,`triangle`),this.hiss(e+.015,.17,`highpass`,3800,6800,.7,.26,.012)}}can(){this.gate(`can`,.09)&&this.hiss(this.ctx.currentTime,.16,`highpass`,5200,5600,.5,.13,.03)}squish(){if(this.gate(`squish`,.09)){let e=this.ctx.currentTime;this.hiss(e,.1,`bandpass`,700+Math.random()*500,1500,3,.16,.02)}}cloth(e){this.gate(`cloth`,.06)&&this.hiss(this.ctx.currentTime,.16,`bandpass`,750+e*400,420,.7,Math.min(.2,e*.07),.03)}rip(){if(!this.gate(`rip`,.3))return;let e=this.ctx.currentTime;this.hiss(e,.2,`bandpass`,3200,1500,.9,.42,.006);for(let t=0;t<9;t++)this.hiss(e+t*.017+Math.random()*.012,.014,`highpass`,2600+Math.random()*2400,2200,1.5,.3,.001);this.tone(e,.09,190,90,.16,`triangle`)}cloak(){if(!this.gate(`cloak`,.2))return;let e=this.ctx.currentTime;this.hiss(e,.42,`bandpass`,420,1300,.6,.42,.14),this.hiss(e+.3,.3,`bandpass`,900,380,.7,.2,.05)}pick(){if(this.gate(`pick`,.03)){let e=this.ctx.currentTime;this.tone(e,.05,900,620,.05,`triangle`),this.hiss(e,.03,`bandpass`,2400,1800,2,.09)}}click(){if(this.gate(`click`,.03)){let e=this.ctx.currentTime;this.hiss(e,.018,`bandpass`,2900,2200,3,.18),this.tone(e,.03,420,300,.035,`triangle`)}}bell(){if(!this.gate(`bell`,.4))return;let e=this.ctx.currentTime;for(let[t,n]of[[0,2093],[.13,1661]])for(let[r,i]of[[1,.075],[2.76,.03],[5.4,.012]])this.tone(e+t,1.1/r**.5,n*r,n*r,i)}step(e=!1){if(!this.gate(`step`,.12))return;let t=this.ctx.currentTime;this.tone(t,.07,130+Math.random()*30,62,e?.16:.11,`sine`),this.hiss(t,.03,`bandpass`,1300,700,1.2,.05)}drawer(){if(!this.gate(`drawer`,.3))return;let e=this.ctx.currentTime;this.hiss(e,.05,`bandpass`,1800,900,1,.3),this.tone(e+.03,.5,2637,2637,.07),this.tone(e+.03,.4,5280,5280,.025),this.hiss(e+.05,.18,`lowpass`,600,240,1,.35,.02),this.tone(e+.2,.09,150,80,.2)}coin(){if(!this.gate(`coin`,.03))return;let e=this.ctx.currentTime,t=1+Math.random()*.15;for(let[n,r]of[[1,.05],[1.51,.035],[2.33,.02]])this.tone(e,.22,3350*t*n,3340*t*n,r)}bill(){if(this.gate(`bill`,.04)){let e=this.ctx.currentTime;this.hiss(e,.09,`highpass`,2500,4800,.8,.13,.015)}}beep(e=!0){if(!this.gate(`beep`,.05))return;let t=this.ctx.currentTime;this.tone(t,.09,e?1760:330,e?1760:300,.05,`square`),e&&this.tone(t+.11,.12,2349,2349,.04,`square`)}key(){this.gate(`key`,.02)&&this.tone(this.ctx.currentTime,.05,1480,1480,.03,`square`)}thud(e=1){if(this.gate(`thud`,.1)){let t=this.ctx.currentTime;this.tone(t,.16,120,45,.4*e),this.hiss(t,.09,`lowpass`,900,200,1,.3*e)}}splash(){this.gate(`splash`,.1)&&this.hiss(this.ctx.currentTime,.25,`bandpass`,1200,500,.8,.2,.02)}good(){if(!this.gate(`good`,.3))return;let e=this.ctx.currentTime;[523,659,784,1047].forEach((t,n)=>{this.tone(e+n*.085,.5,t,t,.07,`triangle`),this.tone(e+n*.085,.3,t*2,t*2,.018)})}bad(){if(!this.gate(`bad`,.3))return;let e=this.ctx.currentTime;[330,262].forEach((t,n)=>this.tone(e+n*.17,.4,t,t*.97,.08,`triangle`))}voice(e,t,n=1){let r=this.ctx;if(!r||this._muted)return S6[t].reduce((e,t)=>e+t[3],0)*n;let i=[];for(let e=0;e<n;e++)for(let e of S6[t])i.push(t===`talk`?[`aeiouy`[Math.random()*6|0],e[1]*(.92+Math.random()*.2),e[2]*(.92+Math.random()*.2),e[3]*(.8+Math.random()*.6)]:e);let a=r.currentTime+.02,o=r.createOscillator(),s=r.createOscillator(),c=this.src(!0),l=r.createGain(),u=r.createGain(),d=r.createGain();o.type=`sawtooth`,s.type=`triangle`,l.gain.value=.05+e.breath*.12+(t===`sigh`||t===`yawn`?.3:0),o.connect(u);let f=r.createGain();f.gain.value=.5,s.connect(f).connect(u),c.connect(l).connect(u);let p=[0,1,2].map(e=>{let t=r.createBiquadFilter();t.type=`bandpass`,t.Q.value=[6,9,10][e];let n=r.createGain();return n.gain.value=[1,.55,.22][e],u.connect(t).connect(n).connect(d),t}),m=r.createBiquadFilter();m.type=`lowpass`,m.frequency.value=4600,d.connect(m).connect(this.room),d.gain.value=0;let h=a;for(let[n,r,a,c]of i){let i=x6[n];for(let t of[o,s])t.frequency.setTargetAtTime(e.pitch*r,h,.014),t.frequency.linearRampToValueAtTime(e.pitch*a*(1+(Math.random()-.5)*.03),h+c);p.forEach((t,n)=>t.frequency.setTargetAtTime(i[n]*e.size,h,.022));let l=t===`scream`?.85:t===`ouch`||t===`wow`?.55:t===`hmm`||t===`sigh`?.26:.38;d.gain.setTargetAtTime(l,h,.016),d.gain.setTargetAtTime(t===`laugh`?0:l*.35,h+c*.72,.022),h+=c}d.gain.setTargetAtTime(0,h,.03);for(let e of[o,s,c])e.start(a),e.stop(h+.25);return h-a}sneeze(e){if(!this.ctx||this._muted)return;this.voice(e,`ask`);let t=this.ctx.currentTime+.42;this.hiss(t,.22,`bandpass`,2600,900,.6,.65,.01),this.tone(t,.16,e.pitch*2.2,e.pitch,.2,`sawtooth`)}buildLoops(){let e=this.ctx,t=t=>{let n=e.createGain();return n.gain.value=0,n.connect(this.room),{gain:n,set:t(n)}};this.loops.clipper=t(t=>{let n=e.createOscillator(),r=e.createOscillator(),i=e.createBiquadFilter(),a=this.src(!0),o=e.createBiquadFilter(),s=e.createGain(),c=e.createGain();return n.type=`sawtooth`,n.frequency.value=118,r.type=`square`,r.frequency.value=236.5,c.gain.value=.3,i.type=`lowpass`,i.frequency.value=1700,i.Q.value=2,n.connect(i),r.connect(c).connect(i),i.connect(t),o.type=`bandpass`,o.frequency.value=4200,o.Q.value=1,s.gain.value=.18,a.connect(o).connect(s).connect(t),[n,r,a].forEach(e=>e.start()),t=>{let a=e.currentTime;n.frequency.setTargetAtTime(118-t*22,a,.05),r.frequency.setTargetAtTime(236.5-t*44,a,.05),s.gain.setTargetAtTime(.18+t*.9,a,.03),i.frequency.setTargetAtTime(1700-t*500,a,.05)}}),this.loops.dryer=t(t=>{let n=this.src(!0),r=e.createBiquadFilter(),i=e.createBiquadFilter(),a=e.createOscillator(),o=e.createGain();r.type=`bandpass`,r.frequency.value=1100,r.Q.value=.45,i.type=`peaking`,i.frequency.value=2700,i.gain.value=9,i.Q.value=3,n.connect(r).connect(i).connect(t),a.type=`sawtooth`,a.frequency.value=205,o.gain.value=.045;let s=e.createBiquadFilter();return s.type=`lowpass`,s.frequency.value=900,a.connect(s).connect(o).connect(t),n.start(),a.start(),t=>{r.frequency.setTargetAtTime(900+t*700,e.currentTime,.1)}}),this.loops.shower=t(t=>{let n=this.src(!0),r=e.createBiquadFilter(),i=e.createBiquadFilter();return r.type=`bandpass`,r.frequency.value=2400,r.Q.value=.35,i.type=`highpass`,i.frequency.value=500,n.connect(i).connect(r).connect(t),n.start(),t=>{r.frequency.setTargetAtTime(3200-t*1300,e.currentTime,.08)}}),this.loops.street=t(t=>{let n=this.src(!0),r=e.createBiquadFilter(),i=e.createOscillator(),a=e.createGain();return r.type=`lowpass`,r.frequency.value=260,r.Q.value=.6,i.frequency.value=.07,a.gain.value=110,i.connect(a).connect(r.frequency),n.connect(r).connect(t),n.start(),i.start(),()=>{}}),this.loop(`street`,.09)}loop(e,t,n=0){let r=this.loops[e];r&&this.ctx&&(r.gain.gain.setTargetAtTime(t,this.ctx.currentTime,t>0?.03:.06),r.set(n))}toggleRadio(){return this.radioOn=!this.radioOn,this.radioOn}radioBus=null;radio(){let e=this.ctx;if(!e||this._muted||!this.radioOn||document.hidden)return;if(!this.radioBus){let t=e.createGain(),n=e.createBiquadFilter(),r=e.createBiquadFilter();t.gain.value=.17,n.type=`highpass`,n.frequency.value=420,r.type=`lowpass`,r.frequency.value=2500,r.Q.value=1.5,t.connect(n).connect(r).connect(this.room),this.radioBus=t;let i=this.src(!0),a=e.createGain();a.gain.value=.02,i.connect(a).connect(n),i.start()}let t=[[0,4,7,11],[9,12,16,19],[2,5,9,12],[7,11,14,17],[4,7,11,14],[9,13,16,19],[2,5,9,12],[7,11,14,17]],n=this.beat++,r=t[(n>>3)%8],i=n%8,a=e.currentTime+.03+(i%2?.06:0),o=e=>130.8*2**(e/12);if(i%2==0&&this.tone(a,.5,o(r[[0,2,1,2][i>>1]]-12),o(r[[0,2,1,2][i>>1]]-12),.5,`triangle`,this.radioBus),i===2||i===5)for(let e of r)this.tone(a,.55,o(e+12),o(e+12),.1,`triangle`,this.radioBus);if(Math.random()<(i%2?.3:.62)){let e=r[Math.random()*4|0]+(Math.random()<.7?24:12);this.tone(a,.36+Math.random()*.5,o(e)*.985,o(e),.17,`triangle`,this.radioBus)}}stop(){clearInterval(this.radioTimer)}},E6=class{renderer;scene=new yi;camera=new wm(60,1,.25,260);key=new Em(0xffe4c6,0,70,.6,.75,1.5);rim=new ih(0xc4d6f5,.75);fill=new ih(0xffe0bd,.35);quality=`high`;env=null;w=1;h=1;constructor(e){this.renderer=new u2({canvas:e,antialias:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1});let t=this.renderer;t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=6,t.toneMappingExposure=1.22,this.scene.background=new X(1119772);let n=this.key;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=4,n.shadow.bias=-5e-4,n.shadow.normalBias=.035,n.shadow.camera.near=4,n.shadow.camera.far=60,this.rim.position.set(10,26,60),this.rim.target.position.set(-20,12,0),this.fill.position.set(-46,22,4),this.fill.target.position.set(0,12,0),this.scene.add(n,n.target,this.rim,this.rim.target,this.fill,this.fill.target),this.wide(),addEventListener(`resize`,()=>this.size(innerWidth,innerHeight)),this.size(innerWidth,innerHeight)}wide(){let e=this.key;e.position.set(6,29.4,6),e.target.position.set(-4,0,3),e.angle=1.28,e.penumbra=.6,e.intensity=260,e.decay=1.2,e.distance=0,e.shadow.camera.near=3,e.shadow.camera.far=75,e.shadow.normalBias=.06,this.fill.intensity=.3,this.rim.intensity=.7}close(e,t){let n=this.key;n.position.set(e-13,27.5,t+9.5),n.target.position.set(e,11.5,t),n.angle=.52,n.penumbra=.8,n.intensity=480,n.decay=1.5,n.distance=0,n.shadow.camera.near=6,n.shadow.camera.far=40,n.shadow.normalBias=.03,this.fill.intensity=.3,this.rim.intensity=1.1}size(e,t){this.w=e,this.h=t,this.renderer.setPixelRatio(Math.min(devicePixelRatio,{high:1.5,mid:1.15,low:.85}[this.quality])),this.renderer.setSize(e,t,!1);let n=this.renderer.domElement.style;n.width=`100vw`,n.height=`100vh`,this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setQuality(e){this.quality=e;let t={high:2048,mid:1536,low:1024}[e];this.key.shadow.mapSize.set(t,t),this.key.shadow.map?.dispose(),this.key.shadow.map=null,this.size(innerWidth,innerHeight)}get pxScale(){return 2*Math.tan(this.camera.fov*Math.PI/360)/this.renderer.domElement.height}captureEnv(e=-8,t=15,n=3){let r=new ag(256,{type:_,generateMipmaps:!0,minFilter:l}),i=new dh(.5,250,r);i.position.set(e,t,n),this.scene.environment,this.scene.environment=null;let a=this.renderer.toneMapping;this.renderer.toneMapping=0,i.update(this.renderer,this.scene),this.renderer.toneMapping=a;let o=new o_(this.renderer);this.env?.dispose(),this.env=o.fromCubemap(r.texture),o.dispose(),r.dispose(),this.scene.environment=this.env.texture,this.scene.environmentIntensity=1}render(){this.renderer.render(this.scene,this.camera)}},eb=3,tb=[1,0,0,0,1,0,0,0,1],nb=new Float64Array(3),rb=class{n;isCapsule;isHead;frame;mu;on;inflate;R=new Float64Array(27);T=new Float64Array(9);bc;br;ca;cb;cr;lc;defs;constructor(e){this.defs=e;let t=this.n=e.length;this.isCapsule=new Uint8Array(t),this.isHead=new Uint8Array(t),this.frame=new Uint8Array(t),this.on=new Uint8Array(t).fill(1),this.mu=new Float64Array(t),this.inflate=new Float64Array(t),this.bc=new Float64Array(t*3),this.br=new Float64Array(t),this.lc=new Float64Array(t*3),this.ca=new Float64Array(t*3),this.cb=new Float64Array(t*3),this.cr=new Float64Array(t);for(let e=0;e<eb;e++)this.R.set(tb,e*9);e.forEach((e,t)=>{if(this.frame[t]=e.frame,this.isHead[t]=+(e.frame===0),this.mu[t]=e.friction,e.type===`capsule`)this.isCapsule[t]=1,this.setCapsule(t,e.a,e.b,e.radius);else{let n=0;for(let r=0;r<3;r++){let i=(e.n[r]-1)*e.cell/2;this.lc[t*3+r]=e.lo[r]+i,n+=i*i}this.br[t]=Math.sqrt(n)}});for(let e=0;e<eb;e++)this.setFrame(e,tb,[0,0,0])}setCapsule(e,t,n,r){let i=this.defs[e];for(let r=0;r<3;r++)i.a[r]=t[r],i.b[r]=n[r],this.lc[e*3+r]=(t[r]+n[r])/2;i.radius=r,this.cr[e]=r,this.br[e]=r+.5*Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),this.place(e)}setFrame(e,t,n){for(let n=0;n<9;n++)this.R[e*9+n]=t[n];for(let t=0;t<3;t++)this.T[e*3+t]=n[t];for(let t=0;t<this.n;t++)this.frame[t]===e&&this.place(t)}place(e){let{R:t,T:n,lc:r,bc:i}=this,a=this.frame[e],o=a*9,s=a*3,c=e*3;for(let e=0;e<3;e++)i[c+e]=n[s+e]+t[o+e*3]*r[c]+t[o+e*3+1]*r[c+1]+t[o+e*3+2]*r[c+2];if(!this.isCapsule[e])return;let l=this.defs[e];for(let e=0;e<3;e++){let r=n[s+e]+t[o+e*3]*l.a[0]+t[o+e*3+1]*l.a[1]+t[o+e*3+2]*l.a[2],i=n[s+e]+t[o+e*3]*l.b[0]+t[o+e*3+1]*l.b[1]+t[o+e*3+2]*l.b[2];this.ca[c+e]=r,this.cb[c+e]=i-r}}distance(e,t,n,r,i){let a=e*3;if(this.isCapsule[e]){let{ca:o,cb:s}=this,c=t-o[a],l=n-o[a+1],u=r-o[a+2],d=s[a],f=s[a+1],p=s[a+2],m=(c*d+l*f+u*p)/(d*d+f*f+p*p+1e-12);m=m<0?0:m>1?1:m;let h=c-d*m,g=l-f*m,_=u-p*m,v=Math.sqrt(h*h+g*g+_*_)||1e-9;return i[0]=h/v,i[1]=g/v,i[2]=_/v,v-this.cr[e]-this.inflate[e]}let o=this.defs[e],s=this.frame[e],c=s*9,l=s*3,u=this.R,d=this.T,f=t-d[l],p=n-d[l+1],m=r-d[l+2],h=1/o.cell,g=o.n,_=(u[c]*f+u[c+3]*p+u[c+6]*m-o.lo[0])*h,v=(u[c+1]*f+u[c+4]*p+u[c+7]*m-o.lo[1])*h,y=(u[c+2]*f+u[c+5]*p+u[c+8]*m-o.lo[2])*h,b=0,x=g[0]-1.001,S=g[1]-1.001,C=g[2]-1.001;_<0?(b+=_*_,_=0):_>x&&(b+=(_-x)*(_-x),_=x),v<0?(b+=v*v,v=0):v>S&&(b+=(v-S)*(v-S),v=S),y<0?(b+=y*y,y=0):y>C&&(b+=(y-C)*(y-C),y=C);let w=_|0,T=v|0,E=y|0,D=_-w,O=v-T,k=y-E,A=g[0],j=g[0]*g[1],M=w+T*A+E*j,N=o.data,P=N[M],F=N[M+1],I=N[M+A],L=N[M+A+1],R=N[M+j],ee=N[M+j+1],te=N[M+j+A],ne=N[M+j+A+1],z=P+(F-P)*D,re=I+(L-I)*D,B=R+(ee-R)*D,ie=te+(ne-te)*D,ae=z+(re-z)*O,oe=B+(ie-B)*O,se=((F-P)*(1-O)+(L-I)*O)*(1-k)+((ee-R)*(1-O)+(ne-te)*O)*k,ce=(re-z)*(1-k)+(ie-B)*k,le=oe-ae,ue=1/(Math.sqrt(se*se+ce*ce+le*le)+1e-6),de=se*ue,fe=ce*ue,pe=le*ue;return i[0]=u[c]*de+u[c+1]*fe+u[c+2]*pe,i[1]=u[c+3]*de+u[c+4]*fe+u[c+5]*pe,i[2]=u[c+6]*de+u[c+7]*fe+u[c+8]*pe,(ae+(oe-ae)*k)/32767*o.range+(b>0?Math.sqrt(b)*o.cell:0)-this.inflate[e]}nearest(e,t,n,r,i=!1){let a=1/0,o=nb;for(let s=0;s<this.n;s++){if(!this.on[s]||i&&!this.isHead[s])continue;let c=this.distance(s,e,t,n,o);c<a&&(a=c,this.hit=s,r[0]=o[0],r[1]=o[1],r[2]=o[2])}return a}within(e,t,n,r,i){let a=r,o=nb,{bc:s,br:c}=this;for(let r=0;r<this.n;r++){if(!this.on[r])continue;let l=e-s[r*3],u=t-s[r*3+1],d=n-s[r*3+2],f=c[r]+a;if(l*l+u*u+d*d>f*f)continue;let p=this.distance(r,e,t,n,o);p<a&&(a=p,i[0]=o[0],i[1]=o[1],i[2]=o[2])}return a}hit=-1;raycast(e,t,n,r=0,i=!1,a=90){let o=1/0;for(let n=0;n<this.n;n++){if(!this.on[n]||i&&!this.isHead[n])continue;let a=this.bc[n*3]-e[0],s=this.bc[n*3+1]-e[1],c=this.bc[n*3+2]-e[2],l=a*t[0]+s*t[1]+c*t[2],u=a*a+s*s+c*c-l*l,d=this.br[n]+r+.1;if(u>d*d)continue;let f=Math.sqrt(d*d-u);l+f>0&&(o=Math.min(o,Math.max(0,l-f)))}for(let s=0;s<140&&o<a;s++){let a=this.nearest(e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o,n,i)-r;if(a<.004)return o;o+=Math.max(a*.85,.004)}return 1/0}};function ib(e,t){let n=e[0],r=e[1],i=e[2],a=e[3];return t[0]=1-2*(r*r+i*i),t[1]=2*(n*r-i*a),t[2]=2*(n*i+r*a),t[3]=2*(n*r+i*a),t[4]=1-2*(n*n+i*i),t[5]=2*(r*i-n*a),t[6]=2*(n*i-r*a),t[7]=2*(r*i+n*a),t[8]=1-2*(n*n+r*r),t}var ab={gravity:80,stiffness:1,damping:1.4,wind:95,strands:800},ob={gravity:[0,200,1],stiffness:[0,3,.05],damping:[0,8,.1],wind:[0,220,5],strands:[200,1200,20]},sb=1/180,cb=class{on=!1;a=new Float64Array(3);b=new Float64Array(3);a0=new Float64Array(3);b0=new Float64Array(3);r=.03;mu=.2;soft=1;load=0;sum=0;set(e,t,n,r,i){let a=this.on?Math.hypot(e[0]-this.a[0],e[1]-this.a[1],e[2]-this.a[2]):9;for(let n=0;n<3;n++)this.a[n]=e[n],this.b[n]=t[n],a>1.6&&(this.a0[n]=e[n],this.b0[n]=t[n]);this.on=!0,this.r=n,this.mu=r,this.soft=i}off(){this.on=!1,this.load=0}get travel(){let e=0;for(let t=0;t<3;t++)e=Math.max(e,Math.abs(this.a[t]-this.a0[t]),Math.abs(this.b[t]-this.b0[t]));return e}done(){this.a0.set(this.a),this.b0.set(this.b),this.load+=(this.sum-this.load)*.35,this.sum=0}push(e,t,n,r,i,a){let{a:o,b:s,a0:c,b0:l}=this,u=n*14*3,d=this.r+.012,f=c[0]+(o[0]-c[0])*a,p=c[1]+(o[1]-c[1])*a,m=c[2]+(o[2]-c[2])*a,h=l[0]+(s[0]-l[0])*a-f,g=l[1]+(s[1]-l[1])*a-p,_=l[2]+(s[2]-l[2])*a-m,v=h*h+g*g+_*_+1e-9;for(let n=0;n<r-1;n++){let r=u+n*3,y=e[r],b=e[r+1],x=e[r+2],S=e[r+3]-y,C=e[r+4]-b,w=e[r+5]-x,T=y-f,E=b-p,D=x-m,O=S*S+C*C+w*w+1e-9,k=S*h+C*g+w*_,A=S*T+C*E+w*D,j=h*T+g*E+_*D,M=O*v-k*k,N=M>1e-9?Math.max(0,Math.min(1,(k*j-A*v)/M)):0,P=(k*N+j)/v;P<0?(P=0,N=Math.max(0,Math.min(1,-A/O))):P>1&&(P=1,N=Math.max(0,Math.min(1,(k-A)/O)));let F=y+S*N-f-h*P,I=b+C*N-p-g*P,L=x+w*N-m-_*P,R=Math.sqrt(F*F+I*I+L*L);if(R>=d||R<1e-6)continue;let ee=1/R;F*=ee,I*=ee,L*=ee;let te=n>0?1-N:0,ne=N,z=te*te+ne*ne;if(z<.02)continue;let re=(d-R)*this.soft;this.sum+=re;let B=a-i,ie=(o[0]-c[0])*(1-P)*B+(s[0]-l[0])*P*B,ae=(o[1]-c[1])*(1-P)*B+(s[1]-l[1])*P*B,oe=(o[2]-c[2])*(1-P)*B+(s[2]-l[2])*P*B,se=(y-t[r])*(1-N)+(e[r+3]-t[r+3])*N-ie,ce=(b-t[r+1])*(1-N)+(e[r+4]-t[r+4])*N-ae,le=(x-t[r+2])*(1-N)+(e[r+5]-t[r+5])*N-oe,ue=se*F+ce*I+le*L;se-=F*ue,ce-=I*ue,le-=L*ue;let de=Math.sqrt(se*se+ce*ce+le*le),fe=de>1e-9?Math.min(1,this.mu*re/de):0,pe=(F*re-se*fe)/z,me=(I*re-ce*fe)/z,he=(L*re-le*fe)/z;te&&(e[r]+=pe*te,e[r+1]+=me*te,e[r+2]+=he*te),e[r+3]+=pe*ne,e[r+4]+=me*ne,e[r+5]+=he*ne}}};function lb(e,t,n,r,i){let a=0,o=r*14,s=o*3,{c,axis:l,out:u,side:d,rad:f,left:p}=e,m=(t[s]-c[0])*l[0]+(t[s+1]-c[1])*l[1]+(t[s+2]-c[2])*l[2];for(let e=1;e<i;e++){if((a+=n[o+e-1])<p)continue;let r=(a-p)/f,i=Math.cos(r)*f,s=Math.sin(r)*f,h=(o+e)*3;for(let e=0;e<3;e++)t[h+e]=c[e]+l[e]*m+d[e]*i+u[e]*s}}var ub=.004,db=.045,fb=.3,pb=90,mb=.3,hb=22,gb=-3.3,_b=-4.2,vb=-3.3,yb=.15,bb=90*yb/2,xb=[[`local`,3,!0],[`restDir`,3,!0],[`rgb`,3,!0],[`coatRgb`,3,!0],[`restLen`,1,!0],[`param`,1,!0],[`pad`,1,!0],[`kShape`,1,!0],[`wet`,1,!0],[`gel`,1,!0],[`coat`,1,!0],[`tangle`,1,!0],[`count`,1,!1],[`kind`,1,!1],[`radius`,1,!1],[`taper`,1,!1],[`shapeK`,1,!1],[`bendK`,1,!1],[`curl`,1,!1],[`spread`,1,!1],[`width`,1,!1],[`group`,1,!1],[`normal`,3,!1],[`rootLocal`,3,!1]],Sb=class{maxStrands;maxLoose;rows;pos;prev;vel;restLen;restDir;restW;param;pad;count;kind;asleep;radius;taper;fade;source;normal;rootLocal;tuning;volume=1;floorY=0;pileX=0;pileZ=0;activeStrands=0;cover=null;wind={active:!1,p:new Float64Array(3),d:new Float64Array([0,0,-1])};comb={active:!1,c:new Float64Array(3),move:new Float64Array(3),axis:new Float64Array([1,0,0]),up:new Float64Array([0,1,0]),halfLength:.65,halfDepth:.17,height:.62,load:0,freed:0};bodies=[new cb,new cb,new cb];touch=new Uint8Array(4096);roller=null;grab={active:!1,p:new Float64Array(3),rows:[],arc:[],off:[],tension:0,pull:new Float64Array(3),grip:1};stats={rooted:0,rootedAwake:0,looseActive:0,looseAsleep:0,onBody:0,ms:0};colliders;headR=new Float64Array(tb);headPivot=new Float64Array(3);skull=new Float64Array([.76,.98,.94]);wet;gel;tangle;rgb;curl;coat;coatRgb;spread;width;group;rigid;tintDirty;kEff;padE;wetRow;local;kShape;shapeK;bendK;quiet;mark;mask;onFloor;windV;windC;push;windy;windLive=!1;headFast=!1;headSet=!1;coarseTick=0;coarseDirty=!0;sinceCoarse=0;gw=new Float32Array(11616);gv=new Float32Array(34848);pile=new Float32Array(8100);looseQueue=[];acc=0;time=0;qPrev=new Float64Array([0,0,0,1]);qCur=new Float64Array([0,0,0,1]);tPrev=new Float64Array(3);tCur=new Float64Array(3);qTmp=new Float64Array(4);omega=new Float64Array(3);headVel=new Float64Array(3);rngState=12345;nx=new Float64Array(14);ny=new Float64Array(14);nz=new Float64Array(14);cp=new Float64Array(14);dp=new Float64Array(14);nrm=new Float64Array(3);constructor(e,t,n,r){this.maxStrands=e,this.maxLoose=t;let i=this.rows=e+t,a=i*14;this.pos=new Float32Array(a*3),this.prev=new Float32Array(a*3),this.vel=new Float32Array(a*3),this.restLen=new Float32Array(a),this.restDir=new Float32Array(a*3),this.restW=new Float32Array(a*3),this.param=new Float32Array(a),this.pad=new Float32Array(a),this.kShape=new Float32Array(a),this.windV=new Float32Array(a*3),this.windC=new Float32Array(a),this.windy=new Uint8Array(i),this.push=new Float32Array(a*3),this.count=new Uint8Array(i),this.kind=new Uint8Array(i),this.asleep=new Uint8Array(i),this.onFloor=new Uint8Array(i),this.radius=new Float32Array(i),this.taper=new Float32Array(i),this.fade=new Float32Array(i).fill(1),this.source=new Uint16Array(i),this.shapeK=new Float32Array(i),this.bendK=new Float32Array(i),this.quiet=new Float32Array(i),this.mark=new Float32Array(e*14*3),this.mask=new Uint32Array(a),this.normal=new Float32Array(i*3),this.rootLocal=new Float32Array(i*3),this.wet=new Float32Array(a),this.gel=new Float32Array(a),this.tangle=new Float32Array(a),this.rgb=new Float32Array(a*3),this.curl=new Float32Array(i),this.coat=new Float32Array(a),this.coatRgb=new Float32Array(a*3),this.spread=new Float32Array(i),this.width=new Float32Array(i),this.group=new Uint8Array(i),this.rigid=new Uint8Array(i),this.tintDirty=new Uint8Array(i).fill(1),this.kEff=new Float32Array(a),this.padE=new Float32Array(a),this.wetRow=new Float32Array(i),this.local=new Float32Array(e*14*3),this.colliders=n,this.tuning=r}clear(){this.kind.fill(0),this.count.fill(0),this.asleep.fill(0),this.onFloor.fill(0),this.fade.fill(1),this.vel.fill(0),this.push.fill(0),this.windV.fill(0),this.windC.fill(0),this.windy.fill(0),this.pile.fill(0),this.looseQueue.length=0,this.activeStrands=0,this.acc=0,this.wet.fill(0),this.gel.fill(0),this.curl.fill(0),this.coat.fill(0),this.headSet=!1,this.releaseGrab()}clearLoose(){for(let e of this.looseQueue)this.kind[e]=0;this.looseQueue.length=0,this.pile.fill(0)}setStrand(e,t){let n=t.count,r=e*14,i=r*3;this.kind[e]=1,this.count[e]=n,this.asleep[e]=0,this.quiet[e]=0,this.fade[e]=1,this.radius[e]=t.radius,this.taper[e]=t.taper,this.source[e]=e,this.shapeK[e]=t.shape*t.shape,this.bendK[e]=t.bend*t.bend;let a=0;for(let e=0;e<n*3;e++)this.pos[i+e]=t.nodes[e];this.spread[e]=t.spread,this.width[e]=t.width,this.group[e]=t.group;for(let e=0;e<n-1;e++){let t=i+e*3,n=this.pos[t+3]-this.pos[t],o=this.pos[t+4]-this.pos[t+1],s=this.pos[t+5]-this.pos[t+2],c=Math.hypot(n,o,s)||1e-6;this.restLen[r+e]=c,this.restDir[t]=n/c,this.restDir[t+1]=o/c,this.restDir[t+2]=s/c,a+=c}let o=0;for(let i=0;i<n;i++)this.param[r+i]=o/a,this.pad[r+i]=Math.min(t.radius*.9+t.layer,.004+o*.42),this.kShape[r+i]=this.shapeK[e]*Math.exp(-o/t.shapeFalloff),i<n-1&&(o+=this.restLen[r+i]);for(let n=0;n<3;n++)this.normal[e*3+n]=t.normal[n],this.rootLocal[e*3+n]=t.nodes[n];this.vel.fill(0,i,i+42),this.push.fill(0,i,i+42),this.wet.fill(0,r,r+14),this.gel.fill(0,r,r+14),this.tangle.fill(0,r,r+14),this.coat.fill(0,r,r+14),this.curl[e]=0,this.tintDirty[e]=1;let s=this.headR,c=this.headPivot;for(let e=0;e<n;e++){let t=i+e*3,n=this.pos[t],r=this.pos[t+1],a=this.pos[t+2];this.local[t]=n,this.local[t+1]=r,this.local[t+2]=a;for(let e=0;e<3;e++)this.pos[t+e]=this.prev[t+e]=c[e]+s[e*3]*n+s[e*3+1]*r+s[e*3+2]*a}this.refresh(e),this.rigid[e]&&this.shedShape(e),this.coarseDirty=!0,this.link=null}shedShape(e){let t=e*14,{local:n,restDir:r,restLen:i,rootLocal:a}=this;for(let o=0;o<3;o++){let s=n[t*3+o]=a[e*3+o];for(let a=0;a<this.count[e]-1;a++)n[(t+a+1)*3+o]=s+=r[(t+a)*3+o]*i[t+a]}this.asleep[e]=1,this.vel.fill(0,t*3,(t+14)*3),this.carry(e)}refresh(e){let t=e*14,n=this.count[e],r=0;for(let e=0;e<n;e++){let n=t+e,i=this.wet[n],a=this.gel[n];this.kEff[n]=this.kShape[n]*(1-.72*i)*(1+.6*a)+a*900,this.padE[n]=this.pad[n]*(1-.5*i),r+=i}this.wetRow[e]=n?r/n:0,this.rigid[e]=+(this.kind[e]===1&&(this.group[e]===2||this.lengthOf(e)<fb))}moveRoot(e,t,n,r){let i=e*3;if(Math.abs(this.rootLocal[i]-t)+Math.abs(this.rootLocal[i+1]-n)+Math.abs(this.rootLocal[i+2]-r)<1e-4)return;let a=t-this.rootLocal[i],o=n-this.rootLocal[i+1],s=r-this.rootLocal[i+2];if(this.rootLocal[i]=t,this.rootLocal[i+1]=n,this.rootLocal[i+2]=r,this.asleep[e]){let t=e*14*3;for(let n=0;n<this.count[e];n++)this.local[t+n*3]+=a,this.local[t+n*3+1]+=o,this.local[t+n*3+2]+=s;this.carry(e)}}carry(e){let t=e*14*3,n=t+this.count[e]*3,{local:r,pos:i,prev:a,headR:o,headPivot:s}=this;for(let e=t;e<n;e+=3){let t=r[e],n=r[e+1],c=r[e+2];i[e]=a[e]=s[0]+o[0]*t+o[1]*n+o[2]*c,i[e+1]=a[e+1]=s[1]+o[3]*t+o[4]*n+o[5]*c,i[e+2]=a[e+2]=s[2]+o[6]*t+o[7]*n+o[8]*c}this.moved[e]=1}get localPos(){return this.local}moved=new Uint8Array(4096);toLocal(e){let t=e*14*3,n=t+this.count[e]*3,{local:r,pos:i,headR:a,headPivot:o}=this;for(let e=t;e<n;e+=3){let t=i[e]-o[0],n=i[e+1]-o[1],s=i[e+2]-o[2];r[e]=a[0]*t+a[3]*n+a[6]*s,r[e+1]=a[1]*t+a[4]*n+a[7]*s,r[e+2]=a[2]*t+a[5]*n+a[8]*s}}snapshot(){let e=this.maxStrands,t=e*14,n={};for(let t=0;t<e;t++)this.kind[t]!==0&&!this.asleep[t]&&this.toLocal(t);for(let[r,i,a]of xb)n[r]=this[r].slice(0,(a?t:e)*i);return{rows:e,active:this.activeStrands,volume:this.volume,data:n}}restore(e){let t=Math.min(this.maxStrands,e.rows),n=t*14;this.releaseGrab(),this.kind.fill(0,0,this.maxStrands);for(let[r,i,a]of xb)this[r].set(e.data[r].subarray(0,(a?n:t)*i));this.vel.fill(0,0,n*3),this.push.fill(0,0,n*3),this.windV.fill(0,0,n*3),this.windC.fill(0,0,n),this.windy.fill(0,0,t),this.activeStrands=e.active,this.volume=e.volume;for(let e=0;e<t;e++)this.asleep[e]=1,this.quiet[e]=0,this.fade[e]=1,this.source[e]=e,this.tintDirty[e]=1,this.kind[e]!==0&&(this.refresh(e),this.carry(e));this.coarseDirty=!0,this.link=null}trimLocal(e,t){let n=e*14;for(let r=0;r<this.count[e]-1;r++){let i=this.restLen[n+r];if(t<i){this.cut(e,r,t/i),this.toLocal(e),this.asleep[e]=1,this.moved[e]=1;return}t-=i}}remember(e,t=1/0){for(let n=0;n<this.maxStrands;n++)this.kind[n]===1&&!this.rigid[n]&&this.rememberRow(n,e,t)}rememberRow(e,t,n=1/0){let{pos:r,restDir:i,headR:a}=this,o=0;for(let s=0;s<this.count[e]-1;s++){let c=e*14+s;o<n?this.towardNow(c,t,r,i,a):(i[c*3]*=.12,i[c*3+1]=-1,i[c*3+2]*=.12),o+=this.restLen[c]}}lay(e,t=1.2,n){let{pos:r,prev:i,vel:a,headR:o,headPivot:s,colliders:c}=this,l=new Float64Array(3),u=new Float64Array(3),d=[];for(let f of n??Array.from({length:this.maxStrands},(e,t)=>t)){if(this.kind[f]!==1||this.group[f]!==0||this.rigid[f])continue;let n=f*14,p=this.count[f],m=0;for(let e=0;e<p-1;e++)m+=this.restLen[n+e];if(m<t)continue;let h=n*3,g=r[h],_=r[h+1],v=r[h+2];d.push(f);for(let t=0;t<p-1;t++){let d=g-s[0],f=_-s[1],p=v-s[2];e(o[0]*d+o[3]*f+o[6]*p,o[1]*d+o[4]*f+o[7]*p,o[2]*d+o[5]*f+o[8]*p,l);let m=o[0]*l[0]+o[1]*l[1]+o[2]*l[2],y=o[3]*l[0]+o[4]*l[1]+o[5]*l[2],b=o[6]*l[0]+o[7]*l[1]+o[8]*l[2],x=c.distance(0,g,_,v,u),S=this.pad[n+t+1]+.02;if(x<.3){let e=Math.min(0,m*u[0]+y*u[1]+b*u[2])-(t===0?.5:Math.max(0,(S-x)*4));m-=u[0]*e,y-=u[1]*e,b-=u[2]*e}let C=this.restLen[n+t]/(Math.hypot(m,y,b)+1e-9);g+=m*C,_+=y*C,v+=b*C;for(let e=0;e<c.n;e++){if(!c.on[e])continue;let t=c.distance(e,g,_,v,u);t<S&&(g+=u[0]*(S-t),_+=u[1]*(S-t),v+=u[2]*(S-t))}h+=3,i[h]=r[h]=g,i[h+1]=r[h+1]=_,i[h+2]=r[h+2]=v,a[h]=a[h+1]=a[h+2]=0}}return this.wakeAll(),this.coarseDirty=!0,d}recall(e,t){let{pos:n,prev:r,vel:i,restDir:a,restLen:o,headR:s,colliders:c}=this,l=new Float64Array(3);for(let u of t??Array.from({length:this.maxStrands},(e,t)=>t)){if(this.kind[u]!==1||this.group[u]!==0||this.rigid[u])continue;let t=u*14,d=t*3;for(let f=0;f<this.count[u]-1;f++,d+=3){let u=a[d]=e[d],p=a[d+1]=e[d+1],m=a[d+2]=e[d+2],h=o[t+f],g=this.pad[t+f+1];for(let e=0;e<3;e++)n[d+3+e]=n[d+e]+(s[e*3]*u+s[e*3+1]*p+s[e*3+2]*m)*h;for(let e=0;e<c.n;e++){if(!c.on[e])continue;let t=c.distance(e,n[d+3],n[d+4],n[d+5],l);if(t<g)for(let e=0;e<3;e++)n[d+3+e]+=l[e]*(g-t)}for(let e=3;e<6;e++)r[d+e]=n[d+e],i[d+e]=0}}this.wakeAll(),this.coarseDirty=!0}towardNow(e,t,n,r,i){let a=e*3,o=n[a+3]-n[a],s=n[a+4]-n[a+1],c=n[a+5]-n[a+2],l=1/(Math.hypot(o,s,c)+1e-9);o*=l,s*=l,c*=l;let u=r[a]+(i[0]*o+i[3]*s+i[6]*c-r[a])*t,d=r[a+1]+(i[1]*o+i[4]*s+i[7]*c-r[a+1])*t,f=r[a+2]+(i[2]*o+i[5]*s+i[8]*c-r[a+2])*t,p=1/(Math.hypot(u,d,f)+1e-9);r[a]=u*p,r[a+1]=d*p,r[a+2]=f*p}teleport(e){for(let t=0;t<4;t++)this.qPrev[t]=this.qCur[t]=e.q[t];for(let t=0;t<3;t++)this.tPrev[t]=this.tCur[t]=e.t[t];for(let e=0;e<this.maxStrands;e++)this.kind[e]===1&&!this.asleep[e]&&this.toLocal(e);ib(this.qCur,this.headR),this.headPivot.set(this.tCur),this.headSet=!0,this.colliders.setFrame(0,this.headR,this.headPivot);for(let e=0;e<this.maxStrands;e++)this.kind[e]===1&&(this.carry(e),this.vel.fill(0,e*14*3,(e+1)*14*3));this.coarseDirty=!0}startGrab(e,t,n=70){let r=this.grab;this.releaseGrab();let i=[];for(let n=0;n<this.maxStrands;n++){if(this.kind[n]!==1||this.group[n]===2||this.count[n]<2)continue;let r=n*14*3,a=-1,o=t*t;for(let t=1;t<this.count[n];t++){let n=r+t*3,i=this.pos[n]-e[0],s=this.pos[n+1]-e[1],c=this.pos[n+2]-e[2],l=i*i+s*s+c*c;l<o&&(o=l,a=t)}a>0&&this.lengthOf(n)>.15&&i.push({r:n,i:a,d:o})}i.sort((e,t)=>e.d-t.d);for(let{r:t,i:a}of i.slice(0,n)){let n=(t*14+a)*3,i=0;for(let e=0;e<a;e++)i+=this.restLen[t*14+e];r.rows.push(t),r.arc.push(i);for(let t=0;t<3;t++)r.off.push((this.pos[n+t]-e[t])*.45);this.asleep[t]=0,this.quiet[t]=0,this.held[t]=1}for(let t=0;t<3;t++)r.p[t]=e[t];return r.active=r.rows.length>0,this.coarseDirty=!0,r.rows.length}releaseGrab(){let e=this.grab;for(let t of e.rows)this.held[t]=0,this.quiet[t]=0;e.active=!1,e.rows.length=e.arc.length=e.off.length=0,e.tension=0,e.pull.fill(0),e.grip=1}letGo(e){this.slipOut(e)}slipOut(e){let t=this.grab,n=t.rows[e];this.held[n]=0,this.quiet[n]=0,t.rows.splice(e,1),t.arc.splice(e,1),t.off.splice(e*3,3),t.rows.length||this.releaseGrab()}held=new Uint8Array(4096);parkStrand(e){this.kind[e]=0}quiet0(e){this.asleep[e]=0,this.quiet[e]=0}pluck(e,t,n=this.grab.rows){let r=this.rootLocal,i=n.filter(e=>this.kind[e]===1&&this.group[e]===0),a=[];if(t.fill(0),!i.length)return a;let o=i[0]*3,s=e=>(r[e*3]-r[o])**2+(r[e*3+1]-r[o+1])**2+(r[e*3+2]-r[o+2])**2,c=i.sort((e,t)=>s(e)-s(t)).slice(0,e);for(let e of c){for(let n=0;n<3;n++)t[n]+=r[e*3+n]/c.length;let n=this.cut(e,0,0);n>=0&&a.push([n,e]),this.kind[e]=0,this.count[e]=0,this.moved[e]=1}return this.coarseDirty=!0,this.link=null,a}unparkStrand(e){return this.count[e]!==0&&(this.kind[e]=1,this.asleep[e]=0,this.quiet[e]=0,this.coarseDirty=!0,!0)}isStubble(e){return this.rigid[e]===1}lengthOf(e){let t=0,n=e*14;for(let r=0;r<this.count[e]-1;r++)t+=this.restLen[n+r];return t}get leftover(){return this.acc}wakeAll(){for(let e=0;e<this.maxStrands;e++)this.rigid[e]||(this.asleep[e]&&(this.coarseDirty=!0),this.asleep[e]=0,this.quiet[e]=0)}wakeNear(e,t,n,r){let i=r*r;for(let r=0;r<this.rows;r++){if(this.kind[r]===0||!this.asleep[r]||this.rigid[r])continue;let a=r*14*3,o=this.count[r];for(let s=0;s<o;s++){let o=this.pos[a+s*3]-e,c=this.pos[a+s*3+1]-t,l=this.pos[a+s*3+2]-n;if(o*o+c*c+l*l<i){this.kind[r]===2&&this.wakeLoose(r),this.asleep[r]=0,this.quiet[r]=0,this.coarseDirty=!0;break}}}}wakeLoose(e){this.asleep[e]&&(this.coarseDirty=!0,this.asleep[e]=0,this.quiet[e]=0,this.onFloor[e]&&(this.addPile(e,-1),this.onFloor[e]=0))}rand(){return this.rngState=Math.imul(this.rngState,1664525)+0x3c6ef35f>>>0,this.rngState/4294967296}cut(e,t,n){let r=this.count[e];if(this.kind[e]===0||t<0||t>=r-1)return-1;let{pos:i,vel:a,prev:o,restLen:s,restDir:c,param:l,pad:u}=this,d=e*14,f=s[d+t];n=Math.min(1,Math.max(0,n)),t===0&&(n=Math.max(n,Math.min(1,ub/f)));let p=(1-n)*f;for(let e=t+1;e<r-1;e++)p+=s[d+e];if(p<1e-4)return-1;let m=(d+t)*3,h=[],g=[];for(let e=0;e<3;e++)h.push(i[m+e]+(i[m+3+e]-i[m+e])*n),g.push(a[m+e]+(a[m+3+e]-a[m+e])*n);let _=l[d+t]+(l[d+t+1]-l[d+t])*n,v=u[d+t]+(u[d+t+1]-u[d+t])*n,y=-1,b;if(p>=db&&this.maxLoose>0){y=this.allocLoose();let p=y*14,m=p*3,v=+((1-n)*f<.18*f&&t+1<r-1),b=r-1-t-v+1;for(let e=0;e<b;e++){let r=e===0?-1:d+t+v+e;for(let t=0;t<3;t++){let n=r<0?h[t]:i[r*3+t];i[m+e*3+t]=o[m+e*3+t]=n,a[m+e*3+t]=r<0?g[t]:a[r*3+t]}l[p+e]=r<0?_:l[r];let u=r<0?d+t:r;this.wet[p+e]=this.wet[u],this.gel[p+e]=0,this.coat[p+e]=this.coat[u];for(let t=0;t<3;t++)this.rgb[(p+e)*3+t]=this.rgb[u*3+t],this.coatRgb[(p+e)*3+t]=this.coatRgb[u*3+t];if(e<b-1){let r=d+t+v+e;s[p+e]=e===0?v?(1-n)*f+s[r]:(1-n)*f:s[r];for(let t=0;t<3;t++)c[(p+e)*3+t]=c[r*3+t]}}this.kind[y]=2,this.count[y]=b,this.asleep[y]=0,this.onFloor[y]=0,this.quiet[y]=0,this.fade[y]=1,this.radius[y]=this.radius[e],this.taper[y]=this.taper[e],this.source[y]=this.source[e],this.spread[y]=this.spread[e]*.5,this.width[y]=this.width[e],this.curl[y]=this.curl[e],this.group[y]=this.group[e],this.tintDirty[y]=1,this.wetRow[y]=this.wetRow[e],this.rigid[y]=0,this.moved[y]=1,this.bendK[y]=this.bendK[e]*12,this.normal[y*3]=this.normal[e*3],this.normal[y*3+1]=this.normal[e*3+1],this.normal[y*3+2]=this.normal[e*3+2];let x=.012+this.radius[e]*(.3+.9*this.rand());for(let e=0;e<b;e++)u[p+e]=this.padE[p+e]=x,this.windC[p+e]=0,this.windV.fill(0,(p+e)*3,(p+e)*3+3),this.push.fill(0,(p+e)*3,(p+e)*3+3);let S=(this.rand()-.5)*2.2,C=(this.rand()-.5)*2.2;a[m]+=S,a[m+2]+=C}t>0&&n<.18?(b=t,s[d+t-1]+=n*f):(b=t+1,s[d+t]=n*f);for(let e=0;e<3;e++)i[(d+b)*3+e]=h[e],o[(d+b)*3+e]=h[e],a[(d+b)*3+e]=g[e];if(l[d+b]=_,u[d+b]=v,this.count[e]=b+1,this.coarseDirty=!0,this.asleep[e]=0,this.quiet[e]=0,this.held[e]){let t=this.grab,n=t.rows.indexOf(e),r=this.lengthOf(e);n>=0&&t.arc[n]>r&&(this.held[e]=0,y>=0?(t.rows[n]=y,t.arc[n]=Math.min(t.arc[n]-r,this.lengthOf(y)*.98),this.held[y]=1):this.slipOut(n))}return this.tintDirty[e]=1,this.moved[e]=1,this.refresh(e),this.rigid[e]&&this.shedShape(e),y}allocLoose(){let e=-1;if(this.looseQueue.length<this.maxLoose){for(let t=this.maxStrands;t<this.rows;t++)if(this.kind[t]===0){e=t;break}}return e<0&&(e=this.looseQueue.shift(),this.wakeLoose(e)),this.looseQueue.push(e),e}update(e,t,n=6){let r=performance.now();this.headSet||this.teleport(t),e=Math.min(e,n*sb),this.acc+=e;let i=Math.min(n,Math.floor(this.acc/sb));if(i===0){this.stats.ms=0;return}this.acc-=i*sb,this.acc>.005555555555555556&&(this.acc=0);let a=i*sb;this.time+=a;let{qPrev:o,qCur:s,tPrev:c,tCur:l,omega:u,headVel:d}=this;o.set(s),c.set(l);let f=0;for(let e=0;e<4;e++)f+=o[e]*t.q[e];let p=f<0?-1:1;for(let e=0;e<4;e++)s[e]=t.q[e]*p;let m=0;for(let e=0;e<3;e++)l[e]=t.t[e],d[e]=(l[e]-c[e])/a,m+=d[e]*d[e];m=Math.sqrt(m);let[h,g,_,v]=o,[y,b,x,S]=s;u[0]=2*(-S*h+y*v-b*_+x*g)/a,u[1]=2*(-S*g+y*_+b*v-x*h)/a,u[2]=2*(-S*_-y*g+b*h+x*v)/a;let C=Math.hypot(u[0],u[1],u[2]),w=C>1e-4||m>1e-4;(C>.7||m>2)&&this.wakeAll(),this.headFast=C>1.5||m>4,this.updateLooseLifecycle(a),this.wind.active&&this.windLive&&this.coarseTick%2!=0||this.computeWind(),this.windLive&&this.dry(a),this.sinceCoarse+=a,(this.coarseDirty||++this.coarseTick%2==0)&&(this.gridPass(this.sinceCoarse),this.cohere(this.sinceCoarse),this.updateMasks(.034+a),this.sinceCoarse=0,this.coarseDirty=!1),this.rotateRest(),this.reach(),this.comb.load=this.comb.freed=0;for(let e=0;e<i;e++){let t=(e+1)/i,{qTmp:n}=this,r=0;for(let e=0;e<4;e++)n[e]=o[e]+(s[e]-o[e])*t,r+=n[e]*n[e];r=1/Math.sqrt(r);for(let e=0;e<4;e++)n[e]*=r;for(let e=0;e<3;e++)this.headPivot[e]=c[e]+(l[e]-c[e])*t;ib(n,this.headR),w&&this.colliders.setFrame(0,this.headR,this.headPivot),this.substep(sb,(e+1-i)/i,1/i,e/i)}if(w)for(let e=0;e<this.maxStrands;e++)this.kind[e]===1&&this.asleep[e]&&this.carry(e);this.grab.active&&this.measureGrab(a),this.comb.move.fill(0);for(let e of this.bodies)e.on&&e.done();this.stats.ms=performance.now()-r}reach(){let{pos:e,count:t,kind:n,touch:r,bodies:i}=this;r.fill(0);for(let a=0;a<i.length;a++){let o=i[a];if(!o.on)continue;let s=o.travel,c=(o.a[0]+o.b[0])/2,l=(o.a[1]+o.b[1])/2,u=(o.a[2]+o.b[2])/2,d=Math.hypot(o.a[0]-o.b[0],o.a[1]-o.b[1],o.a[2]-o.b[2])/2+o.r+.2+s,f=d*d;for(let i=0;i<this.maxStrands;i++){if(n[i]!==1||this.rigid[i])continue;let o=i*14*3,d=o+t[i]*3;for(let t=o+3;t<d;t+=3){let n=e[t]-c,o=e[t+1]-l,d=e[t+2]-u;if(!(n*n+o*o+d*d>f)){r[i]|=1<<a,s>.002&&this.asleep[i]&&(this.asleep[i]=0,this.coarseDirty=!0),s>.002&&(this.quiet[i]=0);break}}}}}substep(e,t,n,r){let{pos:i,prev:a,vel:o,restLen:s,restW:c,kEff:l,count:u,kind:d,asleep:f,windV:p,windC:m,push:h,headR:g,headPivot:_,held:v}=this,{gravity:y,stiffness:b,damping:x}=this.tuning,S=y*e,C=e*e,w=b*b,T=Math.exp(-x*e),E=this.comb.active,D=pb*e;for(let y=0;y<this.rows;y++){let b=d[y];if(b===0||f[y])continue;let x=u[y],O=y*14,k=O*3,A=b===1,j=0;if(A){let e=this.rootLocal[y*3],t=this.rootLocal[y*3+1],n=this.rootLocal[y*3+2];a[k]=i[k],a[k+1]=i[k+1],a[k+2]=i[k+2],i[k]=_[0]+g[0]*e+g[1]*t+g[2]*n,i[k+1]=_[1]+g[3]*e+g[4]*t+g[5]*n,i[k+2]=_[2]+g[6]*e+g[7]*t+g[8]*n,j=1}let M=A?.5:4.2,N=A?.15:1.5,P=A?T:1,F=A&&!this.windy[y],I=P/(1+.4*e);for(let t=j;t<x;t++){let n=k+t*3;if(F){a[n]=i[n],a[n+1]=i[n+1],a[n+2]=i[n+2],i[n]+=(o[n]*I+h[n]*e)*e,i[n+1]+=(o[n+1]*I+h[n+1]*e-S)*e,i[n+2]+=(o[n+2]*I+h[n+2]*e)*e;continue}let r=t>0?n-3:n,s=t<x-1?n+3:n,c=i[s]-i[r],l=i[s+1]-i[r+1],u=i[s+2]-i[r+2],d=c*c+l*l+u*u+1e-9,f=o[n]*P+h[n]*e,g=o[n+1]*P+h[n+1]*e-S,_=o[n+2]*P+h[n+2]*e,v=m[O+t],y=p[n]-f,b=p[n+1]-g,C=p[n+2]-_,w=(y*c+b*l+C*u)/d,T=(M+v)*e,E=(N+v*.35)*e,D=T/(1+T),A=E/(1+E)-D;f+=y*D+c*w*A,g+=b*D+l*w*A,_+=C*D+u*w*A,a[n]=i[n],a[n+1]=i[n+1],a[n+2]=i[n+2],i[n]+=f*e,i[n+1]+=g*e,i[n+2]+=_*e}if(E&&this.applyComb(O,x,t,n,A),A)for(let e=0;e<x-1;e++){let t=l[O+e]*w*C;if(t<1e-6)continue;let n=e===0?t/(1+t):t/(1+2*t),r=k+e*3,a=s[O+e],o=n*(i[r]+c[r]*a-i[r+3]),u=n*(i[r+1]+c[r+1]*a-i[r+4]),d=n*(i[r+2]+c[r+2]*a-i[r+5]);i[r+3]+=o,i[r+4]+=u,i[r+5]+=d,e>0&&(i[r]-=o,i[r+1]-=u,i[r+2]-=d)}let L=this.bendK[y]*w*C*(1-.45*this.wetRow[y]);L>0&&x>2&&(A?this.bendRooted(O,x,L/(1+L)):this.bendLoose(O,x,L/(1+L))),v[y]&&(this.pinHeld(y,O,x,A),this.solveLength(O,x,A),this.pinHeld(y,O,x,A),this.solveLength(O,x,A)),this.roller&&this.roller.rows.includes(y)&&(lb(this.roller,i,s,y,x),this.solveLength(O,x,A),lb(this.roller,i,s,y,x)),this.solveLength(O,x,A);for(let e=this.touch[y];e;e&=e-1)this.bodies[31-Math.clz32(e&-e)].push(i,a,y,x,r,r+n);A&&this.headFast&&this.solveLength(O,x,A),A&&x>10&&!v[y]&&this.group[y]===0&&this.rootLocal[y*3+2]>-.1&&this.openFace(k,x),this.collide(y,O,x,j,e,!A);for(let t=j;t<x;t++){let n=k+t*3,r=i[n]-a[n],s=i[n+1]-a[n+1],c=i[n+2]-a[n+2],l=r*r+s*s+c*c;if(l>D*D){let e=D/Math.sqrt(l);r*=e,s*=e,c*=e,i[n]=a[n]+r,i[n+1]=a[n+1]+s,i[n+2]=a[n+2]+c}o[n]=r/e,o[n+1]=s/e,o[n+2]=c/e}}}openFace(e,t){let{pos:n,headR:r,headPivot:i}=this;for(let a=2;a<t;a++){let t=e+a*3,o=n[t]-i[0],s=n[t+1]-i[1],c=n[t+2]-i[2];if(r[2]*o+r[5]*s+r[8]*c<.15)continue;let l=r[1]*o+r[4]*s+r[7]*c;if(l>.42||l<-1.5)continue;let u=r[0]*o+r[3]*s+r[6]*c,d=Math.abs(u),f=Math.min(.9,.82-(l+.1)*.75,.9+(l+1.1)*.6);if(d>=f)continue;let p=(f-d)*.1,m=u<0?-p:p,h=-p*.5;n[t]+=r[0]*m+r[2]*h,n[t+1]+=r[3]*m+r[5]*h,n[t+2]+=r[6]*m+r[8]*h}}heldAt(e,t,n){let r=0;for(;r<t-2&&n>this.restLen[e+r];)n-=this.restLen[e+r++];return[r,Math.max(0,Math.min(1,n/this.restLen[e+r]))]}pinHeld(e,t,n,r){let i=this.grab,a=i.rows.indexOf(e);if(a<0)return;let[o,s]=this.heldAt(t,n,i.arc[a]),c=(t+o)*3,l=o===0&&r?0:1-s,u=s,d=Math.max(.2,l*l+u*u),{pos:f}=this,p=1;if(r){let e=0;for(let n=0;n<3;n++)e+=(i.p[n]+i.off[a*3+n]-f[t*3+n])**2;p=Math.min(1,i.arc[a]/(Math.sqrt(e)+1e-6))}for(let e=0;e<3;e++){let n=r?f[t*3+e]:0,o=(n+(i.p[e]+i.off[a*3+e]-n)*p-f[c+e]*(1-s)-f[c+3+e]*s)/d;f[c+e]+=o*l,f[c+3+e]+=o*u}}measureGrab(e){let t=this.grab,n=1-Math.exp(-e*9),r=0,i=0;t.pull.fill(0);for(let e=t.rows.length-1;e>=0;e--){let a=t.rows[e],o=a*14,[s,c]=this.heldAt(o,this.count[a],t.arc[e]),l=(o+s)*3;if(this.kind[a]===0){this.slipOut(e);continue}if(this.kind[a]!==1){this.quiet[a]=0;continue}let u=0;i++;for(let n=0;n<3;n++){let r=t.p[n]+t.off[e*3+n]-this.pos[l+n]*(1-c)-this.pos[l+3+n]*c;t.pull[n]+=r,u+=r*r}u=Math.sqrt(u),r+=u;let d=(.42-.14*this.wetRow[a]-.25*Math.min(1,this.coat[o+s]*2)+.5*this.tangle[o+s])*t.grip;u>d&&(t.arc[e]+=(u-d)*n,t.arc[e]>this.lengthOf(a)-.02&&this.slipOut(e))}i=Math.max(1,i),t.tension=r/i;for(let e=0;e<3;e++)t.pull[e]/=i}solveLength(e,t,n){let{pos:r,restLen:i,nx:a,ny:o,nz:s,cp:c,dp:l}=this,u=e*3,d=+!n,f=0,p=0,m=0;for(let n=0;n<t-1;n++){let t=u+n*3,h=r[t+3]-r[t],g=r[t+4]-r[t+1],_=r[t+5]-r[t+2],v=Math.sqrt(h*h+g*g+_*_)||1e-9,y=h/v,b=g/v,x=_/v;a[n]=y,o[n]=b,s[n]=x;let S=v-i[e+n],C=(n===0?d:1)+1.0001,w=n===0?0:-(f*y+p*b+m*x);if(n===0)c[0]=1/C,l[0]=-S/C;else{let e=1/(C-w*w*c[n-1]);c[n]=e,l[n]=(-S-w*l[n-1])*e}f=y,p=b,m=x}for(let e=t-3;e>=0;e--){let t=-(a[e]*a[e+1]+o[e]*o[e+1]+s[e]*s[e+1]);l[e]-=t*c[e]*l[e+1]}for(let e=0;e<t-1;e++){let t=u+e*3,i=l[e];(e>0||!n)&&(r[t]-=a[e]*i,r[t+1]-=o[e]*i,r[t+2]-=s[e]*i),r[t+3]+=a[e]*i,r[t+4]+=o[e]*i,r[t+5]+=s[e]*i}}bendRooted(e,t,n){let{pos:r,restLen:i,restW:a}=this,o=e*3,s=a[o],c=a[o+1],l=a[o+2],u=r[o+3]-r[o],d=r[o+4]-r[o+1],f=r[o+5]-r[o+2],p=1/(Math.sqrt(u*u+d*d+f*f)+1e-9);u*=p,d*=p,f*=p;for(let m=1;m<t-1;m++){let t=o+m*3,h=a[t],g=a[t+1],_=a[t+2],v=r[t+3]-r[t],y=r[t+4]-r[t+1],b=r[t+5]-r[t+2];p=1/(Math.sqrt(v*v+y*y+b*b)+1e-9),v*=p,y*=p,b*=p;let x=i[e+m],S=i[e+m-1],C=s*u+c*d+l*f,w=0,T=0,E=0,D=0,O=0,k=0;if(C>-.95){let e=c*f-l*d,t=l*u-s*f,n=s*d-c*u,r=(e*h+t*g+n*_)/(1+C);w=(h*C+(t*_-n*g)+e*r-v)*x,T=(g*C+(n*h-e*_)+t*r-y)*x,E=(_*C+(e*g-t*h)+n*r-b)*x}if(C=h*v+g*y+_*b,m>1&&C>-.95){let e=g*b-_*y,t=_*v-h*b,n=h*y-g*v,r=(e*s+t*c+n*l)/(1+C);D=-(s*C+(t*l-n*c)+e*r-u)*S,O=-(c*C+(n*s-e*l)+t*r-d)*S,k=-(l*C+(e*c-t*s)+n*r-f)*S}let A=n*.25;r[t+3]+=w*A,r[t+4]+=T*A,r[t+5]+=E*A,m>1&&(r[t-3]+=D*A,r[t-2]+=O*A,r[t-1]+=k*A),r[t]-=(w+D)*A,r[t+1]-=(T+O)*A,r[t+2]-=(E+k)*A,s=h,c=g,l=_,u=v,d=y,f=b}}bendLoose(e,t,n){let{pos:r,restLen:i,restDir:a}=this,o=e*3;for(let s=1;s<t-1;s++){let t=o+s*3,c=i[e+s-1],l=i[e+s],u=a[t-3]*c+a[t]*l,d=a[t-2]*c+a[t+1]*l,f=a[t-1]*c+a[t+2]*l,p=Math.sqrt(u*u+d*d+f*f),m=r[t+3]-r[t-3],h=r[t+4]-r[t-2],g=r[t+5]-r[t-1],_=Math.sqrt(m*m+h*h+g*g)||1e-9,v=n*.5*(p-_)/_;r[t+3]+=m*v,r[t+4]+=h*v,r[t+5]+=g*v,r[t-3]-=m*v,r[t-2]-=h*v,r[t-1]-=g*v}}applyComb(e,t,n,r,i){let{pos:a,restDir:o,restW:s,headR:c}=this;if(i&&this.rigid[e/14])return;let{c:l,move:u,axis:d,up:f,halfLength:p,halfDepth:m,height:h}=this.comb,g=u[0]*r,_=u[1]*r,v=u[2]*r,y=Math.sqrt(g*g+_*_+v*v);if(y<1e-6)return;let b=l[0]+u[0]*n,x=l[1]+u[1]*n,S=l[2]+u[2]*n,C=d[1]*f[2]-d[2]*f[1],w=d[2]*f[0]-d[0]*f[2],T=d[0]*f[1]-d[1]*f[0],E=e*3,D=!1;for(let n=+!!i;n<t;n++){let r=E+n*3,o=a[r]-b,s=a[r+1]-x,c=a[r+2]-S,l=Math.abs(o*d[0]+s*d[1]+c*d[2]);if(l>p)continue;let u=Math.abs(o*C+s*w+c*T);if(u>m)continue;let y=o*f[0]+s*f[1]+c*f[2];if(y<-.25||y>h)continue;D=!0;let O=Math.min(1,(p-l)/.12)*Math.min(1,(m-u)/(m*.5)),k=n<t-1?r+3:r,A=n>0?r-3:r,j=a[k]-a[A],M=a[k+1]-a[A+1],N=a[k+2]-a[A+2],P=1/(Math.sqrt(j*j+M*M+N*N)+1e-9);j*=P,M*=P,N*=P;let F=g*j+_*M+v*N,I=e+n,L=this.tangle[I],R=Math.min(1,.16+.1*this.wet[I]+.85*L);if(i){let i=e*3,o=Math.hypot(a[r]-a[i],a[r+1]-a[i+1],a[r+2]-a[i+2])>.93*this.param[I]*this.lengthOf(e/14)?1:.15,s=n<t-1?this.tangle[I+1]:0;if(this.comb.load+=Math.abs(F)*L*(.4+s)*o*O,F>0&&L>0){let e=L;this.tangle[I]=Math.max(0,L-F*O*(s>.3?.45:3.2)),this.comb.freed+=e-this.tangle[I]}else F<0&&n>2&&this.lengthOf(e/14)>1&&(this.tangle[I]=Math.min(.5,L-F*O*.12))}a[r]+=O*(g-j*F*(1-R)),a[r+1]+=O*(_-M*F*(1-R)),a[r+2]+=O*(v-N*F*(1-R))}if(!D||!i)return;let O=1-Math.exp(-y*(1.5+3.2*this.wetRow[e/14])),k=e/14*3,A=this.normal[k],j=this.normal[k+1],M=this.normal[k+2];for(let e=0;e<t-1;e++){let t=E+e*3,n=(a[t]+a[t+3])/2-b,r=(a[t+1]+a[t+4])/2-x,i=(a[t+2]+a[t+5])/2-S,l=Math.abs(n*d[0]+r*d[1]+i*d[2]),u=Math.abs(n*C+r*w+i*T);if(l>p||u>m*2.2)continue;let f=a[t+3]-a[t],h=a[t+4]-a[t+1],g=a[t+5]-a[t+2],_=1/(Math.sqrt(f*f+h*h+g*g)+1e-9);f*=_,h*=_,g*=_;let v=c[0]*f+c[3]*h+c[6]*g,y=c[1]*f+c[4]*h+c[7]*g,D=c[2]*f+c[5]*h+c[8]*g;if(e===0){let e=v*A+y*j+D*M;e<.12&&(v+=A*(.12-e),y+=j*(.12-e),D+=M*(.12-e))}let k=o[t]+(v-o[t])*O,N=o[t+1]+(y-o[t+1])*O,P=o[t+2]+(D-o[t+2])*O,F=1/(Math.sqrt(k*k+N*N+P*P)+1e-9);o[t]=k*=F,o[t+1]=N*=F,o[t+2]=P*=F,s[t]=c[0]*k+c[1]*N+c[2]*P,s[t+1]=c[3]*k+c[4]*N+c[5]*P,s[t+2]=c[6]*k+c[7]*N+c[8]*P}}collide(e,t,n,r,i,a){let{pos:o,prev:s,padE:c,nrm:l,colliders:u,omega:d,headPivot:f,headVel:p}=this,m=t*3,h=this.fade[e];for(let e=r;e<n;e++){let n=m+e*3,r=c[t+e]*h,g=this.mask[t+e];for(;g;){let e=31-Math.clz32(g&-g);g&=g-1;let t=u.distance(e,o[n],o[n+1],o[n+2],l);if(t>=r)continue;let a=r-t,c=l[0],m=l[1],h=l[2];o[n]+=c*a,o[n+1]+=m*a,o[n+2]+=h*a;let _=o[n]-s[n],v=o[n+1]-s[n+1],y=o[n+2]-s[n+2];if(u.isHead[e]){let e=o[n]-f[0],t=o[n+1]-f[1],r=o[n+2]-f[2];_-=(d[1]*r-d[2]*t+p[0])*i,v-=(d[2]*e-d[0]*r+p[1])*i,y-=(d[0]*t-d[1]*e+p[2])*i}let b=_*c+v*m+y*h;_-=c*b,v-=m*b,y-=h*b;let x=Math.sqrt(_*_+v*v+y*y),S=u.mu[e]*a,C=x<=S?1:S/x;o[n]-=_*C,o[n+1]-=v*C,o[n+2]-=y*C}if(a&&this.cover&&this.onCloth(n,r),o[n+1]<this.floorY+.7){let e=this.floorY+r,t=e+(a?this.pileAt(o[n],o[n+2]):0),i=t-o[n+1];if(i>0){o[n+1]=Math.max(e,Math.min(t,s[n+1]+.003));let r=o[n]-s[n],a=o[n+2]-s[n+2],c=Math.sqrt(r*r+a*a),l=.75*i,u=c<=l?1:l/c;o[n]-=r*u,o[n+2]-=a*u}}}}onCloth(e,t){let{pos:n,prev:r}=this,i=this.cover,a=(n[e]-this.pileX+bb)/yb|0,o=(n[e+2]-this.pileZ+bb)/yb|0;if(a<1||o<1||a>=89||o>=89)return;let s=a+o*90,c=i[s],l=n[e+1];if(l>c+t||l<c-.6)return;let u=e=>e<c-1||e>c+1?c:e,d=-(u(i[s+1])-u(i[s-1]))/(2*yb),f=-(u(i[s+90])-u(i[s-90]))/(2*yb),p=1/Math.sqrt(d*d+f*f+1);d*=p,f*=p;let m=(c+t-l)*p;n[e]+=d*m,n[e+1]+=p*m,n[e+2]+=f*m;let h=n[e]-r[e],g=n[e+1]-r[e+1],_=n[e+2]-r[e+2],v=h*d+g*p+_*f;h-=d*v,g-=p*v,_-=f*v;let y=Math.sqrt(h*h+g*g+_*_),b=.7*m+.0022,x=y<=b?1:b/y;n[e]-=h*x,n[e+1]-=g*x,n[e+2]-=_*x}wakeOnBody(){for(let e of this.looseQueue)this.asleep[e]&&!this.onFloor[e]&&this.wakeLoose(e)}coverUnder(e,t,n){if(!this.cover)return!1;let r=(e-this.pileX+bb)/yb|0,i=(n-this.pileZ+bb)/yb|0;return r>=0&&i>=0&&r<90&&i<90&&Math.abs(this.cover[r+i*90]-t)<.3}sweep(e,t,n,r,i,a,o){let s=0;for(let c of this.looseQueue){let l=c*14*3,u=!1;for(let i=0;i<this.count[c]&&!u;i++){let a=l+i*3,o=this.pos[a]-e,s=this.pos[a+1]-t,c=this.pos[a+2]-n;u=o*o+s*s+c*c<r*r}if(u){this.wakeLoose(c),s++;for(let e=0;e<this.count[c];e++){let t=l+e*3;this.vel[t]+=i,this.vel[t+1]+=a,this.vel[t+2]+=o}}}return s}rotateRest(){let{restDir:e,restW:t,count:n,kind:r,asleep:i}=this,a=ib(this.qCur,this.headR);for(let o=0;o<this.maxStrands;o++){if(r[o]!==1||i[o])continue;let s=o*14*3,c=s+(n[o]-1)*3;for(let n=s;n<c;n+=3){let r=e[n],i=e[n+1],o=e[n+2];t[n]=a[0]*r+a[1]*i+a[2]*o,t[n+1]=a[3]*r+a[4]*i+a[5]*o,t[n+2]=a[6]*r+a[7]*i+a[8]*o}}}updateMasks(e){let{pos:t,vel:n,padE:r,count:i,kind:a,asleep:o,mask:s,colliders:c,nrm:l}=this,u=c.n,{bc:d,br:f}=c;for(let p=0;p<this.rows;p++){if(a[p]===0||o[p])continue;let m=p*14,h=i[p],g=1/0,_=1/0,v=1/0,y=-1/0,b=-1/0,x=-1/0,S=0;for(let e=0;e<h;e++){let r=(m+e)*3,i=t[r],a=t[r+1],o=t[r+2];g=Math.min(g,i),y=Math.max(y,i),_=Math.min(_,a),b=Math.max(b,a),v=Math.min(v,o),x=Math.max(x,o),S=Math.max(S,Math.abs(n[r])+Math.abs(n[r+1])+Math.abs(n[r+2]))}let C=.35+S*e*1.2,w=0;for(let e=0;e<u;e++){if(!c.on[e])continue;let t=d[e*3],n=d[e*3+1],r=d[e*3+2],i=t-Math.max(g,Math.min(y,t)),a=n-Math.max(_,Math.min(b,n)),o=r-Math.max(v,Math.min(x,r)),s=f[e]+C;i*i+a*a+o*o<s*s&&(w|=1<<e)}for(let i=0;i<h;i++){let a=(m+i)*3,o=t[a],u=t[a+1],p=t[a+2],h=r[m+i]+.1+(Math.abs(n[a])+Math.abs(n[a+1])+Math.abs(n[a+2]))*e*1.2,g=0;for(let e=w;e;e&=e-1){let t=31-Math.clz32(e&-e),n=o-d[t*3],r=u-d[t*3+1],i=p-d[t*3+2],a=f[t]+h;n*n+r*r+i*i>a*a||c.distance(t,o,u,p,l)<h&&(g|=1<<t)}s[m+i]=g}}}gridPass(e){let{pos:t,vel:n,push:r,count:i,kind:a,asleep:o,gw:s,gv:c}=this,l=0;for(let e=0;e<this.rows;e++)a[e]!==0&&!o[e]&&l++;if(!l)return;s.fill(0),c.fill(0);let u=1/mb,d=gb+this.headPivot[0],f=_b+this.headPivot[1],p=vb+this.headPivot[2],m=hb;for(let e=0;e<this.maxStrands;e++){if(a[e]!==1||this.rigid[e])continue;let r=i[e],l=e*14*3,h=o[e]===1,g=e*14;for(let e=1;e<r;e++){let r=l+e*3,i=(t[r]-d)*u,a=(t[r+1]-f)*u,o=(t[r+2]-p)*u,_=i|0,v=a|0,y=o|0;if(i<0||a<0||o<0||_>=21||v>=23||y>=21)continue;let b=i-_,x=a-v,S=o-y,C=_+v*m+y*528,w=this.restLen[g+e-1]*5,T=h?0:n[r],E=h?0:n[r+1],D=h?0:n[r+2];for(let e=0;e<2;e++){let t=w*(e?S:1-S);for(let n=0;n<2;n++){let r=t*(n?x:1-x),i=C+n*m+e*528,a=r*(1-b),o=r*b;s[i]+=a,s[i+1]+=o;let l=i*3;c[l]+=T*a,c[l+1]+=E*a,c[l+2]+=D*a,c[l+3]+=T*o,c[l+4]+=E*o,c[l+5]+=D*o}}}}let h=1-Math.exp(-e*20),g=800/Math.max(200,this.activeStrands||800),_=this.volume*42;for(let l=0;l<this.rows;l++){if(a[l]===0||o[l])continue;let v=a[l]===2,y=i[l],b=l*14*3;for(let i=+!v;i<y;i++){let a=b+i*3;r[a]=r[a+1]=r[a+2]=0;let o=(t[a]-d)*u,y=(t[a+1]-f)*u,x=(t[a+2]-p)*u,S=o|0,C=y|0,w=x|0;if(o<0||y<0||x<0||S>=21||C>=23||w>=21)continue;let T=o-S,E=y-C,D=x-w,O=S+C*m+w*528,k=0,A=0,j=0,M=0,N=0,P=0,F=0,I=1-T;for(let e=0;e<2;e++){let t=e?D:1-D;for(let n=0;n<2;n++){let r=n?E:1-E,i=r*t,a=O+n*m+e*528,o=s[a],l=s[a+1],u=i*I,d=i*T,f=o*I+l*T,p=a*3;k+=f*i,A+=c[p]*u+c[p+3]*d,j+=c[p+1]*u+c[p+4]*d,M+=c[p+2]*u+c[p+5]*d,N+=(l-o)*i,P+=n?f*t:-f*t,F+=e?f*r:-f*r}}if(k<.3)continue;let L=1/k,R=v?1-Math.exp(-e*Math.min(5,k*g*.35)):h*Math.min(1,k*g*.2);n[a]+=(A*L-n[a])*R,n[a+1]+=(j*L-n[a+1])*R,n[a+2]+=(M*L-n[a+2])*R;let ee=Math.sqrt(n[a]*n[a]+n[a+1]*n[a+1]+n[a+2]*n[a+2]);if(ee<.35&&!v){let t=1-Math.min(.5,e*14*(1-ee/.35));n[a]*=t,n[a+1]*=t,n[a+2]*=t}let te=k*g-9;if(te>0){let e=(1-1.25*this.wetRow[l])*_*Math.min(1,te/14)*(v?1.5:1)/Math.max(k,Math.sqrt(N*N+P*P+F*F));r[a]=-N*e,r[a+1]=-P*e,r[a+2]=-F*e}}if(y>3)for(let e=1;e<y-1;e++){let t=b+e*3;for(let e=0;e<3;e++)n[t+e]+=.12*((n[t+e-3]+n[t+e+3])*.5-n[t+e])}}}link=null;gap=new Float32Array;linkUp(){let e=this.maxStrands,{rootLocal:t,local:n,restLen:r,count:i}=this,a=new Int16Array(e*3).fill(-1),o=new Float32Array(e*14*3),s=[],c=[0,0,0];for(let t=0;t<e;t++)this.kind[t]===1&&this.group[t]===0&&!this.rigid[t]&&i[t]>2&&s.push(t);for(let e of s){let l=[.05,.05,.05],u=Math.min(i[e]-1,4),d=u*r[e*14],f=(e*14+u)*3;for(let o of s){let s=e*3,c=o*3,u=(t[s]-t[c])**2+(t[s+1]-t[c+1])**2+(t[s+2]-t[c+2])**2;if(o===e||u>=l[2])continue;let p=Math.round(d/r[o*14]),m=(o*14+Math.min(p,i[o]-1))*3;if((n[f]-n[m])**2+(n[f+1]-n[m+1])**2+(n[f+2]-n[m+2])**2>.2)continue;let h=2;for(;h>0&&l[h-1]>u;)l[h]=l[h-1],a[s+h]=a[s+h-1],h--;l[h]=u,a[s+h]=o}for(let t=0;t<3;t++){let s=a[e*3+t];if(s>=0)for(let a=1;a<i[e];a++){let i=(e*14+a)*3;o[i+t]=this.along(n,s,a*r[e*14],c)?Math.hypot(c[0]-n[i],c[1]-n[i+1],c[2]-n[i+2]):.15}}}this.link=a,this.gap=o}along(e,t,n,r){let i=n/this.restLen[t*14],a=Math.floor(i),o=i-a;if(a>=this.count[t]-1)return!1;let s=(t*14+a)*3;return r[0]=e[s]+(e[s+3]-e[s])*o,r[1]=e[s+1]+(e[s+4]-e[s+1])*o,r[2]=e[s+2]+(e[s+5]-e[s+2])*o,!0}cohere(e){this.link||this.linkUp();let{pos:t,push:n,count:r,restLen:i,asleep:a,gap:o}=this,s=this.link,c=[0,0,0],l=1-Math.exp(-e*.7);for(let e=0;e<this.maxStrands;e++){if(a[e]||this.kind[e]!==1||this.rigid[e]||this.group[e]!==0)continue;let u=e*14,d=i[u],f=1-.5*this.wetRow[e];for(let i=0;i<3;i++){let a=s[e*3+i];if(!(a<0||this.kind[a]!==1))for(let s=2;s<r[e]&&this.along(t,a,s*d,c);s++){let e=(u+s)*3,r=c[0]-t[e],a=c[1]-t[e+1],d=c[2]-t[e+2],p=Math.sqrt(r*r+a*a+d*d),m=o[e+i];o[e+i]=m+(p-m)*l;let h=p-m*1.12-.015;if(h<=0||p>1.6)continue;let g=1100*f*Math.min(h,.35)/p/3;n[e]+=r*g,n[e+1]+=a*g,n[e+2]+=d*g}}}}computeWind(){let{pos:e,count:t,kind:n,asleep:r,windV:i,windC:a,wind:o,colliders:s,nrm:c}=this;if(!o.active){this.windLive&&=(i.fill(0),a.fill(0),this.windy.fill(0),!1);return}this.windLive=!0;let[l,u,d]=o.p,[f,p,m]=o.d,h=this.tuning.wind,g=this.time;for(let o=0;o<this.rows;o++){if(n[o]===0)continue;let _=n[o]===2,v=o*14,y=t[o],b=0;if(this.outOfCone(v,y))this.windy[o]&&this.clearWind(o);else{for(let t=0;t<y;t++){let n=(v+t)*3,r=e[n],o=e[n+1],y=e[n+2],x=r-l,S=o-u,C=y-d,w=x*f+S*p+C*m,T=0;if(w>0){let e=x*x+S*S+C*C-w*w,t=.24+w*.3;T=h*Math.exp(-1.4*e/(t*t))/(1+w*w/5.5)}if(T<.8){i[n]=i[n+1]=i[n+2]=0,a[v+t]=0;continue}this.shielded(l,u,d,x,S,C)&&(T*=.1);let E=w*2.6-g*26,D=Math.sin(r*3.1+E)+Math.sin(o*4.3-E*.7+1.7),O=Math.sin(o*3.7+E*1.1+.6)+Math.sin(y*4.9-E*.8+2.9),k=Math.sin(y*3.3+E*.9+4.1)+Math.sin(r*5.1-E*.6+.4),A=1+.16*D+.12*Math.sin(g*9+r*2),j=T*(f*A+.13*D),M=T*(p*A+.13*O),N=T*(m*A+.13*k),P=s.within(r,o,y,.6,c);if(P<.6){let e=j*c[0]+M*c[1]+N*c[2];if(e<0){let t=e*(1-Math.max(0,P)/.6)*(_?1.12:1);j-=c[0]*t,M-=c[1]*t,N-=c[2]*t}}_&&o<this.floorY+.4&&M<0&&(M*=-.15),i[n]=j,i[n+1]=M,i[n+2]=N;let F=Math.sqrt(j*j+M*M+N*N);a[v+t]=F*(_?.16:.055)/(1+1.7*this.wet[v+t]),F>b&&(b=F)}this.windy[o]=+(b>0),r[o]&&(_?b>9&&this.wakeLoose(o):b>1.5&&!this.rigid[o]&&(this.coarseDirty=!0,r[o]=0,this.quiet[o]=0))}}}dry(e){let{windy:t,windC:n,wet:r,restDir:i,pos:a,headR:o}=this;for(let s=0;s<this.maxStrands;s++){if(!t[s]||this.wetRow[s]<.004)continue;let c=s*14,l=this.count[s];for(let t=0;t<l;t++){let u=c+t,d=Math.min(r[u],n[u]/.055*(1+1.7*r[u])*e*.0075);d<=0||(r[u]-=d,t>=l-1||this.rigid[s]||this.towardNow(u,Math.min(.5,d*1.6),a,i,o))}this.tintDirty[s]=1,this.refresh(s)}}clearWind(e){let t=e*14;this.windV.fill(0,t*3,(t+14)*3),this.windC.fill(0,t,t+14),this.windy[e]=0}outOfCone(e,t){let{pos:n,restLen:r,wind:i}=this,a=0;for(let n=0;n<t-1;n++)a+=r[e+n];let o=e*3,s=n[o]-i.p[0],c=n[o+1]-i.p[1],l=n[o+2]-i.p[2],u=s*i.d[0]+c*i.d[1]+l*i.d[2];return u+a<0||Math.sqrt(Math.max(0,s*s+c*c+l*l-u*u))-a>2.1*(.24+(u+a)*.3)}shielded(e,t,n,r,i,a){let{headR:o,headPivot:s,skull:c}=this,l=e-s[0],u=t-s[1],d=n-s[2],f=(o[0]*l+o[3]*u+o[6]*d)/c[0],p=(o[1]*l+o[4]*u+o[7]*d)/c[1],m=(o[2]*l+o[5]*u+o[8]*d)/c[2],h=(o[0]*r+o[3]*i+o[6]*a)/c[0],g=(o[1]*r+o[4]*i+o[7]*a)/c[1],_=(o[2]*r+o[5]*i+o[8]*a)/c[2],v=h*h+g*g+_*_,y=f*h+p*g+m*_,b=f*f+p*p+m*m-1,x=y*y-v*b;if(x<=0)return!1;let S=(-y-Math.sqrt(x))/v;return S>0&&S<.98}updateLooseLifecycle(e){let{pos:t,vel:n,count:r,kind:i,asleep:a,quiet:o,fade:s}=this,c=this.stats;c.rooted=c.rootedAwake=c.looseActive=c.looseAsleep=c.onBody=0;for(let s=0;s<this.maxStrands;s++){if(i[s]!==1||(c.rooted++,a[s]))continue;c.rootedAwake++;let l=s*14*3,{mark:u}=this,d=l+r[s]*3,f=!1;for(let e=l+3;e<d&&!f;e+=3){let n=t[e]-u[e],r=t[e+1]-u[e+1],i=t[e+2]-u[e+2];f=n*n+r*r+i*i>4e-4}if(f){for(let e=l;e<d;e++)u[e]=t[e];o[s]=0}else o[s]+=e,o[s]>.5&&!this.held[s]&&(a[s]=1,this.toLocal(s),n.fill(0,l,l+42))}let l=this.looseQueue.length-Math.floor(this.maxLoose*.92);for(let u=0;u<this.looseQueue.length;u++){let d=this.looseQueue[u],f=d*14*3;l>0?(l--,s[d]-=e*2.5):s[d]<1&&(s[d]-=e*2.5);let p=t[f]-this.pileX,m=t[f+2]-this.pileZ;if(p*p+m*m>6.6*6.6&&(s[d]-=e*1.5),s[d]<=.02){this.wakeLoose(d),i[d]=0,this.looseQueue.splice(u--,1);continue}if(a[d]){c.looseAsleep++,this.onFloor[d]||(c.onBody++,(d+this.coarseTick)%24==0&&!this.coverUnder(t[f],t[f+1],t[f+2])&&this.colliders.within(t[f],t[f+1],t[f+2],.16,this.nrm)>=.16&&this.wakeLoose(d));continue}c.looseActive++;let h=0,g=1/0;for(let e=0;e<r[d];e++){let r=f+e*3,i=n[r]*n[r]+n[r+1]*n[r+1]+n[r+2]*n[r+2];i>h&&(h=i),t[r+1]<g&&(g=t[r+1])}h<.8*.8?(o[d]+=e,o[d]>.35&&(a[d]=1,n.fill(0,f,f+42),g<this.floorY+.65&&(this.onFloor[d]=1,this.addPile(d,1)))):o[d]=0}}pileAt(e,t){let n=(e-this.pileX+bb)/yb|0,r=(t-this.pileZ+bb)/yb|0;if(n<0||r<0||n>=90||r>=90)return 0;let i=this.pile[n+r*90];return i>0?Math.min(.5,i):0}addPile(e,t){let n=e*14*3,r=this.radius[e]*.16*t;for(let t=0;t<this.count[e];t++){let e=(this.pos[n+t*3]-this.pileX+bb)/yb|0,i=(this.pos[n+t*3+2]-this.pileZ+bb)/yb|0;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let a=e+n,o=i+t;a<0||o<0||a>=90||o>=90||(this.pile[a+o*90]+=r*(n||t?.5:1))}}}},Cb={fringe:`刘海`,top:`头顶`,side:`两侧`,back:`后面`,nape:`后颈`,beard:`胡子`,brow:`眉毛`},wb=[[0,.55],[16,.56],[30,.6],[42,.47],[52,.22],[60,.04],[66,-.12],[71,-.24],[77,-.24],[81,.14],[98,.16],[106,.02],[114,-.24],[124,-.5],[138,-.74],[158,-.88],[180,-.9]];function Tb(e){for(let t=1;t<wb.length;t++)if(e<=wb[t][0]){let[n,r]=wb[t-1],[i,a]=wb[t];return r+(a-r)*(e-n)/(i-n)}return-.9}var Eb=(e,t)=>e[t+1]-Tb(Math.atan2(Math.abs(e[t]),e[t+2])*180/Math.PI);function e8(e,t,n,r){let i=t[r],a=t[r+1],o=t[r+2],s=n[r],c=n[r+1],l=n[r+2],u=Math.atan2(Math.abs(i),o)*180/Math.PI,d=Tb(u);return{i:e,x:i,y:a,z:o,nx:s,ny:c,nz:l,az:u,up:Math.max(0,Math.min(1,(a-d)/(.95-d))),region:c>.62?o>.38&&Math.abs(i)<.52?`fringe`:`top`:o>.55&&a>.4?`fringe`:a<-.55&&u>105?`nape`:u<128?`side`:`back`}}var t8=(e,t,n)=>e+(t-e)*n,n8=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},r8=(e,t=1.06)=>n=>Math.max(.12,(n.y-e)*t+.42*Math.max(0,n.ny)),i8=[{id:`buzz`,name:`寸头`,hint:`全头推到 1 厘米，三号限位梳`,len:()=>.1,sex:`m`,tier:1,price:30},{id:`tidy`,name:`普通短发`,hint:`两侧 2.5 厘米，头顶 5 厘米，后颈收干净`,len:e=>e.region===`nape`?.12:e.region===`side`||e.region===`back`?t8(.18,.36,e.up):e.region===`fringe`?.52:.5,sex:`m`,tier:1,price:40},{id:`fade`,name:`渐变推短`,hint:`底下贴皮，往上慢慢变长，头顶留 6 厘米`,len:e=>e.region===`top`||e.region===`fringe`?.6:t8(.02,.3,n8(.02,.85,e.up)),sex:`m`,tier:2,price:60},{id:`under`,name:`两侧铲青`,hint:`两侧后面一律 6 毫米，头顶留 9 厘米往后梳`,len:e=>e.region===`top`||e.region===`fringe`?.9:.06,sex:`m`,tier:2,price:60},{id:`ends`,name:`修发尾`,hint:`发尾剪齐到锁骨上方，别剪多`,len:r8(-2.55),to:()=>-2.55,sex:`f`,tier:1,price:40},{id:`lob`,name:`齐肩发`,hint:`齐着肩膀剪`,len:r8(-1.95),to:()=>-1.95,sex:`f`,tier:1,price:55},{id:`bob`,name:`波波头`,hint:`齐下巴剪一圈，后颈收短`,len:e=>e.region===`nape`?.3:r8(-1.3)(e),to:e=>e.region===`nape`?void 0:-1.3,sex:`f`,tier:2,price:70},{id:`bangs`,name:`齐刘海`,hint:`刘海剪到眉毛上面一点，其余齐肩`,len:e=>e.region===`fringe`?Math.max(.2,e.y-.02+.3*Math.max(0,e.ny)):r8(-1.95)(e),to:e=>e.region===`fringe`?.04:-1.95,sex:`f`,tier:2,price:70}],a8=e=>{let t=e.x-.12,n=e.y-.86,r=e.z+.42;return[t*1.1-r*.18,n,r+.1+t*.18]},o8=e=>t=>{let n=t.x>e?1:-1,r=Math.exp(-((t.x-e)**2)/.12);return t.region===`fringe`?[n*1.6,-.12,-1.25]:[n*(.9+r*.5),-.55,t.z>.2?-.35:-.75]},s8={short:{id:`short`,flow:a8,lift:e=>e.region===`fringe`?.75:e.region===`top`?.7:.38,shape:42,hold:.9,bend:46,volume:.7,curl:0,wave:.05,layer:.05,comb:2.2},back:{id:`back`,flow:e=>{let t=e.region===`fringe`?1:n8(.12,.72,e.ny);return[e.x*t8(.15,.35,t),t8(-1,.15,t),t8(-.45,-1,t)]},lift:e=>e.region===`fringe`?.8:e.region===`top`?.6:.3,shape:48,hold:1.1,bend:46,volume:.7,curl:0,wave:.05,layer:.05,comb:4.5},parted:{id:`parted`,flow:o8(.16),lift:e=>.3+.35*Math.max(0,e.ny),shape:26,hold:.55,bend:15,volume:.5,curl:0,wave:.06,layer:.06},middle:{id:`middle`,flow:o8(0),lift:e=>.26+.3*Math.max(0,e.ny),shape:24,hold:.55,bend:14,volume:.45,curl:.08,wave:.1,layer:.06},curly:{id:`curly`,flow:a8,lift:()=>1.2,shape:34,hold:1.4,bend:34,volume:1.4,curl:.95,wave:.2,layer:.05}},c8=(e,t,n=0)=>({id:e,groom:e,low:t,flow:a8,lift:()=>.3,shape:40,hold:3.4,bend:48,volume:.5,curl:n,wave:0,layer:.05});Object.assign(s8,{hazel:c8(`hazel`,-4),daisy:c8(`daisy`,-4),long2:c8(`long2`,-3.6),ashley:c8(`ashley`,-2.6),bob:c8(`bob`,-2.4),katherine:c8(`katherine`,-2.9),wavy:c8(`wavy`,-3.5,.3),sweep:c8(`sweep`,-1.2),curtain:c8(`curtain`,-1.3)});var l8=[{id:`black`,name:`自然黑`,root:986123,tip:1709074,level:1},{id:`dark`,name:`深棕`,root:1774609,tip:3483680,level:3},{id:`brown`,name:`栗棕`,root:3483165,tip:5915185,level:5},{id:`honey`,name:`蜜茶金`,root:6111529,tip:9728846,level:7},{id:`blond`,name:`浅金`,root:9071944,tip:0xc7ab80,level:9},{id:`copper`,name:`铜红`,root:6955534,tip:0x9a3c18,level:6},{id:`wine`,name:`酒红`,root:3803666,tip:6427680,level:4},{id:`grey`,name:`花白`,root:7038819,tip:9275780,level:8},{id:`ash`,name:`雾灰`,root:5922147,tip:9080470,level:9},{id:`blue`,name:`海军蓝`,root:925752,tip:1850470,level:8},{id:`pink`,name:`樱粉`,root:0xa24c68,tip:0xd08aa0,level:10},{id:`green`,name:`墨绿`,root:1060906,tip:2119754,level:8}],u8=e=>l8.find(t=>t.id===e)??l8[0],d8=1100,f8=1100,p8=1620,m8=1920,h8=[[`upperarm_l`,`lowerarm_l`,.44],[`lowerarm_l`,`hand_l`,.33],[`upperarm_r`,`lowerarm_r`,.44],[`lowerarm_r`,`hand_r`,.33],[`thigh_l`,`calf_l`,.72],[`thigh_r`,`calf_r`,.72]];function g8(e){let t=(t,n,r,i)=>{let a=e.grids[r];return{type:`sdf`,name:t,frame:n,friction:i,lo:a.lo,n:a.n,cell:a.cell,range:a.range,data:a.data}},n=h8.map(([t,n,r])=>({type:`capsule`,name:t,frame:2,friction:.7,a:[...e.joints[t].head],b:[...e.joints[n].head],radius:r}));return new rb([t(`head`,0,`head`,.5),t(`torso`,1,`torso`,.75),...n])}var _8=new Map;function v8(e){let t=_8.get(e.id);if(!t){let n=e.roots.scalp;t=[];for(let e=0;e<n.n;e++)t.push(e8(e,n.pos,n.nor,e*3));_8.set(e.id,t)}return t}var y8=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,b8=e=>({r:y8((e>>16&255)/255),g:y8((e>>8&255)/255),b:y8((e&255)/255)});function x8(e,t,n,r,i){let a=t*14;for(let o=0;o<e.count[t];o++){let t=Math.min(1,e.param[a+o]*1.1),s=(a+o)*3;e.rgb[s]=n.r+(r.r-n.r)*t+i,e.rgb[s+1]=n.g+(r.g-n.g)*t+i,e.rgb[s+2]=n.b+(r.b-n.b)*t+i}e.tintDirty[t]=1}function S8(e,t,n){let r=t.morphs.map((e,t)=>[t,n[e]??0]).filter(([,e])=>Math.abs(e)>.003);for(let[n,i]of[[t.roots.brow,p8],[t.roots.beard,f8]]){if(!n)continue;let t=n.morph,a=n.n*3;for(let o=0;o<n.n;o++){if(e.count[i+o]===0)continue;let s=n.pos[o*3],c=n.pos[o*3+1],l=n.pos[o*3+2];for(let[e,n]of r){let r=e*a+o*3;s+=t[r]*n,c+=t[r+1]*n,l+=t[r+2]*n}e.moveRoot(i+o,s,c,l)}}}function C8(e,t){let n=t??Array.from({length:1100},(e,t)=>t),r=t=>e.rootLocal[t*3+2]>.3,i=e.lay((e,t,n,r)=>{let i=e<0?-1:1,a=Math.abs(e);t>-.35&&n>-.5?(r[0]=i*Math.max(-.9,(.93-a)*1.6),r[1]=-.6,r[2]=-.85):n>-.95&&t>-1.7?(r[0]=i*Math.max(-.8,(.78-a)*1.2),r[1]=-.85,r[2]=-.6):(r[0]=e*.06,r[1]=-1,r[2]=-.02)},1.2,n.filter(e=>!r(e))),a=e.lay((e,t,n,r)=>{t>-.45&&Math.abs(e)<.98?(r[0]=e<0?-1:1,r[1]=-.5,r[2]=-.42):(r[0]=e*.08,r[1]=-1,r[2]=-.06)},1.2,n.filter(r));for(let t of i)e.rememberRow(t,1,1.9);for(let t of a)e.rememberRow(t,1,1.15);return i.concat(a)}var w8=19,T8=new Y,E8=.16,ex=30,tx=33,nx=new Float32Array(900*tx),rx=`
uniform sampler2D tNode;
uniform sampler2D tTint;
uniform vec3 uEye; uniform float uPx; uniform vec3 uCenter; uniform float uFat;
attribute float aRow;
varying vec3 vT; varying vec3 vHN; varying vec3 vCol; varying vec4 vCoat;
varying float vA; varying float vS; varying float vWet; varying float vRnd; varying float vGlow; varying float vSide; varying float vGlowK; varying float vAl; varying float vAo; varying float vBody; varying vec3 vSheen;
uniform vec4 uSpot;
#define BODY 5.5
#define BEARD_LO ${(f8-.5).toFixed(1)}
#define BEARD_HI ${(p8-.5).toFixed(1)}
float h1( float n ) { return fract( sin( n ) * 43758.5453 ); }
void curveAt( int row, int i, float u, float last, out vec3 P, out vec3 T ) {
  vec4 p1 = texelFetch( tNode, ivec2( i, row ), 0 ), p2 = texelFetch( tNode, ivec2( i + 1, row ), 0 );
  vec3 seg = p2.xyz - p1.xyz; float L = max( length( seg ), 1e-6 ); vec3 dir = seg / L;
  vec3 p0 = i > 0 ? texelFetch( tNode, ivec2( i - 1, row ), 0 ).xyz : p1.xyz - seg;
  vec3 p3 = float( i ) < last - 1.5 ? texelFetch( tNode, ivec2( i + 2, row ), 0 ).xyz : p2.xyz + seg;
  vec3 ta = normalize( normalize( p1.xyz - p0 + 1e-7 ) + dir * 1.001 ), tb = normalize( normalize( p3 - p2.xyz + 1e-7 ) + dir * 1.001 );
  float u2 = u * u, u3 = u2 * u;
  P = ( 2.0 * u3 - 3.0 * u2 + 1.0 ) * p1.xyz + ( u3 - 2.0 * u2 + u ) * ta * L + ( 3.0 * u2 - 2.0 * u3 ) * p2.xyz + ( u3 - u2 ) * tb * L;
  T = normalize( ( 6.0 * u2 - 6.0 * u ) * ( p1.xyz - p2.xyz ) / L + ( 3.0 * u2 - 4.0 * u + 1.0 ) * ta + ( 3.0 * u2 - 2.0 * u ) * tb + dir * 1e-3 );
}
#ifndef FACIAL
// 往旁边那一缕靠过去 w：长短差太多、已经分开的不掺
void lean( float nr, float w, float t, float len, inout vec3 P, inout vec3 T, inout vec3 N, inout vec3 tint, inout float ao ) {
  if ( nr < 0.0 ) return; int r2 = int( nr + 0.5 );
  float n2 = texelFetch( tNode, ivec2( 14, r2 ), 0 ).x - 1.0, len2 = texelFetch( tNode, ivec2( 16, r2 ), 0 ).z;
  if ( n2 < 0.5 || abs( len2 - len ) > 0.34 * max( len, len2 ) + 0.03 ) return;
  float f2 = t * n2; int i2 = int( min( floor( f2 ), n2 - 1.0 ) ); vec3 Q, TQ; curveAt( r2, i2, f2 - float( i2 ), n2, Q, TQ );
  w *= 1.0 - smoothstep( 0.3, 0.85, distance( P, Q ) );
  P = mix( P, Q, w ); T = normalize( mix( T, TQ, w ) ); N = normalize( mix( N, texelFetch( tNode, ivec2( 15, r2 ), 0 ).xyz, w ) );
  tint = mix( tint, texelFetch( tTint, ivec2( i2, r2 ), 0 ).rgb, w ); ao = mix( ao, floor( texelFetch( tNode, ivec2( i2, r2 ), 0 ).w ) / 63.0, w );
}
#endif
void hairVertex( out vec3 P, vec3 eye ) {
  int row = int( aRow + 0.5 );
  vec4 meta = texelFetch( tNode, ivec2( 14, row ), 0 );
  vec4 nc = texelFetch( tNode, ivec2( 15, row ), 0 );
  vec4 sw = texelFetch( tNode, ivec2( 16, row ), 0 );
  vec3 U = texelFetch( tNode, ivec2( 17, row ), 0 ).xyz;
  float seed = position.z * 12.9898 + meta.y * 78.233;
  float a = h1( seed ), b = h1( seed + 3.1 ), c = h1( seed + 7.7 ), d = h1( seed + 11.3 );
  float last = meta.x - 1.0;
  // 长发的分段往发根挤：贴着头皮转弯的那一截要圆，垂下来的部分本来就直
  float t = pow( position.x, mix( 1.0, 2.0, smoothstep( 1.0, 3.0, sw.z ) ) ) * ( 1.0 - 0.05 * c );
  #ifdef FACIAL
  bool fuzz = aRow < FACIAL_BEARD; if ( fuzz ) t *= min( 1.0, ( 0.14 + 0.3 * d ) / max( sw.z, 0.01 ) );
  #endif
  float f = t * last;
  int i = int( min( floor( f ), last - 1.0 ) );
  float u = f - float( i );
  vec3 T; curveAt( row, i, u, last, P, T );
  // w 里整数部分是露在外面的程度，小数部分是在整根头发上的位置
  float wa = texelFetch( tNode, ivec2( i, row ), 0 ).w, wb = texelFetch( tNode, ivec2( i + 1, row ), 0 ).w;
  float along = mix( fract( wa ), fract( wb ), u ) / 0.96, ao = mix( floor( wa ), floor( wb ), u ) / 63.0;
  vec4 c1 = texelFetch( tTint, ivec2( i, row ), 0 ), c2 = texelFetch( tTint, ivec2( i + 1, row ), 0 );
  vec4 k1 = texelFetch( tTint, ivec2( i + 14, row ), 0 ), k2 = texelFetch( tTint, ivec2( i + 15, row ), 0 );
  vec4 tint = mix( c1, c2, u ); vec4 coat = mix( k1, k2, u );
  float wet = tint.a, len = sw.z, s = t * len;
  vec3 N = nc.xyz, V = cross( N, U );
  float ring = smoothstep( 0.25, 0.7, nc.w ) * smoothstep( 0.3, 1.3, len );
  #ifndef FACIAL
  // 细发长在三缕引导发围成的三角里，一缕缕就连成一整片。湿了、卷了各自成绺，就少掺一点
  bool body = position.z < BODY, bd = aRow > BEARD_LO && aRow < BEARD_HI; vec3 TG = T;
  if ( bd && ! body ) { t *= mix( 0.5, 1.0, sqrt( d ) ); s = t * len; f = t * last; i = int( min( floor( f ), last - 1.0 ) ); curveAt( row, i, f - float( i ), last, P, T ); along = t; }
  {
    vec4 nb = texelFetch( tNode, ivec2( 18, row ), 0 ); int k1 = int( h1( seed + 29.3 ) * 3.999 ), k2 = ( k1 + 1 + int( h1( seed + 37.9 ) * 2.999 ) ) % 4;
    float w1 = h1( seed + 23.3 ), w2 = h1( seed + 31.7 ); if ( w1 + w2 > 1.0 ) { w1 = 1.0 - w1; w2 = 1.0 - w2; }
    float k = mix( 1.0, 0.86, smoothstep( 0.2, 1.8, s ) ) * ( 1.0 - 0.8 * wet * smoothstep( 0.05, 0.6, s ) ) * ( 1.0 - 0.7 * max( ring, 0.8 * smoothstep( 0.5, 0.9, nc.w ) ) ); w1 *= k; w2 *= k;
    lean( nb[ k1 ], w1 / max( 1e-3, 1.0 - w2 ), t, len, P, T, N, tint.rgb, ao ); lean( nb[ k2 ], w2, t, len, P, T, N, tint.rgb, ao ); TG = normalize( TG + T );
  }
  #endif
  // 每根细发在发根处的偏移；往梢部慢慢收成一绺，湿了收得更紧
  float rad = sqrt( a ) * sw.x, ang = b * 6.2832;
  #ifdef FACIAL
  if ( fuzz ) rad *= 1.5;
  #endif
  vec3 off = ( U * cos( ang ) + V * sin( ang ) ) * rad;
  float clump = mix( 0.8, mix( 0.72, 0.5, meta.y ), smoothstep( 0.1, 1.6, s ) );
  clump = mix( clump, mix( 0.5, 0.34, meta.y ), max( ring, 0.8 * smoothstep( 0.5, 0.9, nc.w ) ) * smoothstep( 0.05, 0.35, s ) );
  clump = mix( clump, 0.2, wet * smoothstep( 0.05, 0.6, s ) );
  off *= clump;
  P += off - N * rad * rad * 0.5 * ( 1.0 - smoothstep( 0.0, 0.3, s ) );
  #ifndef FACIAL
  // 胡子：每根自己先往外撇、再顺着弯下来，带一点波，密而软
  if ( bd ) { P += ( U * ( a - 0.5 ) + V * ( b - 0.5 ) ) * len * 0.62 * ( 1.0 - exp( -2.6 * s / max( len, 0.02 ) ) ); P += 0.014 * smoothstep( 0.02, 0.22, s ) * vec3( sin( s * 11.0 + c * 40.0 ), 0.5 * sin( s * 9.0 + a * 40.0 ), sin( s * 12.0 + b * 40.0 ) ); }
  #endif
  #ifndef FACIAL
  // 剪下来的：长的还是一绺，短的散成一根根碎发
  float crumb = aRow > BEARD_HI + 300.0 ? 1.0 - smoothstep( 0.5, 1.8, len ) : 0.0;
  if ( crumb > 0.0 ) P += crumb * ( ( vec3( h1( seed + 41.1 ), h1( seed + 43.7 ), h1( seed + 47.9 ) ) - 0.5 ) * ( 0.16 + 0.3 * min( len, 0.6 ) ) + ( U * ( a - 0.5 ) + V * ( b - 0.5 ) ) * ( t - 0.5 ) * len * 1.0 );
  #endif
  // 蓬松的散丝
  float fr = ( 0.005 + 0.02 * d * d + 0.05 * smoothstep( 0.93, 1.0, d ) ) * smoothstep( 0.05, 0.9, s ) * ( 1.0 - 0.75 * wet );
  #ifndef FACIAL
  if ( body || bd ) fr *= 0.3; fr *= 1.0 - 0.7 * smoothstep( 0.4, 0.9, nc.w );
  #endif
  P += fr * vec3( sin( s * 3.9 + a * 40.0 ), sin( s * 3.1 + b * 40.0 ), sin( s * 4.4 + c * 40.0 ) );
  // 卷：绕着引导发打螺旋
  float cu = nc.w * ( 1.0 - 0.45 * wet );
  if ( cu > 0.01 ) {
    vec3 B1 = normalize( cross( T, N ) + 1e-4 ), B2 = cross( T, B1 );
    // 一圈多长：短发小卷，长发大卷；同一绺的细发跟着同一个相位走，才像一根根发卷
    float turn = clamp( len * 0.23, 0.22, 0.6 ) * ( 0.85 + 0.3 * meta.y ) * mix( 1.9, 1.0, cu ), k = 6.2832 / turn;
    float w = s * k + meta.y * 6.2832 + a * mix( 0.8, 0.6, ring );
    float r = cu * turn * 0.25 * smoothstep( 0.02, 0.14 + turn, s ) * ( 0.75 + 0.5 * c );
    P += ( B1 * cos( w ) + B2 * sin( w ) ) * r;
    T = normalize( T + ( B2 * cos( w ) - B1 * sin( w ) ) * r * k );
    vec3 o = P - uCenter; P += normalize( vec3( o.x, 0.0, o.z ) + 1e-4 ) * cu * ring * 0.2 * smoothstep( 0.05, 0.9, s );
  }
  #ifdef FACIAL
  // 眉毛和胡子：一根就是一根，方向稍乱，按真实粗细画；细到不足一个像素就变淡，不变粗
  if ( fuzz ) along = position.x; bool brow = aRow > FACIAL_BROW;
  if ( fuzz ) P += ( U * ( a - 0.5 ) + V * ( b - 0.5 ) ) * s * 0.35;
  // 先撇开再弯回来，不是一根根直刺
  else P += ( U * ( a - 0.5 ) + V * ( b - 0.5 ) ) * len * ( brow ? 0.42 : 0.6 ) * ( 1.0 - exp( -2.4 * s / max( len, 0.01 ) ) );
  if ( brow ) P -= T * s * 0.45 * c;
  float width = ( brow ? 0.0009 : 0.0011 ) * ( 0.65 + 0.7 * c ) * ( 1.0 - 0.8 * smoothstep( 0.3, 1.0, along ) ) * meta.z;
  float faint = brow ? sw.y * mix( 0.35, 1.0, smoothstep( 0.0, 0.3, along ) ) : 1.0;
  #else
  // 细发按真实粗细画（略粗一点），发片宽、压在里层；梢部都收尖
  float width = ( body ? sw.y * mix( 3.2, 5.2, c ) * smoothstep( 0.12, 0.5, len ) : sw.y * mix( 0.2, 0.36, c ) ) * ( body ? mix( 0.25, 1.0, smoothstep( 0.0, 0.35, s ) ) : 1.0 ) * ( 1.0 - 0.8 * smoothstep( 0.6, 1.0, along ) ) * meta.z * uFat;
  if ( crumb > 0.0 ) width *= body || c < 0.62 * crumb ? 0.0 : 1.0;
  if ( bd ) width *= body ? 0.6 * smoothstep( 0.16, 0.3, len ) : 1.15;
  if ( body ) P -= N * 0.012 * smoothstep( 0.05, 0.3, s );
  #endif
  width *= ( 1.0 + 1.4 * coat.a ) * ( 1.0 + 0.4 * ring );
  vec3 view = eye - P; float dist = length( view ); view /= dist;
  float minW = dist * uPx * 0.62;
  // 细到不足大半个像素时：少画几根、每根画到大半个像素，靠多重采样抹匀，不用半透明（半透明叠起来会露头皮）
  float thin = clamp( width / minW, 0.0, 1.0 );
  #ifdef FACIAL
  vA = min( thin * uFat * 0.85, 1.0 ) * faint; width = width > 0.0 ? max( width, minW * 2.0 ) : 0.0;
  #else
  vA = 1.0; width = h1( seed + 17.9 ) < max( thin, 0.5 ) * 1.3 && width > 0.0 ? max( width, minW ) : 0.0;
  #endif
  vec3 side = normalize( cross( T, view ) + 1e-6 );
  P += side * position.y * width * 0.5;
  vT = T; vAo = ao;
  #ifndef FACIAL
  vBody = body ? 1.0 : 0.0; vSheen = normalize( mix( T, TG, 0.6 ) );
  #else
  vBody = 0.0; vSheen = T;
  #endif
  vSide = position.y; vS = s; vAl = along; vWet = wet; vRnd = fract( a + meta.y ); vGlow = meta.w < 0.0 ? -1.0 : ( s - meta.w ) ;
  vGlowK = 1.0 - smoothstep( uSpot.w * 0.6, uSpot.w, distance( P, uSpot.xyz ) );
  vec3 q = P - uCenter; q.y = max( q.y, 0.0 ) + 0.15 * min( q.y, 0.0 );
  vHN = normalize( mix( N, normalize( q ), smoothstep( 0.0, 0.8, s ) * 0.75 ) + 1e-5 );
  vCol = tint.rgb * tint.rgb; vCoat = vec4( coat.rgb * coat.rgb, coat.a );
}
`,ix=`
varying vec3 vT; varying vec3 vHN; varying vec3 vCol; varying vec4 vCoat;
varying float vA; varying float vS; varying float vWet; varying float vRnd; varying float vGlow; varying float vSide; varying float vGlowK; varying float vAl; varying float vAo; varying float vBody; varying vec3 vSheen;
uniform float uLen; uniform vec3 uGlowCol; uniform float uBand;
vec3 hairT; vec3 hairG; float sR; float sLit;
// 浅色头发透光，互相挡出来的影子没那么黑
float hairShade( float v ) { return mix( sLit * 0.45, 1.0, v ); }
void RE_Direct_Hair( const in IncidentLight directLight, const in vec3 gP, const in vec3 gN, const in vec3 gV, const in vec3 gC, const in PhysicalMaterial material, inout ReflectedLight r ) {
  vec3 L = directLight.direction, C = material.diffuseColor; float NL = dot( gN, L ), NV = dot( gN, gV );
  float l = dot( hairT, L ), cosL = sqrt( max( 0.0, 1.0 - l * l ) ), gl = dot( hairG, L ), gv = dot( hairG, gV );
  float cg = sqrt( max( 0.0, 1.0 - gl * gl ) ), cv = sqrt( max( 0.0, 1.0 - gv * gv ) );
  float az = clamp( ( dot( gV, L ) - gv * gl ) / max( 0.14, cg * cv ), -1.0, 1.0 ), front = 0.5 + 0.5 * az;
  float facing = clamp( 0.45 + 0.6 * NL, 0.05, 1.0 ), reach = mix( 0.3, 1.0, vAo ), outer = smoothstep( -0.29, 0.62, NV );
  // 漫射：里层的光染过两遍色
  vec3 body = C * ( cosL * facing * reach * 1.12 + 0.06 * outer ) + C * sqrt( C ) * ( 0.05 + 0.2 * ( 1.0 - vAo ) ) * cosL * facing;
  // 表面反射是白的、窄；进到里面再出来的带发色、宽，往发根方向错开一点
  float h = 0.5 * ( gv + gl ) + ( sR - 0.5 ) * 0.07, w = mix( 0.15, 0.1, vWet );
  float a = ( h - 0.042 ) / w, b = ( h + 0.109 ) / ( w + 0.095 ), t = h / ( w + 0.072 ), dull = 1.0 - 0.8 * vCoat.a;
  float sheen = reach * cg * ( 0.2 + 0.8 * facing ) * ( 0.22 + 0.78 * front ) * dull * ( 0.7 + 0.6 * sR );
  vec3 spec = ( exp2( -a * a ) * mix( mix( 0.05, 0.075, sLit ), 0.42, vWet ) * vec3( 1.0, 0.985, 0.96 ) + 0.3 * exp2( -b * b ) * sqrt( C + 0.0004 ) * mix( 0.45, 0.62, sLit ) ) * sheen;
  // 逆光时光从发丝里透过来
  float fw = ( 1.0 - front ) * ( 1.0 - front ); vec3 trans = C * ( 0.26 + 0.9 * exp2( -t * t ) ) * fw * mix( 0.08, 0.7, vAo ) * ( 1.0 - 0.68 * abs( NV ) ) * cg * ( 0.68 + 0.6 * sLit );
  r.directDiffuse += directLight.color * RECIPROCAL_PI * ( body * ( 1.0 - 0.29 * fw ) + trans );
  r.directSpecular += directLight.color * RECIPROCAL_PI * spec;
}
`;function ax(e,t,n){let r=[],i=[];for(let n=0;n<e;n++){let e=r.length/3;for(let e=0;e<=t;e++)r.push(e/t,-1,n,e/t,1,n);for(let n=0;n<t;n++){let t=e+n*2;i.push(t,t+1,t+2,t+2,t+1,t+3)}}let a=new oh;a.setAttribute(`position`,new no(r,3)),a.setIndex(i);let o=new hc(new Float32Array(n),1);return o.setUsage(mt),a.setAttribute(`aRow`,o),a.instanceCount=0,a}var ox={high:{children:44,segs:22,shadow:5,curl:36,face:16},mid:{children:28,segs:17,shadow:4,curl:28,face:13},low:{children:17,segs:11,shadow:3,curl:20,face:9},far:{children:13,segs:8,shadow:2,curl:16,face:8}},sx=class{group=new di;glow;uniforms;node;tint;geos=[];rand;uv;edge;near=null;sim;local;constructor(e,t,n=!1){this.sim=e,this.local=n;let r=e.rows;this.node=new dc(new Float32Array(w8*r*4),w8,r,T,g),this.tint=new dc(new Uint8Array(28*r*4),28,r,T,u);for(let e of[this.node,this.tint])e.minFilter=e.magFilter=i,e.generateMipmaps=!1;this.glow=new Float32Array(r).fill(-1),this.rand=new Float32Array(r),this.uv=new Float32Array(r*3),this.edge=new Uint8Array(r),this.ao=new Float32Array(r*14).fill(1);for(let e=0;e<r;e++)this.rand[e]=(Math.imul(e+1,0x9e3779b1)>>>0)/4294967296;this.uniforms={tNode:{value:this.node},tTint:{value:this.tint},uEye:{value:new q},uPx:{value:5e-4},uCenter:{value:new q},uFat:{value:1},uSpot:{value:new ir(0,0,0,1.25)},uGlowCol:{value:new X(.8,.07,.01)},uBand:{value:0}};let a=this.uniforms,o=new Tf({roughness:.55,metalness:0,side:2}),s=new Tf({roughness:.6,metalness:0,side:2,transparent:!0,depthWrite:!1});s.defines={...s.defines,FACIAL:1,FACIAL_BEARD:(f8-.5).toFixed(1),FACIAL_BROW:(p8-.5).toFixed(1)},o.onBeforeCompile=s.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+rx).replace(`#include <beginnormal_vertex>`,`vec3 hairP; hairVertex( hairP, uEye ); vec3 objectNormal = vHN;`).replace(`#include <begin_vertex>`,`vec3 transformed = hairP; vT = normalize( ( modelViewMatrix * vec4( vT, 0.0 ) ).xyz ); vSheen = normalize( ( modelViewMatrix * vec4( vSheen, 0.0 ) ).xyz ); vHN = normalize( ( modelViewMatrix * vec4( vHN, 0.0 ) ).xyz );`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,ig.lights_fragment_begin.replace(/\? (getShadow\(.*?\)) : 1\.0;/g,`? hairShade( $1 ) : 1.0;`)).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
`+ix+`
#undef RE_Direct
#define RE_Direct RE_Direct_Hair`).replace(`#include <normal_fragment_begin>`,`hairT = normalize( vT ); hairG = normalize( vSheen ); vec3 normal = normalize( vHN ); vec3 nonPerturbedNormal = normal; float faceDirection = 1.0;`).replace(`#include <color_fragment>`,`
          sR = vRnd; sLit = smoothstep( 0.05, 0.4, dot( vCol, vec3( 0.333 ) ) );
          #ifdef FACIAL
          vec3 hc = vCol * ( 0.75 + 0.45 * vRnd ) * mix( vec3( 1.0 ), vec3( 1.08, 1.0, 0.92 ), fract( vRnd * 7.3 ) ) * mix( 0.75, 1.0, smoothstep( 0.02, 0.3, dot( vCol, vec3( 0.333 ) ) ) );
          #else
          // 深色头发互相遮得厉害，实际看上去比单根暗得多；浅色头发光会透来透去，不压
          vec3 hc = vCol * mix( 0.84 + 0.32 * vRnd, 0.92 + 0.16 * vRnd, sLit ) * mix( vec3( 1.0 ), vec3( 1.06, 1.0, 0.93 ), fract( vRnd * 7.3 ) ) * mix( 0.62, 1.0, smoothstep( 0.02, 0.3, dot( vCol, vec3( 0.333 ) ) ) );
          if ( vBody > 0.5 ) {
            // 发片：里面排着十几根发丝，边上参差不齐；它是里层，暗一点
            float sx = ( vSide * 0.5 + 0.5 ) * 15.0 + sin( vS * 3.0 + vRnd * 40.0 ) * 0.8, sid = floor( sx ), sh = fract( sin( sid * 12.9898 + vRnd * 78.233 ) * 43758.5453 ), sg = fract( sh * 17.3 );
            float sn = 1.0 - smoothstep( 0.4, 1.2, fwidth( sx ) ); if ( abs( vSide ) > mix( 0.8, 0.35 + 0.65 * sg, sn ) || sg < smoothstep( 0.66, 1.0, vAl ) * 1.02 ) discard;
            hc *= 0.8 * mix( 1.0, 0.72 + 0.5 * sh, sn ); sR = mix( vRnd, sh, sn );
          }
          #endif
          hc *= mix( 1.0, 0.5, vWet );
          #ifndef FACIAL
          hc *= mix( 0.6, 1.0, smoothstep( 0.0, 0.3, vS ) );
          #endif
          hc = mix( hc, vCoat.rgb, clamp( vCoat.a * 1.15, 0.0, 0.96 ) );
          diffuseColor.rgb = max( hc, vec3( 0.0 ) ); diffuseColor.a = clamp( vA, 0.0, 1.0 );`).replace(`#include <aomap_fragment>`,`float hao = mix( 0.4, 1.0, smoothstep( 0.0, 0.45, vS + 0.12 ) ) * mix( 0.22, 1.0, vAo ); reflectedLight.indirectDiffuse *= hao; reflectedLight.indirectSpecular *= hao * mix( 0.2, 0.6, vWet );`).replace(`#include <opaque_fragment>`,`if ( vGlow > -0.9 ) { float g = uBand > 0.5 ? smoothstep( -0.05, 0.03, vGlow ) : exp( -pow( vGlow * 24.0, 2.0 ) ) * 0.9 * vGlowK; outgoingLight = mix( outgoingLight, uGlowCol, g ); }
if ( ! ( dot( outgoingLight, vec3( 1.0 ) ) < 1e4 ) ) outgoingLight = vec3( 0.0 );
#include <opaque_fragment>`)},o.customProgramCacheKey=()=>`strand15`,s.customProgramCacheKey=()=>`strandF5`;let c=new tp({depthPacking:st,side:2});c.onBeforeCompile=e=>{Object.assign(e.uniforms,a,{uFat:{value:1.7},uPx:{value:0}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+rx).replace(`#include <begin_vertex>`,`vec3 transformed; vec3 le = ( inverse( modelViewMatrix ) * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz; if ( projectionMatrix[2][3] == 0.0 ) le += ( inverse( modelViewMatrix ) * vec4( 0.0, 0.0, 400.0, 0.0 ) ).xyz; hairVertex( transformed, le );`)},c.customProgramCacheKey=()=>`strandDepth9`;let l=new os({colorWrite:!1,depthWrite:!1});l.onBeforeCompile=e=>{e.vertexShader=`void main() { gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 ); }`,e.fragmentShader=`void main() { discard; }`},l.customProgramCacheKey=()=>`ghost`;for(let[e,n,i]of[[t.children,t.segs,Math.max(5,t.segs>>1)],[t.children,3,2],[Math.ceil(t.children*.68),t.curl,Math.max(6,t.curl>>1)],[t.face,5,0],[Math.ceil(t.children*.75),6,3]]){let a=ax(e,n,r),u=new ws(a,i?o:s);if(u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=!1,this.group.add(u),this.geos.push({g:a,kids:e,segs:n}),!i){u.renderOrder=2;continue}let d=ax(t.shadow,i,1),f=new ws(d,l);d.setAttribute(`aRow`,a.getAttribute(`aRow`)),f.frustumCulled=!1,f.castShadow=!0,f.customDepthMaterial=c,f.onBeforeShadow=()=>{d.instanceCount=a.instanceCount},this.group.add(f),this.shadows.push({sg:d,g:a})}}shadows=[];ao;aoTick=0;aoFirst=!0;expose(e,t,n,r){let{count:i,kind:a,restLen:o}=this.sim,s=nx.fill(0),c=this.ao,l=this.node.image.data,u=t-2.4,d=n-3.9,f=r-2.4,p=1/E8;for(let t=0;t<p8;t++){if(a[t]!==1)continue;let n=t*14;for(let r=1;r<i[t];r++){let t=(n+r)*3,i=o[n+r-1],a=Math.max(1,Math.ceil(i*p)),c=i*.8/a;for(let n=0;n<a;n++){let r=n/a,i=(e[t]+(e[t-3]-e[t])*r-u)*p|0,o=(e[t+1]+(e[t-2]-e[t+1])*r-d)*p|0,l=(e[t+2]+(e[t-1]-e[t+2])*r-f)*p|0;i>=0&&o>=0&&l>=0&&i<ex&&o<tx&&l<ex&&(s[i+ex*(o+tx*l)]+=c)}}}let m=(e,t,n)=>{let r=(e-u)*p|0,i=(t-d)*p|0,a=(n-f)*p|0;return r>=0&&i>=0&&a>=0&&r<ex&&i<tx&&a<ex?s[r+ex*(i+tx*a)]:0},h=this.aoFirst?1:.4;this.aoFirst=!1;for(let o=0;o<p8;o++){if(a[o]!==1)continue;let s=o*14,u=o*w8*4;for(let a=0;a<i[o];a++){let i=(s+a)*3,o=e[i],d=e[i+1],f=e[i+2],p=o-t,g=Math.max(0,d-n),_=f-r,v=E8/(Math.hypot(p,g,_)+1e-6);p*=v,g*=v,_*=v;let y=0,b=0;for(let e=1;e<=4;e++){let t=1.15-e*.2;y+=t*m(o+p*e,d+g*e,f+_*e),b+=t*m(o+p*e*.55,d+E8*e*.85,f+_*e*.55)}let x=.62*Math.exp(-y)+.38*Math.exp(-b),S=s+a;c[S]+=(x-c[S])*h,l[u+a*4+3]=Math.floor(c[S]*63)+this.sim.param[S]*.96}}}dens=1;get density(){return this.dens}set density(e){if((e=Math.min(1,Math.max(.2,Math.round(e*10)/10)))!==this.dens){this.dens=e,this.uniforms.uFat.value=1/Math.sqrt(e);for(let{g:t,kids:n,segs:r}of this.geos)t.setDrawRange(0,Math.max(3,Math.round(n*e))*r*6)}}sync(e,t,n){let{sim:r,rand:i,uv:a,glow:o,ao:s}=this,{pos:c,vel:l,param:u,count:d,kind:f,asleep:p,moved:m,fade:h,normal:g,headR:_,headPivot:v,wet:y,rgb:b,coat:x,coatRgb:S,tintDirty:C}=r,w=this.node.image.data,T=this.tint.image.data,[E,D,O,k,A]=this.geos.map(e=>e.g.getAttribute(`aRow`)),j=r.leftover,M=0,N=0,P=0,F=0,I=0,L=!1,R=!1,ee=this.local?r.localPos:c,te=this.near??=this.neighbours();for(let e=0;e<r.rows;e++){let t=f[e];if(t===0||d[e]<2)continue;e>=1100&&e<1620&&r.lengthOf(e)>.065?A.array[I++]=e:e>=1100&&e<1920?k.array[F++]=e:(e<1100&&t===1&&(this.edge[e]||(this.edge[e]=Eb(r.rootLocal,e*3)<.13?2:1),this.edge[e]===2&&(k.array[F++]=e)),r.rigid[e]||t===1&&d[e]<=3?D.array[N++]=e:r.curl[e]>.3&&d[e]>6?O.array[P++]=e:E.array[M++]=e);let n=d[e],c=e*14,v=e*w8*4,ne=v+56;if(w[ne+3]!==o[e]&&(w[ne+3]=o[e],L=!0),C[e]){C[e]=0,R=!0;let t=e*28*4;for(let e=0;e<n;e++){let n=(c+e)*3,r=t+e*4,i=r+56;T[r]=Math.sqrt(b[n])*255,T[r+1]=Math.sqrt(b[n+1])*255,T[r+2]=Math.sqrt(b[n+2])*255,T[r+3]=y[c+e]*255,T[i]=Math.sqrt(S[n])*255,T[i+1]=Math.sqrt(S[n+1])*255,T[i+2]=Math.sqrt(S[n+2])*255,T[i+3]=x[c+e]*255}}if(p[e]&&!m[e]&&w[ne]===n&&w[ne+2]===h[e])continue;m[e]=0,L=!0,w[ne]===n&&w[v+66]!==0&&p[e]||(w[v+66]=r.lengthOf(e)),w[ne]=n,w[ne+1]=i[t===1?e:r.source[e]],w[ne+2]=h[e];let z=e*3,re=g[z],B=g[z+1],ie=g[z+2];if(a[z]===0&&a[z+1]===0){let e=Math.abs(B)<.9?0:1,t=1-e,n=e*re+t*B,r=e-re*n,i=t-B*n,o=-ie*n,s=1/Math.hypot(r,i,o);a[z]=r*s+1e-9,a[z+1]=i*s,a[z+2]=o*s}let ae=a[z],oe=a[z+1],se=a[z+2];if(!this.local&&t===1){let e=re,t=B,n=ie;re=_[0]*e+_[1]*t+_[2]*n,B=_[3]*e+_[4]*t+_[5]*n,ie=_[6]*e+_[7]*t+_[8]*n;let r=ae,i=oe,a=se;ae=_[0]*r+_[1]*i+_[2]*a,oe=_[3]*r+_[4]*i+_[5]*a,se=_[6]*r+_[7]*i+_[8]*a}w[v+60]=re,w[v+61]=B,w[v+62]=ie,w[v+63]=r.curl[e],w[v+64]=r.spread[e],w[v+65]=r.width[e],w[v+67]=0,w[v+68]=ae,w[v+69]=oe,w[v+70]=se;for(let n=0;n<4;n++)w[v+72+n]=t===1&&e<1620?te[e*4+n]:-1;let ce=p[e]?0:j;for(let e=0;e<n;e++){let t=(c+e)*3,n=v+e*4;w[n]=ee[t]+l[t]*ce,w[n+1]=ee[t+1]+l[t+1]*ce,w[n+2]=ee[t+2]+l[t+2]*ce,w[n+3]=Math.floor(s[c+e]*63)+u[c+e]*.96}}this.geos[0].g.instanceCount=M,this.geos[1].g.instanceCount=N,this.geos[2].g.instanceCount=P,this.geos[3].g.instanceCount=F,this.geos[4].g.instanceCount=I;for(let e of this.shadows)e.sg.instanceCount=e.g.instanceCount;E.needsUpdate=D.needsUpdate=O.needsUpdate=k.needsUpdate=A.needsUpdate=!0,L&&(this.aoFirst||++this.aoTick%7==0)&&(this.local?this.expose(ee,0,0,0):this.expose(ee,v[0],v[1],v[2])),L&&(this.node.needsUpdate=!0),R&&(this.tint.needsUpdate=!0);let ne=this.uniforms;ne.uPx.value=t,this.local&&n?(this.group.matrixAutoUpdate=!1,this.group.matrix.copy(n),this.group.matrixWorldNeedsUpdate=!0,ne.uEye.value.copy(e).applyMatrix4(T8.copy(n).invert()),ne.uCenter.value.set(0,0,0)):(ne.uEye.value.copy(e),ne.uCenter.value.set(v[0],v[1],v[2]))}neighbours(){let e=this.sim.rootLocal,t=p8,n=new Float32Array(t*4).fill(-1),{count:r,localPos:i,restLen:a}=this.sim,o=(e,t)=>{let n=a[e*14],o=Math.min(r[e]-1,Math.max(1,Math.round(.5/n))),s=Math.min(r[t]-1,Math.max(1,Math.round(o*n/a[t*14]))),c=(e*14+o)*3,l=(t*14+s)*3;return(i[c]-i[l])**2+(i[c+1]-i[l+1])**2+(i[c+2]-i[l+2])**2>.1};for(let i=0;i<t;i++){if(r[i]<2)continue;let a=[9,9,9,9],s=i*4;for(let c=0;c<t;c++){if(c===i||r[c]<2||c<1100!=i<1100)continue;let t=(e[c*3]-e[i*3])**2+(e[c*3+1]-e[i*3+1])**2+(e[c*3+2]-e[i*3+2])**2;if(t>=a[3]||t>.06||o(i,c))continue;let l=3;for(;l>0&&a[l-1]>t;)a[l]=a[l-1],n[s+l]=n[s+l-1],l--;a[l]=t,n[s+l]=c}}return n}adopt(e,t){let n=this.sim.headR,{normal:r}=this.sim,i=this.uv;for(let a of[r,i]){let r=a[t*3],i=a[t*3+1],o=a[t*3+2];for(let t=0;t<3;t++)a[e*3+t]=n[t*3]*r+n[t*3+1]*i+n[t*3+2]*o}this.glow[e]=-1}invalidate(){let e=this.node.image.data;for(let t=0;t<this.sim.rows;t++)e[(t*w8+14)*4]=0,this.sim.tintDirty[t]=1;this.uv.fill(0),this.edge.fill(0),this.near=null,this.aoFirst=!0}dispose(){this.group.removeFromParent(),this.node.dispose(),this.tint.dispose();for(let{g:e}of this.geos)e.dispose();for(let{sg:e}of this.shadows)e.dispose()}},cx=null,lx=0,ux=new Map,dx=new Set,fx=new Map,px=new Set,mx=e=>{let t=fx.get(e);return t||(t=fetch(`./hair/${e}.bin`).then(t=>{if(!t.ok)throw Error(`读不到发型 ${e}`);return t.arrayBuffer()}),fx.set(e,t)),t};async function hx(e,t){let n=s8[t.look].groom,r=n?await mx(n):void 0;cx||(cx=new Worker(new URL(new URL(`settle.worker-BflVhudT.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),cx.onmessage=e=>{ux.get(e.data.id)?.(e.data.snap),ux.delete(e.data.id)});let i=++lx,a=!dx.has(e.id);dx.add(e.id);let o=a?{id:e.id,roots:e.roots,grids:e.grids,joints:e.joints,morphs:e.morphs}:void 0;return new Promise(a=>{ux.set(i,a),cx.postMessage({id:i,person:e.id,spec:t,data:o,groom:n&&!px.has(n)?{id:n,buf:r}:void 0}),n&&px.add(n)})}var gx={calm:{},happy:{smile:.62,cheek:.35,squint:.12},glad:{smile:.95,cheek:.6,squint:.2,jaw:.12,browUp:.3},proud:{smirk:.5,smile:.35,browUp:.25,lookDown:.05},worried:{browIn:.75,browUp:.15,press:.35,frown:.2},angry:{browDown:.85,frown:.5,sneer:.3,press:.3,squint:.25},sad:{browIn:.9,frown:.7,lookDown:.15},shock:{wide:.9,browUp:.95,jaw:.42},pain:{squint:.85,browDown:.6,browIn:.4,stretch:.65,sneer:.5,blinkL:.4,blinkR:.5,jaw:.1},sleepy:{blinkL:.62,blinkR:.62,jaw:.06},ew:{sneer:.75,upperUp:.4,squint:.35,browDown:.35},tickle:{smile:.9,squint:.6,jaw:.3,cheek:.8,browIn:.25}},_x=new q,vx=new q,yx=new q,bx=new q,xx=new mn,Sx=new Y,Cx=(e,t,n)=>e+(t-e)*n,wx=class e{p;sim;hair;col;voice;mood=`calm`;temper=.2;yaw=0;pos=new q;look=null;headFollow=.7;walking=!1;hairReady=!1;grown;headDrag=new q;dragging=!1;headRot=new q;headVel=new q;lean=new K;leanTo=new K;clutch=new q;clutching=!1;hands=[null,null];handK=[0,0];handP=[new q,new q];moodT=0;blinkT=1+Math.random()*3;blink=0;wander=new K;wanderT=0;talkT=0;phase=Math.random()*9;stride=0;path=[];speed=0;onArrive=null;t=Math.random()*50;sound;shut=0;onStep=()=>{};bend=0;legs=[new q,new q];legK=0;pace=0;poseRate=5.5;working=0;constructor(e,t,n){this.p=e,this.sound=t,this.col=g8(e.data),this.sim=new Sb(m8,0,this.col,{...ab}),this.hair=new sx(this.sim,n,!0),this.hair.group.visible=!1;let r=e.data.gender>.5,i=e.data.height;this.voice={pitch:(r?118:212)*(1+i%.7*.18-.05),size:r?1:1.17,breath:r?.2:.45}}static async create(t,n,r,i,a){let o=new e(new m6(await i6(t),n),i,a);return o.hairReady=!1,o.grown=hx(o.p.data,r).then(e=>{o.sim.restore(e),o.hair.invalidate(),o.hair.group.visible=!0,o.hairReady=!0}),o.p.u.uScalpA.value=.84,o.p.u.uBeardA.value=r.beard>0?.3+.3*Math.min(1,r.beard/.15):0,o}addTo(e){e.add(this.p.root,this.hair.group)}remove(){this.p.dispose(),this.hair.dispose()}feel(e,t=1.6){this.mood=e,this.moodT=t}say(e,t=1){this.talkT=Math.max(this.talkT,this.sound.voice(this.voice,e,t))}get talking(){return this.talkT>0}nudge(e,t,n){this.headVel.x+=e*5,this.headVel.y+=t*5,this.headVel.z+=n*5}sneeze(){this.sound.sneeze(this.voice),this.feel(`ew`,.5),setTimeout(()=>{this.shut=1,this.headVel.x+=3.2,this.feel(`pain`,.35),setTimeout(()=>this.shut=0,250)},420)}setPose(e,t=!1){this.p.setPose(e,t)}go(e,t){this.path=e.slice(),this.onArrive=t,this.walking=!0,this.p.setPose(o6.stand)}place(e,t,n,r){this.pos.set(e,t,n),this.yaw=r,this.path.length=0,this.walking=!1}walk(e){let t=this.path[0];_x.subVectors(t,this.pos).setY(0);let n=_x.length(),r=Math.atan2(_x.x,_x.z)-this.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),this.yaw+=r*(1-Math.exp(-e*7)),this.speed=Cx(this.speed,Math.abs(r)>1?3:11.5,1-Math.exp(-e*5));let i=Math.min(n,this.speed*e);n>.001&&this.pos.addScaledVector(_x,i/n),this.pos.y=Cx(this.pos.y,t.y,1-Math.exp(-e*6));let a=Math.sin(this.stride);if(this.stride+=this.speed*e/2.25,a*Math.sin(this.stride)<0&&this.onStep(),n<.25&&(this.path.shift(),!this.path.length)){this.walking=!1;let e=this.onArrive;this.onArrive=null,e?.()}}update(e){let t=this.p;this.t+=e;let n=this.t;if(this.walking?this.walk(e):this.speed=Cx(this.speed,0,1-Math.exp(-e*8)),t.root.position.copy(this.pos),t.root.rotation.y=this.yaw,t.blendPose(e,this.walking?9:this.poseRate),this.pace>.02&&!this.walking){let t=Math.sin(this.stride);this.stride+=e*7,t*Math.sin(this.stride)<0&&this.onStep()}let r=Math.max(Math.min(1,this.speed/9),this.pace*.42);if(r>.02){let e=this.stride,n=Math.sin(e),i=Math.cos(e);t.addRot(`thigh_l`,-n*.5*r-.06*r,0,0),t.addRot(`thigh_r`,n*.5*r-.06*r,0,0),t.addRot(`calf_l`,Math.max(.05,.42-.62*Math.cos(e-.5)*.9)*r*(i>0?1:.55),0,0),t.addRot(`calf_r`,Math.max(.05,.42+.62*Math.cos(e-.5)*.9)*r*(i>0?.55:1),0,0),t.addRot(`foot_l`,n*.2*r,0,0),t.addRot(`foot_r`,-n*.2*r,0,0),t.addRot(`upperarm_l`,n*.36*r,0,0),t.addRot(`upperarm_r`,-n*.36*r,0,0),t.addRot(`lowerarm_l`,-.22*r-Math.max(0,n)*.2*r,0,0),t.addRot(`lowerarm_r`,-.22*r-Math.max(0,-n)*.2*r,0,0),t.addRot(`spine_01`,.04*r,n*.07*r,0),t.addRot(`spine_03`,0,-n*.1*r,0),t.lift=Math.abs(i)*.16*r-.12*r}else t.lift=Cx(t.lift,0,.2);let i=Math.sin(n*1.55+this.phase);if(t.addRot(`spine_03`,-.012*i-.006,0,0),t.addRot(`neck_01`,.01*i,0,0),t.addRot(`clavicle_l`,0,0,.012*i),t.addRot(`clavicle_r`,0,0,-.012*i),this.working>0){let e=this.working,r=Math.sin(n*7),i=Math.sin(n*2.3);t.addRot(`upperarm_l`,-.12*i*e,.14*i*e,0),t.addRot(`lowerarm_r`,.1*r*e,.08*i*e,0),t.addRot(`hand_r`,.16*r*e,0,0),t.addRot(`hand_l`,-.1*i*e,0,.1*r*e)}if(this.lean.lerp(this.leanTo,1-Math.exp(-e*7)),t.addRot(`spine_01`,this.lean.y*.5,0,-this.lean.x*.5),t.addRot(`spine_02`,this.lean.y*.5,0,-this.lean.x*.5),this.bend){let e=this.bend;t.addRot(`pelvis`,e*.4,0,0),t.addRot(`spine_01`,e*.3,0,0),t.addRot(`spine_02`,e*.3,0,0),t.addRot(`neck_01`,-e*.45,0,0)}this.updateHead(e),t.applyBones(),this.plant(),this.reach(e),this.updateFace(e),t.applyFace()}updateHead(e){let t=this.p,n=t.gaze,r=0,i=0;this.wanderT-=e,this.wanderT<0&&(this.wanderT=.5+Math.random()*2.6,this.wander.set((Math.random()-.5)*(this.look?.1:.6),(Math.random()-.5)*(this.look?.06:.22))),this.look&&(_x.copy(this.look).applyMatrix4(Sx.copy(t.headFrame).invert()).sub(vx.set(0,.05,.6)),r=Math.atan2(_x.x,Math.max(.05,_x.z)),i=-Math.atan2(_x.y,Math.hypot(_x.x,_x.z)),_x.z<0&&(r=Math.sign(_x.x)*1.2));let a=this.dragging?this.headDrag.y:pn.clamp((r+this.headRot.y)*this.headFollow*.75,-1,1)+(this.look?0:this.wander.x*.5*this.headFollow),o=this.dragging?this.headDrag.x:pn.clamp((i+this.headRot.x)*this.headFollow*.6,-.4,.5)+(this.mood===`sleepy`&&!this.walking?.22+.14*Math.sin(this.t*.9):0)+(this.talkT>0?.03*Math.sin(this.t*9):0),s=this.dragging?this.headDrag.z:this.mood===`tickle`?.14*Math.sin(this.t*6):0,c=this.dragging?130:46,l=this.dragging?17:11,u=this.headRot,d=this.headVel,f=Math.max(1,Math.ceil(e/.012)),p=e/f;for(let e=0;e<f;e++)d.x+=(c*(o-u.x)-l*d.x)*p,d.y+=(c*(a-u.y)-l*d.y)*p,d.z+=(c*(s-u.z)-l*d.z)*p,u.addScaledVector(d,p);u.x=pn.clamp(u.x,-.62,.72),u.y=pn.clamp(u.y,-1.15,1.15),u.z=pn.clamp(u.z,-.6,.6),t.addRot(`neck_01`,u.x*.45,u.y*.45,u.z*.5),t.addRot(`head`,u.x*.55,u.y*.55,u.z*.5);let m=1-Math.exp(-e*22);n.yaw=Cx(n.yaw,pn.clamp(r+this.wander.x*.35,-.55,.55),m),n.pitch=Cx(n.pitch,pn.clamp(i+this.wander.y*.6,-.19,.4),m)}updateFace(e){let t=this.p.face;this.moodT>0&&(this.moodT-=e)<=0&&(this.mood=`calm`);let n={...gx[this.mood]};if(this.mood===`calm`){let e=this.temper;e>0?(n.smile=e*.34,n.cheek=e*.12):(n.browDown=-e*.45,n.frown=-e*.45,n.press=-e*.2)}this.blinkT-=e,this.blinkT<0&&(this.blinkT=1.6+Math.random()*4-(Math.random()<.15?1.4:0),this.blink=.17),this.blink=Math.max(0,this.blink-e);let r=Math.max(this.shut,this.blink>0?Math.sin(this.blink/.17*Math.PI):0);if(this.talkT=Math.max(0,this.talkT-e),this.talkT>0){let e=.5+.5*Math.sin(this.t*21+Math.sin(this.t*7)*2);n.jaw=(n.jaw??0)+e*.3,n.funnel=.25*(.5+.5*Math.sin(this.t*13)),n.stretch=(n.stretch??0)+.15*(1-e)}this.p.gaze.pitch>.05&&(n.lookDown=(n.lookDown??0)+this.p.gaze.pitch*1.3);let i=Math.max(0,-this.p.gaze.pitch-.02);i>0&&(n.wide=Math.max(n.wide??0,i*4.5),n.browIn=(n.browIn??0)+i*1.6),this.shut>.5&&(n.squint=.7,n.browDown=Math.max(n.browDown??0,.3));let a=1-Math.exp(-e*11);for(let e in t)e!==`blinkL`&&e!==`blinkR`&&(t[e]=Cx(t[e],Math.min(1,n[e]??0),a));for(let[e,i]of[[`blinkL`,n.blinkL],[`blinkR`,n.blinkR]])t[e]=Math.min(1,Math.max(r,Cx(t[e],i??0,r>0?1:a)))}palmOn(e){let t=this.clutch.clone().normalize(),n=new q(e?-.25:.25,-1,.45);return n.addScaledVector(t,-n.dot(t)).normalize(),this.clutch.clone().addScaledVector(t,.5).addScaledVector(n,.8).applyMatrix4(this.p.headFrame)}lay(e,t){let n=e?`_r`:`_l`,r=(e,t)=>this.p.joint(e+n,t),i=this.p.rig[`hand`+n].bone,a=r(`hand`,new q),o=r(`middle_01`,new q).sub(a).normalize(),s=r(`index_01`,new q).sub(r(`pinky_01`,bx)).normalize(),c=new q().crossVectors(o,s).normalize();r(`thumb_03`,bx).sub(a).dot(c)<0&&c.negate();let l=this.clutch.clone().normalize().transformDirection(this.p.headFrame),u=this.clutch.clone().multiplyScalar(1.28).applyMatrix4(this.p.headFrame).sub(a).normalize(),d=l.negate();d.addScaledVector(u,-d.dot(u)).normalize();let f=new Y().makeBasis(o,c,new q().crossVectors(o,c)),p=new Y().makeBasis(u,d,new q().crossVectors(u,d)),m=new mn().setFromRotationMatrix(p.multiply(f.transpose()));m.slerp(new mn,1-t);let h=i.parent.getWorldQuaternion(xx).clone();i.quaternion.premultiply(h.clone().invert().multiply(m).multiply(h)),i.updateWorldMatrix(!1,!0)}plant(){if(this.legK<.01)return;let e=this.p.root.quaternion;for(let t=0;t<2;t++){let n=t?`_r`:`_l`,r=this.p.rig[`thigh`+n].bone,i=this.p.rig[`calf`+n].bone,a=this.p.rig[`foot`+n].bone,o=new q().setFromMatrixPosition(r.matrixWorld),s=new q().setFromMatrixPosition(i.matrixWorld),c=new q().setFromMatrixPosition(a.matrixWorld),l=c.clone().lerp(this.legs[t],this.legK),u=a.getWorldQuaternion(new mn),d=o.distanceTo(s),f=s.distanceTo(c),p=Math.min(o.distanceTo(l),(d+f)*.9985),m=l.clone().sub(o).normalize();l.copy(o).addScaledVector(m,p);let h=(d*d+p*p-f*f)/(2*d*p),g=new q(t?-.12:.12,.2,1).applyQuaternion(e);g.addScaledVector(m,-g.dot(m)).normalize();let _=o.clone().addScaledVector(m,d*h).addScaledVector(g,d*Math.sqrt(Math.max(0,1-h*h)));Tx(r,o,s,_),i.updateWorldMatrix(!1,!0),Tx(i,_,bx.setFromMatrixPosition(a.matrixWorld).clone(),l);let v=this.p.rig[`foot`+n],y=e.clone().multiply(v.Bp).multiply(v.L);u.slerp(y,this.legK),a.quaternion.copy(a.parent.getWorldQuaternion(xx).clone().invert().multiply(u)),a.updateWorldMatrix(!1,!0)}this.p.root.updateMatrixWorld(!0)}reach(e){let t=!1,n=this.clutching?this.clutch.x>=0?0:1:-1;for(let r=0;r<2;r++){let i=r===n?this.palmOn(r):this.hands[r];if(this.handK[r]=Cx(this.handK[r],+!!i,1-Math.exp(-e*(i?16:5))),i&&this.handP[r].copy(i),this.handK[r]<.01)continue;t=!0;let a=r?`_r`:`_l`,o=this.p.rig[`upperarm`+a].bone,s=this.p.rig[`lowerarm`+a].bone,c=this.p.rig[`hand`+a].bone,l=_x.setFromMatrixPosition(o.matrixWorld).clone(),u=vx.setFromMatrixPosition(s.matrixWorld).clone(),d=yx.setFromMatrixPosition(c.matrixWorld).clone(),f=d.clone().lerp(this.handP[r],this.handK[r]),p=l.distanceTo(u),m=u.distanceTo(d),h=Math.min(l.distanceTo(f),(p+m)*.998),g=f.clone().sub(l).normalize();f.copy(l).addScaledVector(g,h);let _=(p*p+h*h-m*m)/(2*p*h),v=u.clone().sub(l).addScaledVector(g,-u.clone().sub(l).dot(g));r===n&&(v.set(r?-1:1,-.35,.35).applyQuaternion(this.p.root.quaternion),v.addScaledVector(g,-v.dot(g))),v.lengthSq()<1e-5&&v.set(0,-1,0),v.normalize();let y=l.clone().addScaledVector(g,p*_).addScaledVector(v,p*Math.sqrt(Math.max(0,1-_*_)));Tx(o,l,u,y),s.updateWorldMatrix(!1,!0),Tx(s,y,bx.setFromMatrixPosition(c.matrixWorld).clone(),f),r===n&&this.lay(r,this.handK[r])}t&&this.p.root.updateMatrixWorld(!0)}updateLimbs(e=this.col){for(let t=0;t<h8.length;t++){let[n,r,i]=h8[t];this.p.joint(n,_x),this.p.joint(r,vx),(t===1||t===3)&&vx.addScaledVector(yx.subVectors(vx,_x),.42),e.setCapsule(t+2,[_x.x,_x.y,_x.z],[vx.x,vx.y,vx.z],i)}}syncHair(e,t){this.hairReady&&this.hair.group.visible&&(e.distanceToSquared(this.pos)<1600&&S8(this.sim,this.p.data,this.p.face),this.hair.sync(e,t,this.p.headFrame))}};function Tx(e,t,n,r){let i=new mn().setFromUnitVectors(n.clone().sub(t).normalize(),r.clone().sub(t).normalize()),a=e.parent.getWorldQuaternion(xx).clone();e.quaternion.premultiply(a.clone().invert().multiply(i).multiply(a)),e.updateWorldMatrix(!1,!0)}var Ex=new wh;function e5(e,t,n,r=11){return e.updateMatrixWorld(!0),Ex.set(new q(t,r,n),new q(0,-1,0)),Ex.far=r,Ex.intersectObject(e,!0).filter(e=>e.face&&e.face.normal.clone().transformDirection(e.object.matrixWorld).y>.3)[0]?.point.y??4.5}function t5(e,t){return t-(e.joints.thigh_l.head[1]+e.center.y-.92)}var n5={cut:`剪发`,wash:`洗头`,beard:`修面`,brow:`修眉`,dye:`染发`,perm:`烫卷`},r5=e=>.035+.13*e,i5=e=>e<.095?`${Math.round(e*100)} 毫米`:`${(e*10).toFixed(1).replace(/\.0$/,``)} 厘米`,a5=class e{goal=new Float32Array(m8);first=new Float32Array(m8);part=[];order;asked=new Set;washed=0;constructor(t,n,r){this.order=r;let i=v8(n);for(let n=0;n<m8;n++){let a=n<1100?i[n]?.region??`top`:n<1620?`beard`:`brow`;if(this.part[n]=a,!t.count[n])continue;let o=this.first[n]=t.lengthOf(n),s=o;if(n<1100){if(r.cut){let a=r.cut.to?.(i[n]);s=a===void 0?r.cut.len(i[n]):e.reach(t,n,a)}}else n<1620?r.beard!==void 0&&(s=r.beard):r.brow!==void 0&&(s=r.brow);this.goal[n]=Math.min(o,s)}if(r.cut)for(let e of[`fringe`,`top`,`side`,`back`,`nape`])this.asked.add(e);r.beard!==void 0&&this.asked.add(`beard`),r.brow!==void 0&&this.asked.add(`brow`),r.dye&&this.asked.add(`dye`),r.perm&&this.asked.add(`perm`),r.wash&&this.asked.add(`wash`)}static reach(e,t,n){let r=e.localPos,i=t*14,a=0;for(let o=0;o<e.count[t]-1;o++){let t=r[(i+o)*3+1],s=r[(i+o)*3+4],c=e.restLen[i+o];if(s<n&&t>=n)return Math.max(.12,a+c*(t-n)/(t-s));a+=c}return a}wants(e){return this.asked.has(this.part[e])&&this.first[e]-this.goal[e]>.012}off(e,t){let n=this.goal[e],r=r5(n);return t>n+r||t<n-r?t-n:0}mark(e,t){return this.asked.has(this.part[t])&&e.count[t]>1&&e.lengthOf(t)>this.goal[t]+r5(this.goal[t])*.8?Math.max(.012,this.goal[t]):-1}parts(e){let t={};for(let n=0;n<m8;n++){if(!this.first[n]||!e.count[n])continue;let r=t[this.part[n]]??={n:0,ok:0,s:0,now:0,goal:0,short:0},i=e.lengthOf(n),a=this.goal[n],o=i-a,s=r5(a);r.n++,r.now+=i,r.goal+=a;let c=Math.max(0,Math.abs(o)-s);c===0&&r.ok++,o<-s&&r.short++,r.s+=Math.max(0,1-c/(.1+a*(o<0?.42:.6)))}let n=[];for(let e of[`fringe`,`top`,`side`,`back`,`nape`,`beard`,`brow`]){let r=t[e];r?.n&&this.asked.has(e)&&n.push({key:e,name:Cb[e],ok:r.ok/r.n,score:r.s/r.n,now:r.now/r.n,goal:r.goal/r.n,short:r.short/r.n})}if(this.order.dye){let t=this.dyed(e);n.push({key:`dye`,name:`颜色`,ok:t,score:t,now:t,goal:1,short:0})}if(this.order.perm){let t=this.curled(e);n.push({key:`perm`,name:`卷度`,ok:t,score:t,now:t,goal:1,short:0})}return this.order.wash&&n.push({key:`wash`,name:`洗头`,ok:this.washed,score:this.washed,now:this.washed,goal:1,short:0}),n}spoiled(e){let t={};for(let n=0;n<m8;n++){if(!this.first[n]||this.asked.has(this.part[n]))continue;let r=n<1100?`h`:this.part[n],i=t[r]??=[0,0];i[0]++,e.lengthOf(n)<this.first[n]*.8-.01&&i[1]++}return Math.max(0,...Object.values(t).map(([e,t])=>t/e))}dyed(e){let t=u8(this.order.dye),n=b8(t.root),r=b8(t.tip),i=(n.r+r.r)/2,a=(n.g+r.g)/2,o=(n.b+r.b)/2,s=0,c=0,l=e=>Math.sqrt(Math.max(0,e));for(let t=0;t<f8;t++)for(let n=0;n<e.count[t];n++){let r=(t*14+n)*3,u=Math.hypot(l(e.rgb[r])-l(i),l(e.rgb[r+1])-l(a),l(e.rgb[r+2])-l(o));c++,s+=Math.max(0,Math.min(1,1.5-u*6))}return c?s/c:0}curled(e){let t=0,n=0;for(let r=0;r<f8;r++)e.count[r]>1&&(n++,t+=Math.min(1,e.curl[r]/(this.order.perm*.85)));return n?t/n:0}wetness(e){let t=0,n=0;for(let r=0;r<f8;r++)for(let i=0;i<e.count[r];i++)t+=e.wet[r*14+i],n++;return n?t/n:0}coated(e){let t=0,n=0;for(let r=0;r<f8;r++){if(!e.count[r])continue;let i=0;for(let t=0;t<e.count[r];t++)i=Math.max(i,e.coat[r*14+t]);t+=i,n++}return n?t/n:0}},o5={easy:{name:`随和`,patience:1.2,pick:.85,tip:1},rush:{name:`赶时间`,patience:.6,pick:1,tip:1.3},chatty:{name:`话痨`,patience:1.3,pick:1,tip:1.1},ticklish:{name:`怕痒`,patience:1,pick:.95,tip:1},sleepy:{name:`爱打瞌睡`,patience:1.5,pick:.85,tip:.9},picky:{name:`挑剔`,patience:.95,pick:1.25,tip:1.6}},s5=[{id:`chen`,sex:`m`,names:[`小陈`,`阿凯`,`小赵`],looks:[`short`,`sweep`,`curtain`],colors:[`black`,`black`,`dark`],beard:!0},{id:`lin`,sex:`f`,names:[`林姐`,`小周`,`阿敏`],looks:[`hazel`,`katherine`],colors:[`black`,`dark`],beard:!1},{id:`marcus`,sex:`m`,names:[`马库斯`,`杰森`],looks:[`curly`,`short`],colors:[`black`],beard:!0},{id:`zhao`,sex:`m`,names:[`赵叔`,`老孙`,`王伯`],looks:[`back`,`sweep`],colors:[`grey`,`grey`,`dark`],beard:!0},{id:`mila`,sex:`f`,names:[`米拉`,`安娜`],looks:[`daisy`,`long2`,`ashley`,`katherine`],colors:[`honey`,`brown`,`blond`],beard:!1},{id:`ivan`,sex:`m`,names:[`伊万`,`老罗`],looks:[`curtain`,`back`,`short`],colors:[`brown`,`dark`,`copper`],beard:!0},{id:`amara`,sex:`f`,names:[`阿玛拉`,`佐伊`],looks:[`wavy`,`curly`],colors:[`black`,`dark`],beard:!1},{id:`helen`,sex:`f`,names:[`何阿姨`,`秦老师`],looks:[`bob`,`ashley`,`daisy`],colors:[`grey`,`brown`],beard:!1}],c5=[0xd8d2c4,3294810,6978140,9059124,2237479,0xb08a4e,5992326,0x9a8f86,4995922,0xc7c9c8],l5=[2237997,3817286,5917242,1909808,7037520];function u5(e,t){return(e.cut?t[e.cut.id]:0)+(e.wash?t.wash:0)+(e.beard===void 0?0:t.beard)+(e.brow===void 0?0:t.brow)+(e.dye?t.dye:0)+(e.perm?t.perm:0)}var d5={...Object.fromEntries(i8.map(e=>[e.id,e.price])),wash:15,beard:20,brow:12,dye:160,perm:220},f5=(e,t)=>e[Math.floor(t()*e.length)];function p5(e,t,n=Math.random){let r=s5.filter(e=>!t.has(e.id)),i=f5(r.length?r:s5,n),a=f5(i.looks,n),o=a===`curly`&&i.sex===`f`,s=f5(i.colors,n),c=e.stars>=2.5?2:1,l=i8.filter(e=>e.sex===i.sex&&e.tier<=c&&(e.id!==`bangs`||!o&&i.looks.includes(`katherine`))),u={},d=f5(l,n),f=.25+n()*.75,p={look:a,color:s,seed:1+Math.floor(n()*9999),messy:.05+n()*.06,beard:0,brow:.065,len:{all:.6}};if(i.sex===`m`)p.len={all:.5+f*.35,top:.75+f*.55,fringe:.75+f*.5,nape:.3+f*.25},a===`curly`&&(p.len={all:.45+f*.3,top:.6+f*.4}),p.beard=i.beard&&n()<.6?.03+n()*n()*.34:.02;else if(o)p.len={all:1.1+f*.5,fringe:.6+f*.15,nape:.8};else{let e={ends:-2.5-f*.9,lob:-2.4-f*.8,bob:-1.9-f*1.1,bangs:-2.3-f*.5}[d.id]??-2.6;if(d.id===`bangs`)a=`katherine`,p.bangs=-.3-n()*.18;else{let t=i.looks.filter(t=>t!==`curly`&&s8[t].low<=e);t.length?a=f5(t,n):e=s8[a].low}if(p.look=a,p.len={all:1,down:e},d.id===`ends`){let t=.3+Math.round(n()*2)*.1;d={...d,hint:`发尾剪掉 ${Math.round(t*10)} 厘米，剪齐，别剪多`,to:()=>e+t}}}let m=n();return o?u.cut={...i8.find(e=>e.id===`ends`),name:`卷发修圆`,hint:`整个修成圆球，每边留 9 厘米`,to:void 0,len:e=>e.region===`nape`?.5:.9}:(m<.86||!e.wash&&i.sex===`f`)&&(u.cut=d),e.beard&&p.beard>.06&&(n()<.55||!u.cut)&&(u.beard=p.beard>.2&&n()<.6?.08:.02),e.beard&&n()<.18&&(p.brow=.13+n()*.05,u.brow=.065),e.wash&&(n()<.4||!(u.cut||u.beard))&&(u.wash=!0),e.dye&&n()<.3?u.dye=f5(l8.filter(e=>e.id!==s&&e.id!==`grey`),n).id:e.perm&&a!==`curly`&&a!==`wavy`&&n()<.25&&(u.perm=.8),Object.keys(u).length||(u.cut=d),{face:i,name:f5(i.names,n),trait:f5([`easy`,`easy`,`rush`,`chatty`,`ticklish`,`sleepy`,...c>1?[`picky`,`picky`]:[]],n),spec:p,order:u,price:u5(u,e.prices),outfit:{shirt:f5(c5,n),pants:f5(l5,n),jeans:n()<.5}}}function m5(e,t){let n=[];return e.cut&&n.push(/^修/.test(e.cut.name)?`修一下发尾`:`剪个${e.cut.name}`),e.wash&&n.push(e.cut?`顺便洗个头`:`洗个头就行`),e.beard!==void 0&&n.push(e.beard<.05?`胡子刮干净`:`胡子修短，留一点`),e.brow!==void 0&&n.push(`眉毛太长了，修一修`),e.dye&&n.push(`染成${u8(e.dye).name}`),e.perm&&n.push(`烫个卷`),n.join(`，`)+`。`}var h5=[{id:`wash1`,name:`洗头床`,desc:`开始接洗头的客人。染发、烫发也要靠它冲水。`,price:600,star:0,kind:`service`},{id:`color`,name:`染膏调剂柜`,desc:`开始接染发，一单 160 起。`,price:1100,star:2.4,need:`wash1`,kind:`service`},{id:`perm`,name:`烫发工具`,desc:`卷杠、烫发水，开始接烫发，一单 220 起。`,price:1500,star:2.9,need:`color`,kind:`service`},{id:`bench2`,name:`第二张长椅`,desc:`多坐三位客人，来的人也多一点。`,price:380,star:0,kind:`room`},{id:`plants`,name:`绿植`,desc:`等的人没那么急，口碑也好一点。`,price:220,star:0,kind:`room`},{id:`coffee`,name:`免费热茶`,desc:`每天花 12 元茶水，客人耐心多三成。`,price:160,star:2,kind:`room`},{id:`station2`,name:`第二把理发椅`,desc:`给雇来的理发师用。`,price:1400,star:2.4,kind:`room`},{id:`station3`,name:`第三把理发椅`,desc:`再多一位理发师。`,price:2400,star:3.4,need:`station2`,kind:`room`},{id:`wash2`,name:`第二张洗头床`,desc:`学徒洗头时，你也能给别的客人冲水。`,price:800,star:2.6,need:`wash1`,kind:`room`},{id:`scissors2`,name:`长刃剪刀`,desc:`刀刃长三成，一剪下去更多。`,price:320,star:0,kind:`tool`},{id:`clipper2`,name:`宽头推子`,desc:`推一下宽四成。`,price:420,star:0,kind:`tool`},{id:`dryer2`,name:`大风吹风机`,desc:`风大一半，干得快。`,price:280,star:0,kind:`tool`}],g5={shampoo:{name:`洗发水`,pack:4,price:48,unit:`瓶`,need:`wash1`},gel:{name:`定型喷雾`,pack:3,price:36,unit:`罐`},dye:{name:`染膏`,pack:4,price:96,unit:`支`,need:`color`},perm:{name:`烫发水`,pack:4,price:120,unit:`瓶`,need:`perm`}},_5={helper:{name:`学徒`,desc:`给客人洗头，看见地上有碎发就扫。`,wage:45,fee:120,star:1.8,need:`wash1`},cashier:{name:`收银员`,desc:`站在柜台收钱找零。`,wage:50,fee:150,star:2.2},barber1:{name:`理发师`,desc:`用第二把椅子接普通的剪发、刮脸。`,wage:90,fee:300,star:2.4,need:`station2`},barber2:{name:`理发师`,desc:`用第三把椅子接客。`,wage:90,fee:300,star:3.4,need:`station3`}},v5=Object.keys(_5),y5=e=>180*e,b5=()=>({v:2,money:260,day:1,stars:2,owned:[],stock:{shampoo:0,gel:1,dye:0,perm:0},price:Object.fromEntries(Object.keys(d5).map(e=>[e,1])),staff:{},boxes:[],served:0,earned:0,best:0,guide:!0,quality:`auto`,tips:[]}),x5=`barbershop-save`;function S5(){try{let e=JSON.parse(localStorage.getItem(x5)??`null`);if(!e||e.v!==2)return null;let t=b5();return{...t,...e,stock:{...t.stock,...e.stock},price:{...t.price,...e.price}}}catch{return null}}function C5(e){try{localStorage.setItem(x5,JSON.stringify(e))}catch{}}var w5=e=>Object.fromEntries(Object.entries(d5).map(([t,n])=>[t,Math.max(1,Math.round(n*(e.price[t]??1)))])),T5=e=>40+Math.min(120,(e.day-1)*6)+(e.owned.includes(`station2`)?25:0)+(e.owned.includes(`station3`)?25:0),E5=e=>v5.reduce((t,n)=>t+(e.staff[n]?Math.round(_5[n].wage*(1+.25*(e.staff[n].level-1))):0),0),e7=e=>`${Math.floor(e)}:${String(Math.floor(e%1*6)*10).padStart(2,`0`)}`,t7=(e,t,n)=>new q(e,t,n),n7=t7(3,1.95,2.3),r7=[`perm`,`shampoo`,`dye`,`gel`],i7=[1.6,6.2,10.8,15.4],a7=6,o7={at:t7(43,8.6,-2.5),half:t7(2.3,8.6,5.6)},s7=new Tf({color:0xad8a5e,roughness:.95}),c7=new nu(n7.x,n7.y,n7.z),l7=new Map;function u7(e){let t=l7.get(e);if(t)return t;let n=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i.fillStyle=`#ad8a5e`,i.fillRect(0,0,e,t);for(let n=0;n<e;n+=5)i.fillStyle=`#00000008`,i.fillRect(n,0,2,t);for(let n=0;n<900;n++)i.fillStyle=n&1?`#00000012`:`#ffffff12`,i.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*3,1);n(i);let a=new Tl(r);return a.colorSpace=ct,a.anisotropy=8,new Tf({map:a,roughness:.95})},r=n(384,250,t=>{t.fillStyle=`#c9b083`,t.fillRect(0,0,384,34),t.fillStyle=`#ede3cd`,t.fillRect(42,74,300,122),t.fillStyle=`#1c2a25`,t.font=`700 64px Text, sans-serif`,t.textAlign=`center`,t.fillText(g5[e].name,192,146,280),t.font=`500 32px Text, sans-serif`,t.fillText(`${g5[e].pack} ${g5[e].unit}`,192,184)}),i=[s7,s7,n(384,294,t=>{t.fillStyle=`#c9b083`,t.fillRect(0,120,384,54),t.fillStyle=`#6b4d2c`,t.fillRect(0,146,384,2),t.fillStyle=`#3a2816`,t.font=`700 52px Text, sans-serif`,t.textAlign=`center`,t.fillText(g5[e].name,192,246,300)}),s7,r,r];return l7.set(e,i),i}function d7(e){let t=new ws(c7,u7(e));return t.castShadow=t.receiveShadow=!0,t}var f7=class{group=new di;ghost=new ws(c7,new os({color:0xffc46b,transparent:!0,opacity:.4,depthWrite:!1}));have=new Map;constructor(){this.group.add(this.ghost),this.ghost.rotation.y=-Math.PI/2,this.ghost.visible=!1}slot(e,t){let n=Math.min(t,5);return t7(o7.at.x-.55,i7[r7.indexOf(e)]+n7.y*(.5+(n>=3?1.01:0)),o7.at.z+(n%3-1)*3.4)}count(e,t){return Math.ceil(t/g5[e].pack-1e-6)}sync(e){for(let t of r7){let n=this.have.get(t)??[];this.have.set(t,n);let r=Math.min(a7,this.count(t,e[t]));for(;n.length>r;)n.pop().removeFromParent();for(;n.length<r;){let e=d7(t),r=n.length;e.position.copy(this.slot(t,r)),e.rotation.y=-Math.PI/2+(r*37%7-3)*.012,this.group.add(e),n.push(e)}}}hint(e,t,n,r){let i=this.ghost;if(i.visible=!!e||!!r,e)i.position.copy(this.slot(e,this.count(e,t[e]))),i.rotation.y=-Math.PI/2,i.scale.setScalar(1);else if(r)i.position.copy(r.position),i.rotation.y=r.rotation.y,i.scale.setScalar(1.03);else return;this.ghost.material.opacity=.3+.18*Math.sin(n*5)}},p7=class e extends ws{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new X(8355711):new X(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new To,d=new q,f=new q,p=new q,m=new Y,h=new q(0,0,-1),g=new ir,v=new q,y=new q,b=new ir,x=new Y,S=new or(a,o,{samples:l,type:_}),C=new Cf({name:c.name===void 0?`unspecified`:c.name,uniforms:bf.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};p7.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var m7={x:46,z:32,h:30},h7=[0,-19,19],g7=[`station_2`,`station_1`,`station_3`],_7=.9,v7=[13,30],y7={x:31,z:32},b7={x:33,z:11},x7={x:33.7,y:12,z:14.6},S7=[{x:-13.6,z:26.6,item:`bench_2`},{x:-8.8,z:26.6,item:`bench_2`},{x:-4.2,z:26.6,item:`bench_2`},{x:-33.6,z:26.6,item:`bench_1`},{x:-28.8,z:26.6,item:`bench_1`},{x:-24.2,z:26.6,item:`bench_1`}],C7=[[-46,-28,-38,28],[30,2,36.4,20],[-38,23,-20.5,32,`bench_1`],[-17.5,23,-1,32,`bench_2`],[9.4,-32,16.6,-9,`wash_1`],[26.4,-32,33.6,-9,`wash_2`],[-37,-32,-15,-25,`mixbar`],[40,-9,46,4],[16,30,25,32],[-31.5,-4,-24,4,`chair_0`],[-31.5,-23,-24,-15,`chair_1`],[-31.5,15,-24,23,`chair_2`]],w7=1,T7={floor:{map:`herringbone_parquet`,repeat:.42,color:0xa88a70,rough:.8,normal:.8},wall:{map:`beige_wall_001`,repeat:.45,color:0xe2d6bf,rough:1,normal:.7},ceiling:{color:0xefe8d9,rough:.95},green:{color:1520427,rough:.42,spec:.6},door:{color:1256486,rough:.4,spec:.6},walnut:{map:`walnut_veneer`,repeat:.7,color:8283732,rough:.75,normal:.4,coat:.15},marble:{map:`marble_01`,repeat:.8,color:0xffffff,rough:.35,coat:.4},brass:{color:0xb98a4a,rough:.3,metal:1},chrome:{color:0xd8dcdf,rough:.13,metal:1},leather:{map:`brown_leather`,repeat:2.2,color:4984845,rough:.7,normal:.9,noMap:!0},blackleather:{map:`brown_leather`,repeat:2.2,color:1381138,rough:.7,normal:.9,noMap:!0},ceramic:{color:0xf3f1ec,rough:.1,coat:.6},tile:{map:`interior_tiles`,repeat:.9,color:0xffffff,rough:.7,normal:.8},black:{color:1710877,rough:.45},bulb:{color:0xfff2da,rough:.4,emissive:5.5},glass:{color:0xcfe3e2},towel:{map:`terry_cloth`,repeat:3,color:0xf2ecdf,rough:1,normal:1,noMap:!0},towel2:{map:`terry_cloth`,repeat:3,color:2047798,rough:1,normal:1,noMap:!0},paper:{color:0xefe6d2,rough:.9},amber:{color:8010256,rough:.12,coat:.8},bgreen:{color:2050614,rough:.15,coat:.6},bblack:{color:1447446,rough:.28},bwhite:{color:0xeeeae0,rough:.3},bblue:{color:1859468,rough:.06,coat:1},bred:{color:8068634,rough:.28},stone:{color:9144451,rough:.85}};function E7(e,t,n){let r=T7[e]??{color:8947848},i=(e,t=!1)=>{let n=n6(e,t).clone();return n.repeat.setScalar(r.repeat??1),n.needsUpdate=!0,n},a=new Ef({color:r.color??0xffffff,roughness:r.rough??.6,metalness:r.metal??0,clearcoat:r.coat??0,clearcoatRoughness:.15,specularIntensity:r.spec??1});return r.map&&(r.noMap||(a.map=i(r.map+`_Diffuse`,!0)),a.normalMap=i(r.map+`_nor_gl`),a.normalScale.setScalar(r.normal??1),a.roughnessMap=i(r.map+`_arm`)),r.emissive&&(a.emissive.set(0xffc98a),a.emissiveIntensity=r.emissive),t&&(a.lightMap=t,a.lightMapIntensity=n,a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,ig.lights_fragment_maps.replace(`iblIrradiance += getIBLIrradiance( geometryNormal );`,``)).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
          float lmL = dot( lightMapIrradiance, vec3( 0.3, 0.5, 0.2 ) );
          reflectedLight.indirectSpecular *= clamp( lmL * 0.55, 0.06, 1.3 );`)},a.customProgramCacheKey=()=>`lm1`),a.name=e,a}var e9=class e{root=new di;nodes={};chairs=[];mirrors=[];props={};sky;trolleys=[];pole;hands=[];doorOpen=0;doorTarget=0;board;sign;onMirror=()=>{};constructor(){this.board=t9(1024,440),this.sign=t9(256,128);let e=new dm().load(`tex/street.jpg`);e.colorSpace=ct,this.sky=new ws(new ru(150,150,150,40,1,!0,-Math.PI/2,Math.PI),new os({map:e,side:1,toneMapped:!0})),e.wrapS=t,e.repeat.x=-1,this.sky.position.set(0,43,10);let n=t9(512,256),r=n.canvas.getContext(`2d`);r.fillStyle=`#6d6a64`,r.fillRect(0,0,512,256);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=100+(t*37+e*61)%5*5;r.fillStyle=`rgb(${n},${n-3},${n-9})`,r.fillRect(t*128+e%2*64+1.5,e*64+1.5,125,61),e%2&&r.fillRect(-62.5,e*64+1.5,125,61)}for(let e=0;e<5e3;e++)r.fillStyle=Math.random()<.5?`#0000000e`:`#ffffff0c`,r.fillRect(Math.random()*512,Math.random()*256,2,2);n.tex.wrapS=n.tex.wrapT=t,n.tex.repeat.set(9,3),n.tex.anisotropy=8,n.tex.needsUpdate=!0;let i=new ws(new ff(220,34),new os({map:n.tex,color:0x9a9da4}));i.rotation.x=-Math.PI/2,i.position.set(0,-43.35,39.6),this.sky.add(i)}static async load(t){let n=new e,r=new m2,i=[`lm_room`,`lm_item`].map(e=>{let t=new dm().load(`tex/${e}.jpg`);return t.flipY=!1,t.channel=1,t.colorSpace=ct,t.anisotropy=4,t}),[a,o]=await Promise.all([r.loadAsync(`models/shop.glb`),r.loadAsync(`models/props.glb`)]);t(.5);let s=await fetch(`models/shop.json`).then(e=>e.json()),c=new Map,l=new Set([`room`,`pendants`,`downlight_1`,`downlight_2`]);for(let e of[...a.scene.children]){let t=e.name===`trolley`||e.name===`pole_glass`;e.traverse(n=>{let r=n;if(!r.isMesh)return;let a=r.material.name.replace(/\.\d+$/,``),o=a+(t?`p`:l.has(e.name)?`r`:`i`);c.has(o)||c.set(o,E7(a,t?null:i[+!l.has(e.name)],Math.PI*s.range*w7)),r.material=c.get(o),r.receiveShadow=!0,r.castShadow=t}),n.nodes[e.name]=e,n.root.add(e)}for(let e of o.scene.children)e.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=t.receiveShadow=!0;let e=t.material;e.envMapIntensity=.9,(e.alphaTest||e.transparent)&&(e.transparent=!1,e.alphaTest=.45,e.alphaToCoverage=!0)}}),n.props[e.name.replace(/^p_/,``)]=e,e.position.set(0,0,0);return n.dress(),n.root.add(n.sky),t(1),n}dress(){let e=(e,t,n,r,i=0,a=1,o=this.root)=>{let s=this.props[e].clone();return s.position.set(t,n,r),s.rotation.y=i,s.scale.setScalar(a),o.add(s),s},t=Math.PI/2;this.nodes.plant_big=e(`plant_big`,-41.5,0,28),this.nodes.plant_mid=e(`plant_mid`,42,1,26.5,.7),e(`sidetable`,-19,0,27.6),e(`register`,b7.x+.5,10.5,b7.z-5.6,t),this.nodes.laptop=e(`laptop`,b7.x+.7,10.5,b7.z+3.6,t),e(`vase`,43.4,0,6.6),e(`boombox`,-32.5,9.55,-29,.12);let n=e(`clock`,-45,26.9,9.6,t);n.traverse(e=>{/hand|minute|hour|second/i.test(e.name)&&this.hands.push(e)}),this.nodes.clock=n;for(let e=0;e<3;e++){let n=new di;n.position.set(-28,0,h7[e]);let r=this.props.chair.clone();n.add(r),n.rotation.y=-t,this.root.add(n),this.chairs.push(n),this.nodes[`chair_`+e]=n;let i=new ed,a=4.3,o=11.2-15.3,s=19.4-15.3;i.moveTo(-4.3,o),i.lineTo(a,o),i.lineTo(a,s),i.absarc(0,s,a,0,Math.PI,!1),i.lineTo(-4.3,o);let c=new pf(i,24),l=new p7(c,{textureWidth:640,textureHeight:720,multisample:4,clipBias:.02,color:0xd8dcda});l.position.set(-m7.x+1.5,15.3,h7[e]),l.rotation.y=t;let u=l.onBeforeRender.bind(l),d=this;l.onBeforeRender=function(e,t,n,...r){d.onMirror(new q().setFromMatrixPosition(n.matrixWorld).setX(2*l.position.x-n.matrixWorld.elements[12])),u(e,t,n,...r),d.onMirror(null)};let f=new ws(c,new Tf({color:0xc4cbca,metalness:1,roughness:.04,envMapIntensity:1}));f.position.copy(l.position),f.rotation.copy(l.rotation),l.visible=!1,this.root.add(l,f),this.mirrors.push(l),this.still.push(f);let p=this.nodes.trolley.clone();p.position.set(-34.5,0,h7[e]+8.2),p.rotation.y=.3,this.root.add(p),this.trolleys.push(p)}this.nodes.trolley.visible=!1,this.nodes.pole_glass.traverse(e=>{let t=e;if(!t.isMesh)return;t.geometry.computeBoundingBox();let n=t.geometry.boundingBox,r=n.getCenter(new q),i=n.getSize(new q);t.geometry=new ru(i.x/2,i.x/2,i.y,40,1,!0).translate(r.x,r.y,r.z),t.material=this.poleMat()});let r=new Ef({color:0xdfeeee,transparent:!0,opacity:.1,roughness:.03,metalness:0,envMapIntensity:1.3,depthWrite:!1}),i=new ws(new ff(57,17),r);i.position.set(-11.5,17,32.5),i.rotation.y=Math.PI,this.root.add(i);let a=new ws(new ff(9.2,18),r);a.position.set(5.85,13.5,0),a.rotation.y=Math.PI,this.nodes.door.add(a);let o=new ws(new ff(16.4,6.4),new Tf({map:this.board.tex,roughness:.9}));o.position.set(44.62,21.2,b7.z),o.rotation.y=-t,this.root.add(o);let s=new ws(new nu(4.6,2.2,.12),[0,1,2,3,4,5].map(e=>new Tf(e>3?{map:this.sign.tex,roughness:.7}:{color:7031340,roughness:.7})));s.position.set(5.85,16.2,-.35),this.nodes.door.add(s),this.setSign(!1)}still=[];setSign(e){let{canvas:t,tex:n}=this.sign,r=t.getContext(`2d`);r.fillStyle=e?`#e9dfcb`:`#6d1f1c`,r.fillRect(0,0,256,128),r.strokeStyle=e?`#1f3a33`:`#e9dfcb`,r.lineWidth=5,r.strokeRect(9,9,238,110),r.fillStyle=r.strokeStyle,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`700 50px "Noto Serif SC","Songti SC",SimSun,serif`,r.fillText(e?`营业中`:`休息`,128,68),n.needsUpdate=!0}setBoard(e){let{canvas:t,tex:n}=this.board,r=t.getContext(`2d`);r.fillStyle=`#1b2f29`,r.fillRect(0,0,1024,440),r.fillStyle=`#d9b777`,r.textBaseline=`middle`,r.font=`600 40px "Noto Serif SC","Songti SC",SimSun,serif`,r.textAlign=`center`,r.fillText(`价 目`,512,44),r.fillRect(60,80,904,2),e.forEach(([e,t],n)=>{let i=n%2?540:60,a=122+Math.floor(n/2)*58;r.fillStyle=`#ece2cd`,r.font=`34px "Noto Serif SC","Songti SC",SimSun,serif`,r.textAlign=`left`,r.fillText(e,i,a),r.textAlign=`right`,r.font=`34px Consolas,Menlo,monospace`,r.fillStyle=`#d9b777`,r.fillText(t,i+424,a)}),n.needsUpdate=!0}poleMat(){let{canvas:e,tex:n}=t9(256,256),r=e.getContext(`2d`);r.fillStyle=`#f2ede2`,r.fillRect(0,0,256,256),r.scale(2,2);for(let[e,t]of[[`#8d2420`,0],[`#23446e`,64]])for(let n of[-128,0,128])r.fillStyle=e,r.beginPath(),r.moveTo(t+n,0),r.lineTo(t+n+24,0),r.lineTo(t+n+152,128),r.lineTo(t+n+128,128),r.fill();return n.wrapS=n.wrapT=t,n.repeat.set(1,1.5),n.anisotropy=8,n.needsUpdate=!0,this.pole=n,new Ef({map:n,emissiveMap:n,emissive:0xffffff,emissiveIntensity:.6,roughness:.2,clearcoat:1})}setOwned(e){let t=(e,t)=>{this.nodes[e]&&(this.nodes[e].visible=t)};for(let n=0;n<3;n++){let r=n===0||e.has(`station`+(n+1));t(g7[n],r),t(`chair_`+n,r),this.trolleys[n].visible=r,this.still[n].visible=r}t(`wash_1`,e.has(`wash1`)),t(`wash_2`,e.has(`wash2`)),t(`towelrack`,e.has(`wash1`)),t(`bench_2`,e.has(`bench2`)),t(`mixbar`,e.has(`color`)||e.has(`perm`)),t(`plant_big`,e.has(`plants`)),t(`plant_mid`,e.has(`plants`))}has(e){return this.nodes[e]?.visible??!0}setMirror(e){this.mirrors.forEach((t,n)=>{let r=n===e&&this.has(`chair_`+n);t.visible=r,this.still[n].visible=!r&&this.has(`chair_`+n)})}update(e,t){this.doorOpen+=(this.doorTarget-this.doorOpen)*(1-Math.exp(-e*5)),this.nodes.door.rotation.y=-this.doorOpen*1.45,this.pole.offset.y-=e*.16}};function t9(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new Tl(n);return r.colorSpace=ct,r.anisotropy=8,{canvas:n,tex:r}}var n9=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},r9=class{a;nav;s=null;constructor(e,t){this.a=e,this.nav=t}m=null;get busy(){return this.a.walking||this.s!==null||this.m!==null}sit(e,t=()=>{},n=1.75){this.a.walking=!1,this.a.setPose(e.pose),this.a.poseRate=3.6,this.m={o:e,t:0,d:n,up:!1,hit:!1,done:t}}stand(e,t=()=>{},n=1.4){this.m={o:e,t:0,d:n,up:!0,hit:!1,done:t}}lower(e){let t=this.m;if(!t)return;let{o:n}=t,r=this.a,i=r.p.data;t.t=Math.min(1,t.t+e/t.d);let a=t.up?1-t.t:t.t,o=n9(a,.06,.64)*.84+n9(a,.7,.95)*.16;r.pos.lerpVectors(n.stand,n.at,o),r.pos.y=n.stand.y+(n.at.y-n.stand.y)*n9(a,.12,.68),r.yaw=n.yaw,r.bend=.95*n9(a,0,.36)*(1-n9(a,.58,.95));let s=Math.cos(n.yaw),c=Math.sin(n.yaw),l=n9(a,.7,.96),u=Math.sin(Math.PI*l)*.7;r.legK=1-l;for(let e=0;e<2;e++){let t=i.joints[e?`foot_r`:`foot_l`].head,o=t[0]+i.center.x,l=t[2]+i.center.z;r.legs[e].set(n.stand.x+o*s+l*c,n.stand.y+t[1]+i.center.y+u,n.stand.z-o*c+l*s),r.hands[e]=n.arms&&a>.16&&a<.8?n.arms[e]:null}t.up&&a<.62&&!t.hit&&(t.hit=!0,r.poseRate=4.5,r.setPose(o6.stand)),!t.up&&a>.66&&!t.hit&&(t.hit=!0,n.land?.()),t.t>=1&&(this.m=null,r.bend=r.legK=0,r.hands[0]=r.hands[1]=null,r.poseRate=5.5,t.done())}walk(e,t,n=[],r=[]){let i=n.length?n[n.length-1]:this.a.pos;this.a.go([...n,...this.nav.path(i,e),...r],t)}slide(e,t,n,r,i=()=>{}){let a=t;for(;a-this.a.yaw>Math.PI;)a-=Math.PI*2;for(;a-this.a.yaw<-Math.PI;)a+=Math.PI*2;this.a.walking=!1,this.a.setPose(n),this.s={from:this.a.pos.clone(),to:e.clone(),y0:this.a.yaw,y1:a,t:0,d:r,done:i}}turn(e,t=.4,n){this.slide(this.a.pos,e,o6.stand,t,n),this.a.pace=1}step(e){this.lower(e),this.s||(this.a.pace=Math.max(0,this.a.pace-e*5));let t=this.s;if(!t)return;t.t=Math.min(1,t.t+e/t.d);let n=t.t*t.t*(3-2*t.t);this.a.pos.lerpVectors(t.from,t.to,n),this.a.pos.y=t.from.y+(t.to.y-t.from.y)*(t.to.y>t.from.y?Math.min(1,n*1.3):n),this.a.yaw=t.y0+(t.y1-t.y0)*n,t.t>=1&&(this.s=null,t.done())}},i9=class extends r9{state=`enter`;who;patience;patienceMax;seat=-1;chair=-1;by=null;coat=null;coatColor=3355443;greeted=!1;asked=!1;washed=!1;work=0;workNeed=60;result=null;redone=!1;bubble=``;bubbleT=0;slot=-1;cash=!0;given=0;constructor(e,t,n,r){super(e,t),this.who=n,this.patience=this.patienceMax=r}say(e,t=3.2){this.bubble=e,this.bubbleT=t}update(e){this.step(e),this.bubbleT-=e,this.a.update(e)}dispose(){this.coat?.remove(),this.a.remove(),this.state=`gone`}},a9=1,o9=Math.round(m7.x*2/a9),s9=Math.round(m7.z*2/a9),c9=class{wall=new Uint8Array(o9*s9);rects=[];rebuild(e,t=1.35){this.rects=C7.filter(t=>!t[4]||e(t[4])).map(e=>[e[0],e[1],e[2],e[3]]);for(let e=0;e<s9;e++)for(let n=0;n<o9;n++){let r=-m7.x+(n+.5)*a9,i=-m7.z+(e+.5)*a9;this.wall[n+e*o9]=Math.abs(r)>m7.x-1.4||Math.abs(i)>m7.z-1.4||this.rects.some(([e,n,a,o])=>r>e-t&&r<a+t&&i>n-t&&i<o+t)?1:0}}slide(e,t=1.5){for(let[n,r,i,a]of this.rects){let o=pn.clamp(e.x,n,i),s=pn.clamp(e.z,r,a),c=e.x-o,l=e.z-s,u=Math.hypot(c,l);if(!(u>=t)){if(u>1e-4)e.x=o+c/u*t,e.z=s+l/u*t;else{let o=[e.x-n,i-e.x,e.z-r,a-e.z],s=o.indexOf(Math.min(...o));s===0?e.x=n-t:s===1?e.x=i+t:e.z=s===2?r-t:a+t}}}e.x=pn.clamp(e.x,-m7.x+t+.3,m7.x-t-.3),e.z=pn.clamp(e.z,-m7.z+t+.3,m7.z-t-.3)}cell(e,t){let n=pn.clamp(Math.floor((e+m7.x)/a9),0,o9-1),r=pn.clamp(Math.floor((t+m7.z)/a9),0,s9-1);if(!this.wall[n+r*o9])return n+r*o9;for(let e=1;e<14;e++)for(let t=-e;t<=e;t++)for(let[i,a]of[[t,-e],[t,e],[-e,t],[e,t]]){let e=n+i,t=r+a;if(e>=0&&t>=0&&e<o9&&t<s9&&!this.wall[e+t*o9])return n=e,r=t,n+r*o9}return n+r*o9}clear(e,t){let n=Math.ceil(e.distanceTo(t)/.5);for(let r=1;r<n;r++){let i=r/n,a=e.x+(t.x-e.x)*i,o=e.z+(t.z-e.z)*i,s=Math.floor((a+m7.x)/a9),c=Math.floor((o+m7.z)/a9);if(this.wall[s+c*o9])return!1}return!0}path(e,t){let n=this.cell(e.x,e.z),r=this.cell(t.x,t.z),i=new Float32Array(o9*s9).fill(1/0),a=new Int32Array(o9*s9).fill(-1),o=[[0,n]],s=r%o9,c=r/o9|0;for(i[n]=0;o.length;){let e=0;for(let t=1;t<o.length;t++)o[t][0]<o[e][0]&&(e=t);let[,t]=o.splice(e,1)[0];if(t===r)break;let n=t%o9,l=t/o9|0;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){if(!r&&!e)continue;let u=n+r,d=l+e;if(u<0||d<0||u>=o9||d>=s9)continue;let f=u+d*o9;if(this.wall[f]||r&&e&&(this.wall[u+l*o9]||this.wall[n+d*o9]))continue;let p=i[t]+(r&&e?1.414:1);p<i[f]&&(i[f]=p,a[f]=t,o.push([p+Math.hypot(u-s,d-c),f]))}}let l=[t.clone()];for(let e=a[r];e>=0&&e!==n;e=a[e])l.push(new q(-m7.x+(e%o9+.5)*a9,0,-m7.z+((e/o9|0)+.5)*a9));l.reverse();let u=[],d=e,f=0;for(;f<l.length;){let e=l.length-1;for(;e>f&&!this.clear(d,l[e]);)e--;u.push(l[e]),d=l[e],f=e+1}return u}},l9=900,u9=class{points;p=new Float32Array(l9*3);v=new Float32Array(l9*3);c=new Float32Array(l9*4);s=new Float32Array(l9);life=new Float32Array(l9);max=new Float32Array(l9);g=new Float32Array(l9);head=0;live=0;constructor(){let e=new _o;e.setAttribute(`position`,new Ea(this.p,3)),e.setAttribute(`aC`,new Ea(this.c,4)),e.setAttribute(`aS`,new Ea(this.s,1));let t=new Cf({transparent:!0,depthWrite:!1,uniforms:{uH:{value:900}},vertexShader:`attribute vec4 aC; attribute float aS; varying vec4 vC; uniform float uH; void main(){ vC = aC; vec4 q = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * q; gl_PointSize = aS * uH * projectionMatrix[1][1] * 0.5 / -q.z; }`,fragmentShader:`varying vec4 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length( d ) * 2.0; if ( r > 1.0 ) discard; float h = smoothstep( 0.55, 0.0, length( d - vec2( -0.12, -0.14 ) ) * 2.4 ); gl_FragColor = vec4( vC.rgb * ( 0.72 + 0.5 * h ), vC.a * smoothstep( 1.0, 0.55, r ) ); }`});this.points=new Sl(e,t),this.points.frustumCulled=!1}emit(e,t,n,r,i,a,o,s,c,l,u=60){let d=this.head;this.head=(this.head+1)%l9,this.p.set([e,t,n],d*3),this.v.set([r,i,a],d*3),this.c.set([...c,l],d*4),this.s[d]=o,this.life[d]=this.max[d]=s,this.g[d]=u,this.live=Math.max(this.live,s)}update(e,t){if(this.points.material.uniforms.uH.value=t,this.live-=e,this.points.visible=this.live>0,this.points.visible){for(let t=0;t<l9;t++){if(this.life[t]<=0){this.s[t]=0;continue}this.life[t]-=e;let n=t*3;this.v[n+1]-=this.g[t]*e;for(let t=0;t<3;t++)this.p[n+t]+=this.v[n+t]*e;this.p[n+1]<.02&&(this.life[t]=0),this.c[t*4+3]*=this.life[t]<this.max[t]*.4?Math.exp(-e*6):1}for(let e of[`position`,`aC`,`aS`])this.points.geometry.attributes[e].needsUpdate=!0}}},d9=60,f9=17,p9=.4,m9=new Float64Array(3),h9=new q,g9=class{mesh;cloth;index;state=`off`;cover;ring=new Float32Array(180);quiet=0;fresh=0;lastFrame=new Y;coverTick=0;coverChanged=!1;tearAt=1.5;constructor(e){this.cover=new Float32Array(e*e).fill(-1e6);let t=1020,n=(e,t)=>e*d9+(t+d9)%d9,r=[],i=[],a=new Float32Array(t*2);for(let e=0;e<f9;e++)for(let t=0;t<d9;t++){r.push([n(e,t),n(e,t+1),0]),e<16&&r.push([n(e,t),n(e+1,t),0],[n(e,t),n(e+1,t+1),2e-6],[n(e,t+1),n(e+1,t),2e-6]),e<15&&r.push([n(e,t),n(e+2,t),22e-6]),r.push([n(e,t),n(e,t+2),22e-6]),e<16&&i.push(n(e,t),n(e+1,t),n(e,t+1),n(e,t+1),n(e+1,t),n(e+1,t+1));let o=t/d9*Math.PI*2,s=.6+e*p9;a[n(e,t)*2]=Math.cos(o)*s*.5,a[n(e,t)*2+1]=Math.sin(o)*s*.5}this.index=new Uint16Array(i);let o=new Float32Array(t*3);for(let e=0;e<f9;e++)for(let t=0;t<d9;t++){let r=t/d9*Math.PI*2,i=.6+e*p9,a=n(e,t)*3;o[a]=Math.sin(r)*i,o[a+2]=Math.cos(r)*i}this.cloth=new g6(o,r);let s=new _o;s.setAttribute(`position`,new Ea(this.cloth.pos,3).setUsage(mt)),s.setAttribute(`uv`,new Ea(a,2)),s.setIndex(new Ea(this.index,1));let c=x3({color:1780523,weave:n6(`crepe_satin_nor_gl`),repeat:3,normalScale:.35,sheen:.35});c.side=2,c.roughness=.5,this.mesh=new ws(s,c),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1}fit(e){let t=g8(e);for(let e=2;e<t.n;e++)t.on[e]=0;let n=e.joints.neck_01.head,r=n[0],i=n[2]+.1,a=n[1]+.2;for(let e=0;e<d9;e++){let n=e/d9*Math.PI*2,o=Math.sin(n),s=Math.cos(n),c=a-.3*s-.06,l=.2;for(;l<1.3&&t.nearest(r+o*l,c,i+s*l,m9)<.045;)l+=.015;this.ring[e*3]=r+o*l,this.ring[e*3+1]=c,this.ring[e*3+2]=i+s*l}for(let e=0;e<3;e++){let e=this.ring.slice();for(let t=0;t<d9;t++)for(let n=0;n<3;n++)this.ring[t*3+n]=(e[(t+d9-1)%d9*3+n]+e[t*3+n]*2+e[(t+1)%d9*3+n])/4}}wear(e,t){this.fit(e);let n=this.cloth,r=new Float32Array(n.n*3);for(let e=0;e<f9;e++)for(let i=0;i<d9;i++){let a=(e*d9+i)*3,o=i/d9*Math.PI*2,s=.66+e*p9;r[a]=Math.sin(o)*s,r[a+1]=0,r[a+2]=Math.cos(o)*s,h9.set(this.ring[i*3]+Math.sin(o)*e*p9*.96,this.ring[i*3+1]+.1+e*.1,this.ring[i*3+2]+Math.cos(o)*e*p9*.96).applyMatrix4(t),h9.toArray(n.pos,a),h9.toArray(n.prev,a),n.w[e*d9+i]=e===0?0:1}n.measure(r),n.vel.fill(0),n.release(),n.pull.fill(0),n.thick=.11,this.state=`on`,this.mesh.visible=!0,this.quiet=0,this.fresh=.9}takeOff(){this.state=`off`,this.mesh.visible=!1,this.cloth.release(),this.cover.fill(-1e6),this.coverChanged=!0}tear(){this.state===`on`&&(this.state=`loose`,this.cloth.w.fill(1),this.quiet=0)}grab(e){return this.quiet=0,this.cloth.grab(e,.62)}release(){this.cloth.release(),this.quiet=0}raycast(e,t){return this.state===`off`?1/0:this.cloth.raycast(e,t,this.index)}wake(){this.quiet=0}get strain(){let e=this.cloth;if(!e.held.length||this.state!==`on`)return 0;let t=0;for(let n of e.held){let r=n/d9|0,i=n%d9*3,a=Math.hypot(e.hand[0]-e.goal[i],e.hand[1]-e.goal[i+1],e.hand[2]-e.goal[i+2]);t=Math.max(t,a-r*p9*1.02-.3)}return Math.max(0,t)}update(e,t,n,r,i,a,o){if(this.coverChanged=!1,this.state===`off`)return;let s=this.cloth;if(this.state===`on`){for(let e=0;e<d9;e++)h9.fromArray(this.ring,e*3).applyMatrix4(t).toArray(s.goal,e*3);let e=0;for(let n=0;n<16;n++)e=Math.max(e,Math.abs(t.elements[n]-this.lastFrame.elements[n])*(n<12?2:1));e>.05&&(this.quiet=0,this.lastFrame.copy(t))}(r?.active||s.held.length)&&(this.quiet=0),this.quiet>.7||(this.fresh-=e,s.drag=this.fresh>0?9:1.8,s.gravity=this.fresh>0?95:70,s.update(e,n,r),this.quiet=s.speed<1.1?this.quiet+e:0,this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),(++this.coverTick%4==0||this.quiet>.7)&&(this.raster(i,a,o),this.coverChanged=!0))}raster(e,t,n){let r=Math.round(Math.sqrt(this.cover.length)),i=r*e/2,a=this.cloth.pos,o=this.index,s=this.cover;s.fill(-1e6);for(let c=0;c<o.length;c+=3){let l=o[c]*3,u=o[c+1]*3,d=o[c+2]*3,f=(a[l]-t+i)/e-.5,p=(a[l+2]-n+i)/e-.5,m=(a[u]-t+i)/e-.5,h=(a[u+2]-n+i)/e-.5,g=(a[d]-t+i)/e-.5,_=(a[d+2]-n+i)/e-.5,v=(m-f)*(_-p)-(g-f)*(h-p);if(!(Math.abs(v)<1e-6))for(let e=Math.max(0,Math.ceil(Math.min(p,h,_)-.2));e<=Math.min(r-1,Math.max(p,h,_)+.2);e++)for(let t=Math.max(0,Math.ceil(Math.min(f,m,g)-.2));t<=Math.min(r-1,Math.max(f,m,g)+.2);t++){let n=((t-f)*(_-p)-(g-f)*(e-p))/v,i=((m-f)*(e-p)-(t-f)*(h-p))/v;if(n<-.12||i<-.12||n+i>1.12)continue;let o=a[l+1]+(a[u+1]-a[l+1])*n+(a[d+1]-a[l+1])*i,c=t+e*r;o>s[c]&&(s[c]=o)}}}},_9=new q,v9=new mn,y9=new q,b9=new Float64Array(9);function x9(e){return e.decompose(_9,v9,y9),{q:[v9.x,v9.y,v9.z,v9.w],t:[_9.x,_9.y,_9.z]}}function S9(e,t,n){let r=n.elements;b9[0]=r[0],b9[1]=r[4],b9[2]=r[8],b9[3]=r[1],b9[4]=r[5],b9[5]=r[9],b9[6]=r[2],b9[7]=r[6],b9[8]=r[10],e.setFrame(t,b9,[r[12],r[13],r[14]])}function C9(e,t,n=.09){let{pos:r,count:i,kind:a}=e,{origin:o,direction:s}=t,c=n*n,l=1/0,u=-1,d=0;for(let t=0;t<e.maxStrands;t++){if(a[t]!==1)continue;let e=t*14*3;for(let n=1;n<i[t];n++){let i=e+n*3,a=r[i]-o.x,f=r[i+1]-o.y,p=r[i+2]-o.z,m=a*s.x+f*s.y+p*s.z;m>0&&m<l&&a*a+f*f+p*p-m*m<c&&(l=m,u=t,d=n)}}if(u<0)return null;let f=t.at(l,new q),p=new q;for(let t=0;t<e.maxStrands;t++){if(a[t]!==1)continue;let e=t*14*3;for(let n=1;n<i[t];n++){let t=e+n*3,i=r[t]-f.x,a=r[t+1]-f.y,o=r[t+2]-f.z;i*i+a*a+o*o<.09&&(p.x+=r[t]-r[t-3],p.y+=r[t+1]-r[t-2],p.z+=r[t+2]-r[t-1])}}return{t:l,row:u,node:d,tangent:p.normalize()}}var w9=new Float64Array(3);function T9(e,t,n){let r=e.raycast(t.origin.toArray(),t.direction.toArray(),w9,0,n);return Number.isFinite(r)?{t:r,point:t.at(r,new q),normal:new q(w9[0],w9[1],w9[2]),part:e.hit}:null}var E9=new m2,eS=new Ef({color:0xc9ced1,metalness:1,roughness:.2}),tS={grip:{color:1513498,roughness:.42,clearcoat:.3},accent:{color:0xb98a4a,metalness:1,roughness:.28},screw:{color:0xb98a4a,metalness:1,roughness:.25},dark:{color:1316119,roughness:.5},guard:{color:1908513,roughness:.45},shell:{color:1520427,roughness:.3,clearcoat:.8},razor_wood:{color:3808272,roughness:.4,clearcoat:.5},comb:{color:2823177,roughness:.25,clearcoat:.7},comb_dark:{color:1707271,roughness:.3},dryer_body:{color:1711134,roughness:.32,clearcoat:.6},cream:{color:0xe9dfcb,roughness:.45},label:{color:0xe9dfcb,roughness:.8},spray_head:{color:1513498,roughness:.4},glass:{color:8077078,roughness:.08,clearcoat:1},band:{color:1520427,roughness:.35},can:{color:0xb7bcc0,metalness:1,roughness:.3},bristle:{color:2498586,roughness:.9},handle:{color:1513498,roughness:.4},rod:{color:0xc9b48c,roughness:.4},rod_band:{color:1513498,roughness:.6},bottle:{color:1520427,roughness:.25,clearcoat:.6},bottle_cap:{color:1513498,roughness:.4},hose:{color:0x9aa0a4,metalness:.8,roughness:.35},fur:{color:0xd9ceb8,roughness:1,sheen:1},glove:{color:1316118,roughness:.36,sheen:.3}},nS=new Map,rS=e=>{let t=e.replace(/\.\d+$/,``);return tS[t]?(nS.has(t)||nS.set(t,new Ef(tS[t])),nS.get(t)):null};async function iS(e){let t=(await E9.loadAsync(`models/${e}.glb`)).scene;return t.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,t.material=/steel|screw|plate|barrel/.test(t.material.name)?eS:rS(t.material.name)??t.material)}),t}var aS=class{object=new di;s;depth=-1;constructor(e,t){this.s=e,t&&this.object.add(t),this.object.visible=!1,e.scene.add(this.object)}setActive(e){if(this.object.visible=e,this.depth=-1,!e){this.stop();for(let e of this.s.sim.bodies)e.off()}}solid(e,t,n,r,i=.2,a=.8){this.s.sim.bodies[e].set(t.toArray(),n.toArray(),r,i,a)}tug(e,t){let n=this.s.actor;if(!n||t<=0)return;let r=e.clone().applyQuaternion(n.p.root.quaternion.clone().invert());n.nudge(-r.y*t*.4+r.z*t*.3,r.x*t,-r.x*t*.3)}stop(){}turn(e){}smoothDepth(e,t,n=22){return this.depth=this.depth<0?e:this.depth+(e-this.depth)*(1-Math.exp(-t*n))}fallback(e){let t=this.s.focus.clone().sub(e.origin),n=this.s.camera.getWorldDirection(new q);return t.dot(n)/Math.max(.2,e.direction.dot(n))}basis(e,t,n,r){this.object.quaternion.setFromRotationMatrix(new Y().makeBasis(e,t,n)),this.object.position.copy(r)}tilt=0;keepOut(e,t,n,r){let i=new q().crossVectors(t,n).normalize(),a=new q,o=new Float64Array(3),s=0;for(;s<1.9;s+=.1){a.copy(t).applyAxisAngle(i,s);let n=9;for(let t of[.4,.7,1])n=Math.min(n,this.s.col.nearest(e.x+a.x*t*r,e.y+a.y*t*r,e.z+a.z*t*r,o));if(n>.2)break}this.tilt+=(s-this.tilt)*.35,this.tilt>.01&&this.object.quaternion.premultiply(new mn().setFromAxisAngle(i,this.tilt))}camRight(){return new q().setFromMatrixColumn(this.s.camera.matrixWorld,0)}camUp(){return new q().setFromMatrixColumn(this.s.camera.matrixWorld,1)}front(e,t,n=20){let r=C9(this.s.sim,e.ray),i=T9(this.s.col,e.ray,!1),a=Math.min(r?.t??1/0,i?.t??1/0);return{at:e.ray.at(this.smoothDepth(Number.isFinite(a)?a:this.fallback(e.ray),t,n),new q),hair:r,body:i}}cutAt(e,t){let{sim:n}=this.s,r=e*14;t=this.s.magnet(e,t);let i=n.tangle[r+Math.min(n.count[e]-1,3)];i>.15&&(t=Math.max(.02,t+(Math.random()-.5)*.16*i));for(let i=0;i<n.count[e]-1;i++){let a=n.restLen[r+i];if(t<a)return this.sever(e,i,t/a);t-=a}return-1}sever(e,t,n){let{sim:r,hair:i}=this.s,a=r.cut(e,t,n);return a>=0&&i.adopt(a,e),a}nodes(e,t,n){let{sim:r}=this.s,{pos:i,count:a,kind:o}=r,s=t*t,c=0;for(let l=0;l<r.maxStrands;l++){if(o[l]!==1)continue;let u=l*14,d=!1;for(let r=0;r<a[l];r++){let a=(u+r)*3,o=i[a]-e.x,c=i[a+1]-e.y,f=i[a+2]-e.z,p=o*o+c*c+f*f;p<s&&(d=!0,n(l,r,1-Math.sqrt(p)/t))}d&&(c++,r.tintDirty[l]=1,r.refresh(l))}return c}},oS=()=>new q,sS=pn.clamp,cS=1.6,lS=class extends aS{hold=null;plane=oS();from=oS();last=oS();side=0;sore=0;jerk=0;start=oS();open=[];pinch=[];constructor(e,t){super(e,t),t.traverse(e=>{/(^|_)open$/.test(e.name)&&this.open.push(e),/(^|_)pinch$/.test(e.name)&&this.pinch.push(e)}),this.show(!1)}get holding(){return this.hold}handOver(){return this.hold!==`hair`||!this.s.sim.grab.active?!1:(this.hold=null,this.show(!1),this.s.actor&&(this.s.actor.dragging=!1),!0)}twin(){this.show(!0);let e=this.object.clone(!0);return this.show(!1),e.visible=!0,e}show(e){for(let t of this.open)t.visible=!e;for(let t of this.pinch)t.visible=e}stop(){let{sim:e,actor:t,cape:n,coat:r}=this.s;this.hold&&(this.hold===`hair`&&e.releaseGrab(),this.hold===`cape`&&n.release(),this.hold===`coat`&&r.release(),t&&(t.dragging=!1,t.leanTo.set(0,0),t.hands[0]=t.hands[1]=null),this.hold=null,this.show(!1))}take(e){let{sim:t,col:n,cape:r,coat:i,actor:a}=this.s;if(!a)return;let o=e.ray.origin.toArray(),s=e.ray.direction.toArray(),c=C9(t,e.ray,.1),l=T9(n,e.ray,!1),u=r.raycast(o,s),d=i.raycast(o,s),f=c&&t.lengthOf(c.row)>.16&&t.group[c.row]<2?c.t-.12:1/0,p=l?.t??1/0,m=Math.min(f,u,d,p);if(!Number.isFinite(m))return;let h=e.ray.at(m===f?c.t:m,oS());if(this.plane.copy(h),this.from.copy(h),this.last.copy(h),this.s.seat===`wash`&&this.s.coatKind===`foam`&&(m===f||l?.part===0))this.hold=`rub`;else if(m===f)t.startGrab(h.toArray(),.46,110)&&(this.hold=`hair`);else if(m===u)r.grab(h.toArray())&&(this.hold=`cape`,this.s.sound.cloth(1.2));else if(m===d)i.grab(h.toArray())&&(this.hold=`coat`,this.s.sound.cloth(1.2));else{let e=l.part;this.hold=e===0?`head`:e===1?`body`:e<6?`arm`:`knee`,this.side=e<4?0:1,this.start.copy(a.headRot),this.hold===`arm`&&this.from.copy(a.p.joint(`hand`+(this.side?`_r`:`_l`))),this.hold===`knee`&&this.s.tickle()}this.hold&&this.show(!0),this.sore=this.jerk=0}update(e,t){let{sim:n,actor:r,cape:i,coat:a,camera:o}=this.s;(t.pressed||t.down&&!this.hold&&this.s.seat===`wash`&&this.s.coatKind===`foam`)&&this.take(t),!t.down&&this.hold&&this.stop();let s=o.getWorldDirection(oS()),c;this.hold===`hair`&&!n.grab.active&&(this.hold=null,this.show(!1),r&&(r.dragging=!1)),c=this.hold&&this.hold!==`rub`?t.ray.at(this.plane.clone().sub(t.ray.origin).dot(s)/Math.max(.2,t.ray.direction.dot(s)),oS()):this.front(t,e,18).at;let l=c.clone().sub(this.plane),u=c.distanceTo(this.last)/Math.max(e,.001);if(r&&this.hold){let t=r.p.root.quaternion.clone().invert(),o=this.camRight(),d=this.camUp();if(this.hold===`hair`){let i=n.grab;for(let t=0;t<3;t++)i.p[t]+=(c.getComponent(t)-i.p[t])*(1-Math.exp(-e*26));let a=c.clone().sub(r.p.joint(`neck_01`)).cross(new q(i.pull[0],i.pull[1],i.pull[2])).applyQuaternion(t).multiplyScalar(.5);r.dragging=i.tension>.05,r.headDrag.set(sS(r.headRot.x*.6+a.x,-.5,.6),sS(r.headRot.y*.6+a.y,-.9,.9),sS(r.headRot.z*.6+a.z,-.5,.5)),i.tension>.5?(this.sore+=e*i.tension,this.sore>.35&&(this.sore=-.5,this.s.hurt(3.5,`头发拽疼了`))):this.sore>0&&(this.sore=Math.max(0,this.sore-e)),i.tension>.06&&u>1&&this.s.sound.comb(Math.min(1.2,i.tension+u/20)),this.jerk+=(Math.min(1,u/30)-this.jerk)*(1-Math.exp(-e*22));let o=i.tension*(1+this.jerk);o>cS&&!this.s.plucked&&!this.s.pluck(Math.max(5,Math.round(i.rows.length*.3)))&&o>cS*1.5&&this.stop()}else if(this.hold===`cape`||this.hold===`coat`){let n=this.hold===`cape`?i:a,o=n.cloth.hand;for(let t=0;t<3;t++)o[t]+=(c.getComponent(t)-o[t])*(1-Math.exp(-e*24));u>3&&this.s.sound.cloth(Math.min(1.5,u/14));let s=n.strain;if(s>.2&&n.state===`on`){let e=l.clone().applyQuaternion(t);r.leanTo.set(sS(e.x*.09*s,-.4,.4),sS(e.z*.07*s,-.2,.45))}else r.leanTo.set(0,0);s>n.tearAt&&n.state===`on`&&(n.tear(),this.s.sound.cloak(),this.s.stripped(this.hold))}else if(this.hold===`head`){r.dragging=!0;let t=l.dot(o),n=l.dot(d),i=new q(0,0,1).applyQuaternion(r.p.root.quaternion),a=-i.dot(s),c=i.dot(o);r.headDrag.set(sS(this.start.x-n*.55*a,-.6,.7),sS(this.start.y+t*.6*(Math.abs(a)>.3?Math.sign(a):1),-1.1,1.1),sS(this.start.z-t*.25*a+n*.5*c,-.55,.55)),u>34&&(this.sore+=e,this.sore>.12&&(this.sore=-1,this.s.hurt(3,`脖子扭到了`)))}else if(this.hold===`body`){let n=l.clone().applyQuaternion(t);r.leanTo.set(sS(n.x*.2,-.5,.5),sS(n.z*.16,-.2,.5)),u>9&&this.s.tickle(.4*e)}else this.hold===`arm`?r.hands[this.side]=this.from.clone().add(l):this.hold===`rub`&&u>1.5&&this.s.rub(c,Math.min(1,u/9),e)}this.last.copy(c);let d=s.clone().multiplyScalar(.62).addScaledVector(this.camUp(),.55).addScaledVector(this.camRight(),-.42).normalize(),f=oS().crossVectors(d,s.clone().negate()).normalize(),p=oS().crossVectors(f,d);this.basis(d,p,f,c.clone().addScaledVector(s,-.03));let m=sS(1.25-u/9,0,1);if(this.hold===`rub`||!this.hold&&m>.02){let e=this.hold?1:.5*m;this.solid(0,c.clone().addScaledVector(d,-.05).addScaledVector(f,.13),c.clone().addScaledVector(d,.34).addScaledVector(f,.1),.07,.5,.35*e),this.solid(1,c.clone().addScaledVector(d,-.05).addScaledVector(f,-.1),c.clone().addScaledVector(d,.34).addScaledVector(f,-.08),.07,.5,.35*e)}else for(let e of n.bodies)e.off();return c}},uS=.24,dS=.17,fS=.1,pS=.12,mS=95,hS=class extends aS{spin=0;len=1.16;a;b;phase=-1;done=!1;bitten=0;last=oS();spared=new Set;keep;dir=new q(0,-1,0);B=oS();N=oS();W=oS();pivot=oS();constructor(e,t,n=0){super(e,t),this.a=t.getObjectByName(`blade_a`),this.b=t.getObjectByName(`blade_b`),this.keep=n}setLength(e){this.len=1.16*e,this.object.scale.setScalar(e)}stop(){this.phase=-1}turn(e){this.spin+=e*.14}update(e,t){let{sim:n,col:r}=this.s,i=C9(n,t.ray),a=T9(r,t.ray,!1),o=i?i.t+.06:a?a.t-.05:this.fallback(t.ray);i&&a&&(o=Math.min(o,a.t));let s=t.ray.at(this.smoothDepth(o,e),oS()),c=t.ray.direction;if(i){let t=i.tangent.clone().addScaledVector(c,-i.tangent.dot(c));t.length()>.25&&(t.normalize(),t.dot(this.dir)<0&&t.negate(),this.dir.lerp(t,1-Math.exp(-e*7)).normalize())}let l=this.dir.clone().addScaledVector(c,-this.dir.dot(c)).normalize(),u=oS().crossVectors(c,l).normalize();u.dot(this.camRight())*-.9+u.dot(this.camUp())*.42<0&&u.negate(),u.applyAxisAngle(c,this.spin),this.B.copy(u).multiplyScalar(Math.cos(.42)).addScaledVector(c,Math.sin(.42)).normalize(),this.W.copy(c).addScaledVector(this.B,-c.dot(this.B)).normalize(),this.N.crossVectors(this.W,this.B).normalize(),this.pivot.copy(s).addScaledVector(this.B,-.6*(this.len/1.16)),this.basis(this.B,this.N,this.W.clone(),this.pivot),(t.pressed||t.down)&&this.phase<0&&(this.phase=0,this.done=!1,this.bitten=0,this.spared.clear());let d=uS;if(this.phase>=0){if(this.phase+=e,this.phase<fS)d=uS*(1-(this.phase/fS)**2),this.snip(d);else{if(!this.done){this.done=!0,this.snip(0);let e=this.bitten;this.s.sound.snip(e),e?this.s.snipped(e):a?.part===0&&!i&&this.s.poke(a.point)}let e=Math.min(1,(this.phase-fS)/pS);d=uS*e*e*(3-2*e),e>=1&&(this.phase=-1)}}this.a.rotation.z=d,this.b.rotation.z=-d;let f=Math.cos(d),p=Math.sin(d),m=this.phase>=0?.55:.1*sS(1.2-s.distanceTo(this.last)/Math.max(e,.001)/8,0,1),h=this.pivot.clone().addScaledVector(this.B,this.len*.32),g=e=>this.pivot.clone().addScaledVector(this.B,this.len*f).addScaledVector(this.N,this.len*p*e);return this.last.copy(s),m>.01?(this.solid(0,h,g(1),.028,.12,m),this.solid(1,h,g(-1),.028,.12,m)):(n.bodies[0].off(),n.bodies[1].off()),s}crossings(){let{pos:e,count:t,kind:n,maxStrands:r}=this.s.sim,{pivot:i,B:a,N:o,W:s}=this,c=[];for(let l=0;l<r;l++){if(n[l]!==1)continue;let r=l*14*3,u=0,d=0,f=0;for(let n=0;n<t[l];n++){let t=r+n*3,p=e[t]-i.x,m=e[t+1]-i.y,h=e[t+2]-i.z,g=p*a.x+m*a.y+h*a.z,_=p*o.x+m*o.y+h*o.z,v=p*s.x+m*s.y+h*s.z;if(n>0&&d*_<=0&&d!==_){let e=d/(d-_),t=u+(g-u)*e,r=f+(v-f)*e;if(t>.04&&t<this.len&&Math.abs(r)<dS){c.push({row:l,seg:n-1,t:e,u:t});break}}u=g,d=_,f=v}}return c}snip(e){let{sim:t}=this.s,n=mS*this.len/1.16,r=0;for(let i of this.crossings().sort((e,t)=>e.u-t.u)){if(i.u*Math.tan(e)>.022)break;if(this.spared.has(i.row))continue;if(this.bitten>=n)break;if(this.keep&&Math.random()<this.keep){this.spared.add(i.row);continue}let a=i.row*14,o=i.t*t.restLen[a+i.seg];for(let e=0;e<i.seg;e++)o+=t.restLen[a+e];this.cutAt(i.row,o),r++,this.bitten++}return r}},gS=[{name:`0`,mm:`贴皮`,len:.012},{name:`1`,mm:`3 毫米`,len:.03},{name:`2`,mm:`6 毫米`,len:.06},{name:`3`,mm:`1 厘米`,len:.1},{name:`4`,mm:`1.3 厘米`,len:.13},{name:`6`,mm:`1.9 厘米`,len:.19},{name:`8`,mm:`2.5 厘米`,len:.25},{name:`12`,mm:`3.8 厘米`,len:.38}],_S=class extends aS{guard=3;wide=1;n=new q(0,1,0);f=new q(0,1,0);last=oS();had=!1;time=0;load=0;jam=0;room=0;m;combs=[];constructor(e,t){super(e,t),this.m=t,t.traverse(e=>{/^guard/.test(e.name)&&this.combs.push(e)})}stop(){this.had=!1,this.m.position.set(0,0,0),this.s.sound.loop(`clipper`,0)}turn(e){this.guard=sS(this.guard+e,0,gS.length-1),this.s.sound.click(),this.s.onKnob()}update(e,t){let{sim:n,col:r}=this.s;this.time+=e;for(let e of this.combs)e.visible=this.guard>0;let i=T9(r,t.ray,!1),a=i?null:C9(n,t.ray),o=i?i.t:a?a.t:this.fallback(t.ray),s=t.ray.at(this.smoothDepth(o,e,40),oS());this.n.lerp(i?i.normal:t.ray.direction.clone().negate(),1-Math.exp(-e*16)).normalize();let c=this.had?s.clone().sub(this.last):oS();t.down&&c.length()>.012?this.f.lerp(c.clone().normalize(),.25):t.down||this.f.lerp(this.camUp(),1-Math.exp(-e*4));let l=this.f.clone().addScaledVector(this.n,-this.f.dot(this.n));l.lengthSq()<1e-4&&l.copy(this.camUp()).addScaledVector(this.n,-this.camUp().dot(this.n)),l.normalize();let u=oS().crossVectors(l,this.n).normalize();this.basis(l,this.n.clone(),u,s.clone().addScaledVector(this.n,.02+gS[this.guard].len*.25)),this.keepOut(s,l.clone().negate(),this.n,1.8);let d=0,f=new q(-1,0,0).applyQuaternion(this.object.quaternion),p=this.object.position.clone().addScaledVector(this.n,.08);if(this.solid(0,p.clone().addScaledVector(f,.22),p.clone().addScaledVector(f,1.5),.15,.25,.7),t.down){this.m.position.set(Math.sin(this.time*340)*.005,0,Math.sin(this.time*410)*.005);let t=this.had?this.last:s,r=t.distanceTo(s),i=Math.max(1,Math.min(24,Math.ceil(r/.1)));this.room=Math.ceil(e*900*this.wide);let a=this.room;for(let e=1;e<=i;e++)d+=this.shear(t.clone().lerp(s,e/i),l,this.n,u,Math.max(.012,r/i));let o=+(this.room<=0);this.jam=sS(this.jam+(o?e*2.2:-e*1.5),0,1),o?this.tug(c,.25):d&&this.tug(c,d/a*.04),this.jam>.55&&(this.jam=0,this.s.hurt(2.5,`推太快，夹到头发了`)),n.wakeNear(s.x,s.y,s.z,.7),d&&this.s.snipped(d,.4)}else this.m.position.set(0,0,0);return this.load+=(Math.min(1,d/6)-this.load)*(1-Math.exp(-e*(d?30:7))),this.s.sound.loop(`clipper`,t.down?.13:.045,this.load),this.last.copy(s),this.had=!0,s}shear(e,t,n,r,i){let{sim:a}=this.s,{pos:o,count:s,kind:c,restLen:l}=a,u=gS[this.guard].len,d=.29*this.wide,f=0;for(let p=0;p<a.maxStrands;p++){if(c[p]!==1)continue;let m=p*14,h=s[p],g=a.lengthOf(p);if(g<=u+.012)continue;let _=0,v=!1;for(let a=0;a<h-1&&!v;a++){let s=(m+a)*3,c=l[m+a],h=Math.max(2,Math.ceil(c/.05));for(let a=0;a<h;a++){let l=a/h,m=o[s]+(o[s+3]-o[s])*l-e.x,y=o[s+1]+(o[s+4]-o[s+1])*l-e.y,b=o[s+2]+(o[s+5]-o[s+2])*l-e.z,x=m*t.x+y*t.y+b*t.z;if(x>.07||x<-.24)continue;let S=m*r.x+y*r.y+b*r.z;if(S>d||S<-d)continue;let C=m*n.x+y*n.y+b*n.z;if(C<-.16||C>.3+u*.6)continue;v=!0;let w=((o[s+3]-o[s])*t.x+(o[s+4]-o[s+1])*t.y+(o[s+5]-o[s+2])*t.z)/(c+1e-6)>.35?.45:.03;if(Math.random()>1-Math.exp(-i/w)||this.room<=0)break;let T=Math.max(u,_+l*c);if(T>u+.01&&g-T<.32)break;this.cutAt(p,T),f++,this.room-=g>.8?1.6:1;break}_+=c}}return f}},vS=class extends aS{last=oS();n=new q(0,0,1);wild=0;update(e,t){let{sim:n,col:r}=this.s,i=T9(r,t.ray,!0),a=t.ray.at(this.smoothDepth(i?i.t:this.fallback(t.ray),e,i?40:14),oS());this.n.lerp(i?i.normal:t.ray.direction.clone().negate(),1-Math.exp(-e*18)).normalize();let o=a.clone().sub(this.last),s=o.length()/Math.max(e,.001),c=this.camRight().multiplyScalar(-1);c.addScaledVector(this.n,-c.dot(this.n)).normalize();let l=this.n.clone().multiplyScalar(.55).addScaledVector(this.camUp(),.3).normalize(),u=oS().crossVectors(c,l).normalize(),d=oS().crossVectors(u,c);if(this.basis(c,d,u,a.clone().addScaledVector(this.n,t.down?.01:.12)),t.down&&i){let t=0,r=Math.max(1,Math.min(12,Math.ceil(o.length()/.12))),i=this.last.clone();for(let e=1;e<=r;e++){let o=i.clone().lerp(a,e/r);for(let e=0;e<n.maxStrands;e++){if(n.kind[e]!==1)continue;let r=e*14*3,i=n.pos[r]-o.x,a=n.pos[r+1]-o.y,s=n.pos[r+2]-o.z;if(i*i+a*a+s*s>.034)continue;let c=n.lengthOf(e);c>.02&&c<.75&&(this.cutAt(e,.012),t++)}}s>.6&&this.s.sound.razor(Math.min(1,s/8)),t&&this.s.snipped(t,.2),s>26&&o.length()<2?(this.wild+=e,this.wild>.09&&(this.wild=-1,this.s.nick(a))):this.wild=Math.min(0,this.wild+e*.5)}return this.last.copy(a),a}},yS=110,bS=class extends aS{n=new q(0,0,1);dir=new q(0,-1,0);last=oS();drag=!1;lift=.35;snag=0;warned=0;sore=0;told=0;stop(){this.s.sim.comb.active=!1,this.drag=!1}update(e,t){let{sim:n,col:r,actor:i}=this.s,a=T9(r,t.ray,!1),o=C9(n,t.ray),s,c;a&&(!o||a.t-o.t<.75)?(s=a.t,c=a.normal):(s=o?o.t+.1:this.fallback(t.ray),c=t.ray.direction.clone().negate());let l=t.ray.at(this.smoothDepth(s,e,18),oS());this.n.lerp(c,1-Math.exp(-e*12)).normalize(),this.lift+=((t.down?.03:.32)-this.lift)*(1-Math.exp(-e*18));let u=l.clone().sub(this.last),d=u.clone().addScaledVector(this.n,-u.dot(this.n));this.drag&&d.length()>.008?this.dir.lerp(d.normalize(),1-Math.exp(-e*14)):t.down||this.dir.lerp(this.camUp().negate(),1-Math.exp(-e*3));let f=this.dir.clone().addScaledVector(this.n,-this.dir.dot(this.n));f.lengthSq()<1e-4&&f.copy(this.camRight()),f.normalize();let p=oS().crossVectors(f,this.n).normalize(),m=this.n.clone().addScaledVector(f,.28).normalize(),h=oS().crossVectors(p,m).normalize();this.basis(p,m,h,l.clone().addScaledVector(this.n,this.lift));let g=n.comb;if(t.down?this.solid(0,l.clone().addScaledVector(p,-.62).addScaledVector(this.n,this.lift+.34),l.clone().addScaledVector(p,.62).addScaledVector(this.n,this.lift+.34),.05,.3,.6):n.bodies[0].off(),t.down){if(this.drag){u.clampLength(0,.7),g.active=!0,l.toArray(g.c),g.move[0]+=u.x,g.move[1]+=u.y,g.move[2]+=u.z,p.toArray(g.axis),this.n.toArray(g.up),n.wakeNear(l.x,l.y,l.z,1.1);let t=u.length()/Math.max(e,.001);o&&t>1&&this.s.sound.comb(Math.min(2.4,t/9+this.snag*1.5)),this.snag+=(Math.min(1.6,g.load/Math.max(.03,u.length())/yS)-this.snag)*(1-Math.exp(-e*14)),this.tug(u,.03+.3*this.snag),this.told-=e,this.snag>.3&&t>2.5&&this.told<0&&(this.told=9,this.s.say(`打结了，先从发尾一点点梳开`)),this.snag>.55&&t>7?(this.sore+=e*t*.12,this.sore>.3&&(this.sore=-.5,t>14&&this.warned++>0?this.s.pluck(5,l):this.s.hurt(2.5,`打结了还硬扯`))):this.sore=Math.max(0,this.sore-e*.5)}this.drag=!0}else g.active=!1,this.drag=!1;return this.last.copy(l),l}},xS=class extends aS{dir=new q(0,0,-1);aim(e,t,n,r,i){let{at:a}=this.front(t,e,14),o=a.clone().addScaledVector(t.ray.direction,-n).addScaledVector(this.camRight(),r).addScaledVector(this.camUp(),i);this.dir.copy(a).sub(o).normalize();let s=oS().crossVectors(this.dir,this.camUp()).normalize(),c=oS().crossVectors(s,this.dir).normalize();return this.basis(this.dir,c,s,o),{at:a,from:o}}jet(e,t,n,r,i,a,o,s,c){for(let l=0;l<t;l++){let t=this.dir.clone().add(new q(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(n)).multiplyScalar(r*(.7+Math.random()*.6));this.s.fx.emit(e.x,e.y,e.z,t.x,t.y,t.z,i*(.5+Math.random()),a*(.6+Math.random()*.6),o,s,c)}}},SS=class extends xS{t=0;update(e,t){let{at:n,from:r}=this.aim(e,t,1.7,.7,-.3),{sim:i}=this.s;return this.t-=e,t.down&&this.t<=0&&(this.t=.17,this.s.sound.spray(),this.jet(r,26,.42,22,.05,.3,[.85,.93,1],.42,8),this.nodes(n,.95,(e,t,n)=>{let r=e*14+t;i.wet[r]=Math.min(1,i.wet[r]+.42*Math.min(1,n*1.8))}),i.wakeNear(n.x,n.y,n.z,.9),this.s.wetFace(n,.5)),n}},CS=class extends xS{t=0;update(e,t){let{at:n,from:r}=this.aim(e,t,1.6,.6,-.2),{sim:i}=this.s;if(this.t-=e,t.down&&this.t<=0){if(this.t=.09,!this.s.use(`gel`,.012))return n;this.s.sound.can(),this.jet(r,12,.35,16,.045,.28,[1,1,1],.22,2);let e=new Set;this.nodes(n,.7,(t,n,r)=>{let a=t*14+n;i.gel[a]=Math.min(1,i.gel[a]+.2*r),e.add(t)});for(let t of e)i.rigid[t]||i.rememberRow(t,.4);this.s.wetFace(n,.3)}return n}},wS=34,TS=class extends xS{power=1;lines;seeds=Float32Array.from({length:136},()=>Math.random());time=0;on=0;spot=oS();heat=0;constructor(e,t){super(e,t);let n=new _o;n.setAttribute(`position`,new Ea(new Float32Array(204),3)),n.setAttribute(`color`,new Ea(new Float32Array(272),4)),this.lines=new hl(n,new rl({vertexColors:!0,transparent:!0,depthWrite:!1})),this.lines.frustumCulled=!1,this.object.add(this.lines)}stop(){this.s.sim.wind.active=!1,this.on=0,this.lines.visible=!1,this.s.sound.loop(`dryer`,0)}update(e,t){this.time+=e;let{at:n,from:r}=this.aim(e,t,1.35,.85,-.42),{sim:i}=this.s;if(this.on+=(+!!t.down-this.on)*(1-Math.exp(-e*9)),i.wind.active=t.down,i.tuning.wind=95*this.power,r.toArray(i.wind.p),this.dir.toArray(i.wind.d),this.s.sound.loop(`dryer`,this.on*.3,this.on),t.down){this.s.cape.wake(),this.s.wetFace(n,.6,!0),n.distanceTo(this.spot)>.35&&(this.spot.copy(n),this.heat*=.5);let t=0,r=0;this.nodes(n,.45,(e,n)=>{t+=i.wet[e*14+n],r++}),this.heat+=e*this.power*(r?1-t/r*.85:1),this.heat>5.5&&(this.heat=0,this.s.hurt(2,`别老对着一处吹，烫`))}else this.heat=Math.max(0,this.heat-e*2);if(this.lines.visible=this.on>.02,!this.lines.visible)return n;let a=this.lines.geometry.getAttribute(`position`),o=this.lines.geometry.getAttribute(`color`);for(let e=0;e<wS;e++){let[t,n,r,i]=this.seeds.subarray(e*4,e*4+4),s=(t+this.time*(1.6+i))%1*2.5,c=(.05+s*.24)*Math.sqrt(n),l=r*6.283+Math.sin(this.time*7+i*20)*.3,u=.18+.16*i,d=1+u*.3;a.setXYZ(e*2,s,c*Math.cos(l),c*Math.sin(l)),a.setXYZ(e*2+1,s+u,c*d*Math.cos(l),c*d*Math.sin(l)),o.setXYZW(e*2,1,1,1,0),o.setXYZW(e*2+1,1,1,1,this.on*.3*Math.sin(Math.PI*s/2.5))}return a.needsUpdate=o.needsUpdate=!0,n}},ES=class extends xS{t=0;stop(){this.s.sound.loop(`shower`,0)}update(e,t){let{at:n,from:r}=this.aim(e,t,1.5,.5,.35),{sim:i}=this.s;if(this.s.sound.loop(`shower`,t.down?.34:0,1),!t.down||(this.jet(r,7,.2,26,.05,.42,[.8,.9,1],.5,60),this.t-=e,this.t>0))return n;let a=this.t=.05;if(this.nodes(n,.85,(e,t,n)=>{let r=e*14+t;i.wet[r]=Math.min(1,i.wet[r]+a*7*n),i.coat[r]=Math.max(0,i.coat[r]-a*3.2*(.35+n))}),this.s.seat===`wash`)for(let e=0;e<f8;e++){if(!i.count[e])continue;let t=e*14,r=1.8-Math.hypot(i.pos[t*3]-n.x,i.pos[t*3+1]-n.y,i.pos[t*3+2]-n.z);if(!(r<=0)){for(let n=0;n<i.count[e];n++)i.wet[t+n]=Math.min(1,i.wet[t+n]+a*1.5*r),i.coat[t+n]=Math.max(0,i.coat[t+n]-a*1.2*r);i.tintDirty[e]=1,i.refresh(e)}}return i.wakeNear(n.x,n.y,n.z,.7),this.s.wetFace(n,1),Math.random()<.5&&this.s.fx.emit(n.x,n.y,n.z,(Math.random()-.5)*8,3,(Math.random()-.5)*8,.06,.4,[.85,.93,1],.4),n}},eC=class extends xS{t=0;update(e,t){let{at:n,from:r}=this.aim(e,t,.8,.5,.3),{sim:i}=this.s;if(this.t-=e,t.down&&this.t<=0&&this.s.startCoat(`foam`)){if(this.t=.12,!this.s.use(`shampoo`,.03))return n;this.s.sound.squish(),this.jet(r,2,.05,9,.09,.14,[.98,.93,.78],.95,30),this.nodes(n,.5,(e,t,n)=>{let r=e*14+t;i.coat[r]=Math.min(.42,i.coat[r]+.24*n),i.coatRgb.set([.92,.92,.88],r*3)})}return n}},tC=class extends aS{color=`brown`;paint=null;last=oS();constructor(e,t){super(e,t),t.traverse(e=>{let t=e;t.isMesh&&/paint/.test(e.name)&&(this.paint=new Ef({roughness:.25,clearcoat:1}),t.material=this.paint)})}update(e,t){let{sim:n}=this.s,{at:r}=this.front(t,e,20),i=u8(this.color);this.paint?.color.set(i.tip);let a=this.camUp().multiplyScalar(-.2).addScaledVector(t.ray.direction,.9).addScaledVector(this.camRight(),-.5).normalize(),o=oS().crossVectors(a,this.camUp()).normalize();if(this.basis(oS().crossVectors(o,a).negate().normalize(),a.clone().negate(),o,r.clone().addScaledVector(t.ray.direction,-.02)),t.down&&this.s.startCoat(`dye`)){let t=r.distanceTo(this.last)/Math.max(e,.001);if(this.s.use(`dye`,e*.02*Math.min(2,.3+t/4))){let a=b8(i.root),o=b8(i.tip),s=this.nodes(r,.42,(t,r,i)=>{let s=t*14+r,c=Math.min(1,n.param[s]*1.1);n.coat[s]=Math.min(1,n.coat[s]+e*9*(.3+i)),n.coatRgb.set([a.r+(o.r-a.r)*c,a.g+(o.g-a.g)*c,a.b+(o.b-a.b)*c],s*3)});s&&t>1&&this.s.sound.brush(Math.min(1.5,t/8)),s&&this.s.dyed()}}return this.last.copy(r),r}},nC=class extends aS{last=oS();had=!1;stop(){this.had=!1}update(e,t){let{sim:n,cape:r}=this.s,{at:i}=this.front(t,e,18),a=r.raycast(t.ray.origin.toArray(),t.ray.direction.toArray()),o=a<i.distanceTo(t.ray.origin)?t.ray.at(a,oS()):i,s=t.ray.direction.clone().multiplyScalar(.7).addScaledVector(this.camUp(),.4).normalize(),c=oS().crossVectors(s,this.camUp()).normalize();this.basis(oS().crossVectors(c,s).negate().normalize(),s.clone().negate(),c,o);let l=this.had?o.clone().sub(this.last).divideScalar(Math.max(e,.001)):oS();if(t.down?this.solid(0,o.clone().addScaledVector(c,-.22),o.clone().addScaledVector(c,.22),.14,.4,.2):n.bodies[0].off(),t.down&&l.length()>1.5){l.clampLength(0,26);let r=n.sweep(o.x,o.y,o.z,.75,l.x*.35-t.ray.direction.x*3,l.y*.3+2,l.z*.35-t.ray.direction.z*3);this.s.sound.brush(Math.min(1.5,l.length()/12)),r&&this.s.swept(r),this.s.actor&&o.distanceTo(this.s.focus)<1.7&&this.s.tickle(e*.6)}return this.last.copy(o),this.had=!0,o}},rC=class extends aS{update(e,t){let{at:n}=this.front(t,e,22),r=this.camRight(),i=this.camUp(),a=oS().crossVectors(r,i);return this.basis(r,i,a,n.clone().addScaledVector(t.ray.direction,-.15)),t.pressed&&this.s.perm.click(t.ray,T9(this.s.col,t.ray,!0)?.point??null),n}},iC=class extends xS{t=0;update(e,t){let{at:n,from:r}=this.aim(e,t,.9,.5,.35);return this.t-=e,t.down&&this.t<=0&&(this.t=.1,this.s.perm.soak(n)&&this.s.use(`perm`,.02)&&this.s.sound.squish(),this.jet(r,2,.08,8,.05,.2,[.9,.85,1],.7,30)),n}},aC=1,oC=24,sC=new X(0xa9aca0),cC=new q,lC=new q,uC=new ir,dC=class{stage;cam=new wm(oC,1,.5,200);sim=null;hair=null;actor=null;grader=null;live=null;mid=0;dist=9;t=0;frame=null;constructor(e){this.stage=e,this.cam.layers.set(aC)}begin(e,t,n){this.end();let r=t.order;this.sim||(this.sim=new Sb(m8,0,g8(e.p.data),{...ab}),this.hair=new sx(this.sim,ox.mid,!0),this.hair.uniforms.uBand.value=1,this.stage.scene.add(this.hair.group),this.hair.group.traverse(e=>e.layers.set(aC)));let i=this.sim,a=r.dye?u8(r.dye):null,o=a&&b8(a.root),s=a&&b8(a.tip);i.restore(n.snapshot());for(let e=0;e<m8;e++)i.count[e]&&(t.wants(e)&&i.trimLocal(e,Math.max(.012,t.goal[e])),e<1100&&(o&&s&&x8(i,e,o,s,0),r.perm&&(i.curl[e]=r.perm,i.moved[e]=1)),i.wet.fill(0,e*14,(e+1)*14),i.tintDirty[e]=1);let c=-1.5,l=i.localPos;for(let e=0;e<f8;e+=3)i.count[e]&&(c=Math.min(c,l[(e*14+i.count[e]-1)*3+1]));c=Math.max(c,-3.6),this.mid=(1.35+c)/2,this.dist=(1.35-c)*.56/Math.tan(oC*Math.PI/360)+.8,this.actor=e,this.grader=t,this.live=n,this.t=0,e.p.root.traverse(e=>e.layers.enable(aC)),this.stage.scene.traverse(e=>{e.isLight&&e.layers.enable(aC)}),this.hair.group.visible=!0,this.hair.invalidate(),this.mark()}end(){this.actor&&(this.actor.p.root.traverse(e=>e.layers.disable(aC)),this.actor=this.grader=this.live=null,this.hair.group.visible=!1)}mark(){let e=this.grader,t=this.live,n=this.sim,r=this.hair.glow;for(let i=0;i<m8;i++){if(!n.count[i])continue;let a=n.lengthOf(i);r[i]=e.mark(t,i)>=0?a-pn.clamp(a*.32,.05,.5):-1}}draw(){let{actor:e,frame:t,stage:n,cam:r}=this;if(!e||!t||!this.hair)return;let i=t.getBoundingClientRect();if(i.width<8||!t.offsetParent)return;this.t++%15==14&&this.mark(),e.p.headWorld(cC),lC.copy(n.camera.position).sub(cC).normalize(),cC.y+=this.mid,r.position.copy(cC).addScaledVector(lC,this.dist),r.aspect=i.width/i.height,r.updateProjectionMatrix(),r.lookAt(cC),r.updateMatrixWorld();let a=n.renderer,o=n.scene,s=o.background,c=innerHeight-i.bottom,l=a.autoClear,u=a.shadowMap.autoUpdate;this.hair.sync(r.position,2*Math.tan(oC*Math.PI/360)/(i.height*a.getPixelRatio()),e.p.headFrame),a.getViewport(uC),o.background=sC,a.shadowMap.autoUpdate=!1,a.setViewport(i.left,c,i.width,i.height),a.setScissor(i.left,c,i.width,i.height),a.setScissorTest(!0),a.render(o,r),a.setScissorTest(!1),a.setViewport(uC),o.background=s,a.shadowMap.autoUpdate=u,a.autoClear=l}},fC=class{rods=[];group=new di;model=null;power=.8;s;constructor(e){this.s=e,this.group.matrixAutoUpdate=!1}going=null;get busy(){return this.rods.length>0}get ready(){return this.rods.length?Math.min(...this.rods.map(e=>e.wet>.5?e.t/18:0)):0}click(e,t){if(this.going)return;let n=new Y().copy(this.group.matrix).invert(),r=e.origin.clone().applyMatrix4(n),i=e.direction.clone().transformDirection(n),a=null,o=.16;for(let e of this.rods){let t=e.obj.position.clone().sub(r),n=t.dot(i),s=t.addScaledVector(i,-n).length();n>0&&s<o&&e.obj.position.clone().normalize().dot(i)<.3&&(o=s,a=e)}a?this.unroll(a):t&&this.roll(t.clone().applyMatrix4(n))}roll(e){let{sim:t}=this.s,n=[],r=t.rootLocal,i=new q,a=new q,o=new X(0,0,0),s=[];for(let n=0;n<d8;n++){if(t.kind[n]!==1||t.lengthOf(n)<.35)continue;let i=n*3,a=Math.hypot(r[i]-e.x,r[i+1]-e.y,r[i+2]-e.z);a<.34&&s.push([a,n])}s.sort((e,t)=>e[0]-t[0]);for(let[,e]of s.slice(0,44)){let s=e*3;n.push(e),i.x+=r[s],i.y+=r[s+1],i.z+=r[s+2],a.x+=t.normal[s],a.y+=t.normal[s+1],a.z+=t.normal[s+2];let c=(e*14+1)*3;o.r+=t.rgb[c],o.g+=t.rgb[c+1],o.b+=t.rgb[c+2]}if(n.length<5){this.s.say(`这儿没头发可卷了`);return}i.divideScalar(n.length),a.normalize(),o.multiplyScalar(1/n.length);let c=n.reduce((e,n)=>e+t.lengthOf(n),0)/n.length,l=.07+Math.min(.09,c*.022),u=new di;this.model&&u.add(this.model.clone());let d=new ws(new ru(l,l,.52,20,1).rotateZ(Math.PI/2),new Ef({color:o.multiplyScalar(1.1),roughness:.42,sheen:.4}));d.castShadow=!0,u.add(d);let f=new q(0,-.5,-1);f.addScaledVector(a,-f.dot(a)),f.lengthSq()<.05&&f.set(0,-1,0).addScaledVector(a,a.y),f.normalize();let p=new q().crossVectors(a,f).normalize();u.quaternion.setFromRotationMatrix(new Y().makeBasis(p,a,new q().crossVectors(p,a))),u.position.copy(i).addScaledVector(a,l+.03);let m={obj:u,rows:n,wet:0,t:0,wrap:d};this.group.add(u),this.rods.push(m),this.s.sound.click(),this.going={rod:m,root:i,n:a,back:f,x:p,thick:l,len:Math.max(...n.map(e=>t.lengthOf(e))),t:0},t.roller={rows:n,c:new Float64Array(3),axis:new Float64Array(3),out:new Float64Array(3),side:new Float64Array(3),rad:.08,left:0};for(let e of n)t.asleep[e]=0;this.wind(0)}soak(e){let t=e.clone().applyMatrix4(new Y().copy(this.group.matrix).invert()),n=!1;for(let e of this.rods)e.obj.position.distanceTo(t)<.5&&e.wet<1&&(e.wet=Math.min(1,e.wet+.14),e.wrap.material.roughness=.42-.25*e.wet,e.wrap.material.clearcoat=e.wet,n=!0);return n}wind(e){let t=this.going,{sim:n}=this.s,r=n.roller;if(!t||!r)return;let i=.5+.35*t.len;t.t=Math.min(1,t.t+e/i);let a=Math.max(0,(t.t-.18)/.82),o=a*a*(3-2*a),s=t.len*(1-o)+t.thick*o,c=Math.min(1,t.t/.18),l=t.n.clone().addScaledVector(t.back,.9*(1-c)).normalize(),u=t.root.clone().addScaledVector(l,s);t.rod.obj.position.copy(t.t>=1?t.root.clone().addScaledVector(t.n,t.thick+.03):u),t.rod.wrap.scale.set(1,Math.max(.35,o),Math.max(.35,o)),t.rod.wrap.visible=o>.05;let d=new J().setFromMatrix4(this.group.matrix);u.clone().addScaledVector(t.back,-.06-.02*o).applyMatrix4(this.group.matrix).toArray(r.c),t.x.clone().applyMatrix3(d).toArray(r.axis),t.n.clone().applyMatrix3(d).toArray(r.out),t.back.clone().applyMatrix3(d).toArray(r.side),r.rad=.05+(t.thick-.05)*o,r.left=s;for(let e of r.rows)n.quiet0(e);e>0&&Math.random()<e*9&&(this.s.sound.comb(.6),this.s.actor?.nudge(-t.n.y*.02-t.n.z*.015,t.n.x*.03,0)),t.t>=1&&this.settle()}settle(){let e=this.going,{sim:t}=this.s;if(e){for(let n of e.rod.rows)t.kind[n]===1&&t.parkStrand(n);e.rod.wrap.scale.set(1,1,1),e.rod.wrap.visible=!0,e.rod.obj.position.copy(e.root).addScaledVector(e.n,e.thick+.03),t.roller=null,this.going=null,this.s.sound.click(),this.s.hair.sync(this.s.camera.position,0)}}unroll(e){this.going?.rod===e&&this.settle();let{sim:t}=this.s,n=e.wet>.5?e.t/18:0,r=Math.min(1,n)*this.power,i=Math.max(0,e.t-55);for(let n of e.rows){t.unparkStrand(n),t.curl[n]=Math.max(t.curl[n],r+Math.min(.2,i*.01)),t.tintDirty[n]=1;for(let r=0;r<t.count[n];r++)t.wet[n*14+r]=Math.max(t.wet[n*14+r],e.wet*.7);t.refresh(n),t.moved[n]=1}for(let n of this.s.part(e.rows))t.rememberRow(n,.4,1.15);e.obj.removeFromParent(),this.rods.splice(this.rods.indexOf(e),1),this.s.sound.click(),n>0&&n<.8&&this.s.say(`时间还不够，卷不太住`)}unrollAll(){for(;this.rods.length;)this.unroll(this.rods[0])}clear(){this.going=null,this.s.sim.roller=null;for(let e of this.rods)e.obj.removeFromParent();this.rods.length=0}update(e,t){this.group.matrix.copy(t),this.group.matrixWorldNeedsUpdate=!0;for(let t of this.rods)t.wet>.5&&(t.t+=e)}},pC={hand:`手`,scissors:`剪刀`,thinning:`打薄剪`,clipper:`推子`,razor:`剃刀`,comb:`梳子`,spray:`喷壶`,dryer:`吹风机`,gel:`定型喷雾`,duster:`掸子`,dye:`染发刷`,rod:`卷发杠`,lotion:`烫发水`,shower:`花洒`,shampoo:`洗发水`},mC={hand:`hand`,scissors:`scissors`,thinning:`thinning`,clipper:`clipper`,razor:`razor`,comb:`comb`,spray:`spray`,dryer:`dryer`,gel:`hairspray`,duster:`duster`,dye:`dyebrush`,rod:`rod`,lotion:`tonic`,shower:`shower`,shampoo:`shampoo`},hC=650,gC=new Set([`scissors`,`thinning`,`clipper`,`comb`,`spray`,`gel`,`dryer`]),_C=new q,vC=new q,yC=class{stage;scene;camera;sound;sim;hair;cape=new g9(90);coat;noCoat;fx=new u9;perm;col;actor=null;who=null;grader=null;seat=`chair`;focus=new q(0,12,0);tools;toolId=`hand`;guide=!0;active=!1;hold=!1;upset=0;faults=[];coatKind=null;dyeT=0;lather=new Float32Array(m8);capeMotion=0;az=.6;el=.08;dist=10.5;azT=.6;elT=.08;distT=10.5;look=new q;shy=0;laugh=0;glowT=0;since=0;pointer={ndc:new K(0,-2),ray:new as,down:!1,pressed:!1,inside:!1};caster=new wh;onSay=()=>{};onKnob=()=>{};onUse=()=>!0;onStripped=()=>{};noStock=0;constructor(e,t){this.stage=e,this.scene=e.scene,this.camera=e.camera,this.sound=t,this.sim=new Sb(m8,hC,null,{...ab}),this.hair=new sx(this.sim,ox[e.quality]),this.goalView=new dC(e),this.coat=this.noCoat=new b6(this.scene),this.perm=new fC(this),this.scene.add(this.hair.group,this.cape.mesh,this.fx.points,this.perm.group),this.hair.group.visible=!1}async load(){let e=Object.keys(mC),t=Object.fromEntries(await Promise.all(e.map(async e=>[e,await iS(mC[e])])));this.models=t,this.perm.model=t.rod.clone(),this.tools={hand:new lS(this,t.hand),scissors:new hS(this,t.scissors),thinning:new hS(this,t.thinning,.65),clipper:new _S(this,t.clipper),razor:new vS(this,t.razor),comb:new bS(this,t.comb),spray:new SS(this,t.spray),dryer:new TS(this,t.dryer),gel:new CS(this,t.gel),duster:new nC(this,t.duster),dye:new tC(this,t.dye),rod:new rC(this,t.rod),lotion:new iC(this,t.lotion),shower:new ES(this,t.shower),shampoo:new eC(this,t.shampoo)}}models;begin(e,t,n,r=null){this.coat=r??this.noCoat,this.actor=e,this.who=t,this.col=e.col,this.sim.colliders=e.col,this.sim.pileX=e.pos.x,this.sim.pileZ=e.pos.z,this.frames(),this.sim.teleport(x9(e.p.headFrame));let i=e.sim.snapshot();this.home=s8[t.spec.look].groom?i.data.restDir:null,this.sim.restore(i),this.sim.teleport(x9(e.p.headFrame)),this.sim.wakeOnBody(),e.hair.group.visible=!1,this.hair.group.visible=!0,this.hair.invalidate(),this.grader=new a5(this.sim,e.p.data,n),this.upset=0,this.faults.length=0,this.coatKind=null,this.dyeT=0,this.lather.fill(0),this.perm.clear(),this.seat=`chair`,this.plucked=!1,this.tools.comb.warned=0,this.goalView.begin(e,this.grader,this.sim),this.knots(),e.headFollow=.12,e.p.headWorld(this.focus)}end(){let e=this.actor;if(e){this.goalView.end(),this.setTool(this.toolId,!1),this.perm.unrollAll(),this.dropCape(),e.sim.restore(this.sim.snapshot()),e.hair.invalidate(),e.hair.group.visible=!0,e.headFollow=.7,e.shut=0;for(let e=0;e<m8;e++)this.sim.kind[e]=0,this.hair.glow[e]=-1;this.sim.wakeOnBody(),e.p.u.uWet.value=0,this.coat=this.noCoat,this.actor=null,this.who=null,this.grader=null,this.plucked=!1}}capeBefore=!1;moveSeat(e,t){let n=this.actor;if(!n)return;let r=this.sim.snapshot(),i=e===`chair`&&this.capeBefore;if(this.capeBefore=this.cape.state===`on`,this.cape.state!==`off`&&this.dropCape(),t(),this.seat=e,this.frames(),this.sim.teleport(x9(n.p.headFrame)),this.sim.restore(r),this.sim.teleport(x9(n.p.headFrame)),this.sweepHair(e),this.hair.invalidate(),e===`chair`){this.sim.pileX=n.pos.x,this.sim.pileZ=n.pos.z,i&&this.wearCape();for(let e=0;e<m8*14;e++)this.sim.wet[e]*=.55;for(let e=0;e<m8;e++)this.sim.refresh(e),this.sim.tintDirty[e]=1}n.p.headWorld(this.focus),e===`wash`?(this.az=2.5,this.el=.95,this.dist=9.5):(this.az=.6,this.el=.08,this.dist=10.5),this.snapCamera()}sweepHair(e){let{sim:t}=this,n=t.headR,r=x9(this.actor.p.headFrame),i=-n[3],a=-n[4],o=-n[5],s=e===`wash`?t.lay((e,t,n,r)=>{n>-.15?(r[0]=0,r[1]=.85,r[2]=-.7):(r[0]=i,r[1]=a+.35,r[2]=o)}):this.part();for(let e=0;e<45;e++)t.update(1/60,r);if(e===`chair`)for(let e of s)t.rememberRow(e,.5,1.15)}home=null;part(e){return this.home?(this.sim.recall(this.home,e),[]):C8(this.sim,e)}goalView;wearCape(){let e=this.actor;if(e){this.cape.wear(e.p.data,e.p.chestFrame),this.sim.cover=this.cape.cover;for(let e of[1,2,3,4,5,6,7])this.col.inflate[e]=.13;this.sound.cloak(),this.sim.wakeAll()}}dropCape(){this.cape.takeOff(),this.sim.cover=null,this.col&&this.col.inflate.fill(0),this.sim.wakeOnBody(),this.sim.wakeAll()}left=null;leftAt=new q;clip(e){let t=this.sim.grab;this.unclip(!1),this.left=e,this.scene.add(e),t.grip=2.4,this.leftAt.copy(this.toHead(_C.fromArray(t.p))),this.clipTold||(this.clipTold=!0,this.onSay(`左手夹住了，剪指缝外面那截；按 1 松手`))}clipTold=!1;unclip(e=!0){this.left&&(this.left.removeFromParent(),this.left=null,e&&this.sim.releaseGrab())}setTool(e,t=this.active){if(!this.tools)return;let n=this.tools.hand;this.toolId===`hand`&&t&&gC.has(e)?n.handOver()&&this.clip(n.twin()):e!==`hand`&&t||this.unclip();for(let e in this.tools)this.tools[e].setActive(!1);this.toolId=e,t&&this.tools[e].setActive(!0),this.sound.pick(),this.onKnob()}enter(){this.active=!0,this.setTool(this.toolId),this.since=0,this.azT=this.az}leave(){this.setTool(this.toolId,!1),this.active=!1,this.pointer.down=!1}magnet(e,t){let n=this.grader;if(!n||e>=1920||!this.guide||!n.wants(e))return t;let r=n.goal[e];return t>r-.03-r*.16&&t<r+.05+r*.2?Math.max(.012,r):t}use(e,t){let n=this.onUse(e,t);return!n&&this.noStock<=0&&(this.noStock=3,this.onSay(`这个用完了，去电脑上进货`,!0)),n}say(e){this.onSay(e)}snipped(e,t=1){this.actor?.nudge((Math.random()-.5)*.05*t,(Math.random()-.5)*.08*t,(Math.random()-.5)*.05*t)}plucked=!1;onPluck=()=>{};pluck(e,t){let n=this.actor,{sim:r}=this;if(!n||this.plucked)return!1;let i=new Float64Array(3),a;if(t){let e=e=>{let n=9;for(let i=2;i<r.count[e];i++){let a=(e*14+i)*3;n=Math.min(n,Math.hypot(r.pos[a]-t.x,r.pos[a+1]-t.y,r.pos[a+2]-t.z))}return n};a=Array.from({length:f8},(e,t)=>t).filter(t=>r.kind[t]===1&&r.count[t]>4&&e(t)<.4)}let o=r.pluck(e,i,a);if(!o.length)return!1;for(let[e,t]of o)this.hair.adopt(e,t);this.plucked=!0,this.upset+=40;let s=r.grab;for(let e=s.rows.length-1;e>=0;e--)r.kind[s.rows[e]]===1&&r.letGo(e);let c=n.p.data.center,l=i[0]>=0?1:-1;return n.p.u.uSore.value.set(c.x+i[0],c.y+i[1],c.z+i[2],.3),n.clutch.fromArray(i),n.clutching=!0,n.dragging=!1,n.leanTo.set(-l*.2,.15),n.nudge(.3,-l*.5,-l*.3),n.feel(`pain`,2.4),n.say(`scream`),this.sound.rip(),this.onPluck(),!0}hurt(e,t){let n=this.actor;n&&(this.upset+=e,this.faults.includes(t)||this.faults.push(t),n.feel(`pain`,.7),n.say(`ouch`),this.onSay(t,!0),n.temper=Math.max(-1,n.temper-e*.06))}nick(e){this.hurt(6,`刮破皮了，手慢一点`);for(let t=0;t<6;t++)this.fx.emit(e.x,e.y,e.z,(Math.random()-.5)*3,1,(Math.random()-.5)*3,.04,.5,[.55,.05,.04],.9,30)}poke(e){let t=this.actor;if(!t)return;let n=this.toHead(e);Math.abs(n.x)>.7&&n.y<.15&&n.y>-.6?this.hurt(6,`剪到耳朵了`):n.z>.55&&n.y<.4&&(t.feel(`shock`,.8),t.nudge(-.25,0,0),t.shut=.6,setTimeout(()=>t.shut=0,300),this.shy<=0&&(t.say(`wow`),this.onSay(`剪刀别对着脸`),this.shy=4,this.upset+=1))}tickle(e=1){let t=this.actor;t&&(this.laugh+=e*(this.who?.trait===`ticklish`?2.5:1),this.laugh>.9&&(this.laugh=-1.2,t.feel(`tickle`,1.3),t.say(`laugh`)))}swept(e){let t=this.actor;t&&Math.random()<.02&&t.feel(`happy`,1)}stripped(e){e===`cape`?(this.sim.cover=null,this.col.inflate.fill(0),this.sim.wakeOnBody(),this.sim.wakeAll(),this.actor?.feel(`shock`,.9)):this.actor?.feel(`happy`,1.2),this.onStripped(e)}wetFace(e,t,n=!1){let r=this.actor;if(!r)return;let i=this.toHead(e);i.z<.55||i.y>.42||Math.abs(i.x)>.75||(r.shut=1,this.eyes=.35,r.feel(`ew`,.5),n||this.shy>0||(this.shy=5,this.upset+=t,r.say(`hmm`),this.onSay(t>=1?`水进眼睛了`:`喷到脸上了`)))}eyes=0;toHead(e){return e.clone().applyMatrix4(new Y().copy(this.actor.p.headFrame).invert())}startCoat(e){return this.coatKind&&this.coatKind!==e&&this.grader&&this.grader.coated(this.sim)>.02?(this.shy<=0&&(this.shy=3,this.onSay(`先把头上的冲干净`)),!1):(this.coatKind=e,!0)}dyed(){}rub(e,t,n){let{sim:r}=this;r.wakeNear(e.x,e.y,e.z,.5);let i=0,{pos:a,count:o}=r,s=t=>Math.hypot(a[t]-e.x,a[t+1]-e.y,a[t+2]-e.z);for(let e=0;e<1100&&i<6;e++)for(let t=0;t<o[e];t++)r.coat[e*14+t]>.04&&s((e*14+t)*3)<.8&&i++;let c=i>=6;if(c)for(let e=0;e<f8;e++){if(!o[e])continue;let i=e*14,a=s(i*3),c=a<1.45;c&&(this.lather[e]=Math.min(1,this.lather[e]+n*1.5*t*(1.6-a)));for(let a=0;a<o[e];a++){let e=s((i+a)*3);e<.75&&(r.coat[i+a]=Math.min(1,r.coat[i+a]+n*2.4*t*(1-e)),r.coatRgb[(i+a)*3]===0&&r.coatRgb.set([.92,.92,.88],(i+a)*3),c=!0)}if(c&&(r.tintDirty[e]=1,r.lengthOf(e)>1))for(let a=2;a<o[e];a++)r.tangle[i+a]=Math.min(.45,r.tangle[i+a]+n*.12*t)}c&&(this.sound.squish(),Math.random()<.3&&this.fx.emit(e.x,e.y,e.z,(Math.random()-.5)*3,2,(Math.random()-.5)*3,.1,.7,[.97,.97,.95],.8,8),this.actor.nudge((Math.random()-.5)*.05,(Math.random()-.5)*.08,0),Math.random()<.01&&this.actor.feel(`happy`,1.5))}orbit(e,t){this.azT-=e*.0062,this.elT=pn.clamp(this.elT+t*.005,-.35,1.25)}zoom(e){this.distT=pn.clamp(this.distT*Math.exp(e*.0011),5,15)}view(e,t=.08){let n=e-this.azT;this.azT+=Math.atan2(Math.sin(n),Math.cos(n)),this.elT=t}camera1(e,t=!1){let n=this.actor;if(!n)return;let r=t?1:1-Math.exp(-e*11);this.az+=(this.azT-this.az)*r,this.el+=(this.elT-this.el)*r,this.dist+=(this.distT-this.dist)*r,n.p.headWorld(_C),this.focus.lerp(_C,t?1:1-Math.exp(-e*3)),this.look.copy(this.focus).y-=.35*Math.min(1,this.dist/9);let i=n.yaw+this.az,a=Math.cos(this.el),o=this.dist,s=this.camera;for(let e=0;e<8&&(s.position.set(this.look.x+Math.sin(i)*a*o,this.look.y+Math.sin(this.el)*o,this.look.z+Math.cos(i)*a*o),!(s.position.x>-43.5&&s.position.y>1.5&&s.position.y<28.5&&s.position.z>-30.5));e++)o*=.9;s.lookAt(this.look),Math.abs(s.fov-30)>.01&&(s.fov=30,s.updateProjectionMatrix()),s.updateMatrixWorld()}snapCamera(){this.azT=this.az,this.elT=this.el,this.distT=this.dist,this.camera1(0,!0)}frames(){let e=this.actor;S9(this.col,1,e.p.chestFrame),e.updateLimbs(this.col)}update(e){let{sim:t,actor:n,pointer:r}=this;if(this.fx.update(e,this.stage.renderer.domElement.height),this.shy-=e,this.noStock-=e,this.laugh-=Math.sign(this.laugh)*e*.25,!n){(t.stats.looseActive>0||this.idle>0)&&(this.idle-=e,this.col&&t.update(e,{q:[0,0,0,1],t:[this.focus.x,this.focus.y,this.focus.z]})),this.hair.sync(this.camera.position,this.stage.pxScale);return}this.idle=2;let i=null;if(this.active){this.camera1(e),this.since+=e,this.caster.setFromCamera(r.ndc,this.camera),r.ray.copy(this.caster.ray);let t=this.tools[this.toolId];t.object.visible=r.inside,i=t.update(e,r),r.pressed=!1,r.inside||(i=null)}else this.hold&&this.camera1(e);this.eyes-=e,this.eyes<=0&&(n.shut=Math.max(0,n.shut-e*6)),i&&(this.toolId===`scissors`||this.toolId===`razor`||this.toolId===`thinning`)&&(vC.copy(this.toHead(i)),vC.z>.6&&vC.y>-.15&&vC.y<.5&&Math.abs(vC.x)<.6&&r.down&&(n.shut=1,this.eyes=.2)),i&&this.hair.uniforms.uSpot.value.set(i.x,i.y,i.z,1.25),n.look=i??(this.active?this.camera.position:null),this.frames(),S8(t,n.p.data,n.p.face);let a=t.wind.active?t.wind:null;if(this.cape.cloth.setHead(n.p.headFrame),this.coat.state!==`hung`&&this.coat.cloth.setHead(n.p.headFrame),this.cape.update(e,n.p.chestFrame,this.col,a,yb,t.pileX,t.pileZ),this.cape.state===`on`&&this.cape.coverChanged&&(this.capeMotion=Math.max(this.capeMotion*.9,this.cape.cloth.speed),this.capeMotion>6&&t.wakeOnBody()),this.cape.state===`loose`&&!this.cape.cloth.held.length&&(this.fall+=e)>1.5&&(this.fall=0,this.cape.takeOff()),this.coat.update(e,this.col,a),this.left){if(!t.grab.active)this.unclip(!1);else{_C.copy(this.leftAt).applyMatrix4(n.p.headFrame);let e=_C.toArray().map((e,n)=>e-t.grab.p[n]);this.left.position.x+=e[0],this.left.position.y+=e[1],this.left.position.z+=e[2],_C.toArray(t.grab.p)}}this.perm.wind(e),t.update(e,x9(n.p.headFrame)),this.perm.update(e,n.p.headFrame),this.drip(e),this.develop(e),this.guideLines(e),this.hair.sync(this.camera.position,this.stage.pxScale);let o=0;for(let e=0;e<200;e++)o+=t.wet[e*14*5+1]??0;n.p.u.uWet.value=Math.min(1,o/120)}dripT=0;drip(e){if((this.dripT+=e)<.05)return;this.dripT=0;let{sim:t}=this;for(let e=0;e<4;e++){let e=Math.floor(Math.random()*f8),n=t.count[e];if(n<3||t.kind[e]!==1||t.rigid[e]||t.wet[e*14+n-1]<.7||Math.random()>.4)continue;let r=(e*14+n-1)*3;this.fx.emit(t.pos[r],t.pos[r+1],t.pos[r+2],0,-1,0,.045,.55,[.85,.93,1],.55,80);for(let r=0;r<n;r++)t.wet[e*14+r]=Math.max(.55,t.wet[e*14+r]-.05)}}knots(){let{sim:e}=this,t=e.rootLocal,n=[];for(let e=0;e<5;e++)n.push(Math.floor(Math.random()*f8)*3);for(let r=0;r<f8;r++){let i=e.count[r],a=e.lengthOf(r);if(i<5||a<1)continue;let o=.05;n.forEach((e,n)=>{o+=(.9-n*.12)*Math.exp(-((t[e]-t[r*3])**2+(t[e+1]-t[r*3+1])**2+(t[e+2]-t[r*3+2])**2)/.09)});for(let t=2;t<i;t++)e.tangle[r*14+t]=Math.min(.95,o*Math.min(1,a/2.5)*pn.smoothstep(t/i,.3,.75))}}get smooth(){let{sim:e}=this,t=0,n=0;for(let r=0;r<f8;r++)for(let i=2;i<e.count[r];i++)n++,e.tangle[r*14+i]>.3&&t++;return n?1-t/n:1}idle=0;fall=0;develop(e){if(this.coatKind===`foam`&&this.grader&&!(this.glowT&7)){let{sim:e}=this,t=0,n=0;for(let r=0;r<f8;r++)if(e.count[r]){n++;let i=r*14+(e.count[r]>>1);e.coat[i]<.08&&(t+=Math.min(1,this.lather[r]/.6))}this.grader.washed=n?Math.min(1,t/n*1.12):0}if(this.coatKind!==`dye`||(this.dyeT+=e)<.25)return;let t=1-Math.exp(-this.dyeT/6.5);this.dyeT=0;let{sim:n}=this;for(let e=0;e<f8;e++){let r=e*14,i=!1;for(let a=0;a<n.count[e];a++){let e=n.coat[r+a];if(e<.15)continue;i=!0;let o=(r+a)*3;for(let r=0;r<3;r++)n.rgb[o+r]+=(n.coatRgb[o+r]-n.rgb[o+r])*t*Math.min(1,e*1.5)}i&&(n.tintDirty[e]=1)}}guideLines(e){this.glowT++;let t=this.grader;if(!t||this.glowT%6)return;let n=this.guide&&this.active&&(this.toolId===`scissors`||this.toolId===`thinning`||this.toolId===`clipper`||this.toolId===`razor`||this.toolId===`comb`||this.toolId===`hand`);for(let e=0;e<m8;e++)this.hair.glow[e]=n&&this.sim.count[e]?t.mark(this.sim,e):-1}get lathered(){let e=0,t=0;for(let n=0;n<f8;n++)this.sim.count[n]&&(t++,e+=Math.min(1,this.lather[n]/.6));return t?e/t:0}get itchy(){return this.sim.stats.onBody}sweepFloor(){this.sim.clearLoose(),this.hair.invalidate()}get litter(){return this.sim.stats.looseActive+this.sim.stats.looseAsleep}},Q=(e,t,n)=>new q(e,t,n),bC=e=>e[Math.floor(Math.random()*e.length)],xC=pn.clamp,SC=Q(31,0,39),CC=Q(31,0,32),wC=Q(31,0,26.5),TC=e=>Q(-33.5,0,h7[e]+(e===2?-5.4:5.4)),EC=e=>Q(27.4-e*3.4,0,7),ew=Q(37.4,0,27.6),tw=Q(-28,.5,0),nw=16.2,rw=[3884628,5982774,2764081,5069381,7158322,8025192],iw=class extends r9{role;job=null;phase=`idle`;t=0;sweeping=!1;grader=null;constructor(e,t,n){super(e,t),this.role=n}},aw=class{stage;sound=new T6;station;nav=new c9;shop;ui;save;mode=`menu`;paused=!1;open=!1;clock=14;guests=[];staff=new Map;mine=null;begun=!1;prompt=null;holdT=0;tally=this.newTally();paying=null;carrying=null;pos=Q(9,0,7);yaw=.74;pitch=-.03;keys=new Set;locked=!1;bob=0;spawnT=4;spawned=0;spawning=0;boxes=[];orders=[];hand=null;flying=null;shelf=new f7;way=null;clockT=0;last=0;slow=0;frames=0;saveT=0;fps=60;manual=!1;hairDensity=1;constructor(e){this.save=S5()??b5(),this.stage=new E6(e),this.save.quality!==`auto`&&this.stage.setQuality(this.save.quality),this.station=new yC(this.stage,this.sound);let t=this.station;t.onSay=(e,t)=>{this.mine&&this.mine.say(e,2.6),t&&this.ui.shake()},t.onKnob=()=>this.ui.knob(),t.onUse=(e,t)=>this.useStock(e,t),t.onPluck=()=>{this.mine?.say(bC([`啊——！我的头发！`,`啊！！你扯我头发！`,`嘶——疼死我了！`]),2),this.ui.shake(),this.stormT=1.7},t.onStripped=e=>{e===`coat`?this.ui.toast(`外套挂到门口的衣钩上了`):this.mine?.say(bC([`哎，围布掉了`,`围布怎么下来了`]),2.4)}}newTally(){return{cuts:0,income:0,tips:0,buy:0,lost:0,stars0:this.save?.stars??2,sats:[],angry:[]}}async load(e){e(.05,`开灯`),this.shop=await e9.load(t=>e(.05+t*.4,`摆家具`)),this.stage.scene.add(this.shop.root,this.shelf.group),this.shop.onMirror=e=>{let t=e??this.stage.camera.position;this.station.hair.uniforms.uEye.value.copy(t)},e(.5,`擦剪刀`),await this.station.load(),e(.7,`等客人`),await Promise.all([`chen`,`lin`].map(e=>i6(e))),await new Promise(e=>{let t=im,n=performance.now(),r=()=>{this.loaded||performance.now()-n>9e3?e():setTimeout(r,80)};t.onLoad=()=>this.loaded=!0,setTimeout(()=>this.loaded=!0,2500),r()}),this.applyOwned(),this.shop.setSign(!1),this.stage.captureEnv(),this.stage.renderer.compile(this.stage.scene,this.stage.camera),this.applyGear(),e(1,`好了`)}loaded=!1;has(e){return this.save.owned.includes(e)}store(){C5(this.save)}newGame(){this.save={...b5(),quality:this.save.quality,guide:!0},this.reset()}reset(){this.station.leave(),this.station.end();for(let e of this.guests)e.dispose();this.guests=[];for(let e of this.staff.values())e.a.remove();this.staff.clear(),this.mine=null,this.begun=!1,this.stormT=0,this.open=!1,this.clock=14,this.spawned=0,this.tally=this.newTally(),this.station.sweepFloor(),this.boxes.forEach(e=>e.mesh.removeFromParent()),this.boxes=[],this.hand?.removeFromParent(),this.hand=null,this.carrying=null,this.flying?.mesh.removeFromParent(),this.flying=null,this.shelf.sync(this.save.stock),this.orders=[];for(let e of this.save.boxes)this.dropBox(e);this.applyOwned(),this.applyGear(),this.shop.setSign(!1),this.bringStaff()}start(){this.sound.start(),this.reset(),this.setMode(`walk`),this.home(),this.sound.loop(`street`,.05)}applyOwned(){this.shop.setOwned(new Set(this.save.owned)),this.nav.rebuild(e=>this.shop.has(e));let e=w5(this.save),t=i8.map(t=>[t.name,`¥`+e[t.id]]);this.has(`wash1`)&&t.push([`洗头`,`¥`+e.wash]),t.push([`修面`,`¥`+e.beard]),this.has(`color`)&&t.push([`染发`,`¥`+e.dye]),this.has(`perm`)&&t.push([`烫卷`,`¥`+e.perm]),this.shop.setBoard(t.slice(0,12))}applyGear(){let e=this.station.tools;e.scissors.setLength(this.has(`scissors2`)?1.3:1),e.thinning.setLength(this.has(`scissors2`)?1.3:1),e.clipper.wide=this.has(`clipper2`)?1.4:1,e.dryer.power=this.has(`dryer2`)?1.5:1,this.station.guide=this.save.guide}setGuide(e){this.save.guide=this.station.guide=e,this.store()}setQuality(e){this.save.quality=e,this.stage.setQuality(e===`auto`?`high`:e),this.hairDensity=e===`low`?.4:e===`mid`?.65:1,this.store()}toolList(){if(this.station.seat===`wash`)return[`hand`,`shower`,`shampoo`,`comb`];let e=[`hand`,`comb`,`spray`,`scissors`,`thinning`,`clipper`,`razor`,`dryer`,`gel`,`duster`];return this.has(`color`)&&e.push(`dye`),this.has(`perm`)&&e.push(`rod`,`lotion`),e}spend(e){return this.save.money<e?(this.sound.beep(!1),this.ui.toast(`钱不够`,!0),!1):(this.save.money-=e,this.tally.buy+=e,this.sound.coin(),!0)}buy(e){let t=h5.find(t=>t.id===e);this.has(e)||t.need&&!this.has(t.need)||this.save.stars<t.star||!this.spend(t.price)||(this.save.owned.push(e),this.applyOwned(),this.applyGear(),this.stage.captureEnv(),this.ui.toast(`${t.name}到了`),this.sound.thud(),this.store(),e===`wash1`&&this.orderStock(`shampoo`,!0),e===`color`&&this.orderStock(`dye`,!0),e===`perm`&&this.orderStock(`perm`,!0))}orderStock(e,t=!1){(t||this.spend(g5[e].price))&&(this.orders.push({id:e,t:6+this.orders.length*1.5}),this.save.boxes.push(e),t||this.ui.toast(`${g5[e].name}下单了，一会儿送到门口`),this.store())}hire(e){let t=_5[e];if(this.save.staff[e]||this.save.stars<t.star||t.need&&!this.has(t.need)||!this.spend(t.fee))return;let n=new Set(Object.values(this.save.staff).map(e=>e.face)),r=bC(s5.filter(e=>!n.has(e.id)));this.save.staff[e]={face:r.id,name:bC(r.names),level:1},this.store(),this.bringStaff(),this.ui.toast(`${this.save.staff[e].name}来上班了`)}fire(e){let t=this.staff.get(e);if(t?.job)return void this.ui.toast(`手上还有客人，等会儿再说`,!0);t?.a.remove(),this.staff.delete(e),delete this.save.staff[e],this.store()}train(e){let t=this.save.staff[e];t.level>=5||!this.spend(180*t.level)||(t.level++,this.store())}async bringStaff(){for(let e of v5){let t=this.save.staff[e];if(!t||this.staff.has(e))continue;let n=s5.find(e=>e.id===t.face),r=n.sex===`m`,i=await wx.create(n.id,{shirt:1849906,pants:1513756},{look:r?n.id===`marcus`?`curly`:`short`:n.looks.includes(`curly`)?`curly`:n.looks[0],color:n.colors[0],seed:40+n.id.length*7,messy:.05,beard:.02,brow:.065,len:r?{all:.3,top:.55,fringe:.5,nape:.14}:n.looks.includes(`curly`)?{all:.8,nape:.4}:{all:1,down:-1.9}},this.sound,ox.low);if(await i.grown,this.staff.has(e)||!this.save.staff[e]){i.remove();continue}i.addTo(this.stage.scene);let a=new iw(i,this.nav,e),o=this.post(e);i.place(o.x,0,o.z,o.y),i.setPose(o6.stand,!0),this.staff.set(e,a)}}post(e){return e===`cashier`?Q(39,-Math.PI/2,7):e===`helper`?Q(20.8,-.6,-16):e===`barber1`?Q(-18.5,.9,h7[1]+4):Q(-18,2,h7[2]-5.5)}useStock(e,t){let n=this.save.stock;return n[e]<=0?!1:(n[e]=Math.max(0,n[e]-t),this.shelf.sync(n),!0)}dropBox(e){for(let t=0;;t++){let n=ew.x-t%3*3.5,r=n7.y*(Math.floor(t/3)+.5);if(!this.boxes.some(e=>Math.abs(e.mesh.position.x-n)<2.4&&Math.abs(e.mesh.position.z-ew.z)<2&&Math.abs(e.mesh.position.y-r)<1)){this.lay(e,Q(n,r,ew.z),Math.PI+(Math.random()-.5)*.2);return}}}lay(e,t,n,r=d7(e)){r.position.copy(t),r.rotation.set(0,n,0),this.stage.scene.add(r),this.boxes.push({id:e,mesh:r})}canServe(){return{stars:this.save.stars,wash:this.has(`wash1`),dye:this.has(`color`),perm:this.has(`perm`),beard:!0,prices:w5(this.save)}}freeSeat(){return S7.findIndex((e,t)=>this.shop.has(e.item)&&!this.guests.some(e=>e.seat===t))}priceLevel(){let e=Object.values(this.save.price);return e.reduce((e,t)=>e+t,0)/e.length}repriced(){this.applyOwned(),this.store()}gap(){let e=+!!this.staff.has(`barber1`)+ +!!this.staff.has(`barber2`);return xC(112-this.save.stars*13-e*17-(this.has(`bench2`)?7:0),24,110)*this.priceLevel()**1.8*(.75+Math.random()*.5)}async spawn(e){let t=this.freeSeat();if(t<0)return null;this.spawning++;let n=new Set([...this.guests.map(e=>e.who.face.id),...[...this.staff.values()].map(e=>e.a.p.data.id)]);if(e?.id)for(let t of s5)t.id!==e.id&&n.add(t.id);let r=p5(this.canServe(),n);e?Object.assign(r,e):this.save.served+this.guests.length===0&&this.save.day===1&&Object.assign(r,ow(r));let i=await wx.create(r.face.id,r.outfit,r.spec,this.sound,ox.mid);if(await i.grown,this.spawning--,this.mode===`menu`)return i.remove(),null;i.addTo(this.stage.scene),i.place(SC.x+6,0,SC.z,-Math.PI/2),i.setPose(o6.stand,!0),i.onStep=()=>{i.pos.distanceTo(this.pos)<26&&this.sound.step()};let a=190*o5[r.trait].patience*(this.has(`coffee`)?1.3:1)*(this.has(`plants`)?1.1:1),o=new i9(i,this.nav,r,a);if(o.seat=t,this.guests.push(o),e?.coat??Math.random()<.45){o.coat=new b6(this.stage.scene),o.coatColor=bC(rw);let e=this.guests.map(e=>e.coat?.hook?.x),t=[18.8,20.8,22.8].find(t=>!e.includes(t));o.coat.hook=t?Q(t,17.2,29.5):null,await o.coat.wear(i.p,o.coatColor)}this.shop.doorTarget=1,this.sound.bell();let s=Q(S7[t].x,0,21.2);return o.walk(s,()=>{this.sit(o),i.say(`hello`),o.asked||(o.asked=!0,o.say(m5(r.order,r.spec),5))},[SC,CC,wC]),o}bench(e){let t=S7[e.seat],n=e5(this.shop.nodes[t.item],t.x,26.2);return{stand:Q(t.x,0,23.5),at:Q(t.x,t5(e.a.p.data,n),26.4),yaw:Math.PI,pose:o6.wait,land:()=>this.near(e,()=>this.sound.cloth(1))}}chair(e,t){let n=h7[t];return{stand:Q(-32.7,1.1,n),at:this.chairSpot(e.a,t),yaw:-Math.PI/2,pose:o6.sit,arms:[Q(-29.5,9.8,n+3.15),Q(-29.5,9.8,n-3.15)],land:()=>this.near(e,()=>{this.sound.cloth(1.4),this.sound.thud(.25)})}}couch(e,t){let n=t?-1:1,r=v7[t];return{stand:Q(r+n*4.6,0,-12.2),at:Q(r+n*1.9,t5(e.a.p.data,4.6),-12.2),yaw:n*Math.PI/2,pose:o6.wait,land:()=>this.near(e,()=>this.sound.cloth(1))}}sit(e){let t=this.bench(e);e.state=`wait`,e.walk(t.stand,()=>e.turn(t.yaw,.55,()=>e.sit(t)))}rise(e,t){let n=this.bench(e);e.seat=-1,e.stand(n,t)}lie(e,t,n,r=()=>{}){let i=this.couch(e,t);e.walk(i.stand,()=>e.turn(i.yaw,.4,()=>e.sit(i,()=>e.slide(this.lounge(e,t),0,o6.lounge,1,()=>e.slide(n,0,o6.wash,1.2,r)),1.5)))}lounge(e,t){return Q(v7[t],t5(e.a.p.data,4.8),-15.6)}getUp(e,t,n){let r=this.couch(e,t);e.slide(this.lounge(e,t),0,o6.lounge,1,()=>e.slide(r.at,r.yaw,o6.wait,1,()=>e.stand(r,n,1.2)))}callTo(e,t,n){this.guests.some(e=>e.chair===t)||(e.chair=t,e.by=n,e.state=`toChair`,t===0&&(this.mine=e,this.begun=!1),e.a.say(`happy`),this.rise(e,()=>e.walk(TC(t),()=>this.intoChair(e,t))))}chairSpot(e,t){let n=this.shop.nodes[`chair_`+t];return Q(-28+_7,t5(e.p.data,e5(n,-28,h7[t])),h7[t])}intoChair(e,t){let n=this.chair(e,t);e.a.go([n.stand],()=>e.turn(n.yaw,.5,()=>e.sit(n,()=>{if(e.state=`chair`,t!==0||(e.say(m5(e.who.order,e.who.spec),5),e.a.say(`talk`,2),this.begun))return;let n=()=>{if(this.mine===e){if(!e.a.hairReady)return void setTimeout(n,100);this.station.begin(e.a,e.who,e.who.order,e.coat),e.washed&&(this.station.grader.washed=1),this.begun=!0,this.ui.card()}};n()})))}leave(e,t=!1){if(e.state===`leave`)return;let n=e.state===`wait`;e.state=`leave`,e.slot=-1;let r=()=>e.walk(wC,()=>{},[],[CC,SC,Q(SC.x+8,0,SC.z)]);this.sound.bell(),t&&(e.a.say(`angry`),e.a.feel(`angry`,6));let i=()=>{r()};n?this.rise(e,i):i(),this.shop.doorTarget=1}stormT=0;storm(){let e=this.mine,t=this.station,n=this.save;if(!e)return;let r=t.seat===`wash`,i=e.slot;t.end(),this.mine=null,this.begun=!1,this.capeUsed=!1,e.coat?.putOn();let a=e.a,o=bC([`活生生扯掉我一撮头发，头皮现在还火辣辣的，千万别来`,`头发是用来剪的，不是用来拔的！一颗星都不想给`,`头上秃了一块，钱我是一分没付，谁爱去谁去`]);this.tally.angry.push({name:e.who.name,text:o}),n.stars=xC(n.stars-.35,.5,5),a.temper=-1,a.leanTo.set(0,0),a.feel(`angry`,20),a.say(`angry`,2),e.say(bC([`不剪了！你这是拔毛呢！`,`手这么重还开店？我走了！`,`一分钱都别想要！`]),4.5),e.chair=-1,e.slot=-1,e.by=null,e.state=`toWash`;let s=r?this.couch(e,Math.max(0,i)).stand:Q(-32.7,0,0),c=()=>this.leave(e,!0);r?this.getUp(e,Math.max(0,i),c):e.stand(this.chair(e,0),c,.9),r?this.pos.set(s.x,0,s.z+12):this.pos.set(-17,0,1),this.yaw=Math.atan2(s.x-this.pos.x,s.z-this.pos.z),this.pitch=-.03,this.setMode(`walk`),this.ui.toast(`${e.who.name}气走了，没付钱，还留了个差评`,!0),this.store()}startWork(){let e=this.mine;if(!e||e.state!==`chair`||!this.begun)return;this.setMode(`work`);let t=this.station;t.az=.75,t.el=.1,t.dist=11,t.snapCamera(),t.enter(),this.toolList().includes(t.toolId)||t.setTool(`hand`),e.who.order.dye&&(t.tools.dye.color=e.who.order.dye)}stepAway(){this.mode!==`work`||this.stormT>0||(this.station.leave(),this.pos.set(-20,0,4),this.yaw=Math.PI/2,this.pitch=-.03,this.setMode(`walk`))}toggleCape(){let e=this.station;if(!(this.mode!==`work`||e.seat!==`chair`||this.stormT>0)){if(e.cape.state!==`off`)e.dropCape(),this.sound.cloak();else{if(e.coat.worn)return void this.ui.toast(`先用手把外套拽下来，再围围布`,!0);e.wearCape()}}}washFree(){return[0,1].findIndex(e=>this.has(`wash`+(e+1))&&!this.guests.some(t=>t.state===`wash`&&t.slot===e))}washSpot(e,t){let n=e.pos.clone(),r=e.yaw,i=e.p;e.place(0,0,0,0),i.setPose(o6.wash,!0),e.update(0);let a=e.p.headWorld(Q(0,0,0));return e.place(n.x,n.y,n.z,r),Q(v7[t]-a.x,9.55-a.y,-25.7-a.z)}async toggleWash(){let e=this.station,t=this.mine;if(this.mode!==`work`||!t||!this.has(`wash1`)||this.stormT>0)return;let n=e.seat===`chair`?`wash`:`chair`;if(n===`wash`&&e.perm.busy)return void this.ui.toast(`先把杠子拆了`,!0);let r=this.washFree();if(n===`wash`&&r<0)return void this.ui.toast(`洗头床有人用着`,!0);if(n===`wash`&&e.coat.worn)return void this.ui.toast(`先把外套脱了`,!0);this.ui.fade(async()=>{let i=t.a;n===`wash`?(e.moveSeat(`wash`,()=>{let e=this.washSpot(i,r);i.place(e.x,e.y,e.z,0),i.setPose(o6.wash,!0),i.update(0)}),t.slot=r,t.state=`wash`,this.stage.close(v7[r]+6,-24)):(e.moveSeat(`chair`,()=>{let e=this.chairSpot(i,0);i.place(e.x,e.y,e.z,-Math.PI/2),i.setPose(o6.sit,!0),i.update(0)}),t.slot=-1,t.state=`chair`,this.stage.close(-28,0)),e.setTool(n===`wash`?`shower`:`hand`),this.ui.card()})}judge(e,t){let n=this.station,r=t.parts(n.sim),i=e=>e===`dye`||e===`perm`?2.6:e===`brow`?.6:e===`wash`?1.4:1,a=r.reduce((e,t)=>e+i(t.key),0)||1,o=r.reduce((e,t)=>e+i(t.key)*t.score,0)/a,s=[],c=1-(1-o)*o5[e.who.trait].pick*1.05,l=!!e.who.order.cut,u=[...r].sort((e,t)=>e.score-t.score)[0];u&&u.score<.72&&s.push(u.short>.3?`${u.name}剪短了`:u.key===`dye`?`颜色没上匀`:u.key===`wash`?`头没洗干净`:u.key===`perm`?`卷得不够`:`${u.name}还没弄好`);let d=t.spoiled(n.sim);d>.04&&(c-=Math.min(.5,d*.8),s.push(`动了不该动的地方`)),n.upset>0&&(c-=Math.min(.3,n.upset*.014),s.push(n.faults[0])),n.itchy>26&&(c-=Math.min(.08,n.itchy*6e-4),s.push(`脖子里全是碎头发`)),t.coated(n.sim)>.03&&(c-=.2,s.push(`头上没冲干净`)),t.wetness(n.sim)>.35&&(c-=.05,s.push(`头发还是湿的`)),e.redone&&(c-=.04,s.push(`返工了一次`));let f=e.who.price/Math.max(1,u5(e.who.order,d5));return f>1.2&&(c-=(f-1.2)*.3,s.push(`有点贵`)),e.patience<e.patienceMax*.35&&(c-=.05,s.push(`等太久了`)),l&&!this.capeUsed&&n.itchy>8&&s.push(`没围围布`),{sat:xC(c,0,1),notes:s,parts:r}}capeUsed=!1;finish(e=!1){let t=this.station,n=this.mine;if(this.mode!==`work`||!n||!t.grader||this.stormT>0)return;if(!e){let e=t.perm.busy?`杠子还没拆`:t.grader.coated(t.sim)>.03?t.coatKind===`dye`?`染膏还没冲掉`:`泡沫还没冲掉`:``;if(e)return this.ui.confirm(`${e}，就这样给客人看？`,()=>this.finish(!0))}let r=()=>{this.capeUsed||=t.cape.state!==`off`;let e=this.judge(n,t.grader),r=o5[n.who.trait];t.setTool(`hand`,!1),t.dropCape(),t.active=!1;let i=Math.round(n.who.price*(e.sat<.3?.5:1)),a=e.sat>.72?Math.round(i*(e.sat-.68)*.75*r.tip*(this.save.guide?1:1.6)):0;n.result={sat:e.sat,pay:i,tip:a,parts:e.parts,notes:e.notes,line:sw(e.sat,e.notes)},this.setMode(`reveal`),t.az=.95,t.el=.05,t.dist=13,t.snapCamera(),t.view(.35,.04),this.react(n,n.result),this.ui.reveal(n,n.result)};t.seat===`wash`?this.ui.fade(()=>{t.moveSeat(`chair`,()=>{let e=this.chairSpot(n.a,0);n.a.place(e.x,e.y,e.z,-Math.PI/2),n.a.setPose(o6.sit,!0),n.a.update(0)}),n.slot=-1,n.state=`chair`,this.stage.close(-28,0),r()}):r()}react(e,t){let n=e.a;t.sat>.88?(n.feel(`glad`,6),n.say(`wow`),setTimeout(()=>n.say(`happy`),700),this.sound.good(),n.temper=.9):t.sat>.7?(n.feel(`happy`,6),n.say(`happy`),this.sound.good(),n.temper=.6):t.sat>.5?(n.feel(`calm`,3),n.say(`hmm`)):t.sat>.3?(n.feel(`sad`,6),n.say(`sad`),this.sound.bad(),n.temper=-.5):(n.feel(`angry`,6),n.say(`angry`,2),this.sound.bad(),n.temper=-1),e.say(t.line,6)}redo(){let e=this.mine;e&&this.mode===`reveal`&&!e.redone&&(e.redone=!0,e.result=null,e.a.temper=0,e.say(bC([`行，那你再弄弄`,`好，再修修`]),3),this.setMode(`work`),this.station.enter())}afterReveal(){let e=this.mine;e&&this.mode===`reveal`&&(this.station.end(),this.mine=null,this.begun=!1,this.capeUsed=!1,this.toPay(e),e.coat?.putOn(),this.pos.set(-19,0,3),this.yaw=Math.PI*.5,this.pitch=-.03,this.setMode(`walk`))}toPay(e){let t=e.chair;e.state=`toPay`,e.chair=-1,e.by=null,e.cash=Math.random()<.6,e.stand(this.chair(e,t),()=>this.queue(e))}queue(e){let t=this.guests.filter(t=>t!==e&&t.slot>=0&&(t.state===`toPay`||t.state===`pay`)).length;e.slot=t,e.walk(EC(t),()=>{e.state=`pay`,e.turn(Math.PI/2)})}shiftQueue(){for(let e of this.guests)(e.state===`pay`||e.state===`toPay`)&&e.slot>0&&(e.slot--,e.state=`toPay`,e.walk(EC(e.slot),()=>{e.state=`pay`,e.turn(Math.PI/2)}))}openPay(e){this.paying=e;let t=e.result.pay;if(e.cash){let n=[5,10,20,50,100].map(e=>Math.ceil(t/e)*e).filter(e=>e>t||Math.random()<.15);e.given=bC(n.length?n.slice(0,4):[t])}this.setMode(`pay`),this.sound.drawer(),this.ui.pay(e)}settle(e){let t=this.paying,n=t.result.pay,r=t.cash?t.given-n:n;if(t.cash){if(e<r)return t.a.say(`hmm`),t.a.feel(`worried`,1.2),`还差 ${r-e} 块呢`;e>r&&(this.tally.lost+=e-r),this.save.money-=e-r}else{if(e>r)return t.a.say(`wow`),t.a.feel(`shock`,1),`我这单是 ${r}，刷多了`;e<r&&(this.tally.lost+=r-e),this.save.money-=r-e}return this.sound.drawer(),this.collect(t),this.setMode(`walk`),this.paying=null,null}collect(e){let t=e.result,n=this.save;n.money+=t.pay+t.tip,n.served++,n.earned+=t.pay+t.tip,this.tally.cuts++,this.tally.income+=t.pay,this.tally.tips+=t.tip,this.tally.sats.push(t.sat),n.stars=xC(n.stars+(5*t.sat-n.stars)*.13+(this.has(`plants`)?.01:0),.5,5),this.ui.earn(t.pay,t.tip),e.a.say(`bye`),t.sat>.6?(e.a.feel(`happy`,4),e.say(bC([`谢了，下回还来`,`走啦，生意兴隆`,`回头带朋友来`]),2.6)):e.say(bC([`……走了`,`下次再说吧`]),2.4),this.leave(e),this.shiftQueue(),this.store()}toggleSign(){!this.open&&this.clock<20.99?(this.open=!0,this.spawnT=3,this.shop.setSign(!0),this.sound.bell(),this.ui.toast(`开门了`)):this.open?(this.open=!1,this.shop.setSign(!1),this.ui.toast(`不再接新客人了，把店里的送走就打烊`)):this.closeDay()}closeDay(){if(this.guests.length)return;let e=T5(this.save),t=E5(this.save),n=this.has(`coffee`)?12:0;this.save.money-=e+t+n,this.setMode(`report`),this.ui.report({...this.tally,rent:e,wage:t,tea:n}),this.save.best=Math.max(this.save.best,this.tally.income+this.tally.tips)}nextDay(){this.save.day++,this.clock=14,this.open=!1,this.spawned=0,this.tally=this.newTally(),this.store(),this.home(),this.setMode(`walk`)}quit(){this.store(),this.reset(),this.setMode(`menu`)}capture(){this.stage.render(),this.stage.renderer.domElement.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`理发店-第${this.save.day}天.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3)}),this.sound.click(),this.ui.toast(`照片存下来了`)}home(){this.pos.set(9,0,7),this.yaw=.74,this.pitch=-.03}setMode(e){this.mode=e,this.prompt=null,this.holdT=0,this.keys.clear(),e!==`walk`&&document.pointerLockElement&&document.exitPointerLock();let t=this.stage;e===`work`||e===`reveal`?this.station.seat===`chair`&&t.close(-28,0):t.wide(),(e===`walk`||e===`pay`||e===`pc`||e===`menu`)&&(t.camera.fov=62,t.camera.updateProjectionMatrix()),this.ui?.mode()}findPrompt(){let e=[],t=(t,n,r,i,a,o,s)=>e.push({at:t,half:n,r,p:{text:i,act:a,hold:o,box:s}}),n=Q(1.5,6,1.5);if(this.carrying)t(o7.at,o7.half,7.5,`把${g5[this.carrying].name}放上架子`,()=>this.putDown());else{t(Q(y7.x,11,y7.z),Q(4,9,.5),9,this.open?`翻牌：不接新客了`:this.clock<20.99?`翻牌开门`:this.guests.length?`送走店里的客人才能打烊`:`打烊结算`,()=>this.toggleSign()),t(Q(x7.x,x7.y,x7.z),Q(1.6,1.4,1.8),7,`打开电脑`,()=>this.setMode(`pc`));for(let e of this.boxes)this.boxes.some(t=>t!==e&&t.mesh.position.y>e.mesh.position.y+1&&Math.hypot(t.mesh.position.x-e.mesh.position.x,t.mesh.position.z-e.mesh.position.z)<1.6)||t(e.mesh.position,Q(1.6,1,1.6),6,`搬起${g5[e.id].name}`,()=>this.pickUp(e),void 0,e.mesh);for(let e of this.guests){let r=e.a.p.headWorld(Q(0,0,0)).setY(9);e.state===`wait`&&(this.mine?e.greeted||t(r,n,10,`跟${e.who.name}打个招呼`,()=>this.greet(e)):t(r,n,13,`请${e.who.name}坐到理发椅`,()=>this.callTo(e,0,`player`))),e===this.mine&&e.state===`chair`&&this.begun&&t(r,n,13,`给${e.who.name}理发`,()=>this.startWork()),e.state===`pay`&&e.slot===0&&!this.staff.has(`cashier`)&&(t(r,n,11,`收${e.who.name}的钱`,()=>this.openPay(e)),t(Q(b7.x+.5,12,b7.z-5.6),Q(1.8,1.6,1.8),7,`收${e.who.name}的钱`,()=>this.openPay(e)))}this.station.litter>14&&!this.mine&&t(tw,Q(5,.5,5),6,`扫掉地上的头发`,()=>{this.station.sweepFloor(),this.ui.toast(`扫干净了`)},1.3),t(Q(-32.5,10.5,-29),Q(1.6,1.2,1.2),6,`开关收音机`,()=>{this.ui.toast(this.sound.toggleRadio()?`收音机开了`:`收音机关了`),this.sound.click()})}let r=this.stage.camera,i=r.getWorldDirection(Q(0,0,0)),a=Q(0,0,0),o=e=>Math.abs(Math.atan2(Math.sin(e),Math.cos(e))),s=null,c=.62;for(let{at:t,half:n,r:l,p:u}of e){let e=xC(this.pos.x,t.x-n.x,t.x+n.x),d=xC(this.pos.z,t.z-n.z,t.z+n.z),f=Math.hypot(e-this.pos.x,d-this.pos.z);if(f>l)continue;a.copy(i).multiplyScalar(Math.max(.5,t.clone().sub(r.position).dot(i))).add(r.position);for(let e of[`x`,`y`,`z`])a[e]=xC(a[e],t[e]-n[e],t[e]+n[e]);a.sub(r.position);let p=Math.hypot(a.x,a.z),m=o(Math.atan2(a.x,a.z)-this.yaw)*Math.min(1,p/2.5),h=Math.abs(Math.atan2(a.y,p)-this.pitch),g=Math.hypot(m,h*.36)+f/l*.12;g<c&&(c=g,s=u)}return s}greet(e){e.greeted=!0,e.patience=Math.min(e.patienceMax,e.patience+e.patienceMax*.18),e.a.say(`happy`),e.a.feel(`happy`,2.5),e.say(bC([`不急，你忙`,`好嘞，我等着`,`你这儿收拾得挺干净`,`听说你手艺不错`]))}pickUp(e){let t=this.boxes.indexOf(e);t<0||(this.boxes.splice(t,1),this.carrying=e.id,this.hand=e.mesh,this.sound.cloth(1.4),this.sound.thud(.35))}putDown(){let e=this.carrying,t=this.hand,n=this.save,r=this.shelf.count(e,n.stock[e]);this.hand=null,this.carrying=null;let i=n.boxes.indexOf(e);i>=0&&n.boxes.splice(i,1),n.stock[e]+=g5[e].pack,this.store(),this.toss(t,this.shelf.slot(e,r),-Math.PI/2,()=>{t.removeFromParent(),this.shelf.sync(n.stock),this.ui.toast(`${g5[e].name} +${g5[e].pack}`)})}putFloor(){let e=this.carrying,t=this.hand;if(!e||!t||this.mode!==`walk`)return;let n=Q(this.pos.x+Math.sin(this.yaw)*3.6,0,this.pos.z+Math.cos(this.yaw)*3.6);if(this.nav.slide(n,1.7),Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<1.5)return;this.hand=null,this.carrying=null;let r=n7.y/2;for(let e of this.boxes)Math.hypot(e.mesh.position.x-n.x,e.mesh.position.z-n.z)<2.6&&(r=Math.max(r,e.mesh.position.y+n7.y));let i=n.setY(r),a=this.yaw+Math.PI;this.toss(t,i,a,()=>this.lay(e,i,a,t))}toss(e,t,n,r){this.land(),this.flying={mesh:e,from:e.position.clone(),to:t,yaw:n,t:0,done:r},this.sound.cloth(1)}land(){let e=this.flying;e&&(this.flying=null,e.mesh.position.copy(e.to),e.mesh.rotation.set(0,e.yaw,0),this.sound.thud(.8),e.done())}fly(e){let t=this.flying;if(!t)return;if(t.t+=e/.34,t.t>=1)return this.land();let n=t.t*t.t*(3-2*t.t),r=t.mesh;r.position.lerpVectors(t.from,t.to,n),r.position.y+=Math.sin(n*Math.PI)*.7;let i=Math.atan2(Math.sin(t.yaw-r.rotation.y),Math.cos(t.yaw-r.rotation.y));r.rotation.y+=i*Math.min(1,n)}goal(){let e=this.station,t=this.save,n=this.mine;this.way=null;let r=(e,t)=>(this.way=t,e),i=e=>e.a.p.headWorld(Q(0,0,0)).add(Q(0,2,0)),a=Q(y7.x,17.5,y7.z-.5);if(this.mode===`work`&&n&&e.grader)return this.workHint(n,e.grader);if(this.mode!==`walk`)return``;if(this.carrying)return r(`搬到右边墙的架子上`,this.shelf.ghost.position.clone().add(Q(0,1.6,0)));let o=this.guests.find(e=>e.state===`pay`&&e.slot===0);if(o&&!this.staff.has(`cashier`))return r(`${o.who.name}在柜台等着付钱`,i(o));if(n?.state===`chair`)return r(`${n.who.name}坐好了，过去按 E 开始`,i(n));if(!this.open&&!this.guests.length&&this.clock<20.99)return r(t.day===1&&!t.served?`走到门口，按 E 翻牌开门`:`准备好了就去门口翻牌开门`,a);let s=this.guests.filter(e=>e.state===`wait`).sort((e,t)=>e.patience-t.patience)[0];if(s&&!n)return r(`去长椅那边请${s.who.name}过来`,i(s));if(this.boxes.length){let e=this.boxes[this.boxes.length-1];return r(`${g5[e.id].name}到货了，走过去按 E 搬`,e.mesh.position.clone().add(Q(0,1.6,0)))}return e.litter>60&&!n?r(`椅子下面的碎头发该扫了`,Q(-28,2,0)):!this.open&&!this.guests.length?r(`去门口打烊结算`,a):n||this.guests.length?``:`等客人上门。空了可以去柜台看看电脑`}workHint(e,t){let n=this.station,r=e.who.order;if(n.seat===`wash`)return n.coatKind===`dye`?t.coated(n.sim)>.03?`用花洒把染膏冲干净`:`冲干净了，回理发椅`:t.wetness(n.sim)<.4?`花洒打湿头发`:t.washed<.9&&t.coated(n.sim)<.12&&n.coatKind!==`foam`?`挤上洗发水`:n.coatKind===`foam`&&t.coated(n.sim)>.03?n.lathered<.85?`用手揉出泡沫，每一块都揉到`:`花洒冲干净`:`洗好了，回理发椅`;if(n.coat.worn)return`用手抓住外套，往外拽下来`;if((r.cut||r.dye||r.perm)&&n.cape.state===`off`&&!this.capeUsed)return`按 C 围上围布`;if(n.cape.state===`on`&&(this.capeUsed=!0),r.wash&&t.washed<.7&&t.coated(n.sim)<.02)return`按 V 去洗头床`;let i=t.parts(n.sim),a=i.filter(e=>![`dye`,`perm`,`wash`].includes(e.key)&&e.ok<.86).sort((e,t)=>e.ok-t.ok)[0];if(a){if(a.short>.35)return`${a.name}剪短了，补不回来了，弄别处吧`;let e=a.goal;return a.key===`beard`?e<.05?`剃刀慢慢把胡子刮干净`:`推子换 3 号梳，把胡子推短`:a.key===`brow`?`推子 2 号梳，贴着眉毛轻轻过一下`:e<.42?`${a.name}：推子换合适的限位梳推`:`${a.name}：喷湿、梳顺，用剪刀剪到亮线`}return r.dye&&(i.find(e=>e.key===`dye`)?.score??1)<.8?t.coated(n.sim)>.25?`等颜色上来，时间到了去冲`:`染发刷蘸着颜色，从发根刷到发尾`:t.coated(n.sim)>.03?`按 V 去洗头床冲掉`:r.perm&&(i.find(e=>e.key===`perm`)?.score??1)<.75?n.perm.busy?n.perm.ready<.01?`每根杠子都浇上烫发水`:n.perm.ready<1?`等药水起作用 ${Math.round(n.perm.ready*100)}%`:`时间到，点杠子拆下来`:`卷发杠一片一片卷上去`:n.perm.busy?`点杠子，全部拆下来`:t.wetness(n.sim)>.35?`吹干再给客人看`:n.itchy>26?`掸子扫掉脸上脖子上的碎发`:`差不多了，按 Enter 让客人照镜子`}run(){this.last=performance.now();let e=t=>{if(requestAnimationFrame(e),this.manual)return;let n=Math.min(.05,(t-this.last)/1e3);this.last=t,this.measure(n),this.tick(n),this.draw()};requestAnimationFrame(e)}draw(){this.stage.render(),this.mode===`work`&&this.station.seat===`chair`&&this.station.goalView.draw()}measure(e){if(e<=0||document.hidden||(this.fps+=(1/e-this.fps)*.04,this.save.quality!==`auto`)||(this.frames++,this.slow+=+(e>.0195),this.frames<150))return;let t=this.slow/this.frames;this.frames=this.slow=0,t>.55&&(this.hairDensity>.45?this.hairDensity-=.2:this.stage.quality!==`low`&&this.stage.setQuality(this.stage.quality===`high`?`mid`:`low`))}tick(e){this.paused&&(e=0);let t=this.stage,n=this.mode!==`menu`&&this.mode!==`report`;n&&e>0&&this.time(e);for(let t of this.guests)t.update(e);for(let t of this.staff.values())t.step(e),t.a.update(e);if(this.guests=this.guests.filter(e=>e.state===`leave`&&!e.busy?(e.dispose(),!1):!0),this.fly(e),this.mode===`walk`)this.walk(e);else if(this.mode===`pay`)this.lookAt(Q(39.6,16.2,4.6),Q(27,14.6,7.4),e);else if(this.mode===`pc`)this.lookAt(Q(39.4,15.2,b7.z+3.8),Q(33.5,12,b7.z+3.6),e);else if(this.mode===`menu`||this.mode===`report`){this.menuT+=e;let n=Math.sin(this.menuT*.06)*.35;t.camera.position.set(6+n*10,15.5,15-n*6),t.camera.lookAt(-30,11,-1)}let r=this.station;r.hair.density=this.hairDensity,r.hold=this.mode===`reveal`,r.update(e),t.camera.updateMatrixWorld();let i=t.camera.position,a=t.pxScale;for(let e of[...this.guests.map(e=>e.a),...[...this.staff.values()].map(e=>e.a)])e.hair.density=this.hairDensity*xC(1.25-i.distanceTo(e.pos)/60,.35,.8),e.syncHair(i,a);for(let t of this.guests)t.coat&&t.coat!==r.coat&&t.coat.update(e,t.a.col,null);let o=this.mode===`work`||this.mode===`reveal`||this.mode===`walk`&&i.x<4&&t.camera.getWorldDirection(Q(0,0,0)).x<.2;this.shop.setMirror(o&&r.seat===`chair`?0:-1);let s=this.guests.some(e=>e.a.pos.z>24&&Math.abs(e.a.pos.x-31)<9&&e.a.walking);this.shop.doorTarget=+!!s,this.shop.update(e,0),this.ui.update(e),(this.saveT+=e)>15&&(this.saveT=0,n&&this.store())}menuT=0;lookAt(e,t,n){let r=this.stage.camera,i=1-Math.exp(-n*8);r.position.lerp(e,i);let a=new Y().lookAt(r.position,t,r.up);r.quaternion.slerp(new mn().setFromRotationMatrix(a),i)}time(e){this.stormT>0&&(this.stormT-=e)<=0&&this.storm(),this.open&&(this.clock+=e/52,this.clock>=21&&(this.clock=21,this.open=!1,this.shop.setSign(!1),this.ui.toast(`九点了，不接新客人了`),this.sound.beep())),this.open&&(this.spawnT-=e)<0&&this.spawning===0&&(this.spawnT=this.gap(),this.freeSeat()>=0&&(this.spawned++,this.spawn()));for(let t=this.orders.length-1;t>=0;t--)(this.orders[t].t-=e)<0&&(this.dropBox(this.orders[t].id),this.orders.splice(t,1),this.sound.thud(),this.ui.toast(`货到门口了`));for(let t of this.guests){if(t.state===`wait`&&!t.busy){t.patience-=e;let n=t.patience/t.patienceMax;t.a.temper=xC(n*1.4-.7,-1,.4),t.a.look=t.a.pos.distanceTo(this.pos)<20?this.stage.camera.position:null,t.who.trait===`sleepy`&&n<.8&&Math.random()<e*.1?(t.a.feel(`sleepy`,5),t.a.say(`yawn`)):t.who.trait===`chatty`&&Math.random()<e*.06?(t.say(bC([`今天街上人不少`,`你这椅子有年头了吧`,`我上回那家剪得跟狗啃的一样`,`隔壁面馆换老板了`])),t.a.say(`talk`,2)):n<.35&&Math.random()<e*.1&&(t.a.say(`sigh`),t.a.feel(`worried`,2),t.say(bC([`还要多久啊`,`我后面还有事`]))),t.patience<=0&&(t.say(`不等了！`,3),this.save.stars=xC(this.save.stars-.12,.5,5),this.ui.toast(`${t.who.name}等不及走了`,!0),this.leave(t,!0))}t.state===`chair`&&t===this.mine&&this.chat(t,e),t.state===`pay`&&t.slot===0&&(t.a.look=this.stage.camera.position)}for(let t of this.staff.values())this.staffStep(t,e)}chat(e,t){if(this.mode!==`work`||e.bubbleT>0)return;let n=this.station;e.who.trait===`chatty`&&Math.random()<t*.05?(e.say(bC([`我就爱来这种老店`,`最近掉头发，你看多不多`,`别光顾着听我说，手别抖`,`你一个人忙得过来吗`])),e.a.say(`talk`,2)):e.who.trait===`sleepy`&&Math.random()<t*.05?(e.a.feel(`sleepy`,4),e.a.say(`yawn`)):n.itchy>14&&Math.random()<t*.035?(e.a.sneeze(),e.say(`阿——嚏！`,1.6)):e.who.trait===`rush`&&Math.random()<t*.03&&(e.say(bC([`快一点啊师傅`,`我还赶车呢`])),e.a.say(`hmm`))}staffStep(e,t){let n=this.save.staff[e.role]?.level??1;if(e.a.working+=(+(e.phase===`work`)-e.a.working)*Math.min(1,t*6),e.phase===`idle`){if(e.busy)return;if(e.role===`cashier`){let t=this.guests.find(e=>e.state===`pay`&&e.slot===0);t&&(e.phase=`work`,e.job=t,e.t=3.4-n*.4);return}if(e.role===`helper`){let t=this.washFree(),n=t>=0?this.guests.find(e=>e.state===`wait`&&!e.busy&&e.who.order.wash&&!e.washed&&this.save.stock.shampoo>.3):void 0;if(n){n.state=`toWash`,n.slot=t,e.job=n,e.phase=`go`;let r=this.washSpot(n.a,t),i=this.couch(n,t).stand;n.a.setPose(o6.wait,!0),this.rise(n,()=>n.walk(i,()=>{n.state=`wash`,this.lie(n,t,r)})),e.a.setPose(o6.stand),e.walk(Q(v7[t]+(t?-5.2:5.2),0,-24.6),()=>{e.slide(e.a.pos,t?Math.PI/2:-Math.PI/2,o6.work,.4),e.phase=`work`,e.t=0});return}this.station.litter>60&&!this.mine&&(e.phase=`go`,e.sweeping=!0,e.walk(Q(-22.5,0,5.6),()=>{e.phase=`work`,e.t=0,e.slide(e.a.pos,-2.3,o6.work,.4)}));return}let t=e.role===`barber1`?1:2;if(this.guests.some(e=>e.chair===t))return;let r=this.guests.find(e=>e.state===`wait`&&!e.busy&&e.a.hairReady&&e.patience<e.patienceMax-7&&!e.who.order.dye&&!e.who.order.perm&&!(e.who.order.wash&&!e.washed&&this.staff.has(`helper`)));r&&(r.work=0,r.workNeed=78-n*9,e.job=r,e.phase=`go`,this.callTo(r,t,`staff`),e.walk(Q(-22.6,0,h7[t]+.4),()=>e.slide(e.a.pos,-Math.PI/2,o6.stand,.3,()=>{e.phase=`work`,e.t=0})));return}if(e.phase!==`work`)return;let r=e.job;if(e.role===`cashier`){(e.t-=t)<0&&(r&&r.state===`pay`&&(this.sound.drawer(),this.collect(r)),this.idle(e));return}if(e.sweeping){e.t+=t,this.sound.brush(.5),e.t>2.5&&(this.station.sweepFloor(),e.sweeping=!1,this.idle(e));return}if(!r||r.state===`leave`||r.state===`gone`)return this.idle(e);if(e.role===`helper`){if(r.state!==`wash`||r.busy)return;e.t+=t,e.t>1&&Math.random()<t*2&&this.near(r,()=>this.sound.squish());let i=r.a.sim;if(Math.random()<t*8)for(let e=Math.floor(Math.random()*12);e<f8;e+=12)i.wet.fill(.7,e*14,e*14+14),i.tintDirty[e]=1;e.t>24-n*2.5&&(r.washed=!0,this.useStock(`shampoo`,.3),r.state=`toWash`,r.slot=-1,r.a.feel(`happy`,3),this.getUp(r,+(r.a.pos.x>21),()=>{r.seat=this.freeSeat(),r.seat<0&&(r.seat=0),r.patience=Math.min(r.patienceMax,r.patience+40),r.walk(Q(S7[r.seat].x,0,21.2),()=>this.sit(r))}),this.idle(e));return}if(r.state!==`chair`||r.busy)return;r.work+=t;let i=r.work/r.workNeed,a=r.a.sim;Math.random()<t*3&&this.near(r,()=>this.sound.snip(3));let o=e.grader??=new a5(a,r.a.p.data,r.who.order);for(let e=0;e<14;e++){let e=Math.floor(Math.random()*m8);a.count[e]&&o.wants(e)&&Math.random()<i*1.6&&a.lengthOf(e)>o.goal[e]*1.1&&a.trimLocal(e,Math.max(.012,o.goal[e]*(1+(Math.random()-.4)*(.3-n*.05))))}if(i>=1){for(let e=0;e<m8;e++)a.count[e]&&o.wants(e)&&a.lengthOf(e)>o.goal[e]*1.15&&a.trimLocal(e,Math.max(.012,o.goal[e]));let t=xC(.62+n*.06+(Math.random()-.5)*.16-(r.who.trait===`picky`?.08:0),.3,.97),i=r.who.price;r.result={sat:t,pay:i,tip:t>.8?Math.round(i*.06):0,parts:[],notes:[],line:``},r.a.feel(t>.7?`happy`:`calm`,3),r.a.say(t>.7?`happy`:`hmm`),this.toPay(r),this.idle(e)}}near(e,t){e.a.pos.distanceTo(this.pos)<30&&this.mode!==`pc`&&t()}idle(e){if(e.job=null,e.grader=null,e.phase=`idle`,e.a.setPose(o6.stand),e.role===`cashier`)return;let t=this.post(e.role);e.walk(Q(t.x,0,t.z),()=>e.turn(t.y))}walk(e){let t=this.keys,n=this.stage.camera,r=(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0),i=(t.has(`KeyD`)||t.has(`ArrowRight`)?1:0)-(t.has(`KeyA`)||t.has(`ArrowLeft`)?1:0),a=t.has(`ShiftLeft`)||t.has(`ShiftRight`),o=(a?31:17)*(this.carrying?.85:1),s=Q(Math.sin(this.yaw)*r-Math.cos(this.yaw)*i,0,Math.cos(this.yaw)*r+Math.sin(this.yaw)*i);if(s.lengthSq()>0){s.normalize(),this.vel.lerp(s.multiplyScalar(o),1-Math.exp(-e*12));let t=Math.floor(this.bob/Math.PI);this.bob+=e*o/(a?3.7:2.8),Math.floor(this.bob/Math.PI)!==t&&this.sound.step(a)}else this.vel.multiplyScalar(Math.exp(-e*12));this.pos.addScaledVector(this.vel,e);for(let e of this.guests)if(e.a.pos.y<1){let t=this.pos.clone().sub(e.a.pos).setY(0),n=t.length();n<2.2&&n>.01&&this.pos.addScaledVector(t,(2.2-n)/n*.5)}if(this.nav.slide(this.pos),n.position.set(this.pos.x,nw+Math.abs(Math.sin(this.bob))*.16*Math.min(1,this.vel.length()/10),this.pos.z),n.rotation.set(this.pitch,this.yaw+Math.PI,0,`YXZ`),n.updateMatrixWorld(),this.hand){let t=this.hand,n=Q(this.pos.x+Math.sin(this.yaw)*3.5,12.95+this.pitch*.7+Math.sin(this.bob*2)*.07,this.pos.z+Math.cos(this.yaw)*3.5),r=1-Math.exp(-e*20);t.position.x+=this.vel.x*e,t.position.z+=this.vel.z*e,t.position.lerp(n,r);let i=Math.atan2(Math.sin(this.yaw+Math.PI-t.rotation.y),Math.cos(this.yaw+Math.PI-t.rotation.y));t.rotation.set(0,t.rotation.y+i*r,0)}let c=62+7*xC((this.vel.length()-18)/10,0,1);Math.abs(c-n.fov)>.05&&(n.fov+=(c-n.fov)*(1-Math.exp(-e*9)),n.updateProjectionMatrix()),this.shelf.hint(this.carrying,this.save.stock,this.clockT+=e,this.prompt?.box),this.prompt=this.findPrompt(),this.prompt?.hold&&t.has(`KeyE`)?(this.holdT+=e,this.sound.brush(.7),this.holdT>this.prompt.hold&&(this.holdT=0,this.prompt.act(),t.delete(`KeyE`))):this.holdT=0}vel=Q(0,0,0);use(){this.mode===`walk`&&this.prompt&&!this.prompt.hold&&(this.sound.click(),this.prompt.act())}turn(e,t){this.yaw-=e*.0023,this.pitch=xC(this.pitch-t*.0023,-1.3,1.2)}get time24(){return e7(this.clock)}};function ow(e){return{face:s5.find(e=>e.id===`chen`),name:`小陈`,trait:`easy`,order:{cut:i8.find(e=>e.id===`buzz`)},price:d5.buzz,spec:{look:`short`,color:`black`,seed:11,messy:.08,beard:.02,brow:.065,len:{all:.62,top:.95,fringe:.95,nape:.4}},outfit:{...e.outfit,shirt:0xd8d2c4}}}function sw(e,t){let n=t[0]?`${t[0]}。`:``;return e>.9?bC([`哇，这也太好看了吧！`,`就是这个！比我想的还好`,`绝了，你这手艺`]):e>.78?bC([`挺好，精神多了`,`不错不错，我喜欢`,`可以啊师傅`]):e>.62?`${bC([`还行`,`嗯……过得去`])}。${n}`:e>.42?`${bC([`这个嘛……`,`跟我说的不太一样`])}${n}`:`${bC([`你这是剪的什么！`,`我怎么出门啊！`])}${n}`}var cw=class extends yi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new nu;e.deleteAttribute(`uv`);let t=new Tf({side:1}),n=new Tf,r=new th(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new ws(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Cc(e,n,6),o=new ui;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new ws(e,lw(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new ws(e,lw(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new ws(e,lw(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new ws(e,lw(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ws(e,lw(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ws(e,lw(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lw(e){return new ep({color:0,emissive:0xffffff,emissiveIntensity:e})}var uw={razor:[1.1,.5],hand:[0,1.1],comb:[0,.5],rod:[.5,.6],shower:[.3,.3]};function dw(e,t=128){let n=new u2({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),r=new yi,i={};n.setSize(t,t),n.toneMapping=6,n.toneMappingExposure=1.7,r.environment=new o_(n).fromScene(new cw).texture;let a=new ih(0xffe2c0,2.6);a.position.set(3,6,5),r.add(a);let o=new nh(-1,1,1,-1,.1,40);o.position.z=20;for(let t of Object.keys(e)){let a=new di,s=new di,c=e[t].clone(!0),[l,u]=uw[t]??[0,.5];c.visible=!0,c.traverse(e=>{/^glove_pinch|^pinch/.test(e.name)?e.visible=!1:/^glove_open|^open/.test(e.name)&&(e.visible=!0),e.name===`cord`&&(e.visible=!1)}),c.position.set(0,0,0),c.rotation.set(0,l,0),s.add(c),s.rotation.x=u,a.add(s),a.rotation.z=t===`scissors`||t===`thinning`||t===`razor`||t===`shampoo`||t===`lotion`?.7:.15;let d=new sa,f=new q;a.updateMatrixWorld(!0),a.traverseVisible(e=>{let t=e;if(!t.isMesh)return;let n=t.geometry.attributes.position;for(let e=0;e<n.count;e+=3)d.expandByPoint(f.fromBufferAttribute(n,e).applyMatrix4(t.matrixWorld))});let p=d.getCenter(new q),m=d.getSize(new q),h=1.84/Math.max(m.x,m.y);a.scale.setScalar(h),a.position.set(-p.x*h,-p.y*h,-p.z*h),r.add(a),n.render(r,o),i[t]=n.domElement.toDataURL(),r.remove(a)}return n.dispose(),n.forceContextLoss(),i}var fw=`12-22 19:24`;async function pw(){try{let e=await fetch(`../updates.json?t=${Date.now()}`,{cache:`no-store`}).then(e=>e.json());return e.version&&e.version!==`12-22 19:24`?e.version:``}catch{return``}}var mw={hand:`按住抓头发、扶头、拽衣服`,scissors:`点一下剪一刀，Q E 转角度`,thinning:`只剪掉一半，剪出层次`,clipper:`按住往上推，Q E 换限位梳`,razor:`按住顺着刮，慢一点`,comb:`按住往想要的方向梳`,spray:`按住喷湿`,dryer:`按住吹，也能吹走碎发`,gel:`喷一下定住现在的形状`,duster:`扫掉脸上和脖子里的碎发`,dye:`按住从发根刷到发尾，Q E 换颜色`,rod:`点一片头发卷上，再点一次拆下`,lotion:`按住浇在杠子上`,shower:`按住冲水`,shampoo:`按住挤一圈，换手揉出泡沫`},hw={shampoo:`shampoo`,dye:`dye`,lotion:`perm`,gel:`gel`},gw=[`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Digit5`,`Digit6`,`Digit7`,`Digit8`,`Digit9`,`Digit0`,`Minus`,`Equal`,`BracketLeft`,`BracketRight`],_w=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`0`,`-`,`=`,`[`,`]`];function $(e,t=``,...n){let r=document.createElement(e);t&&(r.className=t);for(let e of n)e&&r.append(e);return r}var vw=(e,t,n=`btn`,r=``)=>{let i=$(`button`,n,e,r?$(`kbd`,``,r):null);return i.type=`button`,i.onclick=e=>{e.stopPropagation(),t(),i.blur()},i},yw=e=>{let t=$(`span`,`stars`,`★★★★★`);return t.style.setProperty(`--v`,e.toFixed(2)),t.title=e.toFixed(1)+` 星`,t},bw=(e,t,n=``)=>$(`div`,n,$(`span`,``,e),$(`span`,`num`,t)),xw=e=>(e<0?`-¥`:`¥`)+Math.abs(Math.round(e)),Sw=(e,t)=>{e.textContent!==t&&(e.textContent=t)},Cw=e=>{let t=[];e.cut&&t.push(e.cut.name);for(let n of[`wash`,`beard`,`brow`,`dye`,`perm`])e[n]!==void 0&&e[n]!==!1&&t.push(n5[n]);return t.join(`、`)},ww=class{g;root;canvas;icon=null;hud=$(`div`,`plate`);goalE=$(`div`,`plate`);queue=$(`ul`);cardE=$(`section`,`slip`);dot=$(`div`);promptE=$(`div`,`plate`);hintE=$(`div`);wayE=$(`div`);belt=$(`div`);tools=$(`div`,`on plate`);knobE=$(`div`,`on`);acts=$(`div`,`on`);views=$(`div`,`on plate`);toasts=$(`div`);fadeE=$(`div`);shade=$(`div`);debugE=$(`div`,`on`);loadE=$(`div`);panel=null;over=null;bubbles=new Map;day=$(`span`);time=$(`span`,`num`);money=$(`b`,`num`);star=$(`span`);capeBtn;washBtn;guideBtn;parts=[];t=0;shown=0;drag=null;lockLost=0;amount=0;onKey=null;tab=`stock`;constructor(e,t,n){this.g=n,this.root=e,this.canvas=t,t.tabIndex=0;for(let[e,t]of[[this.hud,`hud`],[this.goalE,`goal`],[this.queue,`queue`],[this.cardE,`card`],[this.dot,`dot`],[this.promptE,`prompt`],[this.hintE,`hint`],[this.wayE,`way`],[this.belt,`belt`],[this.tools,`tools`],[this.knobE,`knob`],[this.acts,`acts`],[this.views,`views`],[this.toasts,`toasts`],[this.fadeE,`fade`],[this.shade,`shade`],[this.debugE,`debug`],[this.loadE,`load`]])e.id=t;this.toasts.setAttribute(`role`,`status`),this.star.className=`rate`,this.hud.append(this.money,$(`span`,`when`,this.day,this.time),this.star),this.belt.append(this.knobE,this.tools);let r=(e,t,n,r,i)=>{let a=vw(e,()=>this.g.station.view(n??this.g.station.az,r),e===`正`?`c`:``);return a.title=t,a.setAttribute(`aria-label`,t),a.style.gridArea=i,a};this.views.append($(`p`,``,`右键拖动转，滚轮远近`),r(`顶`,`从头顶看`,null,1.05,`1 / 2`),r(`左`,`看左边`,Math.PI/2,.08,`2 / 1`),r(`正`,`看正面`,0,.08,`2 / 2`),r(`右`,`看右边`,-Math.PI/2,.08,`2 / 3`),r(`后`,`看后面`,Math.PI,.08,`3 / 2`),r(`低`,`从下往上看`,null,-.3,`3 / 3`)),this.capeBtn=vw(`围上围布`,()=>n.toggleCape(),`btn`,`C`),this.washBtn=vw(`去洗头床`,()=>void n.toggleWash(),`btn`,`V`),this.guideBtn=vw(`参考线`,()=>this.toggleGuide(),`btn`,`G`),this.acts.append(this.guideBtn,vw(`走开一下`,()=>n.stepAway(),`btn`,`Esc`),this.capeBtn,this.washBtn,vw(`给客人看`,()=>n.finish(),`btn main`,`Enter`)),this.debugE.hidden=!0,e.append(this.shade,this.hud,this.goalE,this.queue,this.cardE,this.wayE,this.dot,this.promptE,this.hintE,this.belt,this.acts,this.views,this.toasts,this.debugE,this.fadeE,this.loadE),this.loading(0,``),this.bind()}loading(e,t){this.loadE.firstChild||this.loadE.append($(`div`,``,t),$(`div`,`bar`,$(`i`))),this.loadE.firstChild.textContent=t,this.loadE.querySelector(`i`).style.width=`${e*100}%`,e>=1&&(this.icon=dw(this.g.station.models),this.loadE.style.opacity=`0`,setTimeout(()=>this.loadE.hidden=!0,650),this.mode())}mode(){let e=this.g.mode,t=e===`walk`||e===`work`||e===`pay`||e===`pc`;document.body.className=`m-`+e,this.close(),this.shade.hidden=e!==`menu`,this.hud.hidden=!t,this.goalE.hidden=e!==`walk`&&e!==`work`,this.queue.hidden=e!==`walk`,this.cardE.hidden=e!==`work`,this.dot.hidden=this.promptE.hidden=this.hintE.hidden=this.wayE.hidden=e!==`walk`,this.belt.hidden=this.acts.hidden=this.views.hidden=e!==`work`,e===`menu`&&this.menu(),e===`pc`&&this.pc(),e===`work`&&(this.knob(),this.card()),this.t=9}open(e){return this.close(),e.classList.add(`on`),this.panel=e,this.root.insertBefore(e,this.toasts),e}close(){this.panel?.remove(),this.panel=null,this.onKey=null,this.shut()}shut(){this.over?.remove(),this.over=null,this.g.paused=!1}overlay(e){this.shut(),e.classList.add(`on`),this.over=e,this.root.insertBefore(e,this.toasts),this.g.paused=!0,document.pointerLockElement&&document.exitPointerLock()}menu(){let e=this.g.save,t=e.day>1||e.served>0,n=$(`div`,``,$(`h1`,``,`街角理发店`),$(`p`,``,t?`第 ${e.day} 天，柜台里有 ${xw(e.money)}，招呼过 ${e.served} 位客人。`:`盘下一家老店，一把椅子，一把剪刀。客人要什么样，你就剪成什么样。`)),r=$(`nav`);n.id=`menu`,t&&r.append(vw(`接着开店`,()=>this.g.start(),``)),r.append(vw(t?`从头再来`:`开店`,()=>{t?this.confirm(`现在的店和钱都会清掉，从第一天重新开始？`,()=>{this.g.newGame(),this.g.start()}):this.g.start()},t?`alt`:``),vw(`设置`,()=>this.settings(),`alt`)),n.append(r);{let e=$(`p`,`ver`,`${fw} 版`),t=$(`a`,``,`更新了什么`);t.href=`../`,e.append(t),n.append(e),pw().then(e=>{e&&this.panel===n&&(t.textContent=`有 ${e} 新版，点这里换`,t.href=`../?v=${encodeURIComponent(e)}`)})}this.open(n)}settings(){let{g:e}=this,t=e.sound,n=$(`div`,`slip mid`);n.id=`set`;let r=$(`input`);r.type=`range`,r.min=`0`,r.max=`1`,r.step=`0.05`,r.value=String(t.volume),r.oninput=()=>{t.setVolume(Number(r.value)),t.click()};let i=$(`input`);i.type=`checkbox`,i.checked=!t.muted,i.onchange=()=>{t.muted=!i.checked};let a=$(`input`);a.type=`checkbox`,a.checked=e.save.guide,a.onchange=()=>{e.setGuide(a.checked),this.knob()};let o=$(`div`,`seg`),s=[[`auto`,`自动`],[`high`,`高`],[`mid`,`中`],[`low`,`低`]],c=s.map(([t,n])=>{let r=vw(n,()=>{e.setQuality(t),l()},``);return o.append(r),r}),l=()=>c.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(s[n][0]===e.save.quality)));l();let u=$(`div`,`keys`);for(let[e,t]of[[`W A S D`,`走路，按住 Shift 快走`],[`E`,`互动、搬货，扫地要按住`],[`左键`,`用手上的工具`],[`右键拖动`,`绕着客人转`],[`1 到 =`,`换工具`],[`Q E`,`换限位梳、转剪刀、换颜色`],[`P`,`拍照存下来`],[`M`,`静音`]])u.append($(`span`,``,e),$(`span`,``,t));n.append($(`h2`,``,`设置`),$(`label`,``,`声音`,i),$(`label`,``,`音量`,r),$(`label`,``,$(`span`,``,`剪发参考线`,$(`small`,``,`关掉以后小费多六成`)),a),$(`div`,`row`,`画质`,o),u,$(`div`,`acts`,vw(`好了`,()=>this.shut()),e.mode===`menu`?null:vw(`存好回到标题`,()=>{this.shut(),e.quit()},`btn plain`))),this.overlay(n)}confirm(e,t){let n=$(`div`,`slip mid`,$(`p`,``,e),$(`div`,`acts`,vw(`对`,()=>{this.shut(),t()}),vw(`算了`,()=>this.shut(),`btn plain`)));n.id=`ask`,this.overlay(n)}toast(e,t=!1,n=``){for(let t of[...this.toasts.children])t.textContent===e&&t.remove();let r=$(`p`,t?`bad`:n,e);for(this.toasts.append(r);this.toasts.children.length>3;)this.toasts.firstChild.remove();setTimeout(()=>r.remove(),3e3)}earn(e,t){this.g.sound.coin(),this.toast(`+${xw(e)}${t?`，小费 ${xw(t)}`:``}`,!1,`cash`)}shake(){this.root.classList.remove(`shake`),this.root.offsetWidth,this.root.classList.add(`shake`)}fade(e){this.fading||(this.fading=!0,this.fadeE.classList.add(`in`),setTimeout(async()=>{await e(),setTimeout(()=>{this.fadeE.classList.remove(`in`),this.fading=!1},120)},300))}fading=!1;card(){let e=this.g.mine,t=this.g.station;if(!e||!t.grader)return;let n=e.who.order,r=$(`ul`);this.parts=[];for(let e of t.grader.parts(t.sim)){let t=$(`span`,`num`),i=$(`i`),a=$(`li`,``,$(`span`,``,this.partName(e,n)),$(`div`,`bar`,i),t);r.append(a),this.parts.push({li:a,v:t,i,key:e.key})}let i=$(`div`,`look`);i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,`他要剪成的样子`),i.hidden=t.seat!==`chair`,t.goalView.frame=i,this.cardE.replaceChildren(i,$(`div`,`info`,$(`header`,``,$(`b`,``,n.cut?n.cut.name:m5(n,e.who.spec)),$(`span`,``,e.who.name)),r)),this.progress()}partName(e,t){return e.key===`dye`?`染成${u8(t.dye).name}`:e.key===`perm`?`烫出卷`:e.key===`wash`?`洗干净`:e.name}progress(){let e=this.g.station;if(!e.grader)return;let t=e.grader.parts(e.sim);for(let e of this.parts){let n=t.find(t=>t.key===e.key);if(!n)continue;let r=Math.min(1,n.ok/.92);e.i.style.width=`${r*100}%`,Sw(e.v,n.short>.3?`短了`:r>=1?`✓`:``),e.li.title=n.key===`dye`||n.key===`perm`||n.key===`wash`?``:`现在 ${i5(n.now)}，要 ${i5(n.goal)}`,e.li.className=n.short>.3?`short`:r>=1?`done`:``}}knob(){let{g:e}=this,t=e.station;if(e.mode!==`work`||!this.icon)return;let n=e.toolList();this.tools.replaceChildren(...n.map((n,r)=>{let i=$(`img`);i.src=this.icon[n],i.alt=``;let a=hw[n],o=a?e.save.stock[a]:0,s=a?$(`em`,o>.01?``:`out`,o>.01?String(Math.ceil(o)):`没了`):null,c=vw(``,()=>t.setTool(n),``);return c.append($(`i`,``,_w[r]),s??``,i,$(`span`,``,pC[n])),c.title=mw[n],c.setAttribute(`aria-pressed`,String(n===t.toolId)),c})),this.shelve(n);let r=[],i=t.toolId;if(i===`clipper`){let n=t.tools.clipper;r.push($(`span`,``,`限位梳`),...gS.map((t,r)=>{let i=vw(t.name,()=>{n.guard=r,e.sound.click(),this.knob()},``);return i.title=t.mm,i.setAttribute(`aria-pressed`,String(r===n.guard)),i}),$(`span`,``,gS[n.guard].mm))}else if(i===`dye`){let n=t.tools.dye;r.push(...l8.filter(e=>e.id!==`grey`).map(t=>{let r=vw(``,()=>{n.color=t.id,e.sound.click(),this.knob()},`dye`);return r.style.background=`#`+new X(t.tip).getHexString(),r.title=t.name,r.setAttribute(`aria-label`,t.name),r.setAttribute(`aria-pressed`,String(n.color===t.id)),r}),$(`span`,``,u8(n.color).name))}else r.push($(`span`,``,mw[i]));this.knobE.replaceChildren(...r),this.washBtn.hidden=!e.has(`wash1`),this.guideBtn.setAttribute(`aria-pressed`,String(t.guide)),this.guideBtn.firstChild.textContent=t.guide?`参考线开`:`参考线关`}shelve(e){let t=[[`hand`,`comb`,`spray`],[`scissors`,`thinning`,`clipper`,`razor`],[`dryer`,`gel`,`duster`],[`dye`,`rod`,`lotion`]],n=e=>t.findIndex(t=>t.includes(e)),r=[...this.tools.children];this.g.station.seat!==`wash`&&e.forEach((t,i)=>{i&&n(t)!==n(e[i-1])&&this.tools.insertBefore($(`div`,`gap`),r[i])}),this.nudge()}nudge(){let e=this.g.goal(),t=[[/花洒/,`shower`],[/洗发水|揉/,`shampoo`],[/染发刷/,`dye`],[/卷发杠|点杠子/,`rod`],[/浇上烫发水/,`lotion`],[/推子/,`clipper`],[/剃刀/,`razor`],[/打薄/,`thinning`],[/剪刀|剪短/,`scissors`],[/喷湿|喷壶/,`spray`],[/吹干|吹风/,`dryer`],[/掸子/,`duster`],[/用手/,`hand`]].find(([t])=>t.test(e))?.[1],n=t?pC[t]:``;for(let e of this.tools.querySelectorAll(`button`))e.classList.toggle(`next`,!!n&&e.querySelector(`span`).textContent===n)}toggleGuide(){this.g.setGuide(!this.g.save.guide),this.g.sound.click(),this.knob()}turnKnob(e){let t=this.g.station;if(t.toolId===`dye`){let n=l8.filter(e=>e.id!==`grey`),r=t.tools.dye;r.color=n[(n.findIndex(e=>e.id===r.color)+e+n.length)%n.length].id,this.g.sound.click(),this.knob()}else t.tools[t.toolId].turn(e)}reveal(e,t){let n=$(`div`,`slip tear mid`);n.id=`reveal`;let r=$(`div`,`rows`);for(let e of t.parts){let t=$(`i`),n=Math.round(e.score*100);t.style.width=n+`%`,r.append($(`div`,`score`,$(`span`,``,e.name),$(`span`,n<60?`bar warn`:`bar`,t),$(`span`,`num`,String(n))))}for(let e of t.notes.slice(0,4))r.append(bw(e,``,`minus`));n.append($(`h2`,``,e.who.name),$(`div`,`big`,yw(t.sat*5)),$(`p`,`line`,t.line),r,$(`div`,`sum`,$(`span`,``,`应收`),$(`span`,``,$(`span`,`num`,xw(t.pay)),t.tip?$(`small`,``,`小费 ${xw(t.tip)}`):null)),$(`div`,`acts`,vw(`去收银`,()=>this.g.afterReveal(),`btn`,`Enter`),t.sat<.93&&!e.redone?vw(`再修一下`,()=>this.g.redo(),`btn plain`):null,vw(`拍照`,()=>this.g.capture(),`btn plain`,`P`))),this.open(n),this.onKey=e=>{e.code===`Enter`&&this.g.afterReveal()}}pay(e){let t=e.result,n=$(`div`,`slip mid`);n.id=`pay`,this.amount=0;let r=$(`b`,`num`),i=$(`p`,`err`),a=()=>Sw(r,xw(this.amount)),o=()=>{let e=this.g.settle(this.amount);e&&(i.textContent=e,this.g.sound.beep(!1),this.shake())},s=()=>{this.amount=0,i.textContent=``,this.g.sound.key(),a()};a();let c=$(`div`,`top`,$(`h2`,``,`${e.who.name}　${Cw(e.who.order)}`),$(`div`,`need`,$(`span`,``,`应收`),$(`span`,`num`,xw(t.pay)))),l=$(`div`,`body`);if(n.append(c,l),this.open(n),e.cash){c.append($(`div`,`need`,$(`span`,``,`客人给了`),$(`span`,`num`,xw(e.given)))),this.g.save.guide&&c.append($(`div`,`need`,$(`span`,``,`要找`),$(`span`,`num`,xw(e.given-t.pay))));let n=$(`div`,`money`);for(let[e,t]of[[50,`#3f6b58`],[20,`#8a5a34`],[10,`#3d5877`],[5,`#6c4a72`],[1,`#c9c5b8`]]){let r=vw(String(e),()=>{this.amount+=e,i.textContent=``,e===1?this.g.sound.coin():this.g.sound.bill(),a()},e===1?`coin`:``);r.style.setProperty(`--c`,t),n.append(r)}l.append($(`div`,`tray`,$(`span`,``,`找零`),r),n,i,$(`div`,`acts`,vw(`给客人`,o,`btn`,`Enter`),vw(`重点`,s,`btn plain`))),this.onKey=e=>{e.code===`Enter`?o():e.code===`Backspace`&&s()}}else{let e=e=>{this.amount<1e5&&(this.amount=this.amount*10+e),i.textContent=``,this.g.sound.key(),a()},t=()=>{this.amount=Math.floor(this.amount/10),this.g.sound.key(),a()},n=$(`div`,`keys`);for(let t of[1,2,3,4,5,6,7,8,9])n.append(vw(String(t),()=>e(t),``));n.append(vw(`清`,s,``),vw(`0`,()=>e(0),``),vw(`退`,t,``)),l.append($(`div`,`tray`,$(`span`,``,`刷卡`),r),n,i,$(`div`,`acts`,vw(`刷卡`,o,`btn`,`Enter`))),this.onKey=n=>{/^(Digit|Numpad)\d$/.test(n.code)?e(Number(n.code.slice(-1))):n.code===`Backspace`?t():(n.code===`Enter`||n.code===`NumpadEnter`)&&o()}}}pc(){let{g:e}=this,t=e.save,n=$(`div`,`slip mid`),r=$(`nav`),i=$(`main`);n.id=`pc`;let a=()=>{let e=i.scrollTop;this.pc(),this.panel.querySelector(`main`).scrollTop=e};r.append($(`div`,`purse`,$(`b`,`num`,xw(t.money)),$(`span`,``,yw(t.stars))));for(let[t,n]of[[`stock`,`进货`],[`gear`,`设备`],[`staff`,`伙计`],[`price`,`价目`],[`book`,`账本`]]){let i=vw(n,()=>{this.tab=t,e.sound.click(),this.pc()},``);i.setAttribute(`role`,`tab`),i.setAttribute(`aria-selected`,String(this.tab===t)),r.append(i)}r.append(vw(`离开电脑`,()=>e.setMode(`walk`),``,`Esc`));let o=e=>h5.find(t=>t.id===e).name,s=(n,r)=>t.stars<n?`口碑到 ${n} 星才行`:r&&!e.has(r)?`先买${o(r)}`:``,c=(e,t=``)=>{i.append($(`h2`,``,e)),t&&i.append($(`p`,`note`,t))},l=(e=`grid`)=>{let t=$(`div`,e);return i.append(t),t},u=e=>{let t=$(`div`,`item${e.pic?` pic`:``}${e.own?` own`:``}`);if(e.pic&&this.icon){let n=$(`img`);n.src=this.icon[e.pic],n.alt=``,t.append(n)}return t.append($(`b`,``,e.name),$(`p`,``,e.desc,e.why?$(`span`,`why`,` ${e.why}`):null),$(`div`,`foot`,...e.foot)),t};if(this.tab===`stock`){c(`进货`,`下单以后货送到门口，搬到右边墙的架子上才能用。`);let n=l(`grid two`),r={shampoo:`shampoo`,gel:`gel`,dye:`dye`,perm:`lotion`};for(let i of Object.keys(g5)){let s=g5[i],c=s.need&&!e.has(s.need)?`先买${o(s.need)}`:``,l=t.boxes.filter(e=>e===i).length,d=Math.ceil(t.stock[i]),f=vw(`${xw(s.price)} 买 ${s.pack} ${s.unit}`,()=>{e.orderStock(i),a()}),p=$(`div`,`pips`);f.disabled=!!c||t.money<s.price;for(let e=0;e<Math.max(8,Math.min(16,d));e++)p.append($(`i`,e<d?`f`:e<d+l*s.pack?`w`:``));n.append(u({pic:r[i],name:s.name,desc:`还有 ${d} ${s.unit}${l?`，路上 ${l} 箱`:``}`,why:c,foot:[p,f]}))}}else if(this.tab===`gear`){c(`设备`);let n={wash1:`shower`,color:`dye`,perm:`rod`,scissors2:`scissors`,clipper2:`clipper`,dryer2:`dryer`};for(let[r,o]of[[`service`,`开新服务`],[`tool`,`更好的家伙`],[`room`,`店面`]]){i.append($(`h3`,``,o));let c=l(r===`room`?`grid`:`grid two`);for(let i of h5.filter(e=>e.kind===r)){let r=e.has(i.id),o=r?``:s(i.star,i.need),l=vw(xw(i.price),()=>{e.buy(i.id),a()});l.disabled=!!o||t.money<i.price,c.append(u({pic:n[i.id],name:i.name,desc:i.desc,why:o,own:r,foot:[r?$(`span`,`own`,`已经有了`):l]}))}}}else if(this.tab===`staff`){c(`伙计`,`伙计每天打烊时领工钱。手艺越高，活越快越好，工钱也多一点。`);let n=l(`grid two`);for(let r of v5){let i=_5[r],o=t.staff[r];if(o){let s=vw(o.level>=5?`手艺到顶了`:`培训 ${xw(y5(o.level))}`,()=>{e.train(r),a()}),c=$(`div`,`pips`);for(let e=0;e<5;e++)c.append($(`i`,e<o.level?`f`:``));s.disabled=o.level>=5||t.money<y5(o.level),n.append(u({name:`${o.name}，${i.name}`,desc:`手艺 ${o.level} 级，一天 ${xw(i.wage*(1+.25*(o.level-1)))}`,foot:[c,$(`span`,``,s,` `,vw(`辞退`,()=>this.confirm(`让${o.name}走？雇他的钱不退。`,()=>{e.fire(r),this.pc()}),`btn plain`))]}))}else{let o=s(i.star,i.need),c=vw(`雇一位 ${xw(i.fee)}`,()=>{e.hire(r),a()});c.disabled=!!o||t.money<i.fee,n.append(u({name:i.name,desc:i.desc,why:o,foot:[$(`span`,``,`一天 ${xw(i.wage)}`),c]}))}}}else if(this.tab===`price`){c(`价目`,`定得贵，来的人少，也更挑；定得便宜，门口排队，就是累。`);let n=l(`prices`),r=w5(t),i=[...i8.map(e=>[e.id,e.name]),[`wash`,`洗头`],[`beard`,`修面`],[`brow`,`修眉`],[`dye`,`染发`],[`perm`,`烫卷`]];for(let[o,s]of i){let i=t.price[o]??1,c=n=>{t.price[o]=Math.round(Math.min(1.8,Math.max(.6,n))*20)/20,e.sound.key(),e.repriced(),a()};n.append($(`div`,`price`,$(`b`,``,s),$(`span`,i>1.25?`hi`:i<.85?`lo`:``,i>1.25?`偏贵`:i<.85?`便宜`:`街坊能接受`),$(`span`,`step`,vw(`−`,()=>c(i-.05),``),$(`b`,`num`,xw(r[o])),vw(`+`,()=>c(i+.05),``))))}}else{let n=e.tally,r=$(`div`,`rows`,bw(`今天接待`,`${n.cuts} 位`),bw(`今天收入`,xw(n.income+n.tips)),bw(`今天买东西`,xw(-n.buy)),bw(`打烊要交房租`,xw(-T5(t))),bw(`打烊要发工钱`,xw(-E5(t)))),a=$(`div`,`rows`,bw(`一共招呼过`,`${t.served} 位`),bw(`一共赚过`,xw(t.earned)),bw(`最好的一天`,xw(t.best)),bw(`口碑`,`${t.stars.toFixed(1)} 星`));c(`账本`),i.append($(`div`,`book`,r,a))}n.append(r,i),this.open(n)}report(e){let{g:t}=this,n=t.save,r=$(`div`,`slip tear mid`),i=e.income+e.tips-e.buy-e.lost-e.rent-e.wage-e.tea,a=e.sats.length?e.sats.reduce((e,t)=>e+t,0)/e.sats.length:0,o=$(`div`,`rows`,bw(`接待 ${e.cuts} 位`,xw(e.income)),bw(`小费`,xw(e.tips)),e.angry.length?bw(`气走 ${e.angry.length} 位`,`没收到钱`,`minus`):null,e.lost?bw(`找错钱`,xw(-e.lost),`minus`):null,e.buy?bw(`进货、添置`,xw(-e.buy)):null,bw(`房租`,xw(-e.rent)),e.wage?bw(`工钱`,xw(-e.wage)):null,e.tea?bw(`茶水`,xw(-e.tea)):null);r.id=`report`;let s=n.stars-e.stars0;r.append($(`h2`,``,`第 ${n.day} 天打烊`),$(`p`,`mark`,yw(n.stars)),$(`p`,`mark`,`${s>.02?`口碑涨了一点`:s<-.02?`口碑掉了一点`:`口碑没什么变化`}${e.cuts?`，客人平均给 ${(a*5).toFixed(1)} 星`:``}`),o,...e.angry.slice(0,2).map(e=>$(`p`,`mark`,`${e.name}留了差评：“${e.text}”`)),$(`div`,`sum`,$(`span`,``,i>=0?`今天净赚`:`今天亏了`),$(`span`,`num`,xw(Math.abs(i)))),$(`p`,`mark`,n.money<0?`柜台欠着 ${xw(-n.money)}，房东说再缓你几天。`:`柜台里有 ${xw(n.money)}`),$(`div`,`acts`,vw(`第二天`,()=>t.nextDay(),`btn`,`Enter`))),this.open(r),this.onKey=e=>{e.code===`Enter`&&t.nextDay()}}update(e){let{g:t}=this,n=t.mode;(this.t+=e)>.2&&(this.t=0,this.slow());let r=this.shown;if(this.shown+=(t.save.money-r)*Math.min(1,e*9),Math.abs(t.save.money-this.shown)<.6&&(this.shown=t.save.money),Sw(this.money,xw(this.shown)),Sw(this.time,t.time24),n===`walk`){let e=t.prompt;if(this.promptE.hidden=!e,e){let n=e.text+(e.hold?`|`:``);this.promptE.dataset.k!==n&&(this.promptE.dataset.k=n,this.promptE.replaceChildren($(`span`,``,$(`kbd`,``,`E`),(e.hold?`按住`:``)+e.text),e.hold?$(`div`,`bar`,$(`i`)):``));let r=this.promptE.querySelector(`i`);r&&e.hold&&(r.style.width=`${t.holdT/e.hold*100}%`)}}if(n===`walk`){this.point();let e=t.carrying?`b`:`a`;this.hintE.dataset.k!==e&&(this.hintE.dataset.k=e,this.hintE.replaceChildren($(`span`,``,$(`kbd`,``,`Shift`),`快走`),e===`b`?$(`span`,``,$(`kbd`,``,`Q`),`先放地上`):``)),this.hintE.classList.toggle(`run`,t.keys.has(`ShiftLeft`)||t.keys.has(`ShiftRight`))}document.body.classList.toggle(`tooling`,n===`work`&&t.station.pointer.inside&&!this.over),this.speak()}point(){let{g:e}=this,t=e.way,n=this.wayE,r=e.stage.camera;if(n.hidden=!t||!!e.prompt,!t||e.prompt)return;let i=this.v.copy(t).applyMatrix4(r.matrixWorldInverse),a=innerWidth,o=innerHeight,s=i.z>-.5;i.z=Math.min(i.z,-.5),i.applyMatrix4(r.projectionMatrix),s&&(i.x=(Math.sign(i.x)||1)*3,i.y=0);let c=Math.abs(i.x)>.93||Math.abs(i.y)>.8,l=Math.max(-.93,Math.min(.93,i.x)),u=Math.max(-.7,Math.min(.72,i.y));n.style.transform=`translate(${(l*.5+.5)*a|0}px, ${(.5-u*.5)*o|0}px) rotate(${c?Math.atan2(-(i.y-u)*o,(i.x-l)*a)-Math.PI/2:0}rad)`}slow(){let{g:e}=this,t=e.station,n=e.save;Sw(this.day,`第 ${n.day} 天`);let r=n.stars.toFixed(2);if(this.star.dataset.v!==r&&(this.star.dataset.v=r,this.star.replaceChildren(yw(n.stars))),Sw(this.goalE,e.goal()),e.mode===`work`&&this.nudge(),e.mode===`walk`&&this.waiters(),e.mode===`work`){this.progress(),Sw(this.capeBtn.firstChild,t.cape.state===`off`?`围上围布`:`拿下围布`),Sw(this.washBtn.firstChild,t.seat===`chair`?`去洗头床`:`回理发椅`),this.capeBtn.hidden=t.seat===`wash`;let e=hw[t.toolId];if(e){let t=this.tools.querySelector(`[aria-pressed=true] em`);t&&(t.textContent=n.stock[e]>.01?String(Math.ceil(n.stock[e])):`没了`)}}this.debugE.hidden||this.debugText()}waiters(){let e=this.g.guests.filter(e=>e.asked&&(e.state===`wait`||e.state===`pay`||e.state===`chair`||e.state===`wash`)),t=e.map(e=>e.who.name+e.state).join();this.queue.dataset.k!==t&&(this.queue.dataset.k=t,this.queue.replaceChildren(...e.map(e=>$(`li`,`plate`,$(`div`,``,$(`span`,``,e.who.name),$(`small`,``,e.state===`pay`?`等着付钱`:e.state===`wait`?Cw(e.who.order):e.by===`staff`||e.state===`wash`?`伙计在弄`:`坐好了`)),e.state===`wait`?$(`div`,`bar`,$(`i`)):null)))),e.forEach((e,t)=>{let n=this.queue.children[t]?.querySelector(`i`);if(n){let t=e.patience/e.patienceMax;n.style.width=`${t*100}%`,n.parentElement.classList.toggle(`warn`,t<.35)}})}v=new q;speak(){let{g:e}=this,t=e.stage.camera,n=innerWidth,r=innerHeight;for(let i of e.guests){let a=this.bubbles.get(i);if(!(i.bubbleT>0&&e.mode!==`menu`&&!(e.mode===`reveal`&&this.panel)&&e.mode!==`pc`&&e.mode!==`report`)){a&&(a.remove(),this.bubbles.delete(i));continue}a||(a=$(`div`,`say`),this.root.insertBefore(a,this.toasts),this.bubbles.set(i,a)),Sw(a,i.bubble);let o=e.mode===`work`||e.mode===`reveal`;i.a.p.headWorld(this.v),o||(this.v.y+=1.7);let s=this.v.distanceTo(t.position);if(this.v.project(t),this.v.z>1||!o&&s>60||o&&i!==e.mine){a.hidden=!0;continue}a.hidden=!1,a.classList.toggle(`left`,o);let c=(this.v.x*.5+.5)*n,l=(.5-this.v.y*.5)*r,u=a.offsetWidth,d=a.offsetHeight,f=o?Math.min(n-u-310,c+r*.2):Math.max(8,Math.min(n-u-8,c-30)),p=Math.max(8,Math.min(r-d-130,o?l-r*.16:l-d-6));a.style.transform=`translate(${f|0}px, ${p|0}px)`}for(let[t,n]of this.bubbles)e.guests.includes(t)||(n.remove(),this.bubbles.delete(t))}bind(){let{g:e,canvas:t}=this,n=()=>e.station,r=e=>{n().pointer.ndc.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),n().pointer.inside=!0};addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`pointerdown`,i=>{if(t.focus(),!this.over){if(e.mode===`walk`){if(i.button===0){if(document.pointerLockElement)e.use();else{this.drag={x:i.clientX,y:i.clientY,b:0};try{t.requestPointerLock()?.catch?.(()=>{})}catch{}}}}else if(e.mode===`work`){r(i);try{t.setPointerCapture(i.pointerId)}catch{}i.button===0?n().pointer.down=n().pointer.pressed=!0:this.drag={x:i.clientX,y:i.clientY,b:i.button}}}}),t.addEventListener(`pointermove`,t=>{this.over||(e.mode===`walk`?document.pointerLockElement?e.turn(t.movementX,t.movementY):this.drag&&(e.turn(this.drag.x-t.clientX,this.drag.y-t.clientY),e.turn((t.clientX-this.drag.x)*2,(t.clientY-this.drag.y)*2),this.drag.x=t.clientX,this.drag.y=t.clientY):e.mode===`work`&&(r(t),this.drag&&(n().orbit(t.clientX-this.drag.x,t.clientY-this.drag.y),this.drag.x=t.clientX,this.drag.y=t.clientY)))});let i=e=>{e.button===0&&(n().pointer.down=!1),this.drag=null};addEventListener(`pointerup`,i),addEventListener(`pointercancel`,i),t.addEventListener(`pointerleave`,()=>{n().pointer.down||(n().pointer.inside=!1)}),t.addEventListener(`wheel`,t=>{t.preventDefault(),e.mode===`work`&&(t.shiftKey?this.turnKnob(t.deltaY>0?-1:1):n().zoom(t.deltaY))},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement?this.drag=null:(this.lockLost=performance.now(),e.mode===`walk`&&!this.over&&document.hasFocus()&&this.settings())}),addEventListener(`blur`,()=>{e.keys.clear(),n().pointer.down=!1,this.drag=null}),addEventListener(`keyup`,t=>e.keys.delete(t.code)),addEventListener(`keydown`,t=>{if(t.ctrlKey||t.metaKey||t.altKey||!this.loadE.hidden&&e.mode===`menu`&&this.loadE.style.opacity!==`0`)return;let r=e.mode;if(t.target.tagName===`INPUT`&&t.code!==`Escape`)return;if(t.code===`Backquote`){this.debugE.hidden=!this.debugE.hidden,this.debugE.hidden||this.debugPanel();return}if(t.code===`KeyM`){e.sound.muted=!e.sound.muted,this.toast(e.sound.muted?`静音`:`声音开了`);return}if(t.code===`KeyP`&&r!==`menu`)return e.capture();if(t.code===`Escape`){this.over?performance.now()-this.lockLost>250&&this.shut():r===`work`?e.stepAway():r===`pc`?e.setMode(`walk`):r===`pay`?(e.paying=null,e.setMode(`walk`)):r===`walk`&&this.settings();return}if(this.over)return;if(/^(Arrow|Space|Tab)/.test(t.code)&&t.preventDefault(),this.onKey&&!t.repeat){if(t.target.tagName===`BUTTON`&&t.code===`Enter`)return;this.onKey(t);return}if(r===`walk`){e.keys.add(t.code),t.code===`KeyE`&&!t.repeat&&e.use(),t.code===`KeyQ`&&!t.repeat&&e.putFloor();return}if(r!==`work`||t.repeat)return;let i=gw.indexOf(t.code),a=e.toolList();i>=0&&a[i]?n().setTool(a[i]):t.code===`KeyQ`?this.turnKnob(-1):t.code===`KeyE`?this.turnKnob(1):t.code===`KeyC`?e.toggleCape():t.code===`KeyV`?e.toggleWash():t.code===`KeyG`?this.toggleGuide():t.code===`Enter`?e.finish():t.code===`KeyA`||t.code===`ArrowLeft`?n().orbit(130,0):t.code===`KeyD`||t.code===`ArrowRight`?n().orbit(-130,0):t.code===`KeyW`||t.code===`ArrowUp`?n().orbit(0,60):(t.code===`KeyS`||t.code===`ArrowDown`)&&n().orbit(0,-60)})}dbg=$(`pre`);debugPanel(){let{g:e}=this,t=e.station.sim.tuning,n=this.debugE;n.replaceChildren(this.dbg);for(let[r,i]of[[`gravity`,`重力`],[`stiffness`,`硬度`],[`damping`,`阻尼`]]){let a=$(`input`),o=$(`span`,``,String(t[r])),[s,c,l]=ob[r];a.type=`range`,a.min=String(s),a.max=String(c),a.step=String(l),a.value=String(t[r]),a.oninput=()=>{t[r]=Number(a.value),o.textContent=a.value,e.station.sim.wakeAll()},n.append($(`label`,``,i,a,o))}n.append(vw(`加 1000 元`,()=>{e.save.money+=1e3},``),vw(`口碑加 1`,()=>{e.save.stars=Math.min(5,e.save.stars+1)},``),vw(`来一位客人`,()=>void e.spawn(),``)),this.debugText()}debugText(){let{g:e}=this,t=e.station.sim.stats,n=e.stage.renderer.info;Sw(this.dbg,`${e.fps.toFixed(0)} 帧/秒，画质 ${e.stage.quality}，头发 ${e.hairDensity.toFixed(1)}
物理 ${t.ms.toFixed(1)} 毫秒，醒着 ${t.rootedAwake}/${t.rooted}
碎发 ${t.looseActive}+${t.looseAsleep}，身上 ${t.onBody}
三角形 ${(n.render.triangles/1e4).toFixed(0)} 万，绘制 ${n.render.calls}`)}};{let e=window.fetch.bind(window);window.fetch=async(t,n)=>{let r=t instanceof Request?t.url:String(t);if(!/\.(glb|bin)$/.test(r))return e(t,n);let i=await e(r+`.z`);return!i.ok||!i.body?i:new Response(i.body.pipeThrough(new DecompressionStream(`gzip`)),{status:200,headers:{"Content-Type":`application/octet-stream`}})}}var Tw=document.querySelector(`#stage`),Ew=document.querySelector(`#ui`);try{let e=new aw(Tw),t=e.ui=new ww(Ew,Tw,e);await e.load((e,n)=>t.loading(e,n)),e.run(),location.hash===`#test`&&(window.game=e)}catch(e){console.error(e);let t=document.createElement(`p`);t.style.cssText=`position:fixed;inset:0;margin:0;display:grid;place-content:center;font-size:18px;text-align:center;padding:24px;background:#101a17;color:#efe6d2;z-index:9`,t.textContent=`游戏没能启动：${e.message}。请用最新版 Chrome 或 Edge 打开，并确认浏览器开启了硬件加速。`,document.body.append(t)}