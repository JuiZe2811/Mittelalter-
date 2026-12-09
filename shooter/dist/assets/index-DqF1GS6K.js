var Jd=Object.defineProperty;var Qd=(s,t,e)=>t in s?Jd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var v=(s,t,e)=>Qd(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ql="187",jd=0,Hc=1,t0=2,ur=1,e0=2,lr=3,os=0,Tn=1,ze=2,Us=0,Fs=1,Wn=2,Vc=3,Wc=4,n0=5,Ps=100,i0=101,s0=102,r0=103,o0=104,a0=200,l0=201,c0=202,h0=203,Nu=204,Uu=205,u0=206,d0=207,f0=208,p0=209,m0=210,g0=211,v0=212,x0=213,y0=214,el=0,nl=1,il=2,mr=3,sl=4,rl=5,ol=6,al=7,jl=0,M0=1,_0=2,di=0,Fu=1,zu=2,ku=3,Ou=4,Bu=5,Gu=6,Hu=7,Xc="attached",b0="detached",Vu=300,ks=301,gr=302,ia=303,sa=304,vr=1e3,Un=1001,ll=1002,an=1003,S0=1004,Nr=1005,ke=1006,ra=1007,ei=1008,bn=1009,Wu=1010,Xu=1011,xr=1012,tc=1013,fi=1014,Hn=1015,Xn=1016,ec=1017,nc=1018,Os=1020,qu=35902,Yu=35899,Ku=1021,$u=1022,wn=1023,qi=1026,Hi=1027,ic=1028,sc=1029,as=1030,rc=1031,oc=1033,Mo=33776,_o=33777,bo=33778,So=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,vl=37489,Ro=37490,xl=37491,yl=37808,Ml=37809,_l=37810,bl=37811,Sl=37812,wl=37813,Tl=37814,El=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Ll=37820,Il=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,zl=36284,Co=36285,kl=36286,w0=3200,Po=0,T0=1,Qn="",qe="srgb",Lo="srgb-linear",Io="linear",Me="srgb",oa=7680,E0=519,A0=512,R0=513,C0=514,Zu=515,P0=516,L0=517,Ju=518,Qu=519,I0=35044,Ls=35048,qc="300 es",ni=2e3,yr=2001;function D0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Do(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function N0(){const s=Do("canvas");return s.style.display="block",s}const Yc={};function Kc(...s){const t="THREE."+s.shift();console.log(t,...s)}function ju(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=ju(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ve(...s){s=ju(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function wo(...s){const t=s.join(" ");t in Yc||(Yc[t]=!0,qt(...s))}function U0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const F0={[el]:el,[il]:ol,[sl]:sl,[mr]:rl,[nl]:nl,[ol]:il,[al]:al,[rl]:mr};class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,Ol=180/Math.PI;function hs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function z0(s,t){return(s%t+t)%t}function la(s,t,e){return(1-e)*s+e*t}function k0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ac(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O0(s,t){if(t.constructor===Float32Array)return s;const e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function B0(s,t){if(t.constructor===Float32Array)return s;const e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Ac=class Ac{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ac.prototype.isVector2=!0;let at=Ac;class $e{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){const y=Math.acos(g),M=Math.sin(y);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+x*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+x*a;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rc=class Rc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;let S=Rc;const ca=new S,$c=new $e,Cc=class Cc{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],M=i[4],b=i[7],T=i[2],E=i[5],_=i[8];return r[0]=o*x+a*y+l*T,r[3]=o*g+a*M+l*E,r[6]=o*p+a*b+l*_,r[1]=c*x+h*y+u*T,r[4]=c*g+h*M+u*E,r[7]=c*p+h*b+u*_,r[2]=d*x+f*y+m*T,r[5]=d*g+f*M+m*E,r[8]=d*p+f*b+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ha.makeScale(t,e)),this}rotate(t){return wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;let $t=Cc;const ha=new $t,Zc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){const s={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?Io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Lo]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}const ue=G0();function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fs;class H0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Do("canvas")),fs.width=t.width,fs.height=t.height;const i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Do("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let V0=0;class lc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ua(i[o].image)):r.push(ua(i[o]))}else r=ua(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ua(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?H0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let W0=0;const da=new S;class vn extends cs{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=Un,i=Un,r=ke,o=ei,a=wn,l=bn,c=vn.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=hs(),this.name="",this.source=new lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Vu;vn.DEFAULT_ANISOTROPY=1;const Pc=class Pc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,b=(f+1)/2,T=(p+1)/2,E=(h+d)/4,_=(u+x)/4,w=(m+g)/4;return M>b&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=_/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pc.prototype.isVector4=!0;let _e=Pc;class X0 extends cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new lc(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends X0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class td extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class q0 extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const qo=class qo{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,m,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y0,t,K0)}lookAt(t,e,n){const i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ci.crossVectors(n,Cn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ci.crossVectors(n,Cn)),Ci.normalize(),Ur.crossVectors(Cn,Ci),i[0]=Ci.x,i[4]=Ur.x,i[8]=Cn.x,i[1]=Ci.y,i[5]=Ur.y,i[9]=Cn.y,i[2]=Ci.z,i[6]=Ur.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],M=n[7],b=n[11],T=n[15],E=i[0],_=i[4],w=i[8],L=i[12],R=i[1],P=i[5],D=i[9],O=i[13],N=i[2],k=i[6],W=i[10],B=i[14],it=i[3],Y=i[7],j=i[11],K=i[15];return r[0]=o*E+a*R+l*N+c*it,r[4]=o*_+a*P+l*k+c*Y,r[8]=o*w+a*D+l*W+c*j,r[12]=o*L+a*O+l*B+c*K,r[1]=h*E+u*R+d*N+f*it,r[5]=h*_+u*P+d*k+f*Y,r[9]=h*w+u*D+d*W+f*j,r[13]=h*L+u*O+d*B+f*K,r[2]=m*E+x*R+g*N+p*it,r[6]=m*_+x*P+g*k+p*Y,r[10]=m*w+x*D+g*W+p*j,r[14]=m*L+x*O+g*B+p*K,r[3]=y*E+M*R+b*N+T*it,r[7]=y*_+M*P+b*k+T*Y,r[11]=y*w+M*D+b*W+T*j,r[15]=y*L+M*O+b*B+T*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],y=l*f-c*d,M=a*f-c*u,b=a*d-l*u,T=o*f-c*h,E=o*d-l*h,_=o*u-a*h;return e*(x*y-g*M+p*b)-n*(m*y-g*T+p*E)+i*(m*M-x*T+p*_)-r*(m*b-x*E+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=e*a-n*o,M=e*l-i*o,b=e*c-r*o,T=n*l-i*a,E=n*c-r*a,_=i*c-r*l,w=h*x-u*m,L=h*g-d*m,R=h*p-f*m,P=u*g-d*x,D=u*p-f*x,O=d*p-f*g,N=y*O-M*D+b*P+T*R-E*L+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/N;return t[0]=(a*O-l*D+c*P)*k,t[1]=(i*D-n*O-r*P)*k,t[2]=(x*_-g*E+p*T)*k,t[3]=(d*E-u*_-f*T)*k,t[4]=(l*R-o*O-c*L)*k,t[5]=(e*O-i*R+r*L)*k,t[6]=(g*b-m*_-p*M)*k,t[7]=(h*_-d*b+f*M)*k,t[8]=(o*D-a*R+c*w)*k,t[9]=(n*R-e*D-r*w)*k,t[10]=(m*E-x*b+p*y)*k,t[11]=(u*b-h*E-f*y)*k,t[12]=(a*L-o*P-l*w)*k,t[13]=(e*P-n*L+i*w)*k,t[14]=(x*M-m*T-g*y)*k,t[15]=(h*T-u*M+d*y)*k,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,M=l*h,b=l*u,T=n.x,E=n.y,_=n.z;return i[0]=(1-(x+p))*T,i[1]=(f+b)*T,i[2]=(m-M)*T,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(d+p))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(m+M)*_,i[9]=(g-y)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ps.set(i[0],i[1],i[2]).length();const a=ps.set(i[4],i[5],i[6]).length(),l=ps.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Kn.copy(this);const c=1/o,h=1/a,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ni,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ni)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===yr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ni,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ni)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===yr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qo.prototype.isMatrix4=!0;let Wt=qo;const ps=new S,Kn=new Wt,Y0=new S(0,0,0),K0=new S(1,1,1),Ci=new S,Ur=new S,Cn=new S,Qc=new Wt,jc=new $e;class yn{constructor(t=0,e=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jc.setFromEuler(this),this.setFromQuaternion(jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $0=0;const th=new S,ms=new $e,vi=new Wt,Fr=new S,Ks=new S,Z0=new S,J0=new $e,eh=new S(1,0,0),nh=new S(0,1,0),ih=new S(0,0,1),sh={type:"added"},Q0={type:"removed"},gs={type:"childadded",child:null},fa={type:"childremoved",child:null};class Ke extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new S,e=new yn,n=new $e,i=new S(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new $t}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Ks,Fr,this.up):vi.lookAt(Fr,Ks,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(vi),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),gs.child=t,this.dispatchEvent(gs),gs.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,J0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ke.DEFAULT_UP=new S(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class de extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j0={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ma(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=z0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ue.workingToColorSpace(mn.copy(this),t),Math.round(re(mn.r*255,0,255))*65536+Math.round(re(mn.g*255,0,255))*256+Math.round(re(mn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,r=mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=qe){ue.workingToColorSpace(mn.copy(this),t);const e=mn.r,n=mn.g,i=mn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(zr);const n=la(Pi.h,zr.h,e),i=la(Pi.s,zr.s,e),r=la(Pi.l,zr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Pt;Pt.NAMES=nd;class cc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new cc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bl extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const $n=new S,xi=new S,ga=new S,yi=new S,vs=new S,xs=new S,rh=new S,va=new S,xa=new S,ya=new S,Ma=new _e,_a=new _e,ba=new _e;class jn{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$n.subVectors(t,e),i.cross($n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){$n.subVectors(i,e),xi.subVectors(n,e),ga.subVectors(t,e);const o=$n.dot($n),a=$n.dot(xi),l=$n.dot(ga),c=xi.dot(xi),h=xi.dot(ga),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ma.setScalar(0),_a.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,n,i){return $n.subVectors(n,e),xi.subVectors(t,e),$n.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;vs.subVectors(i,n),xs.subVectors(r,n),va.subVectors(t,n);const l=vs.dot(va),c=xs.dot(va);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,i);const h=vs.dot(xa),u=xs.dot(xa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(vs,o);ya.subVectors(t,r);const f=vs.dot(ya),m=xs.dot(ya);if(m>=0&&f<=m)return e.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(xs,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return rh.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(rh,a);const p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(vs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ln{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Or.subVectors(this.max,$s),ys.subVectors(t.a,$s),Ms.subVectors(t.b,$s),_s.subVectors(t.c,$s),Li.subVectors(Ms,ys),Ii.subVectors(_s,Ms),Ji.subVectors(ys,_s);let e=[0,-Li.z,Li.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Li.z,0,-Li.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Li.y,Li.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return!Sa(e,ys,Ms,_s,Or)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,ys,Ms,_s,Or))?!1:(Br.crossVectors(Li,Ii),e=[Br.x,Br.y,Br.z],Sa(e,ys,Ms,_s,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Mi=[new S,new S,new S,new S,new S,new S,new S,new S],Zn=new S,kr=new ln,ys=new S,Ms=new S,_s=new S,Li=new S,Ii=new S,Ji=new S,$s=new S,Or=new S,Br=new S,Qi=new S;function Sa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Qi.fromArray(s,r);const a=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ve=new S,Gr=new at;let tf=0;class De extends cs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=I0,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):O0(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):B0(t,this.array)}}class No extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class id extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}const ef=new ln,Zs=new S,wa=new S;class us{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(wa)),this.expandByPoint(Zs.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let nf=0;const kn=new Wt,Ta=new Ke,bs=new S,Pn=new ln,Js=new ln,tn=new S;class Pe extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(D0(t)?id:No)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Pn.min,Js.min),Pn.expandByPoint(tn),tn.addVectors(Pn.max,Js.max),Pn.expandByPoint(tn)):(Pn.expandByPoint(Js.min),Pn.expandByPoint(Js.max))}Pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),tn.add(bs)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new S,l[L]=new S;const h=new S,u=new S,d=new S,f=new at,m=new at,x=new at,g=new S,p=new S;function y(L,R,P){c[L]=c[R]=c[P]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(f),x.sub(f);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(D),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),a[L].add(g),a[R].add(g),a[P].add(g),l[L].add(p),l[R].add(p),l[P].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,R=M.length;L<R;++L){const P=M[L],D=P.start,O=P.count;for(let N=D,k=D+O;N<k;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new S,T=new S,E=new S,_=new S;function w(L){E.fromBufferAttribute(i,L),_.copy(E);const R=a[L];b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(_,R);const D=T.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,R=n.count;L<R;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new S,r=new S,o=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new De(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ea=new S,sf=new S,rf=new $t;class ki{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ea.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Ea),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rf.getNormalMatrix(t),i=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let of=0;class Ws extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Fs,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Uu,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const _i=new S,Aa=new S,Hr=new S,Vr=new S;class sd{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Aa.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Aa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=Vr.dot(this.direction),l=-Vr.dot(Hr),c=Vr.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Aa).addScaledVector(Hr,d),f}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),i=_i.dot(_i)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=n.x-o.x,y=n.y-o.y,M=n.z-o.z,b=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let _,w,L,R,P,D,O,N,k,W,B,it;if(b>=T&&b>=E?(L=l,D=u,k=m,it=p,l>=0?(_=c,w=h,R=d,P=f,O=x,N=g,W=y,B=M):(_=h,w=c,R=f,P=d,O=g,N=x,W=M,B=y)):T>=E?(L=c,D=d,k=x,it=y,c>=0?(_=h,w=l,R=f,P=u,O=g,N=m,W=M,B=p):(_=l,w=h,R=u,P=f,O=m,N=g,W=p,B=M)):(L=h,D=f,k=g,it=M,h>=0?(_=l,w=c,R=u,P=d,O=m,N=x,W=p,B=y):(_=c,w=l,R=d,P=u,O=x,N=m,W=y,B=p)),L===0)return null;const Y=_/L,j=w/L,K=1/L,rt=R-Y*D,st=P-j*D,G=O-Y*k,lt=N-j*k,wt=W-Y*it,Gt=B-j*it,Tt=wt*lt-Gt*G,Ht=rt*Gt-st*wt,Ae=G*st-lt*rt;if(i){if(Tt<0||Ht<0||Ae<0)return null}else if((Tt<0||Ht<0||Ae<0)&&(Tt>0||Ht>0||Ae>0))return null;const Xt=Tt+Ht+Ae;if(Xt===0)return null;const ie=K*(Tt*D+Ht*k+Ae*it);return(Xt>0?ie<0:ie>0)?null:this.at(ie/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class si extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oh=new Wt,ji=new sd,Wr=new us,ah=new S,Xr=new S,qr=new S,Yr=new S,Ra=new S,Kr=new S,lh=new S,$r=new S;class Ot extends Ke{constructor(t=new Pe,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ra.fromBufferAttribute(u,t),o?Kr.addScaledVector(Ra,h):Kr.addScaledVector(Ra.sub(e),h))}e.add(Kr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Wr.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Wr,ah)===null||ji.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(oh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,T=M;b<T;b+=3){const E=a.getX(b),_=a.getX(b+1),w=a.getX(b+2);i=Zr(this,p,t,n,c,h,u,E,_,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const y=a.getX(g),M=a.getX(g+1),b=a.getX(g+2);i=Zr(this,o,t,n,c,h,u,y,M,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,T=M;b<T;b+=3){const E=b,_=b+1,w=b+2;i=Zr(this,p,t,n,c,h,u,E,_,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const y=g,M=g+1,b=g+2;i=Zr(this,o,t,n,c,h,u,y,M,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function af(s,t,e,n,i,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===os,a),l===null)return null;$r.copy(a),$r.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:s}}function Zr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Xr),s.getVertexPosition(l,qr),s.getVertexPosition(c,Yr);const h=af(s,t,e,n,Xr,qr,Yr,lh);if(h){const u=new S;jn.getBarycoord(lh,Xr,qr,Yr,u),i&&(h.uv=jn.getInterpolatedAttribute(i,a,l,c,u,new at)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,u,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new S,materialIndex:0};jn.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}const Qs=new _e,ch=new _e,hh=new _e,lf=new _e,uh=new Wt,Jr=new S,Ca=new us,dh=new Wt,Pa=new sd;class cf extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jr),this.boundingBox.expandByPoint(Jr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new us),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jr),this.boundingSphere.expandByPoint(Jr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1&&(dh.copy(i).invert(),Pa.copy(t.ray).applyMatrix4(dh),!(this.boundingBox!==null&&Pa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Pa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ch.fromBufferAttribute(i.attributes.skinIndex,t),hh.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Qs.copy(e),e.set(0,0,0,0)):(Qs.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=hh.getComponent(r);if(o!==0){const a=ch.getComponent(r);uh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(lf.copy(Qs).applyMatrix4(uh),o)}}return e.isVector4&&(e.w=Qs.w),e.applyMatrix4(this.bindMatrixInverse)}}class rd extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Pr extends vn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=an,h=an,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fh=new Wt,hf=new Wt;class hc{constructor(t=[],e=[]){this.uuid=hs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:hf;fh.multiplyMatrices(a,e[r]),fh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new hc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Pr(e,t,t,wn,Hn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(qt("Skeleton: No bone found with UUID:",r),o=new rd),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Vi extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new Wt,ph=new Wt,Qr=[],mh=new ln,uf=new Wt,js=new Ot,tr=new us;class uc extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,uf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),mh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),tr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),ph.multiplyMatrices(n,Ss),js.matrixWorld=ph,js.raycast(t,Qr);for(let o=0,a=Qr.length;o<a;o++){const l=Qr[o];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(i*this.count),i,this.count,ic,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new us,df=new at(.5,.5),jr=new S;class Mr{constructor(t=new ki,e=new ki,n=new ki,i=new ki,r=new ki,o=new ki){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],M=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-o,f-h,p-m,T-y).normalize(),i[1].setComponents(c+o,f+h,p+m,T+y).normalize(),i[2].setComponents(c+a,f+u,p+x,T+M).normalize(),i[3].setComponents(c-a,f-u,p-x,T-M).normalize(),n)i[4].setComponents(l,d,g,b).normalize(),i[5].setComponents(c-l,f-d,p-g,T-b).normalize();else if(i[4].setComponents(c-l,f-d,p-g,T-b).normalize(),e===ni)i[5].setComponents(c+l,f+d,p+g,T+b).normalize();else if(e===yr)i[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);const e=df.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(jr.x=i.normal.x>0?t.max.x:t.min.x,jr.y=i.normal.y>0?t.max.y:t.min.y,jr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gh=new Wt;class dc{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Mr),n[i].setFromProjectionMatrix(gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Mr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new dc().copy(this)}}class od extends vn{constructor(t=[],e=ks,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ds extends vn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs extends vn{constructor(t,e,n=fi,i,r,o,a=an,l=an,c,h=qi,u=1){if(h!==qi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ad extends Bs{constructor(t,e=fi,n=ks,i,r,o=an,a=an,l,c=qi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ld extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class nn extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function m(x,g,p,y,M,b,T,E,_,w,L){const R=b/_,P=T/w,D=b/2,O=T/2,N=E/2,k=_+1,W=w+1;let B=0,it=0;const Y=new S;for(let j=0;j<W;j++){const K=j*P-O;for(let rt=0;rt<k;rt++){const st=rt*R-D;Y[x]=st*y,Y[g]=K*M,Y[p]=N,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(rt/_),u.push(1-j/w),B+=1}}for(let j=0;j<w;j++)for(let K=0;K<_;K++){const rt=d+K+k*j,st=d+K+k*(j+1),G=d+(K+1)+k*(j+1),lt=d+(K+1)+k*j;l.push(rt,st,lt),l.push(st,G,lt),it+=6}a.addGroup(f,it,L),f+=it,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class fc extends Pe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,x=i+1,g=new S,p=new S;for(let y=0;y<=m;y++){let M=0,b=0,T=0,E=0;if(y<=n){const L=y/n,R=L*Math.PI/2;b=-h-t*Math.cos(R),T=t*Math.sin(R),E=-t*Math.cos(R),M=L*u}else if(y<=n+r){const L=(y-n)/r;b=-h+L*e,T=t,E=0,M=u+L*d}else{const L=(y-n-r)/n,R=L*Math.PI/2;b=h+t*Math.sin(R),T=t*Math.cos(R),E=t*Math.sin(R),M=u+d+L*u}const _=Math.max(0,Math.min(1,M/f));let w=0;y===0?w=.5/i:y===m&&(w=-.5/i);for(let L=0;L<=i;L++){const R=L/i,P=R*Math.PI*2,D=Math.sin(P),O=Math.cos(P);p.x=-T*O,p.y=b,p.z=T*D,a.push(p.x,p.y,p.z),g.set(-T*O,E,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+w,_)}if(y>0){const L=(y-1)*x;for(let R=0;R<i;R++){const P=L+R,D=L+R+1,O=y*x+R,N=y*x+R+1;o.push(P,D,O),o.push(D,N,O)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Gs extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new S,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Oe extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const x=[],g=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function y(){const b=new S,T=new S;let E=0;const _=(e-t)/n;for(let w=0;w<=r;w++){const L=[],R=w/r,P=R*(e-t)+t;for(let D=0;D<=i;D++){const O=D/i,N=O*l+a,k=Math.sin(N),W=Math.cos(N);T.x=P*k,T.y=-R*n+g,T.z=P*W,u.push(T.x,T.y,T.z),b.set(k,_,W).normalize(),d.push(b.x,b.y,b.z),f.push(O,1-R),L.push(m++)}x.push(L)}for(let w=0;w<i;w++)for(let L=0;L<r;L++){const R=x[L][w],P=x[L+1][w],D=x[L+1][w+1],O=x[L][w+1];(t>0||L!==0)&&(h.push(R,P,O),E+=3),(e>0||L!==r-1)&&(h.push(P,D,O),E+=3)}c.addGroup(p,E,0),p+=E}function M(b){const T=m,E=new at,_=new S;let w=0;const L=b===!0?t:e,R=b===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;const P=m;for(let D=0;D<=i;D++){const N=D/i*l+a,k=Math.cos(N),W=Math.sin(N);_.x=L*W,_.y=g*R,_.z=L*k,u.push(_.x,_.y,_.z),d.push(0,R,0),E.x=k*.5+.5,E.y=W*.5*R+.5,f.push(E.x,E.y),m++}for(let D=0;D<i;D++){const O=T+D,N=P+D;b===!0?h.push(N,N+1,O):h.push(N+1,N,O),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _r extends Oe{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new _r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pc extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new S,b=new S,T=new S;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],b),f(e[E+2],T),l(M,b,T,y)}function l(y,M,b,T){const E=T+1,_=[];for(let w=0;w<=E;w++){_[w]=[];const L=y.clone().lerp(b,w/E),R=M.clone().lerp(b,w/E),P=E-w;for(let D=0;D<=P;D++)D===0&&w===E?_[w][D]=L:_[w][D]=L.clone().lerp(R,D/P)}for(let w=0;w<E;w++)for(let L=0;L<2*(E-w)-1;L++){const R=Math.floor(L/2);L%2===0?(d(_[w][R+1]),d(_[w+1][R]),d(_[w][R])):(d(_[w][R+1]),d(_[w+1][R+1]),d(_[w+1][R]))}}function c(y){const M=new S;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){const y=new S;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const b=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(b,1-T)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],b=o[y+2],T=o[y+4],E=Math.max(M,b,T),_=Math.min(M,b,T);E>.9&&_<.1&&(M<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const b=y*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function m(){const y=new S,M=new S,b=new S,T=new S,E=new at,_=new at,w=new at;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),T.copy(y).add(M).add(b).divideScalar(3);const P=g(T);x(E,R+0,y,P),x(_,R+2,M,P),x(w,R+4,b,P)}}function x(y,M,b,T){T<0&&y.x===1&&(o[M]=y.x-1),b.x===0&&b.z===0&&(o[M]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.vertices,t.indices,t.radius,t.detail)}}class Yo extends pc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new at:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new S,i=[],r=[],o=[],a=new S,l=new Wt;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new S)}r[0]=new S,o[0]=new S;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(re(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class mc extends pi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ff extends mc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const vh=new S,xh=new S,La=new gc,Ia=new gc,Da=new gc;class Uo extends pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(xh.subVectors(i[0],i[1]).add(i[0]),c=xh);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(vh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=vh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),La.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Ia.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Da.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ia.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Da.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(La.calc(l),Ia.calc(l),Da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function pf(s,t){const e=1-s;return e*e*t}function mf(s,t){return 2*(1-s)*s*t}function gf(s,t){return s*s*t}function dr(s,t,e,n){return pf(s,t)+mf(s,e)+gf(s,n)}function vf(s,t){const e=1-s;return e*e*e*t}function xf(s,t){const e=1-s;return 3*e*e*s*t}function yf(s,t){return 3*(1-s)*s*s*t}function Mf(s,t){return s*s*s*t}function fr(s,t,e,n,i){return vf(s,t)+xf(s,e)+yf(s,n)+Mf(s,i)}class cd extends pi{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,o.x,a.x),fr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _f extends pi{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,o.x,a.x),fr(t,i.y,r.y,o.y,a.y),fr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hd extends pi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends pi{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends pi{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,i.x,r.x,o.x),dr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends pi{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,i.x,r.x,o.x),dr(t,i.y,r.y,o.y),dr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yh(a,l.x,c.x,h.x,u.x),yh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var Fo=Object.freeze({__proto__:null,ArcCurve:ff,CatmullRomCurve3:Uo,CubicBezierCurve:cd,CubicBezierCurve3:_f,EllipseCurve:mc,LineCurve:hd,LineCurve3:bf,QuadraticBezierCurve:ud,QuadraticBezierCurve3:dd,SplineCurve:fd});class Sf extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Fo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Mh extends Sf{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hd(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ud(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new cd(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new mc(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pd extends Mh{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Mh().fromJSON(i))}return this}}function wf(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=md(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Cf(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<i;d+=e){const f=s[d],m=s[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return br(r,o,e,a,l,c,0),o}function md(s,t,e,n,i){let r;if(i===Bf(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=_h(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_h(o/n|0,s[o],s[o+1],r);return r&&Hs(r,r.next)&&(wr(r),r=r.next),r}function ls(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Nf(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Ef(s,n,i,r):Tf(s)){t.push(l.i,s.i,c.i),wr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Af(ls(s),t),br(s,t,e,n,i,r,2)):o===2&&Rf(s,t,e,n,i,r):br(ls(s),t,e,n,i,r,1);break}}}function Tf(s){const t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&cr(i,a,r,l,o,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ef(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ie(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),p=Gl(f,m,t,e,n),y=Gl(x,g,t,e,n);let M=s.prevZ,b=s.nextZ;for(;M&&M.z>=p&&b&&b.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&cr(a,h,l,u,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cr(a,h,l,u,c,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&cr(a,h,l,u,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cr(a,h,l,u,c,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Af(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Hs(n,i)&&vd(n,e,e.next,i)&&Sr(n,i)&&Sr(i,n)&&(t.push(n.i,e.i,i.i),wr(e),wr(e.next),e=s=i),e=e.next}while(e!==s);return ls(e)}function Rf(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zf(o,a)){let l=xd(o,a);o=ls(o,o.next),l=ls(l,l.next),br(o,t,e,n,i,r,0),br(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Cf(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=md(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ff(c))}i.sort(Pf);for(let r=0;r<i.length;r++)e=Lf(i[r],e);return e}function Pf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Lf(s,t){const e=If(s,t);if(!e)return t;const n=xd(e,s);return ls(n,n.next),ls(e,e.next)}function If(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Hs(s,e))return e;do{if(Hs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Sr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Df(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Df(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function Nf(s,t,e,n){let i=s;do i.z===0&&(i.z=Gl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Uf(i)}function Uf(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Gl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ff(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function cr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&gd(s,t,e,n,i,r,o,a)}function zf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!kf(s,t)&&(Sr(s,t)&&Sr(t,s)&&Of(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Hs(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hs(s,t){return s.x===t.x&&s.y===t.y}function vd(s,t,e,n){const i=eo(Ie(s,t,e)),r=eo(Ie(s,t,n)),o=eo(Ie(e,n,s)),a=eo(Ie(e,n,t));return!!(i!==r&&o!==a||i===0&&to(s,e,t)||r===0&&to(s,n,t)||o===0&&to(e,s,n)||a===0&&to(e,t,n))}function to(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function eo(s){return s>0?1:s<0?-1:0}function kf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Sr(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function Of(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function xd(s,t){const e=Hl(s.i,s.x,s.y),n=Hl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _h(s,t,e,n){const i=Hl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Hl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bf(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Gf{static triangulate(t,e,n=2){return wf(t,e,n)}}class Is{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Is.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];bh(t),Sh(n,t);let o=t.length;e.forEach(bh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Sh(n,e[l]);const a=Gf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function bh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Sh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class vc extends Pe{constructor(t=new pd([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Hf;let M,b=!1,T,E,_,w;if(p){M=p.getSpacedPoints(h),b=!0,d=!1;const nt=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,nt),E=new S,_=new S,w=new S}d||(g=0,f=0,m=0,x=0);const L=a.extractPoints(c);let R=L.shape;const P=L.holes;if(!Is.isClockWise(R)){R=R.reverse();for(let nt=0,mt=P.length;nt<mt;nt++){const dt=P[nt];Is.isClockWise(dt)&&(P[nt]=dt.reverse())}}function O(nt){const dt=10000000000000001e-36;let Ct=nt[0];for(let bt=1;bt<=nt.length;bt++){const Jt=bt%nt.length,Ft=nt[Jt],ae=Ft.x-Ct.x,le=Ft.y-Ct.y,ge=ae*ae+le*le,z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Ct.x),Math.abs(Ct.y)),Ge=dt*z*z;if(ge<=Ge){nt.splice(Jt,1),bt--;continue}Ct=Ft}}O(R),P.forEach(O);const N=P.length,k=R;for(let nt=0;nt<N;nt++){const mt=P[nt];R=R.concat(mt)}function W(nt,mt,dt){return mt||ve("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,dt)}const B=R.length;function it(nt,mt,dt){let Ct,bt,Jt;const Ft=nt.x-mt.x,ae=nt.y-mt.y,le=dt.x-nt.x,ge=dt.y-nt.y,z=Ft*Ft+ae*ae,Ge=Ft*ge-ae*le;if(Math.abs(Ge)>Number.EPSILON){const se=Math.sqrt(z),Se=Math.sqrt(le*le+ge*ge),yt=mt.x-ae/se,Ne=mt.y+Ft/se,Vt=dt.x-ge/Se,Yt=dt.y+le/Se,I=((Vt-yt)*ge-(Yt-Ne)*le)/(Ft*ge-ae*le);Ct=yt+Ft*I-nt.x,bt=Ne+ae*I-nt.y;const A=Ct*Ct+bt*bt;if(A<=2)return new at(Ct,bt);Jt=Math.sqrt(A/2)}else{let se=!1;Ft>Number.EPSILON?le>Number.EPSILON&&(se=!0):Ft<-Number.EPSILON?le<-Number.EPSILON&&(se=!0):Math.sign(ae)===Math.sign(ge)&&(se=!0),se?(Ct=-ae,bt=Ft,Jt=Math.sqrt(z)):(Ct=Ft,bt=ae,Jt=Math.sqrt(z/2))}return new at(Ct/Jt,bt/Jt)}const Y=[];for(let nt=0,mt=k.length,dt=mt-1,Ct=nt+1;nt<mt;nt++,dt++,Ct++)dt===mt&&(dt=0),Ct===mt&&(Ct=0),Y[nt]=it(k[nt],k[dt],k[Ct]);const j=[];let K,rt=Y.concat();for(let nt=0,mt=N;nt<mt;nt++){const dt=P[nt];K=[];for(let Ct=0,bt=dt.length,Jt=bt-1,Ft=Ct+1;Ct<bt;Ct++,Jt++,Ft++)Jt===bt&&(Jt=0),Ft===bt&&(Ft=0),K[Ct]=it(dt[Ct],dt[Jt],dt[Ft]);j.push(K),rt=rt.concat(K)}let st;if(g===0)st=Is.triangulateShape(k,P);else{const nt=[],mt=[];for(let dt=0;dt<g;dt++){const Ct=dt/g,bt=f*Math.cos(Ct*Math.PI/2),Jt=m*Math.sin(Ct*Math.PI/2)+x;for(let Ft=0,ae=k.length;Ft<ae;Ft++){const le=W(k[Ft],Y[Ft],Jt);Ht(le.x,le.y,-bt),Ct===0&&nt.push(le)}for(let Ft=0,ae=N;Ft<ae;Ft++){const le=P[Ft];K=j[Ft];const ge=[];for(let z=0,Ge=le.length;z<Ge;z++){const se=W(le[z],K[z],Jt);Ht(se.x,se.y,-bt),Ct===0&&ge.push(se)}Ct===0&&mt.push(ge)}}st=Is.triangulateShape(nt,mt)}const G=st.length,lt=m+x;for(let nt=0;nt<B;nt++){const mt=d?W(R[nt],rt[nt],lt):R[nt];b?(_.copy(T.normals[0]).multiplyScalar(mt.x),E.copy(T.binormals[0]).multiplyScalar(mt.y),w.copy(M[0]).add(_).add(E),Ht(w.x,w.y,w.z)):Ht(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<B;mt++){const dt=d?W(R[mt],rt[mt],lt):R[mt];b?(_.copy(T.normals[nt]).multiplyScalar(dt.x),E.copy(T.binormals[nt]).multiplyScalar(dt.y),w.copy(M[nt]).add(_).add(E),Ht(w.x,w.y,w.z)):Ht(dt.x,dt.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){const mt=nt/g,dt=f*Math.cos(mt*Math.PI/2),Ct=m*Math.sin(mt*Math.PI/2)+x;for(let bt=0,Jt=k.length;bt<Jt;bt++){const Ft=W(k[bt],Y[bt],Ct);Ht(Ft.x,Ft.y,u+dt)}for(let bt=0,Jt=P.length;bt<Jt;bt++){const Ft=P[bt];K=j[bt];for(let ae=0,le=Ft.length;ae<le;ae++){const ge=W(Ft[ae],K[ae],Ct);b?Ht(ge.x,ge.y+M[h-1].y,M[h-1].x+dt):Ht(ge.x,ge.y,u+dt)}}}wt(),Gt();function wt(){const nt=i.length/3;if(d){let mt=0,dt=B*mt;for(let Ct=0;Ct<G;Ct++){const bt=st[Ct];Ae(bt[2]+dt,bt[1]+dt,bt[0]+dt)}mt=h+g*2,dt=B*mt;for(let Ct=0;Ct<G;Ct++){const bt=st[Ct];Ae(bt[0]+dt,bt[1]+dt,bt[2]+dt)}}else{for(let mt=0;mt<G;mt++){const dt=st[mt];Ae(dt[2],dt[1],dt[0])}for(let mt=0;mt<G;mt++){const dt=st[mt];Ae(dt[0]+B*h,dt[1]+B*h,dt[2]+B*h)}}n.addGroup(nt,i.length/3-nt,0)}function Gt(){const nt=i.length/3;let mt=0;Tt(k,mt),mt+=k.length;for(let dt=0,Ct=P.length;dt<Ct;dt++){const bt=P[dt];Tt(bt,mt),mt+=bt.length}n.addGroup(nt,i.length/3-nt,1)}function Tt(nt,mt){let dt=nt.length;for(;--dt>=0;){const Ct=dt;let bt=dt-1;bt<0&&(bt=nt.length-1);for(let Jt=0,Ft=h+g*2;Jt<Ft;Jt++){const ae=B*Jt,le=B*(Jt+1),ge=mt+Ct+ae,z=mt+bt+ae,Ge=mt+bt+le,se=mt+Ct+le;Xt(ge,z,Ge,se)}}}function Ht(nt,mt,dt){l.push(nt),l.push(mt),l.push(dt)}function Ae(nt,mt,dt){ie(nt),ie(mt),ie(dt);const Ct=i.length/3,bt=y.generateTopUV(n,i,Ct-3,Ct-2,Ct-1);oe(bt[0]),oe(bt[1]),oe(bt[2])}function Xt(nt,mt,dt,Ct){ie(nt),ie(mt),ie(Ct),ie(mt),ie(dt),ie(Ct);const bt=i.length/3,Jt=y.generateSideWallUV(n,i,bt-6,bt-3,bt-2,bt-1);oe(Jt[0]),oe(Jt[1]),oe(Jt[3]),oe(Jt[1]),oe(Jt[2]),oe(Jt[3])}function ie(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function oe(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fo[i.type]().fromJSON(i)),new vc(n,t.options)}}const Hf={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(d,1-m),new at(x,1-p)]:[new at(a,1-l),new at(h,1-u),new at(f,1-m),new at(g,1-p)]}};function Vf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xc extends Pe{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=re(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new S,d=new at,f=new S,m=new S,x=new S;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){const M=n+y*h*i,b=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);const _=l[3*E+0]*b,w=l[3*E+1],L=l[3*E+0]*T;c.push(_,w,L)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const b=M+y*t.length,T=b,E=b+t.length,_=b+t.length+1,w=b+1;r.push(T,E,w),r.push(_,w,E)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xc(t.points,t.segments,t.phiStart,t.phiLength)}}class xn extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const y=p*d-o;for(let M=0;M<c;M++){const b=M*u-r;m.push(b,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+c*p,b=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;f.push(M,b,E),f.push(b,T,E)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ko extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new S,m=new at;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const y=p+g,M=y,b=y+n+1,T=y+n+2,E=y+1;a.push(M,b,E),a.push(b,T,E)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ei extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new S,d=new S,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n,b=o+M*a,T=t*Math.cos(b),E=Math.sqrt(t*t-T*T);let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const L=w/e,R=i+L*r;u.x=-E*Math.cos(R),u.y=T,u.z=E*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(L+_,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],b=h[p][y],T=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&f.push(M,b,E),(p!==n-1||l<Math.PI)&&f.push(b,T,E)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yc extends Pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new S,f=new S,m=new S;for(let x=0;x<=n;x++){const g=o+x/n*a;for(let p=0;p<=i;p++){const y=p/i*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){const p=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,b=(i+1)*x+g;l.push(p,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Mc extends Pe{constructor(t=new dd(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new S,l=new S,c=new at;let h=new S;const u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function x(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),y(),p()}function g(M){h=t.getPointAt(M/e,h);const b=o.normals[M],T=o.binormals[M];for(let E=0;E<=i;E++){const _=E/i*Math.PI*2,w=Math.sin(_),L=-Math.cos(_);l.x=L*b.x+w*T.x,l.y=L*b.y+w*T.y,l.z=L*b.z+w*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let b=1;b<=i;b++){const T=(i+1)*(M-1)+(b-1),E=(i+1)*M+(b-1),_=(i+1)*M+b,w=(i+1)*(M-1)+b;m.push(T,E,w),m.push(E,_,w)}}function y(){for(let M=0;M<=e;M++)for(let b=0;b<=i;b++)c.x=M/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Mc(new Fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Vs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(wh(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(wh(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function _n(s){const t={};for(let e=0;e<s.length;e++){const n=Vs(s[e]);for(const i in n)t[i]=n[i]}return t}function wh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Xf={clone:Vs,merge:_n};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new S().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Kf extends qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ce extends Ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $f extends Ws{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zf extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jf extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _c extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Th extends _c{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Na=new Wt,Eh=new S,Ah=new S;class Md{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const no=new S,io=new $e,ai=new S;class _d extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,io,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(no,io,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new S,Rh=new at,Ch=new at;class Dn extends _d{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ch),e.subVectors(Ch,Rh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Qf extends Md{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class zo extends _c{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class bc extends _d{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jf extends Md{constructor(){super(new bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ph extends _c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class bd extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ws=-90,Ts=1;class ko extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Dn(ws,Ts,t,e);i.layers=this.layers,this.add(i);const r=new Dn(ws,Ts,t,e);r.layers=this.layers,this.add(r);const o=new Dn(ws,Ts,t,e);o.layers=this.layers,this.add(o);const a=new Dn(ws,Ts,t,e);a.layers=this.layers,this.add(a);const l=new Dn(ws,Ts,t,e);l.layers=this.layers,this.add(l);const c=new Dn(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class tp extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Lh(s,t,e,n){const i=ep(n);switch(e){case Ku:return s*t;case ic:return s*t/i.components*i.byteLength;case sc:return s*t/i.components*i.byteLength;case as:return s*t*2/i.components*i.byteLength;case rc:return s*t*2/i.components*i.byteLength;case $u:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case oc:return s*t*4/i.components*i.byteLength;case Mo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(s,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(s,8)*Math.max(t,8)/2;case fl:case pl:case gl:case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:case Ro:case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fl:case zl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Co:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(s){switch(s){case bn:case Wu:return{byteLength:1,components:1};case xr:case Xu:case Xn:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case fi:case tc:case Hn:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);function Sd(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function np(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Kp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,em=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:vp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:_p,color_fragment:bp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Tp,common:Ep,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Ip,colorspace_pars_fragment:Dp,envmap_fragment:Np,envmap_common_pars_fragment:Up,envmap_pars_fragment:Fp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Kp,envmap_vertex:kp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:Gp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:$p,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:jp,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:vm,morphtarget_pars_vertex:xm,morphtarget_vertex:ym,normal_fragment_begin:Mm,normal_fragment_maps:_m,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Im,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:Gm,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:Km,tonemapping_pars_fragment:$m,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:jm,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:yg,meshmatcap_vert:Mg,meshmatcap_frag:_g,meshnormal_vert:bg,meshnormal_frag:Sg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Eg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Lg,shadow_vert:Ig,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug},At={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},hi={basic:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:_n([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:_n([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:_n([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:_n([At.points,At.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:_n([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:_n([At.common,At.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:_n([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:_n([At.sprite,At.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:_n([At.common,At.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:_n([At.lights,At.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};hi.physical={uniforms:_n([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const so={r:0,b:0,g:0},Fg=new Wt,wd=new $t;wd.set(-1,0,0,0,1,0,0,0,1);function zg(s,t,e,n,i,r){const o=new Pt(0);let a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const b=y.backgroundBlurriness>0;M=t.get(M,b)}return M}function m(y){let M=!1;const b=f(y);b===null?g(o,a):b&&b.isColor&&(g(b,1),M=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){const b=f(M);b&&b.isCubeTexture?(c===void 0&&(c=new Ot(new nn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Vs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wd),c.material.toneMapped=ue.getTransfer(b.colorSpace)!==Me,(h!==b||u!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ot(new xn(2,2),new qn({name:"BackgroundMaterial",uniforms:Vs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==Me,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(so,yd(s)),e.buffers.color.setClear(so.r,so.g,so.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:x,dispose:p}}function kg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(P,D,O,N,k){let W=!1;const B=u(P,N,O,D);r!==B&&(r=B,c(r.object)),W=f(P,N,O,k),W&&m(P,N,O,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,b(P,D,O,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,D,O,N){const k=N.wireframe===!0;let W=n[D.id];W===void 0&&(W={},n[D.id]=W);const B=P.isInstancedMesh===!0?P.id:0;let it=W[B];it===void 0&&(it={},W[B]=it);let Y=it[O.id];Y===void 0&&(Y={},it[O.id]=Y);let j=Y[k];return j===void 0&&(j=d(l()),Y[k]=j),j}function d(P){const D=[],O=[],N=[];for(let k=0;k<e;k++)D[k]=0,O[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:N,object:P,attributes:{},index:null}}function f(P,D,O,N){const k=r.attributes,W=D.attributes;let B=0;const it=O.getAttributes();for(const Y in it)if(it[Y].location>=0){const K=k[Y];let rt=W[Y];if(rt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),K===void 0||K.attribute!==rt||rt&&K.data!==rt.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function m(P,D,O,N){const k={},W=D.attributes;let B=0;const it=O.getAttributes();for(const Y in it)if(it[Y].location>=0){let K=W[Y];K===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));const rt={};rt.attribute=K,K&&K.data&&(rt.data=K.data),k[Y]=rt,B++}r.attributes=k,r.attributesNum=B,r.index=N}function x(){const P=r.newAttributes;for(let D=0,O=P.length;D<O;D++)P[D]=0}function g(P){p(P,0)}function p(P,D){const O=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;O[P]=1,N[P]===0&&(s.enableVertexAttribArray(P),N[P]=1),k[P]!==D&&(s.vertexAttribDivisor(P,D),k[P]=D)}function y(){const P=r.newAttributes,D=r.enabledAttributes;for(let O=0,N=D.length;O<N;O++)D[O]!==P[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function M(P,D,O,N,k,W,B){B===!0?s.vertexAttribIPointer(P,D,O,k,W):s.vertexAttribPointer(P,D,O,N,k,W)}function b(P,D,O,N){x();const k=N.attributes,W=O.getAttributes(),B=D.defaultAttributeValues;for(const it in W){const Y=W[it];if(Y.location>=0){let j=k[it];if(j===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){const K=j.normalized,rt=j.itemSize,st=t.get(j);if(st===void 0)continue;const G=st.buffer,lt=st.type,wt=st.bytesPerElement,Gt=lt===s.INT||lt===s.UNSIGNED_INT||j.gpuType===tc;if(j.isInterleavedBufferAttribute){const Tt=j.data,Ht=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ae=j.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Xt=0;Xt<Y.locationSize;Xt++)p(Y.location+Xt,Tt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Xt=0;Xt<Y.locationSize;Xt++)g(Y.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,G);for(let Xt=0;Xt<Y.locationSize;Xt++)M(Y.location+Xt,rt/Y.locationSize,lt,K,Ht*wt,(Ae+rt/Y.locationSize*Xt)*wt,Gt)}else{if(j.isInstancedBufferAttribute){for(let Tt=0;Tt<Y.locationSize;Tt++)p(Y.location+Tt,j.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<Y.locationSize;Tt++)g(Y.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,G);for(let Tt=0;Tt<Y.locationSize;Tt++)M(Y.location+Tt,rt/Y.locationSize,lt,K,rt*wt,rt/Y.locationSize*Tt*wt,Gt)}}else if(B!==void 0){const K=B[it];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(Y.location,K);break;case 3:s.vertexAttrib3fv(Y.location,K);break;case 4:s.vertexAttrib4fv(Y.location,K);break;default:s.vertexAttrib1fv(Y.location,K)}}}}y()}function T(){L();for(const P in n){const D=n[P];for(const O in D){const N=D[O];for(const k in N){const W=N[k];for(const B in W)h(W[B].object),delete W[B];delete N[k]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const O in D){const N=D[O];for(const k in N){const W=N[k];for(const B in W)h(W[B].object),delete W[B];delete N[k]}}delete n[P.id]}function _(P){for(const D in n){const O=n[D];for(const N in O){const k=O[N];if(k[P.id]===void 0)continue;const W=k[P.id];for(const B in W)h(W[B].object),delete W[B];delete k[P.id]}}}function w(P){for(const D in n){const O=n[D],N=P.isInstancedMesh===!0?P.id:0,k=O[N];if(k!==void 0){for(const W in k){const B=k[W];for(const it in B)h(B[it].object),delete B[it];delete k[W]}delete O[N],Object.keys(O).length===0&&delete n[D]}}}function L(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Og(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Bg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==wn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==bn&&_!==Hn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:T,samples:E}}function Gg(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ki,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,M=y*4;let b=p.clippingState||null;l.value=b,b=h(m,d,M,f);for(let T=0;T!==M;++T)b[T]=e[T];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,b=f;M!==x;++M,b+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class $o extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new od(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Us});r.uniforms.tEquirect.value=e;const o=new Ot(i,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=ke),new ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Ih=256,Hg=3,Vg=20,Td=256,Ed=16,Wg=3,Xg=new S,qg=new Pt;class Tr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ko(1,10,null),this._boxMesh=new Ot(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Xg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qg));const g=new ko(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ih,k0(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===gr?this._setSize(t.image.length===0?Ih:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Dh(t,!1,!1),n=Math.log2(t)-Hg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ks||t.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Kg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ed);for(let o=0;o<=n;o++){const a=Tr.lodToRoughness(o,n);if(o>n-Wg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$g());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Dh(s,t,e){return new $o(s,{minFilter:ei,generateMipmaps:t,type:Xn,colorSpace:Lo,depthBuffer:e})}function Lr(s,t,e){return new qn({name:s,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Tn,blending:Us,depthTest:!1,depthWrite:!1})}function Yg(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function Kg(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function $g(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vg}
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
	`)}function Nh(){return Lr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(){return Lr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ia||f===sa)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new $o(m.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ia||f===sa,x=f===ks||f===gr;if(m||x){let g=e.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Tr(s)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Tr(s)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===ia?d.mapping=ks:f===sa&&(d.mapping=gr),d}function l(d){let f=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Jg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&wo("WebGLRenderer: "+n+" extension not supported."),i}}}function Qg(s,t,e,n){const i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);const x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){const x=m.attributes;for(const g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(m){const x=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const y=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?id:No,b=new M(Math.ceil(y/3)*6,1),T=b.array;if(x!==null){const _=x.array;p=x.version;for(let w=0,L=0;w<y;w+=3){const R=_[w+0],P=_[w+1],D=_[w+2];T[L++]=R,T[L++]=P,T[L++]=P,T[L++]=D,T[L++]=D,T[L++]=R}}else{p=g.version;for(let _=0,w=0;_<y;_+=3){const L=_+0,R=_+1,P=_+2;T[w++]=L,T[w++]=R,T[w++]=R,T[w++]=P,T[w++]=P,T[w++]=L}}b.version=p;const E=r.get(m);E&&t.remove(E),r.set(m,b)}function d(m){const x=r.get(m);if(x){const g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in i){const x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function jg(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ev(s,t,e){const n=new WeakMap,i=new _e;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const E=new Float32Array(b*T*4*u),_=new td(E,b,T,u);_.type=Hn,_.needsUpdate=!0;const w=M*4;for(let R=0;R<u;R++){const P=g[R],D=p[R],O=y[R],N=b*T*4*R;for(let k=0;k<P.count;k++){const W=k*w;f===!0&&(i.fromBufferAttribute(P,k),E[N+W+0]=i.x,E[N+W+1]=i.y,E[N+W+2]=i.z,E[N+W+3]=0),m===!0&&(i.fromBufferAttribute(D,k),E[N+W+4]=i.x,E[N+W+5]=i.y,E[N+W+6]=i.z,E[N+W+7]=0),x===!0&&(i.fromBufferAttribute(O,k),E[N+W+8]=i.x,E[N+W+9]=i.y,E[N+W+10]=i.z,E[N+W+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new at(b,T)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function nv(s,t,e,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const iv={[Fu]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Ou]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function sv(s,t,e,n,i,r){const o=new zn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Pe;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const u=new Kf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ot(h,u),f=new bc(-1,1,1,-1,0,1);let m=null,x=null,g=!1,p,y=null,M=[],b=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<M.length;_++){const w=M[_];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){M=T,b=M.length>0&&M[0].isRenderPass===!0;const E=o.width,_=o.height;M.length>0&&a===null&&(a=new zn(E,_,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(E,_,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));const w=i===!0&&M.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Bs(E,_),r===!0&&(c.format=Hi,c.type=Os)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<M.length;L++){const R=M[L];R.setSize&&R.setSize(E,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(g||T.toneMapping===di&&M.length===0)return!1;if(y=E,E!==null){const _=E.width,w=E.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return b===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=di,!0},this.hasRenderPass=function(){return b},this.end=function(T,E){T.toneMapping=p,g=!0;let _=o,w=a;for(let L=0;L<M.length;L++){const R=M[L];R.enabled!==!1&&(R.render(T,w,_,E),R.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},ue.getTransfer(m)===Me&&(u.defines.SRGB_TRANSFER="");const L=iv[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Ad=new vn,Rd=new Bs(1,1),Cd=new ad(1),Pd=new td,Ld=new q0,Id=new od,Fh=[],zh=[],kh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function Xs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Fh[i];if(r===void 0&&(r=new Float32Array(i),Fh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zo(s,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function lv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function cv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Bh.set(n),s.uniformMatrix2fv(this.addr,!1,Bh),Je(e,n)}}function hv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Oh.set(n),s.uniformMatrix3fv(this.addr,!1,Oh),Je(e,n)}}function uv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;kh.set(n),s.uniformMatrix4fv(this.addr,!1,kh),Je(e,n)}}function dv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function pv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function mv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function gv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function yv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function Jo(s){return s.version===0&&(s.compareFunction=Qu,s.needsUpdate=!0),s}function Mv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Jo(Rd):r=Ad,e.setTexture2D(t||r,i)}function _v(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ld,i)}function bv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Jo(Cd):r=Id,e.setTextureCube(t||r,i)}function Sv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pd,i)}function wv(s){switch(s){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Tv(s,t){s.uniform1fv(this.addr,t)}function Ev(s,t){const e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function Av(s,t){const e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function Rv(s,t){const e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function Cv(s,t){const e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Pv(s,t){const e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lv(s,t){const e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Iv(s,t){s.uniform1iv(this.addr,t)}function Dv(s,t){s.uniform2iv(this.addr,t)}function Nv(s,t){s.uniform3iv(this.addr,t)}function Uv(s,t){s.uniform4iv(this.addr,t)}function Fv(s,t){s.uniform1uiv(this.addr,t)}function zv(s,t){s.uniform2uiv(this.addr,t)}function kv(s,t){s.uniform3uiv(this.addr,t)}function Ov(s,t){s.uniform4uiv(this.addr,t)}function Bv(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Jo(Rd):o=Ad;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Gv(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ld,r[o])}function Hv(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Jo(Cd):o=Id;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Vv(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Pd,r[o])}function Wv(s){switch(s){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Iv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return zv;case 36295:return kv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Vv}}class Xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}}class qv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}}class Yv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Gh(s,t){s.seq.push(t),s.map[t.id]=t}function Kv(s,t,e){const n=s.name,i=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),o=Ua.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Gh(e,c===void 0?new Xv(a,s,t):new qv(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Yv(a),Gh(e,u)),e=u}}}class To{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Kv(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Hh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const $v=37297;let Zv=0;function Jv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Vh=new $t;function Qv(s){ue._getMatrix(Vh,ue.workingColorSpace,s);const t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Io:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jv(s.getShaderSource(t),a)}else return r}function jv(s,t){const e=Qv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const t1={[Fu]:"Linear",[zu]:"Reinhard",[ku]:"Cineon",[Ou]:"ACESFilmic",[Gu]:"AgX",[Hu]:"Neutral",[Bu]:"Custom"};function e1(s,t){const e=t1[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ro=new S;function n1(){ue.getLuminanceCoefficients(ro);const s=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function s1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function hr(s){return s!==""}function Xh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(s){return s.replace(o1,a1)}function a1(s,t){const e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vl(e)}const l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(s){return s.replace(l1,c1)}function c1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const h1={[ur]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function u1(s){return h1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const d1={[gr]:"ENVMAP_MODE_REFRACTION"};function f1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const p1={[jl]:"ENVMAP_BLENDING_MULTIPLY",[M0]:"ENVMAP_BLENDING_MIX",[_0]:"ENVMAP_BLENDING_ADD"};function m1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":p1[s.combine]||"ENVMAP_BLENDING_NONE"}function g1(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=u1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f1(e),u=m1(e),d=i1(e),f=s1(r),m=i.createProgram();let x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),g.length>0&&(g+=`
`)):(x=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),g=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ee.tonemapping_pars_fragment:"",e.toneMapping!==di?e1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,jv("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=Vl(o),o=Xh(o,e),o=qh(o,e),a=Vl(a),a=Xh(a,e),a=qh(a,e),o=Yh(o),a=Yh(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=p+x+o,M=p+g+a,b=Hh(i,i.VERTEX_SHADER,y),T=Hh(i,i.FRAGMENT_SHADER,M);i.attachShader(m,b),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(R){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(b)||"",O=i.getShaderInfoLog(T)||"",N=P.trim(),k=D.trim(),W=O.trim();let B=!0,it=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,b,T);else{const Y=Wh(i,b,"vertex"),j=Wh(i,T,"fragment");ve("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Y+`
`+j)}else N!==""?qt("WebGLProgram: Program Info Log:",N):(k===""||W==="")&&(it=!1);it&&(R.diagnostics={runnable:B,programLog:N,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:g}})}i.deleteShader(b),i.deleteShader(T),_=new To(i,m),w=r1(i,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(m,$v)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}let v1=0;class x1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y1(t),e.set(t,n)),n}}class y1{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}}function M1(s){return s===as||s===Ro||s===Co}function _1(s,t,e,n,i,r){const o=new ed,a=new x1,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,L,R,P,D){const O=R.fog,N=P.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||k,W),it=d[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=j!==void 0?j.length:0;let rt=0;N.morphAttributes.position!==void 0&&(rt=1),N.morphAttributes.normal!==void 0&&(rt=2),N.morphAttributes.color!==void 0&&(rt=3);let st,G,lt,wt;if(it){const Et=hi[it];st=Et.vertexShader,G=Et.fragmentShader}else{st=_.vertexShader,G=_.fragmentShader;const Et=a.getVertexShaderStage(_),ye=a.getFragmentShaderStage(_);a.update(_,Et,ye),lt=Et.id,wt=ye.id}const Gt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,Ae=P.isBatchedMesh===!0,Xt=!!_.map,ie=!!_.matcap,oe=!!B,nt=oe&&B.isPMREMTexture===!0,mt=!!_.aoMap,dt=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,Jt=!!_.displacementMap,Ft=!!_.emissiveMap,ae=!!_.metalnessMap,le=!!_.roughnessMap,ge=_.anisotropy>0,z=_.clearcoat>0,Ge=_.diffuseRoughness>0,se=_.dispersion>0,Se=_.retroreflectivity>0,yt=_.iridescence>0,Ne=_.sheen>0,Vt=_.transmission>0,Yt=ge&&!!_.anisotropyMap,I=z&&!!_.clearcoatMap,A=z&&!!_.clearcoatNormalMap,X=z&&!!_.clearcoatRoughnessMap,ot=Ge&&!!_.diffuseRoughnessMap,et=yt&&!!_.iridescenceMap,ft=yt&&!!_.iridescenceThicknessMap,Mt=Ne&&!!_.sheenColorMap,J=Ne&&!!_.sheenRoughnessMap,Q=!!_.specularMap,gt=!!_.specularColorMap,U=!!_.specularIntensityMap,tt=Vt&&!!_.transmissionMap,Z=Vt&&!!_.thicknessMap,vt=!!_.gradientMap,ht=!!_.alphaMap,pt=_.alphaTest>0,kt=!!_.alphaHash,te=!!_.extensions;let ct=di;_.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ct=s.toneMapping);const Bt=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,jt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:G,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Ae,batchingColor:Ae&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,outputColorSpace:Gt===null?s.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:ie,envMap:oe,envMapMode:oe&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?Bt.length-1:null,envMapSize:nt?Bt[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Ct,normalMap:bt,displacementMap:Jt,emissiveMap:Ft,normalMapObjectSpace:bt&&_.normalMapType===T0,normalMapTangentSpace:bt&&_.normalMapType===Po,packedNormalMap:bt&&_.normalMapType===Po&&M1(_.normalMap.format),metalnessMap:ae,roughnessMap:le,anisotropy:ge,anisotropyMap:Yt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:Ge,diffuseRoughnessMap:ot,dispersion:se,retroreflection:Se,iridescence:yt,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:Ne,sheenColorMap:Mt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:gt,specularIntensityMap:U,transmission:Vt,transmissionMap:tt,thicknessMap:Z,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Fs&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:pt,alphaHash:kt,combine:_.combine,mapUv:Xt&&f(_.map.channel),aoMapUv:mt&&f(_.aoMap.channel),lightMapUv:dt&&f(_.lightMap.channel),bumpMapUv:Ct&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:Jt&&f(_.displacementMap.channel),emissiveMapUv:Ft&&f(_.emissiveMap.channel),metalnessMapUv:ae&&f(_.metalnessMap.channel),roughnessMapUv:le&&f(_.roughnessMap.channel),anisotropyMapUv:Yt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:tt&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:ht&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(bt||ge),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Xt||ht),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(w,_),p(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){const w=d[_.type];let L;if(w){const R=hi[w];L=Xf.clone(R.uniforms)}else L=_.uniforms;return L}function M(_,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new g1(s,w,_,i),c.push(L),h.set(w,L)),L}function b(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:E}}function b1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function S1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $h(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Zh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,g,p){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=p),t++,y}function l(d,f,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);const M=a(d,f,m,x,g,p);m.transmission>0?n.push(M):m.transparent===!0?i.push(M):e.push(M)}function c(d,f,m,x,g,p){const y=a(d,f,m,x,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||S1),n.length>1&&n.sort(f||$h),i.length>1&&i.sort(f||$h)}function u(){for(let d=t,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function w1(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Zh,s.set(n,[o])):i>=r.length?(o=new Zh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function T1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new S,color:new Pt};break;case"SpotLight":e={position:new S,direction:new S,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new S,halfWidth:new S,halfHeight:new S};break}return s[t.id]=e,e}}}function E1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let A1=0;function R1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C1(s){const t=new T1,e=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new S);const i=new S,r=new Wt,o=new Wt;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,M=0,b=0,T=0,E=0,_=0,w=0,L=0,R=0;c.sort(R1);for(let D=0,O=c.length;D<O;D++){const N=c[D],k=N.color,W=N.intensity,B=N.distance;let it=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===as?it=N.shadow.map.texture:it=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*W,u+=k.g*W,d+=k.b*W;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],W);R++}else if(N.isSunLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const j=N.shadow,K=e.get(N);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=it;const rt=j.getViewportCount();for(let st=0;st<rt;st++)n.sunShadowMatrix[x+st]=j.getMatrix(st),n.sunShadowCascade[x+st]=j._cascadeData[st];x+=rt,m++}n.sun[f]=Y,f++}else if(N.isDirectionalLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const j=N.shadow,K=e.get(N);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=it,n.directionalShadowMatrix[g]=N.shadow.matrix,T++}n.directional[g]=Y,g++}else if(N.isSpotLight){const Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(k).multiplyScalar(W),Y.distance=B,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[y]=Y;const j=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,j.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[y]=j.matrix,N.castShadow){const K=e.get(N);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=it,_++}y++}else if(N.isRectAreaLight){const Y=t.get(N);Y.color.copy(k).multiplyScalar(W),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=Y,M++}else if(N.isPointLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const j=N.shadow,K=e.get(N);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=it,n.pointShadowMatrix[p]=N.shadow.matrix,E++}n.point[p]=Y,p++}else if(N.isHemisphereLight){const Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(W),Y.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[b]=Y,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==b||P.numSunShadows!==m||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==w||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,P.sunLength=f,P.directionalLength=g,P.pointLength=p,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=b,P.numSunShadows=m,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=w,P.numLightProbes=R,n.version=A1++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=0;const p=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const b=c[y];if(b.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),u++}else if(b.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),d++}else if(b.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Jh(s){const t=new C1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P1(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Jh(s),t.set(i,[a])):r>=o.length?(a=new Jh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D1=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],N1=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],Qh=new Wt,er=new S,Fa=new S;function U1(s,t,e){let n=new Mr;const i=new at,r=new at,o=new _e,a=new Zf,l=new Jf,c={},h=e.maxTextureSize,u={[os]:Tn,[Tn]:os,[ze]:ze},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:L1,fragmentShader:I1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Pe;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ot(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let p=this.type;this.render=function(E,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===e0&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);const L=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Us),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=p!==this.type;O&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=E.length;N<k;N++){const W=E[N],B=W.shadow;if(B===void 0){qt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const it=B.getFrameExtents();i.multiply(it),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/it.x),i.x=r.x*it.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/it.y),i.y=r.y*it.y,B.mapSize.y=r.y));const Y=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===lr){if(W.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(i.x,i.y,{format:as,type:Xn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Bs(i.x,i.y,Hn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=qi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an}else W.isPointLight?(B.map=new $o(i.x),B.map.depthTexture=new ad(i.x,fi)):(B.map=new zn(i.x,i.y),B.map.depthTexture=new Bs(i.x,i.y,fi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=qi,this.type===ur?(B.map.depthTexture.compareFunction=Y?Ju:Zu,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,w);const K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let rt=0;rt<j;rt++){const st=B.getCamera(rt);if(W.isPointLight){const G=B.camera,lt=B.matrix,wt=W.distance||G.far;wt!==G.far&&(G.far=wt,G.updateProjectionMatrix()),er.setFromMatrixPosition(W.matrixWorld),G.position.copy(er),Fa.copy(G.position),Fa.add(D1[rt]),G.up.copy(N1[rt]),G.lookAt(Fa),G.updateMatrixWorld(),lt.makeTranslation(-er.x,-er.y,-er.z),Qh.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Qh,G.coordinateSystem,G.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,rt),s.clear();else{rt===0&&(s.setRenderTarget(B.map),s.clear());const G=B.getViewport(rt);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),D.viewport(o)}n=B.getFrustum(rt),b(_,w,st,W,K,this.type)}B.isPointLightShadow!==!0&&this.type===lr&&y(B,w),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(L,R,P)};function y(E,_){const w=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new zn(i.x,i.y,{format:as,type:Xn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,w,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,w,f,x,null)}function M(E,_,w,L){let R=null;const P=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)R=P;else if(R=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=R.uuid,O=_.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let k=N[O];k===void 0&&(k=R.clone(),N[O]=k,_.addEventListener("dispose",T)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,L===lr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=s.properties.get(R);D.light=w}return R}function b(E,_,w,L,R,P){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===lr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const N=t.update(E),k=E.material;if(Array.isArray(k)){const W=N.groups;for(let B=0,it=W.length;B<it;B++){const Y=W[B],j=k[Y.materialIndex];if(j&&j.visible){const K=M(E,j,L,P);E.onBeforeShadow(s,E,_,w,N,K,Y),s.renderBufferDirect(w,null,N,K,E,Y),E.onAfterShadow(s,E,_,w,N,K,Y)}}}else if(k.visible){const W=M(E,k,L,P);E.onBeforeShadow(s,E,_,w,N,W,null),s.renderBufferDirect(w,null,N,W,E,null),E.onAfterShadow(s,E,_,w,N,W,null)}}const O=E.children;for(let N=0,k=O.length;N<k;N++)b(O[N],_,w,L,R,P)}function T(E){E.target.removeEventListener("dispose",T);for(const w in c){const L=c[w],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function F1(s,t){function e(){let U=!1;const tt=new _e;let Z=null;const vt=new _e(0,0,0,0);return{setMask:function(ht){Z!==ht&&!U&&(s.colorMask(ht,ht,ht,ht),Z=ht)},setLocked:function(ht){U=ht},setClear:function(ht,pt,kt,te,ct){ct===!0&&(ht*=te,pt*=te,kt*=te),tt.set(ht,pt,kt,te),vt.equals(tt)===!1&&(s.clearColor(ht,pt,kt,te),vt.copy(tt))},reset:function(){U=!1,Z=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,Z=null,vt=null,ht=null;return{setReversed:function(pt){if(tt!==pt){const kt=t.get("EXT_clip_control");pt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),tt=pt;const te=ht;ht=null,this.setClear(te)}},getReversed:function(){return tt},setTest:function(pt){pt?Tt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(pt){Z!==pt&&!U&&(s.depthMask(pt),Z=pt)},setFunc:function(pt){if(tt&&(pt=F0[pt]),vt!==pt){switch(pt){case el:s.depthFunc(s.NEVER);break;case nl:s.depthFunc(s.ALWAYS);break;case il:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case sl:s.depthFunc(s.EQUAL);break;case rl:s.depthFunc(s.GEQUAL);break;case ol:s.depthFunc(s.GREATER);break;case al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){ht!==pt&&(ht=pt,tt&&(pt=1-pt),s.clearDepth(pt))},reset:function(){U=!1,Z=null,vt=null,ht=null,tt=!1}}}function i(){let U=!1,tt=null,Z=null,vt=null,ht=null,pt=null,kt=null,te=null,ct=null;return{setTest:function(Bt){U||(Bt?Tt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(Bt){tt!==Bt&&!U&&(s.stencilMask(Bt),tt=Bt)},setFunc:function(Bt,jt,Et){(Z!==Bt||vt!==jt||ht!==Et)&&(s.stencilFunc(Bt,jt,Et),Z=Bt,vt=jt,ht=Et)},setOp:function(Bt,jt,Et){(pt!==Bt||kt!==jt||te!==Et)&&(s.stencilOp(Bt,jt,Et),pt=Bt,kt=jt,te=Et)},setLocked:function(Bt){U=Bt},setClear:function(Bt){ct!==Bt&&(s.clearStencil(Bt),ct=Bt)},reset:function(){U=!1,tt=null,Z=null,vt=null,ht=null,pt=null,kt=null,te=null,ct=null}}}const r=new e,o=new n,a=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,y=null,M=null,b=null,T=null,E=null,_=null,w=new Pt(0,0,0),L=0,R=!1,P=null,D=null,O=null,N=null,k=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,it=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=it>=2);let j=null,K={};const rt=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),G=new _e().fromArray(rt),lt=new _e().fromArray(st);function wt(U,tt,Z,vt){const ht=new Uint8Array(4),pt=s.createTexture();s.bindTexture(U,pt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<Z;kt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(tt+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return pt}const Gt={};Gt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Gt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Gt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(s.DEPTH_TEST),o.setFunc(mr),Ct(!1),bt(Hc),Tt(s.CULL_FACE),mt(Us);function Tt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ht(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ae(U,tt){return d[U]!==tt?(s.bindFramebuffer(U,tt),d[U]=tt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=tt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Xt(U,tt){let Z=m,vt=!1;if(U){Z=f.get(tt),Z===void 0&&(Z=[],f.set(tt,Z));const ht=U.textures;if(Z.length!==ht.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,kt=ht.length;pt<kt;pt++)Z[pt]=s.COLOR_ATTACHMENT0+pt;Z.length=ht.length,vt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,vt=!0);vt&&s.drawBuffers(Z)}function ie(U){return x!==U?(s.useProgram(U),x=U,!0):!1}const oe={[Ps]:s.FUNC_ADD,[i0]:s.FUNC_SUBTRACT,[s0]:s.FUNC_REVERSE_SUBTRACT};oe[r0]=s.MIN,oe[o0]=s.MAX;const nt={[a0]:s.ZERO,[l0]:s.ONE,[c0]:s.SRC_COLOR,[Nu]:s.SRC_ALPHA,[m0]:s.SRC_ALPHA_SATURATE,[f0]:s.DST_COLOR,[u0]:s.DST_ALPHA,[h0]:s.ONE_MINUS_SRC_COLOR,[Uu]:s.ONE_MINUS_SRC_ALPHA,[p0]:s.ONE_MINUS_DST_COLOR,[d0]:s.ONE_MINUS_DST_ALPHA,[g0]:s.CONSTANT_COLOR,[v0]:s.ONE_MINUS_CONSTANT_COLOR,[x0]:s.CONSTANT_ALPHA,[y0]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(U,tt,Z,vt,ht,pt,kt,te,ct,Bt){if(U===Us){g===!0&&(Ht(s.BLEND),g=!1);return}if(g===!1&&(Tt(s.BLEND),g=!0),U!==n0){if(U!==p||Bt!==R){if((y!==Ps||T!==Ps)&&(s.blendEquation(s.FUNC_ADD),y=Ps,T=Ps),Bt)switch(U){case Fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFunc(s.ONE,s.ONE);break;case Vc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case Fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vc:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}M=null,b=null,E=null,_=null,w.set(0,0,0),L=0,p=U,R=Bt}return}ht=ht||tt,pt=pt||Z,kt=kt||vt,(tt!==y||ht!==T)&&(s.blendEquationSeparate(oe[tt],oe[ht]),y=tt,T=ht),(Z!==M||vt!==b||pt!==E||kt!==_)&&(s.blendFuncSeparate(nt[Z],nt[vt],nt[pt],nt[kt]),M=Z,b=vt,E=pt,_=kt),(te.equals(w)===!1||ct!==L)&&(s.blendColor(te.r,te.g,te.b,ct),w.copy(te),L=ct),p=U,R=!1}function dt(U,tt){U.side===ze?Ht(s.CULL_FACE):Tt(s.CULL_FACE);let Z=U.side===Tn;tt&&(Z=!Z),Ct(Z),U.blending===Fs&&U.transparent===!1?mt(Us):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const vt=U.stencilWrite;a.setTest(vt),vt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Tt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(U){P!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),P=U)}function bt(U){U!==jd?(Tt(s.CULL_FACE),U!==D&&(U===Hc?s.cullFace(s.BACK):U===t0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),D=U}function Jt(U){U!==O&&(B&&s.lineWidth(U),O=U)}function Ft(U,tt,Z){U?(Tt(s.POLYGON_OFFSET_FILL),(N!==tt||k!==Z)&&(N=tt,k=Z,o.getReversed()&&(tt=-tt,Z=-Z),s.polygonOffset(tt,Z))):Ht(s.POLYGON_OFFSET_FILL)}function ae(U){U?Tt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function le(U){U===void 0&&(U=s.TEXTURE0+W-1),j!==U&&(s.activeTexture(U),j=U)}function ge(U,tt,Z){Z===void 0&&(j===null?Z=s.TEXTURE0+W-1:Z=j);let vt=K[Z];vt===void 0&&(vt={type:void 0,texture:void 0},K[Z]=vt),(vt.type!==U||vt.texture!==tt)&&(j!==Z&&(s.activeTexture(Z),j=Z),s.bindTexture(U,tt||Gt[U]),vt.type=U,vt.texture=tt)}function z(){const U=K[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ge(){try{s.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Se(){try{s.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function yt(){try{s.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Ne(){try{s.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Yt(){try{s.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function I(){try{s.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function A(){try{s.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function X(){try{s.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function et(U,tt){u[U]!==tt&&(s.pixelStorei(U,tt),u[U]=tt)}function ft(U){G.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),G.copy(U))}function Mt(U){lt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),lt.copy(U))}function J(U,tt){let Z=c.get(tt);Z===void 0&&(Z=new WeakMap,c.set(tt,Z));let vt=Z.get(U);vt===void 0&&(vt=s.getUniformBlockIndex(tt,U.name),s.uniformBlockBinding(tt,vt,vt),Z.set(U,vt))}function Q(U,tt,Z){const ht=c.get(tt).get(U);l[ht]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,Z),l[ht]=Z)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,K={},d={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,y=null,M=null,b=null,T=null,E=null,_=null,w=new Pt(0,0,0),L=0,R=!1,P=null,D=null,O=null,N=null,k=null,G.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Ht,bindFramebuffer:Ae,drawBuffers:Xt,useProgram:ie,setBlending:mt,setMaterial:dt,setFlipSided:Ct,setCullFace:bt,setLineWidth:Jt,setPolygonOffset:Ft,setScissorTest:ae,activeTexture:le,bindTexture:ge,unbindTexture:z,compressedTexImage2D:Ge,compressedTexImage3D:se,texImage2D:A,texImage3D:X,pixelStorei:et,getParameter:ot,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Yt,texStorage3D:I,texSubImage2D:Se,texSubImage3D:yt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Vt,scissor:ft,viewport:Mt,reset:gt}}function z1(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return g?new OffscreenCanvas(I,A):Do("canvas")}function y(I,A,X){let ot=1;const et=Yt(I);if((et.width>X||et.height>X)&&(ot=X/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ft=Math.floor(ot*et.width),Mt=Math.floor(ot*et.height);d===void 0&&(d=p(ft,Mt));const J=A?p(ft,Mt):d;return J.width=ft,J.height=Mt,J.getContext("2d").drawImage(I,0,0,ft,Mt),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+Mt+")."),J}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function M(I){return I.generateMipmaps}function b(I){s.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(I,A,X,ot,et,ft=!1){if(I!==null){if(s[I]!==void 0)return s[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===s.RED&&(X===s.FLOAT&&(J=s.R32F),X===s.HALF_FLOAT&&(J=s.R16F),X===s.UNSIGNED_BYTE&&(J=s.R8),X===s.UNSIGNED_SHORT&&Mt&&(J=Mt.R16_EXT),X===s.SHORT&&Mt&&(J=Mt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.R8UI),X===s.UNSIGNED_SHORT&&(J=s.R16UI),X===s.UNSIGNED_INT&&(J=s.R32UI),X===s.BYTE&&(J=s.R8I),X===s.SHORT&&(J=s.R16I),X===s.INT&&(J=s.R32I)),A===s.RG&&(X===s.FLOAT&&(J=s.RG32F),X===s.HALF_FLOAT&&(J=s.RG16F),X===s.UNSIGNED_BYTE&&(J=s.RG8),X===s.UNSIGNED_SHORT&&Mt&&(J=Mt.RG16_EXT),X===s.SHORT&&Mt&&(J=Mt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RG8UI),X===s.UNSIGNED_SHORT&&(J=s.RG16UI),X===s.UNSIGNED_INT&&(J=s.RG32UI),X===s.BYTE&&(J=s.RG8I),X===s.SHORT&&(J=s.RG16I),X===s.INT&&(J=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RGB8UI),X===s.UNSIGNED_SHORT&&(J=s.RGB16UI),X===s.UNSIGNED_INT&&(J=s.RGB32UI),X===s.BYTE&&(J=s.RGB8I),X===s.SHORT&&(J=s.RGB16I),X===s.INT&&(J=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),X===s.UNSIGNED_INT&&(J=s.RGBA32UI),X===s.BYTE&&(J=s.RGBA8I),X===s.SHORT&&(J=s.RGBA16I),X===s.INT&&(J=s.RGBA32I)),A===s.RGB&&(X===s.UNSIGNED_SHORT&&Mt&&(J=Mt.RGB16_EXT),X===s.SHORT&&Mt&&(J=Mt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),A===s.RGBA){const Q=ft?Io:ue.getTransfer(et);X===s.FLOAT&&(J=s.RGBA32F),X===s.HALF_FLOAT&&(J=s.RGBA16F),X===s.UNSIGNED_BYTE&&(J=Q===Me?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&Mt&&(J=Mt.RGBA16_EXT),X===s.SHORT&&Mt&&(J=Mt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(I,A){let X;return I?A===null||A===fi||A===Os?X=s.DEPTH24_STENCIL8:A===Hn?X=s.DEPTH32F_STENCIL8:A===xr&&(X=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fi||A===Os?X=s.DEPTH_COMPONENT24:A===Hn?X=s.DEPTH_COMPONENT32F:A===xr&&(X=s.DEPTH_COMPONENT16),X}function w(I,A){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==ke?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function L(I){const A=new WeakRef(I);n.get(I).__ref=A,m.add(A),x.register(I,A,A)}function R(I){const A=n.get(I).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function P(I){O(I.target)}function D(I){N(I.target)}function O(I){I.removeEventListener("dispose",P),R(I),W(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",D),R(I),it(I)}function k(){for(const I of m){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):O(A))}m.clear(),u.clear()}function W(I){const A=n.get(I);if(A.__webglInit===void 0)return;const X=I.source,ot=f.get(X);if(ot){const et=ot[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(I),Object.keys(ot).length===0&&f.delete(X)}n.remove(I)}function B(I){const A=n.get(I);s.deleteTexture(A.__webglTexture);const X=I.source,ot=f.get(X);delete ot[A.__cacheKey],o.memory.textures--}function it(I){const A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const X=I.depthTexture;if(X&&X.renderTarget===I&&O(X),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let ft=0;ft<A.__webglFramebuffer[et].length;ft++)s.deleteFramebuffer(A.__webglFramebuffer[et][ft]);else s.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)s.deleteFramebuffer(A.__webglFramebuffer[et]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ot=I.textures;for(let et=0,ft=ot.length;et<ft;et++){const Mt=n.get(ot[et]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(ot[et])}n.remove(I)}let Y=0;function j(){Y=0}function K(){return Y}function rt(I){Y=I}function st(){const I=Y;return I>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,I}function G(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function lt(I,A){const X=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){const ot=I.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,I,A);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function wt(I,A){const X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){dt(X,I,A);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function Gt(I,A){const X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){dt(X,I,A);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function Tt(I,A){const X=n.get(I);if(I.version>0&&X.__version!==I.version){Ct(X,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}const Ht={[vr]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[ll]:s.MIRRORED_REPEAT},Ae={[an]:s.NEAREST,[S0]:s.NEAREST_MIPMAP_NEAREST,[Nr]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[ra]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},Xt={[A0]:s.NEVER,[Qu]:s.ALWAYS,[R0]:s.LESS,[Zu]:s.LEQUAL,[C0]:s.EQUAL,[Ju]:s.GEQUAL,[P0]:s.GREATER,[L0]:s.NOTEQUAL};function ie(I,A){if(A.type===Hn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ke||A.magFilter===ra||A.magFilter===Nr||A.magFilter===ei||A.minFilter===ke||A.minFilter===ra||A.minFilter===Nr||A.minFilter===ei)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ht[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ht[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ht[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ae[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ae[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==Nr&&A.minFilter!==ei||A.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function oe(I,A){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",P),L(A));const ot=A.source;let et=f.get(ot);et===void 0&&(et={},f.set(ot,et));const ft=G(A);if(ft!==I.__cacheKey){et[ft]===void 0&&(et[ft]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[ft].usedTimes++;const Mt=et[I.__cacheKey];Mt!==void 0&&(et[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&B(A)),I.__cacheKey=ft,I.__webglTexture=et[ft].texture}return X}function nt(I,A,X){return Math.floor(Math.floor(I/X)/A)}function mt(I,A,X,ot){const ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,X,ot,A.data);else{ft.sort((U,tt)=>U.start-tt.start);let Mt=0;for(let U=1;U<ft.length;U++){const tt=ft[Mt],Z=ft[U],vt=tt.start+tt.count,ht=nt(Z.start,A.width,4),pt=nt(tt.start,A.width,4);Z.start<=vt+1&&ht===pt&&nt(Z.start+Z.count-1,A.width,4)===ht?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++Mt,ft[Mt]=Z)}ft.length=Mt+1;const J=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let U=0,tt=ft.length;U<tt;U++){const Z=ft[U],vt=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),pt=vt%A.width,kt=Math.floor(vt/A.width),te=ht,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(s.TEXTURE_2D,0,pt,kt,te,ct,X,ot,A.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function dt(I,A,X){let ot=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=s.TEXTURE_3D);const et=oe(I,A),ft=A.source;e.bindTexture(ot,I.__webglTexture,s.TEXTURE0+X);const Mt=n.get(ft);if(ft.version!==Mt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ct=ue.getPrimaries(ue.workingColorSpace),Bt=A.colorSpace===Qn?null:ue.getPrimaries(A.colorSpace),jt=A.colorSpace===Qn||ct===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=y(A.image,!1,i.maxTextureSize);Q=Vt(A,Q);const gt=r.convert(A.format,A.colorSpace),U=r.convert(A.type);let tt=E(A.internalFormat,gt,U,A.normalized,A.colorSpace,A.isVideoTexture);ie(ot,A);let Z;const vt=A.mipmaps,ht=A.isVideoTexture!==!0,pt=Mt.__version===void 0||et===!0,kt=ft.dataReady,te=w(A,Q);if(A.isDepthTexture)tt=_(A.format===Hi,A.type),pt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,gt,U,null));else if(A.isDataTexture)if(vt.length>0){ht&&pt&&e.texStorage2D(s.TEXTURE_2D,te,tt,vt[0].width,vt[0].height);for(let ct=0,Bt=vt.length;ct<Bt;ct++)Z=vt[ct],ht?kt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Z.width,Z.height,gt,U,Z.data):e.texImage2D(s.TEXTURE_2D,ct,tt,Z.width,Z.height,0,gt,U,Z.data);A.generateMipmaps=!1}else ht?(pt&&e.texStorage2D(s.TEXTURE_2D,te,tt,Q.width,Q.height),kt&&mt(A,Q,gt,U)):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,gt,U,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,tt,vt[0].width,vt[0].height,Q.depth);for(let ct=0,Bt=vt.length;ct<Bt;ct++)if(Z=vt[ct],A.format!==wn)if(gt!==null)if(ht){if(kt)if(A.layerUpdates.size>0){const jt=Lh(Z.width,Z.height,A.format,A.type);for(const Et of A.layerUpdates){const ye=Z.data.subarray(Et*jt/Z.data.BYTES_PER_ELEMENT,(Et+1)*jt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Et,Z.width,Z.height,1,gt,ye)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Z.width,Z.height,Q.depth,gt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,tt,Z.width,Z.height,Q.depth,0,Z.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?kt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Z.width,Z.height,Q.depth,gt,U,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,tt,Z.width,Z.height,Q.depth,0,gt,U,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ht&&pt&&e.texStorage2D(s.TEXTURE_2D,te,tt,vt[0].width,vt[0].height);for(let ct=0,Bt=vt.length;ct<Bt;ct++)Z=vt[ct],A.format!==wn?gt!==null?ht?kt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Z.width,Z.height,gt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,tt,Z.width,Z.height,0,Z.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?kt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Z.width,Z.height,gt,U,Z.data):e.texImage2D(s.TEXTURE_2D,ct,tt,Z.width,Z.height,0,gt,U,Z.data)}else if(A.isDataArrayTexture)if(ht){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,tt,Q.width,Q.height,Q.depth),kt)if(A.layerUpdates.size>0){const ct=Lh(Q.width,Q.height,A.format,A.type);for(const Bt of A.layerUpdates){const jt=Q.data.subarray(Bt*ct/Q.data.BYTES_PER_ELEMENT,(Bt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,Q.width,Q.height,1,gt,U,jt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,U,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,gt,U,Q.data);else if(A.isData3DTexture)ht?(pt&&e.texStorage3D(s.TEXTURE_3D,te,tt,Q.width,Q.height,Q.depth),kt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,U,Q.data)):e.texImage3D(s.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,gt,U,Q.data);else if(A.isFramebufferTexture){if(pt)if(ht)e.texStorage2D(s.TEXTURE_2D,te,tt,Q.width,Q.height);else{let ct=Q.width,Bt=Q.height;for(let jt=0;jt<te;jt++)e.texImage2D(s.TEXTURE_2D,jt,tt,ct,Bt,0,gt,U,null),ct>>=1,Bt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const ct=s.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),u.add(A),ct.onpaint=Bt=>{const jt=Bt.changedElements;for(const Et of u)jt.includes(Et.image)&&(Et.needsUpdate=!0)},ct.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{const jt=s.RGBA,Et=s.RGBA,ye=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,jt,Et,ye,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(ht&&pt){const ct=Yt(vt[0]);e.texStorage2D(s.TEXTURE_2D,te,tt,ct.width,ct.height)}for(let ct=0,Bt=vt.length;ct<Bt;ct++)Z=vt[ct],ht?kt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,gt,U,Z):e.texImage2D(s.TEXTURE_2D,ct,tt,gt,U,Z);A.generateMipmaps=!1}else if(ht){if(pt){const ct=Yt(Q);e.texStorage2D(s.TEXTURE_2D,te,tt,ct.width,ct.height)}kt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,U,Q)}else e.texImage2D(s.TEXTURE_2D,0,tt,gt,U,Q);M(A)&&A.mipmapsAutoUpdate===!0&&b(ot),Mt.__version=ft.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ct(I,A,X){if(A.image.length!==6)return;const ot=oe(I,A),et=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);const ft=n.get(et);if(et.version!==ft.__version||ot===!0){e.activeTexture(s.TEXTURE0+X);const Mt=ue.getPrimaries(ue.workingColorSpace),J=A.colorSpace===Qn?null:ue.getPrimaries(A.colorSpace),Q=A.colorSpace===Qn||Mt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const gt=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!gt&&!U?tt[Et]=y(A.image[Et],!0,i.maxCubemapSize):tt[Et]=U?A.image[Et].image:A.image[Et],tt[Et]=Vt(A,tt[Et]);const Z=tt[0],vt=r.convert(A.format,A.colorSpace),ht=r.convert(A.type);let pt=E(A.internalFormat,vt,ht,A.normalized,A.colorSpace);const kt=A.isVideoTexture!==!0,te=ft.__version===void 0||ot===!0,ct=et.dataReady;let Bt=w(A,Z);ie(s.TEXTURE_CUBE_MAP,A);let jt;if(A.isDepthTexture){if(pt=_(A.format===Hi,A.type),te)if(kt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,Z.width,Z.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,pt,Z.width,Z.height,0,vt,ht,null)}else if(gt){kt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,pt,Z.width,Z.height);for(let Et=0;Et<6;Et++){jt=tt[Et].mipmaps;for(let ye=0;ye<jt.length;ye++){const Qe=jt[ye];A.format!==wn?vt!==null?kt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,0,0,Qe.width,Qe.height,vt,Qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,pt,Qe.width,Qe.height,0,Qe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,0,0,Qe.width,Qe.height,vt,ht,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,pt,Qe.width,Qe.height,0,vt,ht,Qe.data)}}}else{if(jt=A.mipmaps,kt&&te){jt.length>0&&Bt++;const Et=Yt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,pt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(U){kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,vt,ht,tt[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,pt,tt[Et].width,tt[Et].height,0,vt,ht,tt[Et].data);for(let ye=0;ye<jt.length;ye++){const Ai=jt[ye].image[Et].image;kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,0,0,Ai.width,Ai.height,vt,ht,Ai.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,pt,Ai.width,Ai.height,0,vt,ht,Ai.data)}}else{kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,ht,tt[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,pt,vt,ht,tt[Et]);for(let ye=0;ye<jt.length;ye++){const Qe=jt[ye];kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,0,0,vt,ht,Qe.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,pt,vt,ht,Qe.image[Et])}}}M(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ft.__version=et.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function bt(I,A,X,ot,et,ft){const Mt=r.convert(X.format,X.colorSpace),J=r.convert(X.type),Q=E(X.internalFormat,Mt,J,X.normalized,X.colorSpace),gt=n.get(A),U=n.get(X);if(U.__renderTarget=A,!gt.__hasExternalTextures){const tt=Math.max(1,A.width>>ft),Z=Math.max(1,A.height>>ft);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,Q,tt,Z,A.depth,0,Mt,J,null):e.texImage2D(et,ft,Q,tt,Z,0,Mt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),yt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,et,U.__webglTexture,0,Se(A)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,et,U.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(I,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const ot=A.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ft=_(A.stencilBuffer,et),Mt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(A),ft,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(A),ft,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ft,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,I)}else{const ot=A.textures;for(let et=0;et<ot.length;et++){const ft=ot[et],Mt=r.convert(ft.format,ft.colorSpace),J=r.convert(ft.type),Q=E(ft.internalFormat,Mt,J,ft.normalized,ft.colorSpace);yt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(A),Q,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(A),Q,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Q,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(I,A,X){const ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(A.depthTexture);et.__renderTarget=A;const ft=ot?A.depthTexture.image[0]:A.depthTexture.image;(!et.__webglTexture||ft.width!==A.width||ft.height!==A.height)&&(ft.width=A.width,ft.height=A.height,A.depthTexture.needsUpdate=!0),ot?Tt(A.depthTexture,0):lt(A.depthTexture,0);const Mt=et.__webglTexture,J=Se(A),Q=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,gt=A.depthTexture.format===Hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===qi)yt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,Mt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,Mt,0);else if(A.depthTexture.format===Hi)yt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,Mt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){const A=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ot=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){const et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=ot}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Ft(A.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Ft(A.__webglFramebuffer[0],I,0):Ft(A.__webglFramebuffer,I,0);else if(X){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=s.createRenderbuffer(),Jt(A.__webglDepthbuffer[ot],I,!1);else{const et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ft)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Jt(A.__webglDepthbuffer,I,!1);else{const et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function le(I,A,X){const ot=n.get(I);A!==void 0&&bt(ot.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&ae(I)}function ge(I){const A=I.texture,X=n.get(I),ot=n.get(A);I.addEventListener("dispose",D),L(I);const et=I.textures,ft=I.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=A.version,o.memory.textures++),ft){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[J][Q]=s.createFramebuffer()}else X.__webglFramebuffer[J]=s.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)X.__webglFramebuffer[J]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let J=0,Q=et.length;J<Q;J++){const gt=n.get(et[J]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&yt(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const Q=et[J];X.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[J]);const gt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),tt=E(Q.internalFormat,gt,U,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=Se(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,tt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,X.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),ie(s.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)bt(X.__webglFramebuffer[J][Q],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else bt(X.__webglFramebuffer[J],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let J=0,Q=et.length;J<Q;J++){const gt=et[J],U=n.get(gt);let tt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),ie(tt,gt),bt(X.__webglFramebuffer,I,gt,s.COLOR_ATTACHMENT0+J,tt,0),M(gt)&&b(tt)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,ot.__webglTexture),ie(J,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)bt(X.__webglFramebuffer[Q],I,A,s.COLOR_ATTACHMENT0,J,Q);else bt(X.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,J,0);M(A)?b(J):A.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function z(I){const A=I.textures;for(let X=0,ot=A.length;X<ot;X++){const et=A[X];if(M(et)&&et.mipmapsAutoUpdate===!0){const ft=T(I),Mt=n.get(et).__webglTexture;e.bindTexture(ft,Mt),b(ft),e.unbindTexture()}}}const Ge=[];function se(I){if(I.samples>0){if(yt(I)===!1){const A=I.textures,X=I.width,ot=I.height;let et=s.COLOR_BUFFER_BIT;const ft=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(I),J=A.length>1;if(J)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const U=n.get(A[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,X,ot,0,0,X,ot,et,s.NEAREST),l===!0&&(Ge.length=0,Ge.push(s.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ge.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const U=n.get(A[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Se(I){return Math.min(i.maxSamples,I.samples)}function yt(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ne(I){const A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Vt(I,A){const X=I.colorSpace,ot=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Lo&&X!==Qn&&(ue.getTransfer(X)===Me?(ot!==wn||et!==bn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",X)),A}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=j,this.getTextureUnits=K,this.setTextureUnits=rt,this.setTexture2D=lt,this.setTexture2DArray=wt,this.setTexture3D=Gt,this.setTextureCube=Tt,this.rebindTextures=le,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=yt,this.dispose=k}function k1(s,t){function e(n,i=Qn){let r;const o=ue.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return s.BYTE;if(n===Xu)return s.SHORT;if(n===xr)return s.UNSIGNED_SHORT;if(n===tc)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===Xn)return s.HALF_FLOAT;if(n===Ku)return s.ALPHA;if(n===$u)return s.RGB;if(n===wn)return s.RGBA;if(n===qi)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===ic)return s.RED;if(n===sc)return s.RED_INTEGER;if(n===as)return s.RG;if(n===rc)return s.RG_INTEGER;if(n===oc)return s.RGBA_INTEGER;if(n===Mo||n===_o||n===bo||n===So)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===vl||n===Ro||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===Ml||n===_l||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===zl||n===Co||n===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`;class G1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ld(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qn({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends cs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new G1,p={},y=e.getContextAttributes();let M=null,b=null;const T=[],E=[],_=new at;let w=null,L=null;const R=new Dn;R.viewport=new _e;const P=new Dn;P.viewport=new _e;const D=[R,P],O=new tp;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let lt=T[G];return lt===void 0&&(lt=new pa,T[G]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(G){let lt=T[G];return lt===void 0&&(lt=new pa,T[G]=lt),lt.getGripSpace()},this.getHand=function(G){let lt=T[G];return lt===void 0&&(lt=new pa,T[G]=lt),lt.getHandSpace()};function W(G){const lt=E.indexOf(G.inputSource);if(lt===-1)return;const wt=T[lt];wt!==void 0&&(wt.update(G.inputSource,G.frame,c||o),wt.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",it);for(let G=0;G<T.length;G++){const lt=E[G];lt!==null&&(E[G]=null,T[G].disconnect(lt))}N=null,k=null,g.reset();for(const G in p)delete p[G];if(t.setRenderTarget(M),f=null,d=null,u=null,i=null,b=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),L!==null){const G=L.camera;G.fov=L.fov,G.zoom=L.zoom,G.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",B),i.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Gt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?Hi:qi,Gt=y.stencil?Os:fi);const Ht={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new zn(d.textureWidth,d.textureHeight,{format:wn,type:bn,depthTexture:new Bs(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(G){for(let lt=0;lt<G.removed.length;lt++){const wt=G.removed[lt],Gt=E.indexOf(wt);Gt>=0&&(E[Gt]=null,T[Gt].disconnect(wt))}for(let lt=0;lt<G.added.length;lt++){const wt=G.added[lt];let Gt=E.indexOf(wt);if(Gt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=E.length){E.push(wt),Gt=Ht;break}else if(E[Ht]===null){E[Ht]=wt,Gt=Ht;break}if(Gt===-1)break}const Tt=T[Gt];Tt&&Tt.connect(wt)}}function Y(G,lt){lt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(lt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let lt=G.near,wt=G.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),O.near=P.near=R.near=lt,O.far=P.far=R.far=wt,(N!==O.near||k!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,k=O.far),O.layers.mask=G.layers.mask|6,R.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;const Gt=G.parent,Tt=O.cameras;Y(O,Gt);for(let Ht=0;Ht<Tt.length;Ht++)Y(Tt[Ht],Gt);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&G.isPerspectiveCamera&&(L={camera:G,fov:G.fov,zoom:G.zoom}),j(G,O,Gt)};function j(G,lt,wt){wt===null?G.matrix.copy(lt.matrixWorld):(G.matrix.copy(wt.matrixWorld),G.matrix.invert(),G.matrix.multiply(lt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(lt.projectionMatrix),G.projectionMatrixInverse.copy(lt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ol*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(G){return p[G]};let K=null;function rt(G,lt){if(h=lt.getViewerPose(c||o),m=lt,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Gt=!1;wt.length!==O.cameras.length&&(O.cameras.length=0,Gt=!0);for(let Xt=0;Xt<wt.length;Xt++){const ie=wt[Xt];let oe=null;if(f!==null)oe=f.getViewport(ie);else{const mt=u.getViewSubImage(d,ie);oe=mt.viewport,Xt===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let nt=D[Xt];nt===void 0&&(nt=new Dn,nt.layers.enable(Xt),nt.viewport=new _e,D[Xt]=nt),nt.matrix.fromArray(ie.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ie.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(oe.x,oe.y,oe.width,oe.height),Xt===0&&(O.matrix.copy(nt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Gt===!0&&O.cameras.push(nt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Xt=u.getDepthInformation(wt[0]);Xt&&Xt.isValid&&Xt.texture&&g.init(Xt,i.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Xt=0;Xt<wt.length;Xt++){const ie=wt[Xt].camera;if(ie){let oe=p[ie];oe||(oe=new ld,p[ie]=oe);const nt=u.getCameraImage(ie);oe.sourceTexture=nt}}}}for(let wt=0;wt<T.length;wt++){const Gt=E[wt],Tt=T[wt];Gt!==null&&Tt!==void 0&&Tt.update(Gt,lt,c||o)}K&&K(G,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}const st=new Sd;st.setAnimationLoop(rt),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}}const V1=new Wt,Dd=new $t;Dd.set(-1,0,0,0,1,0,0,0,1);function W1(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,M,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,b=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X1(s,t,e,n){let i={},r={};function o(y,M){const b=M.program;n.uniformBlockBinding(y,b,i[y.id])}function a(y,M){let b=i[y.id];b===void 0&&(m(y),b=l(y),i[y.id]=b,y.addEventListener("dispose",g));const T=M.program;n.updateUBOMapping(y,T);const E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){const M=s.createBuffer(),b=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){const M=i[y.id],b=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,_=b.length;E<_;E++){const w=b[E];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)h(w[L],E,L,T);else h(w,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,b,T){if(d(y,M,b,T)===!0){const E=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let L=0;L<_.length;L++){const R=_[L],P=x(R,!0);u(R,y.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function u(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function d(y,M,b,T){const E=y.value,_=M+"_"+b;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const w=T[_];let L=!1;for(let R=0;R<E.length;R++)f(E[R],w,R)===!0&&(L=!0);return L}return f(E,T,_)}function f(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{const T=M[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){const M=y.uniforms;let b=0;const T=16;for(let _=0,w=M.length;_<w;_++){const L=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,P=L.length;R<P;R++){const D=L[R],O=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(M[_])||Array.isArray(D.value);let k=b;for(let B=0,it=O.length;B<it;B++){const Y=O[B],j=x(Y,N),K=b%T,rt=K%j.boundary,st=K+rt;b+=rt,st!==0&&T-st<j.storage&&(b+=T-st),B===0&&(k=b),b+=j.storage}const W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((b-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}const E=b%T;return E>0&&(b+=T-E),y.__size=b,y.__cache={},this}function x(y,M){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){const M=y.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:p}}const q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function Y1(){return li===null&&(li=new Pr(q1,16,16,as,Xn),li.name="DFG_LUT",li.minFilter=ke,li.magFilter=ke,li.wrapS=Un,li.wrapT=Un,li.generateMipmaps=!1,li.needsUpdate=!0),li}class K1{constructor(t={}){const{canvas:e=N0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=f,g=new Set([oc,rc,sc]),p=new Set([bn,fi,xr,Os,ec,nc]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],w=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,D=null,O=null,N=null,k=null;this._outputColorSpace=qe;let W=0,B=0,it=null,Y=-1,j=null;const K=new _e,rt=new _e;let st=null;const G=new Pt(0);let lt=0,wt=e.width,Gt=e.height,Tt=1,Ht=null,Ae=null;const Xt=new _e(0,0,wt,Gt),ie=new _e(0,0,wt,Gt);let oe=!1;const nt=new Mr,mt=new dc;let dt=!1,Ct=!1;const bt=new Wt,Jt=new S,Ft=new _e,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function ge(){return it===null?Tt:1}let z=n;function Ge(C,F){return e.getContext(C,F)}let se,Se,yt,Ne,Vt,Yt,I,A,X,ot,et,ft,Mt,J,Q,gt,U,tt,Z,vt,ht,pt,kt;try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ql}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),z===null){const F="webgl2";if(z=Ge(F,C),z===null)throw Ge(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(C){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ve("WebGLRenderer: "+C.message),C}function te(){se=new Jg(z),se.init(),ht=new k1(z,se),Se=new Bg(z,se,t,ht),yt=new F1(z,se),Se.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),N=z.createFramebuffer(),k=z.createFramebuffer(),Ne=new tv(z),Vt=new b1,Yt=new z1(z,se,yt,Vt,Se,ht,Ne),I=new Zg(R),A=new np(z),pt=new kg(z,A),X=new Qg(z,A,Ne,pt),ot=new nv(z,X,A,pt,Ne),tt=new ev(z,Se,Yt),Q=new Gg(Vt),et=new _1(R,I,se,Se,pt,Q),ft=new W1(R,Vt),Mt=new w1,J=new P1(se),U=new zg(R,I,yt,ot,m,l),gt=new U1(R,ot,Se),kt=new X1(z,Ne,Se,yt),Z=new Og(z,se,Ne),vt=new jg(z,se,Ne),Ne.programs=et.programs,R.capabilities=Se,R.extensions=se,R.properties=Vt,R.renderLists=Mt,R.shadowMap=gt,R.state=yt,R.info=Ne}x!==bn&&(L=new sv(x,e.width,e.height,a,i,r));const ct=new H1(R,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(C){C!==void 0&&(Tt=C,this.setSize(wt,Gt,!1))},this.getSize=function(C){return C.set(wt,Gt)},this.setSize=function(C,F,$=!0){if(ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=C,Gt=F,e.width=Math.floor(C*Tt),e.height=Math.floor(F*Tt),$===!0&&(e.style.width=C+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(wt*Tt,Gt*Tt).floor()},this.setDrawingBufferSize=function(C,F,$){wt=C,Gt=F,Tt=$,e.width=Math.floor(C*$),e.height=Math.floor(F*$),this.setViewport(0,0,C,F)},this.setEffects=function(C){if(x===bn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let F=0;F<C.length;F++)if(C[F].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(K)},this.getViewport=function(C){return C.copy(Xt)},this.setViewport=function(C,F,$,V){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,F,$,V),yt.viewport(K.copy(Xt).multiplyScalar(ge()).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,F,$,V){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,F,$,V),yt.scissor(rt.copy(ie).multiplyScalar(ge()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){yt.setScissorTest(oe=C)},this.setOpaqueSort=function(C){Ht=C},this.setTransparentSort=function(C){Ae=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,$=!0){let V=0;if(C){let q=!1;if(it!==null){const _t=it.texture.format;q=g.has(_t)}if(q){const _t=it.texture.type,Lt=p.has(_t),xt=U.getClearColor(),Rt=U.getClearAlpha(),Ut=xt.r,Zt=xt.g,ce=xt.b;Lt?(y[0]=Ut,y[1]=Zt,y[2]=ce,y[3]=Rt,z.clearBufferuiv(z.COLOR,0,y)):(M[0]=Ut,M[1]=Zt,M[2]=ce,M[3]=Rt,z.clearBufferiv(z.COLOR,0,M))}else V|=z.COLOR_BUFFER_BIT}F&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U.dispose(),Mt.dispose(),J.dispose(),Yt.dispose(),Vt.dispose(),I.dispose(),ot.dispose(),X.dispose(),pt.dispose(),kt.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ic),ct.removeEventListener("sessionend",Dc),Ki.stop()};function Bt(C){C.preventDefault(),Kc("WebGLRenderer: Context Lost."),P=!0}function jt(){Kc("WebGLRenderer: Context Restored."),P=!1;const C=Ne.autoReset,F=gt.enabled,$=gt.autoUpdate,V=gt.needsUpdate,q=gt.type;te(),Ne.autoReset=C,gt.enabled=F,gt.autoUpdate=$,gt.needsUpdate=V,gt.type=q}function Et(C){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ye(C){const F=C.target;F.removeEventListener("dispose",ye),Qe(F)}function Qe(C){Ai(C),Vt.remove(C)}function Ai(C){const F=Vt.get(C).programs;F!==void 0&&(F.forEach(function($){et.releaseProgram($)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,$,V,q,_t){F===null&&(F=ae);const Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=Kd(C,F,$,V,q);yt.setMaterial(V,Lt);let Rt=$.index,Ut=1;if(V.wireframe===!0){if(Rt=X.getWireframeAttribute($),Rt===void 0)return;Ut=2}const Zt=$.drawRange,ce=$.attributes.position;let Dt=Zt.start*Ut,he=(Zt.start+Zt.count)*Ut;_t!==null&&(Dt=Math.max(Dt,_t.start*Ut),he=Math.min(he,(_t.start+_t.count)*Ut)),Rt!==null?(Dt=Math.max(Dt,0),he=Math.min(he,Rt.count)):ce!=null&&(Dt=Math.max(Dt,0),he=Math.min(he,ce.count));const He=he-Dt;if(He<0||He===1/0)return;pt.setup(q,V,xt,$,Rt);let Ee,we=Z;if(Rt!==null&&(Ee=A.get(Rt),we=vt,we.setIndex(Ee)),q.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*ge()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(q.isLine){let dn=V.linewidth;dn===void 0&&(dn=1),yt.setLineWidth(dn*ge()),q.isLineSegments?we.setMode(z.LINES):q.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else q.isPoints?we.setMode(z.POINTS):q.isSprite&&we.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(se.get("WEBGL_multi_draw"))we.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const dn=q._multiDrawStarts,Nt=q._multiDrawCounts,Mn=q._multiDrawCount,xe=Rt?A.get(Rt).bytesPerElement:1,$i=Vt.get(V).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)$i.setValue(z,"_gl_DrawID",fn),we.render(dn[fn]/xe,Nt[fn])}else if(q.isInstancedMesh)we.renderInstances(Dt,He,q.count);else if($.isInstancedBufferGeometry){const dn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,dn);we.renderInstances(Dt,He,Nt)}else we.render(Dt,He)};function Lc(C,F,$,V){D!==null&&C.isNodeMaterial&&D.setObject(V,C),dt===!0&&Q.setState(C,$,!1),C.transparent===!0&&C.side===ze&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,Ys(C,F,V),C.side=os,C.needsUpdate=!0,Ys(C,F,V),C.side=ze):Ys(C,F,V)}this.compile=function(C,F,$=null){$===null&&($=C),D!==null&&D.renderStart(C,F,$),E=J.get($),E.init(F),w.push(E),$.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ct=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Ct),dt===!0&&Q.setGlobalState(this.clippingPlanes,F),D!==null&&gt.render(E.state.shadowsArray,$,F);const V=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _t=q.material;if(_t)if(Array.isArray(_t))for(let Lt=0;Lt<_t.length;Lt++){const xt=_t[Lt];Lc(xt,$,F,q),V.add(xt)}else Lc(_t,$,F,q),V.add(_t)}),E=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(C,F,$=null){const V=this.compile(C,F,$);return new Promise(q=>{function _t(){if(V.forEach(function(Lt){const Rt=Vt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&V.delete(Lt)}),V.size===0){q(C);return}setTimeout(_t,10)}se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ea=null;function qd(C){ea&&ea(C)}function Ic(){Ki.stop()}function Dc(){Ki.start()}const Ki=new Sd;Ki.setAnimationLoop(qd),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(C){ea=C,ct.setAnimationLoop(C),C===null?Ki.stop():Ki.start()},ct.addEventListener("sessionstart",Ic),ct.addEventListener("sessionend",Dc),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(C,F);const $=ct.enabled===!0&&ct.isPresenting===!0,V=L!==null&&(it===null||$)&&L.begin(R,it);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,F,it),E=J.get(C,w.length),E.init(F),E.state.textureUnits=Yt.getTextureUnits(),w.push(E),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?mt.setFromArrayCamera(F):nt.setFromProjectionMatrix(bt,ni,F.reversedDepth),Ct=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Ct),T=Mt.get(C,_.length),T.init(),_.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Lt=R.xr.getDepthSensingMesh();Lt!==null&&na(Lt,F,-1/0,R.sortObjects)}na(C,F,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Ht,Ae),le=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,le&&U.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Q.beginShadows();const q=E.state.shadowsArray;if(gt.render(q,C,F),dt===!0&&Q.endShadows(),(V&&L.hasRenderPass())===!1){const Lt=T.opaque,xt=T.transmissive;if(E.setupLights(),F.isArrayCamera){const Rt=F.cameras;if(xt.length>0)for(let Ut=0,Zt=Rt.length;Ut<Zt;Ut++){const ce=Rt[Ut];Uc(Lt,xt,C,ce)}le&&U.render(C);for(let Ut=0,Zt=Rt.length;Ut<Zt;Ut++){const ce=Rt[Ut];Nc(T,C,ce,ce.viewport)}}else xt.length>0&&Uc(Lt,xt,C,F),le&&U.render(C),Nc(T,C,F)}it!==null&&B===0&&(Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it)),V&&L.end(R),C.isScene===!0&&C.onAfterRender(R,C,F),pt.resetDefaultState(),Y=-1,j=null,w.pop(),w.length>0?(E=w[w.length-1],Yt.setTextureUnits(E.state.textureUnits),dt===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function na(C,F,$,V){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const Lt=F.isArrayCamera?mt:nt;if(!C.frustumCulled||C.intersectsFrustum(Lt)){V&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const xt=ot.update(C),Rt=C.material;Rt.visible&&T.push(C,xt,Rt,$,Ft.z,null,F)}}else if(C.isMesh||C.isLine||C.isPoints){const Lt=F.isArrayCamera?mt:nt;if(!C.frustumCulled||C.intersectsFrustum(Lt)){const xt=ot.update(C),Rt=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){const Ut=xt.groups;for(let Zt=0,ce=Ut.length;Zt<ce;Zt++){const Dt=Ut[Zt],he=Rt[Dt.materialIndex];he&&he.visible&&T.push(C,xt,he,$,Ft.z,Dt,F)}}else Rt.visible&&T.push(C,xt,Rt,$,Ft.z,null,F)}}}const _t=C.children;for(let Lt=0,xt=_t.length;Lt<xt;Lt++)na(_t[Lt],F,$,V)}function Nc(C,F,$,V){const{opaque:q,transmissive:_t,transparent:Lt}=C;E.setupLightsView($),dt===!0&&Q.setGlobalState(R.clippingPlanes,$),V&&yt.viewport(K.copy(V)),q.length>0&&Ir(q,F,$),_t.length>0&&Ir(_t,F,$),Lt.length>0&&Ir(Lt,F,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Uc(C,F,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const Dt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new zn(1,1,{generateMipmaps:!0,type:Dt?Xn:bn,minFilter:ei,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const _t=E.state.transmissionRenderTarget[V.id],Lt=V.viewport||K;_t.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);const xt=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(G),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),le&&U.render($);const Zt=R.toneMapping;R.toneMapping=di;const ce=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),dt===!0&&Q.setGlobalState(R.clippingPlanes,V),Ir(C,$,V),Yt.updateMultisampleRenderTarget(_t),Yt.updateRenderTargetMipmap(_t),se.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let he=0,He=F.length;he<He;he++){const Ee=F[he],{object:we,geometry:dn,material:Nt,group:Mn}=Ee;if(Nt.side===ze&&we.layers.test(V.layers)){const xe=Nt.side;Nt.side=Tn,Nt.needsUpdate=!0,Fc(we,$,V,dn,Nt,Mn),Nt.side=xe,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(_t),Yt.updateRenderTargetMipmap(_t))}R.setRenderTarget(xt,Rt,Ut),R.setClearColor(G,lt),ce!==void 0&&(V.viewport=ce),R.toneMapping=Zt}function Ir(C,F,$){const V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,_t=C.length;q<_t;q++){const Lt=C[q],{object:xt,geometry:Rt,group:Ut}=Lt;let Zt=Lt.material;Zt.allowOverride===!0&&V!==null&&(Zt=V),xt.layers.test($.layers)&&Fc(xt,F,$,Rt,Zt,Ut)}}function Fc(C,F,$,V,q,_t){D!==null&&q.isNodeMaterial&&D.setObject(C,q),C.onBeforeRender(R,F,$,V,q,_t),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(R,F,$,V,C,_t),q.transparent===!0&&q.side===ze&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,R.renderBufferDirect($,F,V,q,C,_t),q.side=os,q.needsUpdate=!0,R.renderBufferDirect($,F,V,q,C,_t),q.side=ze):R.renderBufferDirect($,F,V,q,C,_t),C.onAfterRender(R,F,$,V,q,_t)}function zc(C){let F=0;for(const $ of C)$.texture!==null&&F++;return F}function Ys(C,F,$){F.isScene!==!0&&(F=ae);const V=Vt.get(C),q=E.state.lights,_t=E.state.shadowsArray,Lt=q.state.version,xt=et.getParameters(C,q.state,_t,F,$,E.state.lightProbeGridArray),Rt=et.getProgramCacheKey(xt);let Ut=V.programs;V.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const Zt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;V.envMap=I.get(C.envMap||V.environment,Zt),V.envMapRotation=V.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",ye),Ut=new Map,V.programs=Ut,V.programVariants=new Map);let ce=Ut.get(Rt);if(ce!==void 0){if(V.currentProgram===ce&&V.lightsStateVersion===Lt)return Oc(C,xt),ce}else xt.uniforms=et.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,$,xt),C.onBeforeCompile(xt,R),ce=et.acquireProgram(xt,Rt),Ut.set(Rt,ce),V.uniforms=xt.uniforms;const Dt=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),Oc(C,xt),V.needsLights=Zd(C),V.lightsStateVersion=Lt,V.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.sunLights.value=q.state.sun,Dt.sunLightShadows.value=q.state.sunShadow,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.sunShadowMatrix.value=q.state.sunShadowMatrix,Dt.sunShadowCascade.value=q.state.sunShadowCascade,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=zc(E.state.lightProbeGridArray),V.currentProgram=ce,V.uniformsList=null,ce}function Yd(C,F,$,V,q){const _t=Vt.get(C),Lt=_t.currentProgram.id+","+V+","+q;let xt=_t.programVariants.get(Lt);return xt===void 0?(xt=Ys(C,F,$),_t.programVariants.set(Lt,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=V,_t.toneMapping=q),xt}function kc(C){if(C.uniformsList===null){const F=C.currentProgram.getUniforms();C.uniformsList=To.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Oc(C,F){const $=Vt.get(C);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Kd(C,F,$,V,q){F.isScene!==!0&&(F=ae),Yt.resetTextureUnits();const _t=F.fog,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,xt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ue.workingColorSpace,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=I.get(V.envMap||Lt,Rt),Zt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ce=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,He=!!$.morphAttributes.color;let Ee=di;V.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ee=R.toneMapping);const we=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dn=we!==void 0?we.length:0,Nt=Vt.get(V),Mn=E.state.lights;if(dt===!0&&(Ct===!0||C!==j)){const Le=C===j&&V.id===Y;Q.setState(V,C,Le)}let xe=!1,$i=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Mn.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Ut||V.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==ce||Nt.morphTargets!==Dt||Nt.morphNormals!==he||Nt.morphColors!==He||Nt.morphTargetsCount!==dn||Nt.numLightProbeGrids!==zc(E.state.lightProbeGridArray)?xe=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==Ee)&&($i=!0):(xe=!0,Nt.__version=V.version);let fn=Nt.currentProgram;(xe===!0||$i===!0)&&(fn=$i===!0?Yd(V,F,q,xt,Ee):Ys(V,F,q),D&&V.isNodeMaterial&&D.onUpdateProgram(V,fn,Nt));let Dr=!1,Ri=!1,Zi=!1;const fe=fn.getUniforms(),sn=Nt.uniforms;if(yt.useProgram(fn.program)&&(Dr=!0,Ri=!0,Zi=!0),V.id!==Y&&(Y=V.id,Ri=!0),Dr||j!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),fe.setValue(z,"projectionMatrix",C.projectionMatrix),fe.setValue(z,"viewMatrix",C.matrixWorldInverse);const je=fe.map.cameraPosition;je!==void 0&&je.setValue(z,Jt.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&fe.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,Ri=!0,Zi=!0)}if(Nt.needsLights&&(Mn.state.sunShadowMap.length>0&&fe.setValue(z,"sunShadowMap",Mn.state.sunShadowMap,Yt),Mn.state.directionalShadowMap.length>0&&fe.setValue(z,"directionalShadowMap",Mn.state.directionalShadowMap,Yt),Mn.state.spotShadowMap.length>0&&fe.setValue(z,"spotShadowMap",Mn.state.spotShadowMap,Yt),Mn.state.pointShadowMap.length>0&&fe.setValue(z,"pointShadowMap",Mn.state.pointShadowMap,Yt)),q.isSkinnedMesh){fe.setOptional(z,q,"bindMatrix"),fe.setOptional(z,q,"bindMatrixInverse");const Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),fe.setValue(z,"boneTexture",Le.boneTexture,Yt))}q.isBatchedMesh&&(fe.setOptional(z,q,"batchingTexture"),fe.setValue(z,"batchingTexture",q._matricesTexture,Yt),fe.setOptional(z,q,"batchingIdTexture"),fe.setValue(z,"batchingIdTexture",q._indirectTexture,Yt),fe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(z,"batchingColorTexture",q._colorsTexture,Yt));const Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&tt.update(q,$,fn),(Ri||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,fe.setValue(z,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Y1()),Ri){if(fe.setValue(z,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&$d(sn,Zi),_t&&V.fog===!0&&ft.refreshFogUniforms(sn,_t),ft.refreshMaterialUniforms(sn,V,Tt,Gt,E.state.transmissionRenderTarget[C.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Le=b;let je=0;for(const gi of E.state.lightProbeGridArray)gi.texture!==null&&(Le.textures[je]=gi.texture,Le.min[je]=gi.boundingBox.min,Le.max[je]=gi.boundingBox.max,Le.resolution[je]=gi.resolution,je++);for(const gi in Le)Le[gi].length=je;sn.probesSH.value=Le.textures,sn.probesMin.value=Le.min,sn.probesMax.value=Le.max,sn.probesResolution.value=Le.resolution}To.upload(z,kc(Nt),sn,Yt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(To.upload(z,kc(Nt),sn,Yt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(z,"center",q.center),fe.setValue(z,"modelViewMatrix",q.modelViewMatrix),fe.setValue(z,"normalMatrix",q.normalMatrix),fe.setValue(z,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){const Le=V.uniformsGroups;for(let je=0,gi=Le.length;je<gi;je++){const Gc=Le[je];kt.update(Gc,fn),kt.bind(Gc,fn)}}return fn}function $d(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.sunLights.needsUpdate=F,C.sunLightShadows.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function Zd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(C,F,$){const V=Vt.get(C);V.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Vt.get(C.texture).__webglTexture=F,Vt.get(C.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){const $=Vt.get(C);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,$=0){it=C,W=F,B=$;let V=null,q=!1,_t=!1;if(C){const xt=Vt.get(C);if(xt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),K.copy(C.viewport),rt.copy(C.scissor),st=C.scissorTest,yt.viewport(K),yt.scissor(rt),yt.setScissorTest(st),Y=-1;return}else if(xt.__webglFramebuffer===void 0)Yt.setupRenderTarget(C);else if(xt.__hasExternalTextures)Yt.rebindTextures(C,Vt.get(C.texture).__webglTexture,Vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Zt=C.depthTexture;if(xt.__boundDepthTexture!==Zt){if(Zt!==null&&Vt.has(Zt)&&(C.width!==Zt.image.width||C.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(C)}}const Rt=C.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);const Ut=Vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?V=Ut[F][$]:V=Ut[F],q=!0):C.samples>0&&Yt.useMultisampledRTT(C)===!1?V=Vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[$]:V=Ut,K.copy(C.viewport),rt.copy(C.scissor),st=C.scissorTest}else K.copy(Xt).multiplyScalar(Tt).floor(),rt.copy(ie).multiplyScalar(Tt).floor(),st=oe;if($!==0&&(V=O),yt.bindFramebuffer(z.FRAMEBUFFER,V)&&yt.drawBuffers(C,V),yt.viewport(K),yt.scissor(rt),yt.setScissorTest(st),q){const xt=Vt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,$)}else if(_t){const xt=F;for(let Rt=0;Rt<C.textures.length;Rt++){const Ut=Vt.get(C.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,$,xt)}}else if(C!==null&&$!==0){const xt=Vt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,$)}Y=-1};function Bc(C){const F=Vt.get(C);return(F.__readFormat!==C.format||F.__readType!==C.type)&&(F.__readFormat=C.format,F.__readType=C.type,F.__formatReadable=Se.textureFormatReadable(C.format),F.__typeReadable=Se.textureTypeReadable(C.type)),F}this.readRenderTargetPixels=function(C,F,$,V,q,_t,Lt,xt=0){if(!(C&&C.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){yt.bindFramebuffer(z.FRAMEBUFFER,Rt);try{const Ut=C.textures[xt],Zt=Ut.format,ce=Ut.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);const Dt=Bc(Ut);if(Dt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-V&&$>=0&&$<=C.height-q&&z.readPixels(F,$,V,q,ht.convert(Zt),ht.convert(ce),_t)}finally{const Ut=it!==null?Vt.get(it).__webglFramebuffer:null;yt.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,F,$,V,q,_t,Lt,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(F>=0&&F<=C.width-V&&$>=0&&$<=C.height-q){yt.bindFramebuffer(z.FRAMEBUFFER,Rt);const Ut=C.textures[xt],Zt=Ut.format,ce=Ut.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);const Dt=Bc(Ut);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,he),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(F,$,V,q,ht.convert(Zt),ht.convert(ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const He=it!==null?Vt.get(it).__webglFramebuffer:null;yt.bindFramebuffer(z.FRAMEBUFFER,He);const Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await U0(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,he),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(he),z.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,$=0){const V=Math.pow(2,-$),q=Math.floor(C.image.width*V),_t=Math.floor(C.image.height*V),Lt=F!==null?F.x:0,xt=F!==null?F.y:0;Yt.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Lt,xt,q,_t),yt.unbindTexture()},this.copyTextureToTexture=function(C,F,$=null,V=null,q=0,_t=0){let Lt,xt,Rt,Ut,Zt,ce,Dt,he,He;const Ee=C.isCompressedTexture?C.mipmaps[_t]:C.image;if($!==null)Lt=$.max.x-$.min.x,xt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Ut=$.min.x,Zt=$.min.y,ce=$.isBox3?$.min.z:0;else{const fe=Math.pow(2,-q);Lt=Math.floor(Ee.width*fe),xt=Math.floor(Ee.height*fe),C.isDataArrayTexture?Rt=Ee.depth:C.isData3DTexture?Rt=Math.floor(Ee.depth*fe):Rt=1,Ut=0,Zt=0,ce=0}V!==null?(Dt=V.x,he=V.y,He=V.z):(Dt=0,he=0,He=0);const we=ht.convert(F.format),dn=ht.convert(F.type);let Nt;F.isData3DTexture?(Yt.setTexture3D(F,0),Nt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),Nt=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),Nt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);const Mn=yt.getParameter(z.UNPACK_ROW_LENGTH),xe=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),$i=yt.getParameter(z.UNPACK_SKIP_PIXELS),fn=yt.getParameter(z.UNPACK_SKIP_ROWS),Dr=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),yt.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);const Ri=C.isDataArrayTexture||C.isData3DTexture,Zi=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){const fe=Vt.get(C),sn=Vt.get(F),Yn=Vt.get(fe.__renderTarget),Le=Vt.get(sn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Yn.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let je=0;je<Rt;je++)Ri&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,q,ce+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(F).__webglTexture,_t,He+je)),z.blitFramebuffer(Ut,Zt,Ut+Lt,Zt+xt,Dt,he,Dt+Lt,he+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Vt.has(C)){const fe=Vt.get(C),sn=Vt.get(F);yt.bindFramebuffer(z.READ_FRAMEBUFFER,N),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Yn=0;Yn<Rt;Yn++)Ri?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fe.__webglTexture,q,ce+Yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,q),Zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,_t,He+Yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,_t),q!==0?z.blitFramebuffer(Ut,Zt,Ut+Lt,Zt+xt,Dt,he,Dt+Lt,he+xt,z.COLOR_BUFFER_BIT,z.NEAREST):Zi?z.copyTexSubImage3D(Nt,_t,Dt,he,He+Yn,Ut,Zt,Lt,xt):z.copyTexSubImage2D(Nt,_t,Dt,he,Ut,Zt,Lt,xt);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zi?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Nt,_t,Dt,he,He,Lt,xt,Rt,we,dn,Ee.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,_t,Dt,he,He,Lt,xt,Rt,we,Ee.data):z.texSubImage3D(Nt,_t,Dt,he,He,Lt,xt,Rt,we,dn,Ee):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_t,Dt,he,Lt,xt,we,dn,Ee.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_t,Dt,he,Ee.width,Ee.height,we,Ee.data):z.texSubImage2D(z.TEXTURE_2D,_t,Dt,he,Lt,xt,we,dn,Ee);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Mn),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,$i),yt.pixelStorei(z.UNPACK_SKIP_ROWS,fn),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,Dr),_t===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),yt.unbindTexture()},this.initRenderTarget=function(C){Vt.get(C).__webglFramebuffer===void 0&&Yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Yt.setTextureCube(C,0):C.isData3DTexture?Yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Yt.setTexture2DArray(C,0):Yt.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){W=0,B=0,it=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const $1=`
varying vec2 vUv;
void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Z1=`
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold;
vec3 fetch(vec2 uv){ return texture2D(tSrc, uv).rgb; }
void main(){
  // 4 Bilinear-Taps = 4x4 Box, mit Karis-Gewichtung gegen Fireflies
  vec3 a = fetch(vUv + uTexel * vec2(-1.0,-1.0)), b = fetch(vUv + uTexel * vec2(1.0,-1.0));
  vec3 c = fetch(vUv + uTexel * vec2(-1.0, 1.0)), d = fetch(vUv + uTexel * vec2(1.0, 1.0));
  float wa = 1.0 / (1.0 + dot(a, vec3(0.333))), wb = 1.0 / (1.0 + dot(b, vec3(0.333)));
  float wc = 1.0 / (1.0 + dot(c, vec3(0.333))), wd = 1.0 / (1.0 + dot(d, vec3(0.333)));
  vec3 col = (a*wa + b*wb + c*wc + d*wd) / (wa + wb + wc + wd);
  float br = max(col.r, max(col.g, col.b));
  float soft = clamp(br - uThreshold + 0.5, 0.0, 1.0); soft = soft * soft * 0.5;
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  gl_FragColor = vec4(col * contrib, 1.0);
}`,J1=`
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel;
void main(){
  vec3 col = texture2D(tSrc, vUv).rgb * 4.0;
  col += texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb; col += texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb;
  col += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb; col += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(col / 8.0, 1.0);
}`,Q1=`
varying vec2 vUv; uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; uniform float uScatter;
void main(){
  vec3 s = texture2D(tSrc, vUv + uTexel * vec2(-1.0, 0.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 0.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.0,-1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.0, 1.0)).rgb;
  s += (texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb
      + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb) * 0.5;
  s += texture2D(tSrc, vUv).rgb * 2.0;
  s /= 8.0;
  gl_FragColor = vec4(texture2D(tAdd, vUv).rgb + s * uScatter, 1.0);
}`,j1=`
varying vec2 vUv;
uniform sampler2D tScene; uniform sampler2D tBloom;
uniform vec2 uTexel; uniform float uBloom, uExposure, uTime, uVignette, uGrain, uChroma, uSat, uContrast;
uniform float uDamage, uLowHp, uFlash, uBlur;
uniform vec3 uShadowTint, uHighTint;
uniform float uFxaa, uUseBloom;
vec3 aces(vec3 x){ const float a=2.51,b=0.03,c=2.43,d=0.59,e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
vec3 tone(vec3 hdr){ return aces(hdr * uExposure); }
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
vec3 hdrAt(vec2 uv){
  vec3 c = texture2D(tScene, uv).rgb;
  if (uUseBloom > 0.5) c += texture2D(tBloom, uv).rgb * uBloom;
  return c;
}
vec3 ldrAt(vec2 uv){ return srgb(tone(hdrAt(uv))); }
float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
vec3 fxaa(vec2 uv){
  vec3 rgbNW = ldrAt(uv + uTexel * vec2(-1.0,-1.0)), rgbNE = ldrAt(uv + uTexel * vec2(1.0,-1.0));
  vec3 rgbSW = ldrAt(uv + uTexel * vec2(-1.0, 1.0)), rgbSE = ldrAt(uv + uTexel * vec2(1.0, 1.0));
  vec3 rgbM = ldrAt(uv);
  float lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE), lM = luma(rgbM);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.04, lMax * 0.125)) return rgbM;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0/128.0);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;
  vec3 rgbA = 0.5 * (ldrAt(uv + dir * (1.0/3.0 - 0.5)) + ldrAt(uv + dir * (2.0/3.0 - 0.5)));
  vec3 rgbB = rgbA * 0.5 + 0.25 * (ldrAt(uv + dir * -0.5) + ldrAt(uv + dir * 0.5));
  float lB = luma(rgbB);
  return (lB < lMin || lB > lMax) ? rgbA : rgbB;
}
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec2 uv = vUv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);
  vec3 col;
  if (uChroma > 0.0) {
    vec2 off = cc * r2 * uChroma;
    float cr = hdrAt(uv + off).r, cg = hdrAt(uv).g, cb = hdrAt(uv - off).b;
    col = srgb(tone(vec3(cr, cg, cb)));
  } else if (uFxaa > 0.5) {
    col = fxaa(uv);
  } else {
    col = ldrAt(uv);
  }
  // Grading (Anzeigeraum)
  float l = luma(col);
  col = mix(vec3(l), col, uSat * (1.0 - uLowHp * 0.7));
  col = (col - 0.5) * uContrast + 0.5;
  col *= mix(uShadowTint, uHighTint, smoothstep(0.1, 0.8, l));
  // Vignette
  float vg = smoothstep(0.18, 0.92, r2 * 2.2);
  col *= 1.0 - vg * (uVignette + uLowHp * 0.35);
  // Treffer: rotes Randglühen
  col = mix(col, col * vec3(1.6, 0.35, 0.3), uDamage * smoothstep(0.1, 0.8, r2 * 2.4));
  col += vec3(1.0, 0.82, 0.55) * uFlash * 0.55;
  // Filmkorn
  if (uGrain > 0.0) col += (hash12(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;class tx{constructor(t){v(this,"renderer");v(this,"sceneRT",null);v(this,"down",[]);v(this,"up",[]);v(this,"tri");v(this,"cam",new bc(-1,1,1,-1,0,1));v(this,"matPre");v(this,"matDown");v(this,"matUp");v(this,"matComp");v(this,"w",2);v(this,"h",2);v(this,"scale",1);v(this,"cfg",{msaa:0,bloom:!0,fxaa:!1,grain:!1,chroma:!1});v(this,"halfFloat");this.renderer=t;const e=new Pe;e.setAttribute("position",new De(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const n=(r,o)=>new qn({vertexShader:$1,fragmentShader:r,uniforms:o,depthTest:!1,depthWrite:!1,toneMapped:!1});this.matPre=n(Z1,{tSrc:{value:null},uTexel:{value:new at},uThreshold:{value:1}}),this.matDown=n(J1,{tSrc:{value:null},uTexel:{value:new at}}),this.matUp=n(Q1,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new at},uScatter:{value:.85}}),this.matComp=n(j1,{tScene:{value:null},tBloom:{value:null},uTexel:{value:new at},uBloom:{value:.4},uExposure:{value:1},uTime:{value:0},uVignette:{value:.35},uGrain:{value:0},uChroma:{value:0},uSat:{value:1},uContrast:{value:1},uDamage:{value:0},uLowHp:{value:0},uFlash:{value:0},uBlur:{value:0},uShadowTint:{value:new S(1,1,1)},uHighTint:{value:new S(1,1,1)},uFxaa:{value:0},uUseBloom:{value:1}}),this.tri=new Ot(e,this.matComp),this.tri.frustumCulled=!1;const i=t.getContext();this.halfFloat=!!(t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float"))&&i instanceof WebGL2RenderingContext}configure(t){const e=t.msaa!==this.cfg.msaa;this.cfg={...t},e&&this.buildTargets()}setSize(t,e,n){const i=Math.max(2,Math.floor(t*n)),r=Math.max(2,Math.floor(e*n));if(i===this.w&&r===this.h&&this.sceneRT){this.scale=n;return}this.w=i,this.h=r,this.scale=n,this.buildTargets()}get internalSize(){return[this.w,this.h]}buildTargets(){this.sceneRT?.dispose();for(const i of this.down)i.dispose();for(const i of this.up)i.dispose();this.down=[],this.up=[];const t=this.halfFloat?Xn:bn;this.sceneRT=new zn(this.w,this.h,{type:t,format:wn,minFilter:ke,magFilter:ke,depthBuffer:!0,stencilBuffer:!1,samples:this.cfg.msaa,generateMipmaps:!1});let e=Math.max(2,this.w>>1),n=Math.max(2,this.h>>1);for(let i=0;i<5;i++){const r={type:t,format:wn,minFilter:ke,magFilter:ke,depthBuffer:!1,generateMipmaps:!1,wrapS:Un,wrapT:Un};this.down.push(new zn(e,n,r)),this.up.push(new zn(e,n,r)),e=Math.max(2,e>>1),n=Math.max(2,n>>1)}}pass(t,e){this.tri.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.tri,this.cam)}render(t,e,n,i,r){const o=this.renderer;this.sceneRT||this.buildTargets();const a=this.sceneRT;o.setRenderTarget(a),o.autoClear=!0,o.render(t,e),n&&i&&(o.autoClear=!1,o.clearDepth(),o.render(n,i),o.autoClear=!0);let l=a.texture;if(this.cfg.bloom){const h=this.down,u=this.up;this.matPre.uniforms.tSrc.value=a.texture,this.matPre.uniforms.uTexel.value.set(1/this.w,1/this.h),this.matPre.uniforms.uThreshold.value=1.1,this.pass(this.matPre,h[0]);for(let f=1;f<h.length;f++)this.matDown.uniforms.tSrc.value=h[f-1].texture,this.matDown.uniforms.uTexel.value.set(1/h[f-1].width,1/h[f-1].height),this.pass(this.matDown,h[f]);const d=h.length-1;this.matUp.uniforms.tSrc.value=h[d].texture,this.matUp.uniforms.tAdd.value=h[d-1].texture,this.matUp.uniforms.uTexel.value.set(1/h[d].width,1/h[d].height),this.pass(this.matUp,u[d-1]);for(let f=d-2;f>=0;f--)this.matUp.uniforms.tSrc.value=u[f+1].texture,this.matUp.uniforms.tAdd.value=h[f].texture,this.matUp.uniforms.uTexel.value.set(1/u[f+1].width,1/u[f+1].height),this.pass(this.matUp,u[f]);l=u[0].texture}const c=this.matComp.uniforms;c.tScene.value=a.texture,c.tBloom.value=l,c.uTexel.value.set(1/this.w,1/this.h),c.uBloom.value=r.bloom,c.uExposure.value=r.exposure,c.uTime.value=r.time,c.uVignette.value=r.vignette,c.uSat.value=r.saturation,c.uContrast.value=r.contrast,c.uDamage.value=r.damage,c.uLowHp.value=r.lowHp,c.uFlash.value=r.flash,c.uGrain.value=this.cfg.grain?.035:0,c.uChroma.value=this.cfg.chroma?.012:0,c.uFxaa.value=this.cfg.fxaa&&!this.cfg.chroma?1:0,c.uUseBloom.value=this.cfg.bloom?1:0,c.uShadowTint.value.copy(r.shadowTint),c.uHighTint.value.copy(r.highTint),this.pass(this.matComp,null)}dispose(){this.sceneRT?.dispose();for(const t of this.down)t.dispose();for(const t of this.up)t.dispose();this.matPre.dispose(),this.matDown.dispose(),this.matUp.dispose(),this.matComp.dispose(),this.tri.geometry.dispose()}}const Ds={dusk:{id:"dusk",label:"Abenddämmerung",zenith:[.035,.1,.22],horizon:[1.25,.58,.26],ground:[.1,.08,.07],sunDir:[-.74,.27,.62],sunColor:[1,.6,.3],sunLight:5.4,cloudCover:.5,stars:0,fogColor:[.5,.36,.28],fogDensity:.0052,hemiSky:[.58,.62,.74],hemiGround:[.36,.27,.2],hemiIntensity:.85,envIntensity:.9,exposure:1.1,lampBoost:1,bloom:.42,saturation:1.08,contrast:1.06},night:{id:"night",label:"Nachteinsatz",zenith:[.002,.006,.02],horizon:[.03,.05,.085],ground:[.01,.012,.016],sunDir:[.45,.6,-.5],sunColor:[.45,.6,1],sunLight:1.1,cloudCover:.25,stars:1,fogColor:[.02,.03,.05],fogDensity:.0085,hemiSky:[.2,.28,.46],hemiGround:[.07,.08,.1],hemiIntensity:.75,envIntensity:.5,exposure:1.75,lampBoost:1.5,bloom:.55,saturation:1,contrast:1.08,vmFill:5},fog:{id:"fog",label:"Nebel im Morgengrauen",zenith:[.28,.35,.42],horizon:[.6,.66,.7],ground:[.2,.22,.23],sunDir:[-.3,.5,.45],sunColor:[1,.88,.72],sunLight:1.9,cloudCover:.9,stars:0,fogColor:[.5,.56,.6],fogDensity:.021,hemiSky:[.62,.7,.78],hemiGround:[.3,.32,.33],hemiIntensity:.85,envIntensity:.7,exposure:1.1,lampBoost:1.1,bloom:.5,saturation:.85,contrast:1.02}},ex=`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,nx=`
varying vec3 vDir;
uniform vec3 uZenith, uHorizon, uGround, uSunDir, uSunColor;
uniform float uCloud, uStars;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int i=0;i<6;i++){ s += a*noise(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.42));
  col = mix(col, uGround, smoothstep(0.0, -0.12, h));
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  // Sonnenscheibe + Halo (HDR)
  col += uSunColor * (pow(s, 900.0) * 90.0 + pow(s, 80.0) * 1.1 + pow(s, 8.0) * 0.35);
  // Wolken
  if (h > -0.02) {
    vec2 p = d.xz / (h + 0.22) * 1.35;
    float n = fbm(p + vec2(3.7, 1.3));
    float cover = smoothstep(1.0 - uCloud, 1.05 - uCloud * 0.55, n);
    float n2 = fbm(p * 1.9 + vec2(9.2, 4.1) + 0.12);
    float lit = pow(s, 3.0) * 1.6 + 0.18;
    vec3 cloudCol = mix(uZenith * 1.1 + 0.04, uHorizon * 0.95 + uSunColor * 0.6, clamp(lit + n2 * 0.4, 0.0, 1.0));
    cloudCol *= 0.55 + 0.9 * (1.0 - n2) ;
    col = mix(col, cloudCol, cover * smoothstep(-0.02, 0.22, h) * 0.9);
  }
  if (uStars > 0.01 && h > 0.0) {
    vec2 sp = d.xz / (h + 0.4) * 60.0;
    float st = step(0.985, hash(floor(sp))) * smoothstep(0.1, 0.4, h);
    col += vec3(st) * uStars * 1.2;
  }
  gl_FragColor = vec4(col, 1.0);
}`;class ix{constructor(t,e=512){v(this,"renderer");v(this,"scene",new Bl);v(this,"mat");v(this,"cubeRT");v(this,"pmrem");v(this,"envTex",null);v(this,"envRT",null);this.renderer=t,this.mat=new qn({vertexShader:ex,fragmentShader:nx,side:Tn,depthWrite:!1,depthTest:!1,uniforms:{uZenith:{value:new S},uHorizon:{value:new S},uGround:{value:new S},uSunDir:{value:new S},uSunColor:{value:new S},uCloud:{value:.5},uStars:{value:0}}});const n=new Ot(new Ei(50,48,32),this.mat);this.scene.add(n),this.cubeRT=new $o(e,{type:Xn,generateMipmaps:!1,minFilter:ke,magFilter:ke}),this.pmrem=new Tr(t)}get background(){return this.cubeRT.texture}apply(t){const e=this.mat.uniforms;e.uZenith.value.set(...t.zenith),e.uHorizon.value.set(...t.horizon),e.uGround.value.set(...t.ground),e.uSunDir.value.set(...t.sunDir).normalize(),e.uSunColor.value.set(...t.sunColor),e.uCloud.value=t.cloudCover,e.uStars.value=t.stars;const n=new ko(.1,100,this.cubeRT),i=this.renderer.getRenderTarget();n.update(this.renderer,this.scene),this.renderer.setRenderTarget(i),this.envRT?.dispose(),this.envRT=this.pmrem.fromCubemap(this.cubeRT.texture),this.envTex=this.envRT.texture}dispose(){this.cubeRT.dispose(),this.envRT?.dispose(),this.pmrem.dispose(),this.mat.dispose()}}class sx{constructor(t,e,n){v(this,"scene");v(this,"vmScene");v(this,"count");v(this,"lamps",[]);v(this,"slots",[]);v(this,"selT",0);v(this,"boost",1);this.scene=t,this.vmScene=e,this.count=n,this.rebuild(n)}rebuild(t){for(const n of this.slots)this.scene.remove(n.light),this.vmScene.remove(n.vm),n.light.dispose(),n.vm.dispose();this.slots=[],this.count=t;const e=Math.min(2,Math.max(1,t-1));for(let n=0;n<t;n++){const i=new zo(16777215,0,20,2),r=new zo(16777215,0,20,2);this.scene.add(i),this.vmScene.add(r),this.slots.push({light:i,vm:r,lamp:null,want:null,fade:0,transient:n>=t-e,tI:0,tT:0,tDur:0})}}addLamp(t,e,n,i,r=0,o){const a={pos:t.clone(),color:new Pt(e),intensity:n,range:i,flicker:r,phase:Math.random()*100,enabled:!0,level:1,tag:o};return this.lamps.push(a),a}flash(t,e,n,i,r=14){let o=null;for(const a of this.slots){if(!a.transient)continue;const l=a.tT<a.tDur?a.tDur-a.tT:0;(!o||l<(o.tT<o.tDur?o.tDur-o.tT:0))&&(o=a)}o&&(o.light.position.copy(t),o.light.color.setHex(e),o.light.distance=r,o.tI=n,o.tT=0,o.tDur=i)}update(t,e,n){for(const i of this.lamps){if(!i.enabled){i.level=0;continue}if(i.flicker>0){const r=e*9+i.phase,o=Math.sin(r*1.7)*Math.sin(r*2.9+1.3)+Math.sin(r*7.1)*.35,a=Math.sin(e*.9+i.phase*3.1)>.93-i.flicker*.12?.08:1;i.level=Math.max(0,Math.min(1,(.85+o*.18*i.flicker)*a))}else i.level=1}this.selT-=t,this.selT<=0&&(this.selT=.2,this.select(n));for(const i of this.slots){if(i.transient&&i.tT<i.tDur){i.tT+=t;const o=Math.max(0,1-i.tT/i.tDur);i.light.intensity=i.tI*o*o,i.vm.position.copy(i.light.position),i.vm.color.copy(i.light.color),i.vm.distance=i.light.distance,i.vm.intensity=i.light.intensity;continue}if(i.transient){i.light.intensity=0,i.vm.intensity=0;continue}i.lamp!==i.want?i.fade>.02?i.fade=Math.max(0,i.fade-t*7):(i.lamp=i.want,i.lamp&&(i.light.position.copy(i.lamp.pos),i.light.color.copy(i.lamp.color),i.light.distance=i.lamp.range)):i.lamp&&(i.fade=Math.min(1,i.fade+t*3));const r=i.lamp?i.lamp.intensity*i.lamp.level*i.fade*this.boost:0;i.light.intensity=r,i.vm.position.copy(i.light.position),i.vm.color.copy(i.light.color),i.vm.distance=i.light.distance,i.vm.intensity=r}}select(t){const e=this.slots.filter(o=>!o.transient);if(!e.length)return;const n=[];for(const o of this.lamps){if(!o.enabled)continue;const a=o.pos.distanceToSquared(t);a>(o.range*1.4)**2||n.push({l:o,s:a/Math.max(1,o.intensity)})}n.sort((o,a)=>o.s-a.s);const i=n.slice(0,e.length).map(o=>o.l),r=new Set;for(const o of e)o.want=null;for(const o of e)o.lamp&&i.includes(o.lamp)&&!r.has(o.lamp)&&(o.want=o.lamp,r.add(o.lamp));for(const o of i){if(r.has(o))continue;const a=e.find(l=>l.want===null);a&&(a.want=o,r.add(o))}}dispose(){for(const t of this.slots)this.scene.remove(t.light),this.vmScene.remove(t.vm);this.slots=[]}}const Nd=navigator.userAgent||"",rx=/iPad|iPhone|iPod/.test(Nd)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ox=/Android/i.test(Nd),ax="ontouchstart"in window||navigator.maxTouchPoints>0,lx=window.matchMedia?.("(pointer: coarse)").matches??!1,Er=rx||ox||ax&&lx;window.matchMedia?.("(pointer: fine)").matches;function cx(s){try{const t=s.getExtension("WEBGL_debug_renderer_info");return t?String(s.getParameter(t.UNMASKED_RENDERER_WEBGL)):""}catch{return""}}function hx(s=document.documentElement){try{const t=s;if(document.fullscreenElement)return;(s.requestFullscreen?s.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen?.())?.catch?.(()=>{})}catch{}}async function ux(){try{await screen.orientation.lock?.("landscape")}catch{}}function jh(s){try{navigator.vibrate?.(s)}catch{}}const Eo={ultra:{id:"ultra",label:"Ultra",pixelRatioCap:2,shadowMap:4096,shadowRange:46,msaa:4,bloom:!0,pointLights:6,particles:1,decals:220,textureSize:1024,anisotropy:8,enemyShadows:!0,dustMotes:260,maxEnemies:12,grain:!0,chroma:!0,shafts:!0,detailDistance:90,fxaa:!1,casings:64},high:{id:"high",label:"Hoch",pixelRatioCap:1.6,shadowMap:2048,shadowRange:40,msaa:4,bloom:!0,pointLights:4,particles:.85,decals:150,textureSize:512,anisotropy:4,enemyShadows:!0,dustMotes:170,maxEnemies:11,grain:!0,chroma:!0,shafts:!0,detailDistance:70,fxaa:!1,casings:40},medium:{id:"medium",label:"Mittel",pixelRatioCap:1.25,shadowMap:1024,shadowRange:32,msaa:0,bloom:!0,pointLights:3,particles:.6,decals:90,textureSize:512,anisotropy:2,enemyShadows:!0,dustMotes:100,maxEnemies:9,grain:!1,chroma:!1,shafts:!0,detailDistance:52,fxaa:!0,casings:24},low:{id:"low",label:"Niedrig",pixelRatioCap:1,shadowMap:0,shadowRange:24,msaa:0,bloom:!1,pointLights:2,particles:.35,decals:48,textureSize:256,anisotropy:1,enemyShadows:!1,dustMotes:40,maxEnemies:7,grain:!1,chroma:!1,shafts:!1,detailDistance:36,fxaa:!0,casings:8}},tu=["low","medium","high","ultra"];function dx(s){const t=s.toLowerCase();return/swiftshader|llvmpipe|software/.test(t)?"low":Er?/adreno \(?(7\d\d|8\d\d)|apple (a1[5-9]|m\d)|apple gpu|mali-g(7\d\d|[89]\d\d)|immortalis/.test(t)?"medium":/adreno \(?[56]\d\d|mali-g[5-6]/.test(t)?"low":"medium":(/rtx|radeon rx|apple m|arc|geforce (gtx )?(10[6-9]|16|20|30|40)/.test(t),"high")}const Wl=Math.PI*2,Nn=Math.PI/180,zt=(s,t,e)=>s<t?t:s>e?e:s,fx=s=>s<0?0:s>1?1:s,Sn=(s,t,e)=>s+(t-s)*e,px=(s,t,e)=>fx((e-s)/(t-s||1e-9)),eu=(s,t,e)=>{const n=px(s,t,e);return n*n*(3-2*n)},pe=(s,t,e,n)=>Sn(s,t,1-Math.exp(-e*n)),Xl=s=>(s=(s+Math.PI)%Wl,s<0&&(s+=Wl),s-Math.PI),mx=(s,t)=>Xl(t-s),gx=(s,t,e,n)=>s+mx(s,t)*(1-Math.exp(-9*n));class vx{constructor(t=1){v(this,"s");this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)%t.length]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}}const H=(s=0,t=1)=>s+Math.random()*(t-s);function Ud(s,t,e,n=.5){const i=Math.pow(Math.random(),n)*Math.tan(e),r=Math.random()*Wl,o=Math.abs(t.y)>.99?xx:yx;return za.crossVectors(t,o).normalize(),nu.crossVectors(t,za).normalize(),s.copy(t).addScaledVector(za,Math.cos(r)*i).addScaledVector(nu,Math.sin(r)*i).normalize(),s}const xx=new S(1,0,0),yx=new S(0,1,0),za=new S,nu=new S;function iu(s,t){let e=s*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}const is=s=>Math.round(s).toLocaleString("de-DE");class Mx{constructor(t){v(this,"canvas");v(this,"renderer");v(this,"scene",new Bl);v(this,"vmScene",new Bl);v(this,"camera",new Dn(62,16/9,.06,700));v(this,"vmCamera",new Dn(48,16/9,.01,10));v(this,"post");v(this,"sky");v(this,"sun");v(this,"hemi");v(this,"vmSun");v(this,"vmHemi");v(this,"lights");v(this,"quality",Eo.medium);v(this,"preset",Ds.dusk);v(this,"gpu");v(this,"dynScale",1);v(this,"userScale",1);v(this,"exposureScale",1);v(this,"exposureCur",1);v(this,"cw",2);v(this,"ch",2);v(this,"sunDir",new S);v(this,"postParams",{exposure:1,bloom:.4,vignette:.32,saturation:1.05,contrast:1.05,damage:0,lowHp:0,flash:0,time:0,shadowTint:new S(.96,1,1.06),highTint:new S(1.05,1,.94)});v(this,"onEnvChange",null);v(this,"lastShadowCenter",new S);v(this,"vmSunScale",1);this.canvas=t;const e=new K1({canvas:t,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.shadowMap.enabled=!0,e.shadowMap.type=ur,e.toneMapping=di,e.outputColorSpace=qe,e.autoClear=!0,this.renderer=e,this.gpu=cx(e.getContext()),this.post=new tx(e),this.sky=new ix(e,512),this.sun=new Ph(16777215,3),this.sun.castShadow=!0,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.scene.add(this.sun,this.sun.target),this.hemi=new Th(11193599,4465169,.5),this.scene.add(this.hemi),this.vmSun=new Ph(16777215,2),this.vmHemi=new Th(11193599,4465169,.5),this.vmScene.add(this.vmSun,this.vmHemi,this.vmCamera),this.scene.add(this.camera),this.lights=new sx(this.scene,this.vmScene,3)}applyQuality(t){this.quality=t;const e=this.renderer;if(e.shadowMap.enabled=t.shadowMap>0,this.sun.castShadow=t.shadowMap>0,t.shadowMap>0){this.sun.shadow.mapSize.set(t.shadowMap,t.shadowMap),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;const n=this.sun.shadow.camera;n.left=-t.shadowRange,n.right=t.shadowRange,n.top=t.shadowRange,n.bottom=-t.shadowRange,n.updateProjectionMatrix()}this.scene.traverse(n=>{const i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>{r.needsUpdate=!0})}),this.lights.rebuild(t.pointLights),this.post.configure({msaa:t.msaa,bloom:t.bloom,fxaa:t.fxaa,grain:t.grain,chroma:t.chroma}),this.resize()}applyPreset(t){this.preset=t,this.sky.apply(t),this.scene.background=this.sky.background,this.scene.backgroundIntensity=1,this.vmScene.environment=this.sky.envTex,this.scene.fog=new cc(new Pt(...t.fogColor),t.fogDensity),this.sunDir.set(...t.sunDir).normalize(),this.sun.color.setRGB(...t.sunColor),this.sun.intensity=t.sunLight,this.hemi.color.setRGB(...t.hemiSky),this.hemi.groundColor.setRGB(...t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.vmSun.color.copy(this.sun.color),this.vmHemi.color.copy(this.hemi.color),this.vmHemi.groundColor.copy(this.hemi.groundColor),this.vmHemi.intensity=.5*(t.vmFill??1),this.vmSun.position.copy(this.sunDir).multiplyScalar(10),this.lights.boost=t.lampBoost,this.postParams.bloom=t.bloom,this.postParams.saturation=t.saturation,this.postParams.contrast=t.contrast,this.postParams.exposure=t.exposure,this.exposureCur=t.exposure,this.onEnvChange?.(this.sky.envTex,t.envIntensity)}setFov(t){this.camera.fov=t,this.camera.updateProjectionMatrix()}resize(){const t=Math.min(window.devicePixelRatio||1,this.quality.pixelRatioCap),e=Math.max(2,window.innerWidth),n=Math.max(2,window.innerHeight);this.renderer.setPixelRatio(t),this.renderer.setSize(e,n,!1),this.cw=Math.floor(e*t),this.ch=Math.floor(n*t),this.post.setSize(this.cw,this.ch,Math.min(1,this.userScale*this.dynScale));const i=e/n;this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.vmCamera.aspect=i,this.vmCamera.updateProjectionMatrix()}setScale(t,e){this.userScale=t,this.dynScale=e,this.post.setSize(this.cw,this.ch,Math.min(1,t*e))}updateSun(t){const e=this.quality,n=this.sunDir;if(e.shadowMap>0){const i=e.shadowRange*2/e.shadowMap,r=new S().crossVectors(n,new S(0,1,0)).normalize(),o=new S().crossVectors(r,n).normalize(),a=Math.round(t.dot(r)/i)*i,l=Math.round(t.dot(o)/i)*i,c=t.dot(n),h=r.multiplyScalar(a).addScaledVector(o,l).addScaledVector(n,c);this.lastShadowCenter.copy(h),this.sun.target.position.copy(h),this.sun.position.copy(h).addScaledVector(n,100),this.sun.target.updateMatrixWorld()}else this.sun.position.copy(t).addScaledVector(n,100),this.sun.target.position.copy(t),this.sun.target.updateMatrixWorld()}render(t,e,n,i){this.updateSun(n),this.lights.update(t,e,this.camera.position),this.camera.updateMatrixWorld(),this.vmCamera.position.copy(this.camera.position),this.vmCamera.quaternion.copy(this.camera.quaternion),this.vmCamera.updateMatrixWorld(),this.vmSun.intensity=this.preset.sunLight*this.vmSunScale*.7,this.exposureCur=pe(this.exposureCur,this.preset.exposure*this.exposureScale,1.6,t),this.postParams.exposure=this.exposureCur,this.postParams.time=e,this.post.render(this.scene,this.camera,i?this.vmScene:null,this.vmCamera,this.postParams)}dispose(){this.post.dispose(),this.sky.dispose(),this.lights.dispose(),this.renderer.dispose()}}function _x(s){return new Worker(""+new URL("tex.worker-D8QLtlHs.js",import.meta.url).href,{name:s?.name})}function Qo(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Te(s){const t=Qo(s),e=new Float32Array(256*256);for(let n=0;n<e.length;n++)e[n]=t();return e}function Be(s,t,e,n,i){const r=t*n,o=e*i,a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=n-1,d=i-1,f=a&u,m=a+1&u,x=l&d,g=l+1&d,p=s[x<<8|f],y=s[x<<8|m],M=s[g<<8|f],b=s[g<<8|m],T=c*c*(3-2*c),E=h*h*(3-2*h);return p+(y-p)*T+(M-p)*E+(p-y-M+b)*T*E}function Qt(s,t,e,n,i,r,o=.5){let a=1,l=0,c=0;for(let h=0;h<r;h++){const u=1<<h,d=Math.min(256,n*u),f=Math.min(256,i*u);l+=Be(s,t,e,d,f)*a,c+=a,a*=o}return l/c}const me=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},on=(s,t,e)=>s+(t-s)*e,Es=s=>s<0?0:s>1?1:s;function Fd(s,t,e){const n=Qo(e),i=new Float32Array(t*t),r=new Float32Array(t*t);for(let c=0;c<t*t;c++)i[c]=n(),r[c]=n();const o=new Float32Array(s*s),a=new Float32Array(s*s),l=new Float32Array(s*s);for(let c=0;c<s;c++)for(let h=0;h<s;h++){const u=h/s*t,d=c/s*t,f=Math.floor(u),m=Math.floor(d);let x=9,g=9,p=0;for(let M=-1;M<=1;M++)for(let b=-1;b<=1;b++){const T=f+b,E=m+M,_=(T%t+t)%t,L=(E%t+t)%t*t+_,R=T+i[L]-u,P=E+r[L]-d,D=Math.sqrt(R*R+P*P);D<x?(g=x,x=D,p=L):D<g&&(g=D)}const y=c*s+h;o[y]=x,a[y]=g,l[y]=p*.6180339%1}return{f1:o,f2:a,id:l}}function cn(s,t,e){const n=new Uint8ClampedArray(t*t*4),i=t-1;for(let r=0;r<t;r++){const o=(r-1&i)*t,a=(r+1&i)*t,l=r*t;for(let c=0;c<t;c++){const h=c-1&i,u=c+1&i,d=(s[l+u]-s[l+h])*e,f=(s[a+c]-s[o+c])*e,m=1/Math.sqrt(d*d+f*f+1),x=(l+c)*4;n[x]=(-d*m*.5+.5)*255,n[x+1]=(-f*m*.5+.5)*255,n[x+2]=(m*.5+.5)*255,n[x+3]=255}}return n}function hn(s){return{albedo:new Uint8ClampedArray(s*s*4),normal:new Uint8ClampedArray(0),orm:new Uint8ClampedArray(s*s*4),size:s}}function un(s,t,e,n,i,r,o,a=1){const l=t*4;s.albedo[l]=Es(e)*255,s.albedo[l+1]=Es(n)*255,s.albedo[l+2]=Es(i)*255,s.albedo[l+3]=255,s.orm[l]=Es(a)*255,s.orm[l+1]=Es(r)*255,s.orm[l+2]=Es(o)*255,s.orm[l+3]=255}const bx=(s,t)=>{const e=Te(t),n=Te(t+7),i=hn(s),r=new Float32Array(s*s),o=Fd(s,12,t+3);for(let a=0;a<s;a++)for(let l=0;l<s;l++){const c=l/s,h=a/s,u=a*s+l,d=Qt(e,c,h,4,4,4),f=Qt(n,c,h,16,16,3),m=Be(e,c,h,128,128),x=me(.74,.86,Qt(n,c,h,64,64,2)),g=me(.5,.85,Qt(e,c,h,8,2,4))*.5,p=o.f2[u]-o.f1[u],y=(1-me(0,.035,p))*me(.55,.7,d);let M=on(.36,.6,d)+(f-.5)*.14+(m-.5)*.06;M-=x*.2+g*.16+y*.25;const b=l<2||a<2?1:0,T=c-.25,E=h-.5,_=c-.75,w=Math.min(Math.hypot(T,E),Math.hypot(_,E))<.014?1:0;M-=b*.12+w*.22,r[u]=d*.6+f*.5+m*.15-x*.8-y*.9-b*.8-w*.8,un(i,u,M*1.03,M*1,M*.95,.86+(f-.5)*.15-g*.1,0,1-x*.4-y*.5)}return i.normal=cn(r,s,s*.045),i},Sx=(s,t)=>{const e=Te(t),n=Te(t+11),i=hn(s),r=new Float32Array(s*s);for(let o=0;o<s;o++)for(let a=0;a<s;a++){const l=a/s,c=o/s,h=o*s+a,u=Qt(e,l,c,4,4,4),d=Qt(n,l,c,32,32,3),f=Be(e,l,c,256,256),m=me(.55,.8,Qt(n,l,c,4,32,3))*.5+me(.6,.85,Qt(e,l,c,32,4,3))*.35,x=me(.66,.74,Qt(e,l,c,8,8,4)),g=me(.35,.65,Qt(n,l,c,4,4,3));let p=on(.4,.55,u)+(d-.5)*.08+(f-.5)*.04;p-=m*.1+x*.17;const y=a<2||o<2||Math.abs(a-s/2)<1||Math.abs(o-s/2)<1?1:0;p-=y*.14,r[h]=d*.4+f*.2-y*1.2-m*.1,un(i,h,p*1.02,p*1,p*.96,on(.82,.38,g*.7)-x*.35-m*.1,0,1-y*.4)}return i.normal=cn(r,s,s*.03),i},wx=(s,t)=>{const e=Te(t),n=Te(t+5),i=hn(s),r=new Float32Array(s*s),o=Fd(s,7,t+9);for(let a=0;a<s;a++)for(let l=0;l<s;l++){const c=l/s,h=a/s,u=a*s+l,d=Qt(e,c,h,4,4,4),f=Be(n,c,h,256,256),m=Be(e,c,h,128,128),x=me(.8,.9,f)*.18+me(.82,.92,m)*.1,g=o.f2[u]-o.f1[u],p=(1-me(0,.03,g))*me(.45,.62,Qt(n,c,h,4,4,3)),y=me(.62,.7,Qt(n,c,h,4,4,3))*.06,M=me(.68,.78,Qt(e,c,h,8,8,3))*.07;let b=on(.13,.2,d)+(f-.5)*.06+x+y-M-p*.1;r[u]=f*.5+m*.25+x*2-p*1.4,un(i,u,b*1,b*1,b*1.02,.92-M*3-x*.5,0,1-p*.5)}return i.normal=cn(r,s,s*.04),i},Tx=(s,t)=>{const e=Te(t),n=Te(t+21),i=hn(s),r=new Float32Array(s*s),o=Qo(t+99),a=[];for(let l=0;l<60;l++)a.push([o(),o(),o()*.25+.03,o()<.5?0:1]);for(let l=0;l<s;l++)for(let c=0;c<s;c++){const h=c/s,u=l/s,d=l*s+c,f=Qt(e,h,u,4,4,4),m=Be(n,h,u,8,256),x=me(.55,.72,Qt(e,h,u,8,8,5))*me(.35,.6,Qt(n,h,u,32,32,3)),g=me(.5,.9,Qt(n,h,u,16,2,3))*.12;let p=on(.42,.52,f)+(m-.5)*.05;const y=h*4%1,M=u*4%1,b=Math.hypot(y-.5,M-.5),T=(1-me(.03,.05,b))*.5,E=c<3||l<3?1:0;p=p-g+T*.06-E*.12;let _=p*.97,w=p*1,L=p*1.03,R=.52+(f-.5)*.2,P=.55;x>0&&(_=on(_,.42+f*.1,x),w=on(w,.2+f*.05,x),L=on(L,.09,x),R=on(R,.92,x),P=on(P,.25,x)),r[d]=T*.7+f*.1-E*.6-x*.3+Be(e,h,u,128,128)*.06,un(i,d,_,w,L,R,P,1-E*.3)}for(const[l,c,h,u]of a){const d=Math.floor(h*s);for(let f=0;f<d;f++){const m=Math.floor(u?l*s+f:l*s+f*.15)%s,g=Math.floor(u?c*s+f*.15:c*s+f)%s*s+m,p=g*4;i.albedo[p]=Math.min(255,i.albedo[p]+38),i.albedo[p+1]=Math.min(255,i.albedo[p+1]+38),i.albedo[p+2]=Math.min(255,i.albedo[p+2]+40),i.orm[p+1]=Math.max(0,i.orm[p+1]-40),r[g]-=.15}}return i.normal=cn(r,s,s*.035),i},Ex=(s,t)=>{const e=Te(t),n=Te(t+17),i=hn(s),r=new Float32Array(s*s),o=12;for(let a=0;a<s;a++)for(let l=0;l<s;l++){const c=l/s,h=a/s,u=a*s+l,d=Math.sin(c*o*Math.PI*2),f=Qt(e,c,h,4,4,4),m=me(.45,.85,Qt(n,c,h,64,2,4)),x=me(.5,.9,Qt(e,c,h,16,4,4)),g=me(.62,.74,Qt(n,c,h,16,16,5))*me(.3,.7,Qt(e,c,h,64,64,2)),p=g*me(.45,.65,Qt(e,c,h,8,8,4)),y=Math.pow(Math.abs(d),6)*.12;let M=.74-x*.14-m*.12+(f-.5)*.1+y,b=M,T=M,E=M,_=.5+x*.25+m*.1,w=.35;if(g>0){const L=g;b=on(b,.38+p*.2,L),T=on(T,.35-p*.12,L),E=on(E,.32-p*.2,L),_=on(_,.78,L),w=on(w,.8-p*.5,L)}r[u]=d*.5+f*.04-g*.05+Be(n,c,h,128,128)*.02,un(i,u,b,T,E,_,w,1-(1-(d*.5+.5))*.25)}return i.normal=cn(r,s,s*.05),i},Ax=(s,t)=>{const e=Te(t),n=hn(s),i=new Float32Array(s*s),r=8;for(let o=0;o<s;o++)for(let a=0;a<s;a++){const l=a/s,c=o/s,h=o*s+a,u=l*r%1,d=c*r%1,f=Math.floor(l*r),m=Math.floor(c*r),x=f+m&1,g=Math.max(0,1-Math.abs(x?(u-d)*2.2:(u+d-1)*2.2))*Math.max(0,1-Math.abs(x?(u+d-1)*.9:(u-d)*.9)),p=Qt(e,l,c,4,4,4),y=me(.5,.85,Qt(e,l,c,16,16,4)),M=me(.55,.8,Be(e,l,c,64,64)),b=on(.32,.46,p)+g*.1-y*.12+M*.03;i[h]=g*1.1+p*.05,un(n,h,b*.92,b*.97,b*1.04,.5+y*.3-g*.12,.85-y*.3,1-(1-g)*.2)}return n.normal=cn(i,s,s*.035),n},Rx=(s,t)=>{const e=Te(t),n=Te(t+3),i=hn(s),r=new Float32Array(s*s),o=4,a=Qo(t+5),l=[];for(let c=0;c<o;c++)l.push(.8+a()*.4);for(let c=0;c<s;c++)for(let h=0;h<s;h++){const u=h/s,d=c/s,f=c*s+h,m=Math.min(o-1,Math.floor(d*o)),x=d*o%1,g=Qt(e,u+m*.37,x,4,64,4),p=Math.sin(g*24+Be(n,u,d,8,8)*3)*.5+.5,y=me(.8,.92,Qt(n,u,d,8,8,3)),M=x<.03||x>.97?1:0,b=me(.5,.9,Qt(e,u,d,8,8,4))*.15;let T=(.62+(p-.5)*.25+(g-.5)*.2-y*.2-b)*l[m];T=T*(1-M*.7),r[f]=p*.25+g*.2-M*.9-y*.3,un(i,f,T*.78,T*.55,T*.34,.78+g*.1,0,1-M*.6)}return i.normal=cn(r,s,s*.03),i},Cx=(s,t)=>{const e=Te(t),n=Te(t+13),i=hn(s),r=new Float32Array(s*s),o=4,a=8;for(let l=0;l<s;l++)for(let c=0;c<s;c++){const h=c/s,u=l/s,d=l*s+c,f=Math.floor(u*a),m=h*o+(f&1)*.5,x=Math.floor(m),g=m-x,p=u*a%1,y=g<.04||g>.96||p<.07||p>.93?1:0,M=(Math.sin(f*12.9898+x%o*78.233)*43758.5453%1+1)%1,b=Be(e,h,u,128,128),T=Qt(n,h,u,16,16,4),E=me(.78,.9,Qt(e,h,u,64,64,2))*.15,_=me(.5,.85,Qt(e,h,u,8,2,4))*.18;let w=(.5+(M-.5)*.14+(T-.5)*.12+(b-.5)*.08-E-_)*(1-y*.22);r[d]=b*.2+T*.2-y*.9-E*2,un(i,d,w*1.02,w*.99,w*.93,.9,0,1-y*.4)}return i.normal=cn(r,s,s*.04),i},Px=(s,t)=>{const e=Te(t),n=hn(s),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=o/s,l=r/s,c=r*s+o,h=Be(e,a,l,128,128),u=Be(e,a,l,32,32),d=.12+(h-.5)*.04+(u-.5)*.03;i[c]=h*.6+u*.4,un(n,c,d,d,d*1.03,.82+(h-.5)*.1,0)}return n.normal=cn(i,s,s*.03),n},Lx=(s,t)=>{const e=Te(t),n=Te(t+31),i=hn(s),r=new Float32Array(s*s);for(let o=0;o<s;o++)for(let a=0;a<s;a++){const l=a/s,c=o/s,h=o*s+a,u=Qt(e,l,c,4,4,5),d=Be(n,l,c,256,256),f=me(.78,.9,Be(e,l,c,128,128))*.18,m=on(.22,.38,u)+(d-.5)*.08+f;r[h]=u*.5+d*.4+f*3,un(i,h,m*1.1,m*.9,m*.68,.95,0)}return i.normal=cn(r,s,s*.05),i},Ix=(s,t)=>{const e=Te(t),n=hn(s),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=o/s,l=r/s,c=r*s+o,u=(a+l)*8%1<.5?1:0,d=me(.5,.85,Qt(e,a,l,16,16,5)),f=Qt(e,a,l,8,8,4),m=u?[.85,.62,.06]:[.06,.06,.06],x=1-d*.5-(f-.5)*.2;i[c]=-d*.3+Be(e,a,l,128,128)*.1,un(n,c,m[0]*x+d*.1,m[1]*x+d*.09,m[2]*x+d*.08,.7+d*.2,0)}return n.normal=cn(i,s,s*.02),n};function ka(s){const t=[[[.58,.5,.36],[.45,.39,.27],[.34,.3,.22],[.66,.6,.46]],[[.2,.25,.14],[.3,.3,.18],[.14,.15,.1],[.38,.33,.22]],[[.3,.33,.36],[.2,.22,.25],[.12,.13,.15],[.42,.45,.48]]][s];return(e,n)=>{const i=Te(n),r=Te(n+41),o=hn(e),a=new Float32Array(e*e);for(let l=0;l<e;l++)for(let c=0;c<e;c++){const h=c/e,u=l/e,d=l*e+c,f=Qt(i,h,u,4,4,3),m=Qt(r,h,u,8,8,3);let x;if(s===2){const T=Qt(i,Math.floor(h*24)/24,Math.floor(u*24)/24,4,4,3),E=Qt(r,Math.floor(h*24)/24,Math.floor(u*24)/24,8,8,2);x=T>.56?t[3]:E>.54?t[0]:T>.44?t[1]:t[2]}else x=f>.58?t[3]:m>.55?t[2]:f>.45?t[0]:t[1];const g=Math.sin(c*Math.PI*2/2)*.5,p=Math.sin(l*Math.PI*2/2)*.5,y=g*p*.5+.5,M=.9+(y-.5)*.12+(Be(i,h,u,128,128)-.5)*.1;a[d]=y*.5+Be(r,h,u,64,64)*.2,un(o,d,x[0]*M,x[1]*M,x[2]*M,.88,0)}return o.normal=cn(a,e,e*.03),o}}const Dx=(s,t)=>{const e=Te(t),n=hn(s),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=o/s,l=r/s,c=r*s+o,h=16,u=Math.abs(Math.sin(a*h*Math.PI)),d=Math.abs(Math.sin(l*h*Math.PI)),f=(o/(s/h)|0)+(r/(s/h)|0)&1?u:d,m=Qt(e,a,l,8,8,4),x=.42+f*.14+(m-.5)*.14;i[c]=f,un(n,c,x*1.1,x*.98,x*.74,.95,0)}return n.normal=cn(i,s,s*.03),n},Nx=(s,t)=>{const e=Te(t),n=Te(t+19),i=hn(s),r=new Float32Array(s*s);for(let o=0;o<s;o++)for(let a=0;a<s;a++){const l=a/s,c=o/s,h=o*s+a,u=Be(e,l,c,256,8),d=Be(n,l,c,128,4),f=me(.62,.8,Qt(e,l,c,8,8,4)),m=.1+(u-.5)*.04+(d-.5)*.03+f*.08;r[h]=u*.3+d*.2,un(i,h,m,m*1.02,m*1.06,.38+f*.2-(u-.5)*.1,.92)}return i.normal=cn(r,s,s*.02),i},Ux=(s,t)=>{const e=Te(t),n=hn(s),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=o/s,l=r/s,c=r*s+o,h=32,u=a*h%1-.5,d=l*h%1-.5,f=1-me(.18,.4,Math.hypot(u,d)),m=Qt(e,a,l,8,8,3),x=.5+(m-.5)*.12-f*.04;i[c]=f*.9+m*.1,un(n,c,x,x,x,.62-f*.08+(m-.5)*.1,0)}return n.normal=cn(i,s,s*.05),n},Fx=(s,t)=>{const e=hn(s),n=new Float32Array(s*s);for(let i=0;i<s;i++)for(let r=0;r<s;r++){const o=r/s,a=i/s,l=i*s+r,c=16,h=Math.floor(o*c),u=Math.floor(a*c),d=o*c%1,f=a*c%1,m=h+u&1,x=Math.sin(m?d*Math.PI*6:f*Math.PI*6),g=.06+x*.025;n[l]=x*.4,un(e,l,g,g,g*1.05,.28+x*.05,.4)}return e.normal=cn(n,s,s*.03),e},zx=(s,t)=>{const e=Te(t),n=Te(t+3),i=hn(s),r=new Float32Array(s*s);for(let o=0;o<s;o++)for(let a=0;a<s;a++){const l=a/s,c=o/s,h=o*s+a,u=Qt(e,l,c,16,16,4),d=Be(n,l,c,128,128),f=u*.6+d*.4;r[h]=u*.5+d*.5,un(i,h,f,f,f,.9,0)}return i.normal=cn(r,s,s*.06),i},zd={concrete:{fn:bx,seed:11},floorConcrete:{fn:Sx,seed:23},asphalt:{fn:wx,seed:37},steel:{fn:Tx,seed:41},corrugated:{fn:Ex,seed:53},treadPlate:{fn:Ax,seed:59,maxSize:512},wood:{fn:Rx,seed:61,maxSize:512},cinderblock:{fn:Cx,seed:67,maxSize:512},grain:{fn:Px,seed:71,maxSize:256},dirt:{fn:Lx,seed:73,maxSize:512},hazard:{fn:Ix,seed:79,maxSize:256},camoDesert:{fn:ka(0),seed:83,maxSize:256},camoWood:{fn:ka(1),seed:89,maxSize:256},camoUrban:{fn:ka(2),seed:97,maxSize:256},burlap:{fn:Dx,seed:101,maxSize:256},gunmetal:{fn:Nx,seed:103,maxSize:512},polymer:{fn:Ux,seed:107,maxSize:512},carbon:{fn:Fx,seed:109,maxSize:256},detail:{fn:zx,seed:113,maxSize:256}};function kx(s,t){const e=zd[s];if(!e)throw new Error("Unbekannte Textur "+s);const n=Math.min(t,e.maxSize??t),i=e.fn(n,e.seed);return i.size=n,i}function Oa(s,t,e,n){const i=new Pr(new Uint8Array(s.buffer,s.byteOffset,s.byteLength),t,t,wn,bn);return i.wrapS=i.wrapT=vr,i.magFilter=ke,i.minFilter=ei,i.generateMipmaps=!0,i.anisotropy=n,i.colorSpace=e?qe:Qn,i.needsUpdate=!0,i}async function Ox(s,t,e){const n=Object.keys(zd),i={};let r=0;const o=(l,c)=>{i[l]={map:Oa(c.albedo,c.size,l!=="detail",t),normalMap:Oa(c.normal,c.size,!1,t),ormMap:Oa(c.orm,c.size,!1,t)},r++,e?.(r/n.length,l)};let a=typeof Worker<"u";if(a)try{await new Promise((l,c)=>{const h=new _x,u=window.setTimeout(()=>{h.terminate(),c(new Error("worker timeout"))},25e3);h.onmessage=d=>{if(d.data.error||!d.data.tex){clearTimeout(u),h.terminate(),c(new Error(d.data.error));return}o(d.data.name,d.data.tex),r>=n.length&&(clearTimeout(u),h.terminate(),l())},h.onerror=d=>{clearTimeout(u),h.terminate(),c(new Error(d.message))},h.postMessage({jobs:n.map(d=>({name:d,size:s}))})})}catch(l){console.warn("Textur-Worker fehlgeschlagen, nutze Hauptthread:",l),a=!1}if(!a)for(const l of n)i[l]||(o(l,kx(l,s)),await new Promise(c=>setTimeout(c,0)));return i}const su=new Map;function ri(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]}function oi(s,t=!0){const e=new ds(s);return e.colorSpace=t?qe:Qn,e.wrapS=e.wrapT=Un,e.generateMipmaps=!0,e.minFilter=ei,e}function qs(s){const t=new Float32Array(4096);let e=s>>>0;for(let i=0;i<t.length;i++)e=Math.imul(e,1664525)+1013904223>>>0,t[i]=e/4294967296;const n=(i,r)=>t[(r&63)<<6|i&63];return(i,r)=>{const o=Math.floor(i),a=Math.floor(r),l=i-o,c=r-a,h=l*l*(3-2*l),u=c*c*(3-2*c),d=n(o,a),f=n(o+1,a),m=n(o,a+1),x=n(o+1,a+1);return d+(f-d)*h+(m-d)*u+(d-f-m+x)*h*u}}function mi(s,t){let e=su.get(s);return e||(e=t(),su.set(s,e)),e}const Bx=()=>mi("softDot",()=>{const[s,t]=ri(64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),oi(s)}),Gx=(s=0)=>mi("puff"+s,()=>{const[e,n]=ri(128),i=n.createImageData(128,128),r=qs(77+s*31),o=new Float32Array(16384),a=new Float32Array(16384);for(let c=0;c<128;c++)for(let h=0;h<128;h++){const u=h/128*2-1,d=c/128*2-1,f=Math.hypot(u,d),m=r(h*.07,c*.07)*.55+r(h*.14+9,c*.14+3)*.3+r(h*.3+5,c*.3+11)*.15,x=Math.max(0,1-f*(.95+m*.25)),g=Math.pow(x,.9)*(.65+m*.7);a[c*128+h]=Math.min(1,g),o[c*128+h]=Math.sqrt(Math.max(0,1-f*f))*(.5+m*.8)*Math.min(1,g*2)}for(let c=0;c<128;c++)for(let h=0;h<128;h++){const u=(c*128+h)*4,d=o[c*128+Math.min(127,h+1)]-o[c*128+Math.max(0,h-1)],f=o[Math.min(127,c+1)*128+h]-o[Math.max(0,c-1)*128+h];let m=-d*6,x=f*6,g=1;const p=Math.hypot(m,x,g);m/=p,x/=p,g/=p,i.data[u]=(m*.5+.5)*255,i.data[u+1]=(x*.5+.5)*255,i.data[u+2]=(g*.5+.5)*255,i.data[u+3]=a[c*128+h]*255}return n.putImageData(i,0,0),oi(e,!1)}),Hx=()=>mi("fire",()=>{const[t,e]=ri(128),n=e.createImageData(128,128),i=qs(5);for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=o/128*2-1,l=r/128*2-1,c=Math.hypot(a,l),h=i(o*.09,r*.09)*.6+i(o*.2+7,r*.2)*.4,u=Math.max(0,1-c)*(.55+h*.9),d=(r*128+o)*4;n.data[d]=n.data[d+1]=n.data[d+2]=255,n.data[d+3]=Math.min(255,Math.pow(u,1.4)*330)}return e.putImageData(n,0,0),oi(t,!1)}),Vx=()=>mi("spark",()=>{const[s,t]=ri(32,64),e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.ellipse(16,32,5,31,0,0,Math.PI*2),t.fill();const n=t.createRadialGradient(16,32,0,16,32,14);return n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,64),oi(s)}),Wx=()=>mi("flashStar",()=>{const[s,t]=ri(128);t.translate(64,64);const e=t.createRadialGradient(0,0,0,0,0,64);e.addColorStop(0,"rgba(255,255,240,1)"),e.addColorStop(.18,"rgba(255,214,130,0.95)"),e.addColorStop(.5,"rgba(255,140,40,0.35)"),e.addColorStop(1,"rgba(255,90,0,0)"),t.fillStyle=e,t.beginPath(),t.arc(0,0,64,0,Math.PI*2),t.fill(),t.globalCompositeOperation="lighter";const n=7;for(let i=0;i<n;i++){const r=i/n*Math.PI*2+.2+i%2*.12,o=38+i*37%26;t.save(),t.rotate(r);const a=t.createLinearGradient(0,0,o,0);a.addColorStop(0,"rgba(255,240,200,0.95)"),a.addColorStop(1,"rgba(255,150,40,0)"),t.fillStyle=a,t.beginPath(),t.moveTo(0,-4),t.lineTo(o,0),t.lineTo(0,4),t.closePath(),t.fill(),t.restore()}return oi(s)}),Ba=(s="concrete")=>mi("hole"+s,()=>{const[e,n]=ri(64),i=qs(s==="metal"?3:s==="wood"?9:17),r=n.createImageData(64,64);for(let o=0;o<64;o++)for(let a=0;a<64;a++){const l=a/64*2-1,c=o/64*2-1,h=Math.hypot(l,c),u=i(a*.25,o*.25),d=h<.12+u*.04?1:0,f=Math.max(0,1-h/(.7+u*.25)),m=(o*64+a)*4;let x=0,g=0;s==="metal"?(x=d?8:40+u*40,g=d?255:f*180*(h<.38?1:.4)):s==="wood"?(x=d?10:80+u*40,g=d?255:f*200):(x=d?8:150+u*60,g=d?255:Math.pow(f,1.3)*190),r.data[m]=x,r.data[m+1]=x*(s==="wood"?.8:1),r.data[m+2]=x*(s==="wood"?.6:1),r.data[m+3]=g}return n.putImageData(r,0,0),oi(e)}),Xx=()=>mi("scorch",()=>{const[t,e]=ri(128),n=qs(41),i=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=o/128*2-1,l=r/128*2-1,c=Math.hypot(a,l),h=n(o*.1,r*.1)*.6+n(o*.25,r*.25)*.4,u=Math.max(0,1-c*(.9+h*.4)),d=(r*128+o)*4;i.data[d]=i.data[d+1]=i.data[d+2]=6,i.data[d+3]=Math.pow(u,.8)*235}return e.putImageData(i,0,0),oi(t)}),qx=()=>mi("lightPool",()=>{const[s,t]=ri(128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.6)"),e.addColorStop(.6,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),oi(s)}),Yx=s=>mi("ret"+s,()=>{const[e,n]=ri(256);if(n.translate(256/2,256/2),s==="reddot"){const i=n.createRadialGradient(0,0,0,0,0,14);i.addColorStop(0,"rgba(255,40,30,1)"),i.addColorStop(.4,"rgba(255,50,40,0.9)"),i.addColorStop(1,"rgba(255,30,20,0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,14,0,Math.PI*2),n.fill()}else if(s==="holo"){n.strokeStyle="rgba(255,60,40,0.95)",n.lineWidth=3,n.beginPath(),n.arc(0,0,64,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255,60,40,1)",n.beginPath(),n.arc(0,0,3.5,0,Math.PI*2),n.fill();for(const i of[0,Math.PI/2,Math.PI,Math.PI*1.5])n.save(),n.rotate(i),n.fillRect(-1.5,-82,3,18),n.restore()}else if(s==="acog")n.fillStyle="rgba(255,50,30,1)",n.strokeStyle="rgba(255,50,30,0.95)",n.lineWidth=3,n.beginPath(),n.moveTo(0,-4),n.lineTo(-26,52),n.moveTo(0,-4),n.lineTo(26,52),n.stroke(),n.beginPath(),n.arc(0,0,2.5,0,Math.PI*2),n.fill(),n.fillRect(-40,22,80,2.5),n.fillRect(-26,52,52,2.5),n.fillRect(-1.5,52,3,60),n.fillRect(-90,-1,52,2.5),n.fillRect(38,-1,52,2.5);else{n.strokeStyle="rgba(5,5,5,0.95)",n.fillStyle="rgba(5,5,5,0.95)",n.lineWidth=1.5,n.beginPath(),n.moveTo(-128,0),n.lineTo(-10,0),n.moveTo(10,0),n.lineTo(128,0),n.moveTo(0,-128),n.lineTo(0,-10),n.moveTo(0,10),n.lineTo(0,128),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(-128,0),n.lineTo(-52,0),n.moveTo(52,0),n.lineTo(128,0),n.moveTo(0,-128),n.lineTo(0,-52),n.moveTo(0,52),n.lineTo(0,128),n.stroke();for(let i=1;i<=4;i++)for(const r of[-1,1])n.beginPath(),n.arc(r*i*14+(r>0?6:-6),0,1.8,0,7),n.fill(),n.beginPath(),n.arc(0,r*i*14+(r>0?6:-6),1.8,0,7),n.fill()}return oi(e)});function Kx(s,t={}){const e=t.w??256,n=t.h??128,[i,r]=ri(e,n);if(t.bg&&(r.fillStyle=t.bg,r.fillRect(0,0,e,n)),r.fillStyle=t.fg??"#e8e2d0",r.font=t.font??`bold ${Math.floor(n*.62)}px "Arial Narrow", Impact, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(s,e/2,n/2+n*.04),t.weathered){const o=r.getImageData(0,0,e,n),a=qs(s.length*13+5);for(let l=0;l<n;l++)for(let c=0;c<e;c++)a(c*.12,l*.12)*.6+a(c*.4,l*.4)*.4>.6&&(o.data[(l*e+c)*4+3]*=.15);r.putImageData(o,0,0)}return oi(i)}const $x=()=>mi("blood",()=>{const[t,e]=ri(128),n=qs(23);e.clearRect(0,0,128,128);const i=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=o/128*2-1,l=r/128*2-1,c=Math.hypot(a,l),h=n(o*.16,r*.16)*.6+n(o*.4+3,r*.4)*.4,u=Math.max(0,1-c*(1.05-h*.55)),d=n(o*.9+11,r*.9+5)>.82&&c<.9?.8:0,f=Math.min(1,Math.pow(u,.7)*1.4+d),m=(r*128+o)*4;i.data[m]=70+h*30,i.data[m+1]=4,i.data[m+2]=6,i.data[m+3]=f*235}return e.putImageData(i,0,0),oi(t)}),ru={concrete:{set:"concrete",tile:3,normalScale:.55,detail:.8,vertexColors:!0,env:.55},floor:{set:"floorConcrete",tile:4,normalScale:.5,detail:.6,vertexColors:!0,env:.7,floorAO:!0},asphalt:{set:"asphalt",tile:4,normalScale:.5,detail:.7,vertexColors:!0,env:.6,floorAO:!0},steel:{set:"steel",tile:2,normalScale:.6,detail:.4,vertexColors:!0,env:1},corrugated:{set:"corrugated",tile:3,normalScale:1.3,detail:.4,vertexColors:!0,env:.9},tread:{set:"treadPlate",tile:.5,normalScale:.55,vertexColors:!0,env:1},wood:{set:"wood",tile:1,normalScale:.9,vertexColors:!0,env:.4},block:{set:"cinderblock",tile:2,normalScale:.7,detail:.6,vertexColors:!0,env:.45},rubber:{set:"grain",tile:.5,color:16777215,normalScale:.8,vertexColors:!0,env:.5},dirt:{set:"dirt",tile:6,normalScale:.6,vertexColors:!0,env:.3},hazard:{set:"hazard",tile:1,normalScale:.5,vertexColors:!0,env:.5},burlap:{set:"burlap",tile:.5,normalScale:1,vertexColors:!0,env:.3},gunmetal:{set:"gunmetal",tile:.4,normalScale:.4,vertexColors:!1,env:1.4},polymer:{set:"polymer",tile:.3,normalScale:.45,vertexColors:!1,env:.9},carbon:{set:"carbon",tile:.25,normalScale:.5,vertexColors:!1,env:1.3},camoDesert:{set:"camoDesert",tile:.9,normalScale:.8,vertexColors:!0,env:.35},camoWood:{set:"camoWood",tile:.9,normalScale:.8,vertexColors:!0,env:.35},camoUrban:{set:"camoUrban",tile:.9,normalScale:.8,vertexColors:!0,env:.35}};class Zx{constructor(t){v(this,"sets");v(this,"mats",{});v(this,"tiles",{});v(this,"env",null);v(this,"envIntensity",1);v(this,"floorUniforms",{uAO:{value:Jx()},uAORect:{value:new _e(0,0,.01,.01)},uAOStr:{value:0}});v(this,"detail");v(this,"extra",{});v(this,"external",new Set);this.sets=t,this.detail=t.detail??null;for(const e of Object.keys(ru))this.mats[e]=this.make(e,ru[e]);this.buildSpecial()}make(t,e){const n=this.sets[e.set],i=new Ce({map:n.map,normalMap:n.normalMap,roughnessMap:n.ormMap,metalnessMap:n.ormMap,aoMap:n.ormMap,color:e.color??16777215,roughness:e.roughness??1,metalness:e.metalness??1,normalScale:new at(e.normalScale??1,e.normalScale??1),vertexColors:e.vertexColors??!1});return i.aoMapIntensity=.9,i.userData={env:e.env??1,key:t,base:e},this.tiles[t]=e.tile,((e.detail??0)>0||e.floorAO)&&this.patch(i,e),i}patch(t,e){const n=this.detail,i=e.detail??0,r=!!e.floorAO,o=this.floorUniforms;t.onBeforeCompile=a=>{a.uniforms.uDetail={value:n?.map??null},a.uniforms.uDetailN={value:n?.normalMap??null},a.uniforms.uDetailStr={value:i},a.uniforms.uAO=o.uAO,a.uniforms.uAORect=o.uAORect,a.uniforms.uAOStr=o.uAOStr,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vec4 wpos_ = vec4( transformed, 1.0 );
          #ifdef USE_INSTANCING
            wpos_ = instanceMatrix * wpos_;
          #endif
          vWPos = ( modelMatrix * wpos_ ).xyz;`);let l=a.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos;
        uniform sampler2D uDetail; uniform sampler2D uDetailN; uniform float uDetailStr;
        uniform sampler2D uAO; uniform vec4 uAORect; uniform float uAOStr;`);i>0&&n&&(l=l.replace("#include <map_fragment>",`#include <map_fragment>
          #ifdef USE_MAP
            float dtl_ = texture2D( uDetail, vMapUv * 7.31 + vec2( 0.37, 0.11 ) ).r;
            float dtl2_ = texture2D( uDetail, vMapUv * 2.13 + vec2( 0.71, 0.53 ) ).r;
            diffuseColor.rgb *= 1.0 + ( ( dtl_ - 0.5 ) * 0.5 + ( dtl2_ - 0.5 ) * 0.35 ) * uDetailStr;
          #endif`),l=l.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          #ifdef USE_NORMALMAP_TANGENTSPACE
            vec3 dn_ = texture2D( uDetailN, vNormalMapUv * 7.31 + vec2( 0.37, 0.11 ) ).xyz * 2.0 - 1.0;
            normal = normalize( normal + ( tbn * vec3( dn_.xy, 0.0 ) ) * 0.22 * uDetailStr );
          #endif`)),r&&(l=l.replace("#include <map_fragment>",`#include <map_fragment>
          {
            vec2 aouv_ = ( vWPos.xz - uAORect.xy ) * uAORect.zw;
            float aov_ = texture2D( uAO, aouv_ ).r;
            diffuseColor.rgb *= mix( 1.0, aov_, uAOStr );
          }`)),a.fragmentShader=l},t.customProgramCacheKey=()=>`lib_${i>0?"d":""}${r?"a":""}`}buildSpecial(){const t=new Ce({color:10467517,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1,side:ze,vertexColors:!1});t.userData={env:2.2},this.extra.glass=t;const e=(r,o,a)=>{const l=new Ce({color:1118481,emissive:o,emissiveIntensity:a,roughness:.4,metalness:0,vertexColors:!1});l.userData={env:0},this.extra[r]=l};e("lampWarm",16756838,5.5),e("lampCold",13625087,5),e("lampRed",16722458,4.5),e("ledGreen",3014490,3.5),e("ledRed",16724770,3.5),e("ledAmber",16754719,3.5),e("screenBlue",5813503,2.2);{const r=document.createElement("canvas");r.width=r.height=64;const o=r.getContext("2d");o.clearRect(0,0,64,64),o.strokeStyle="#b9bec2",o.lineWidth=3.2,o.beginPath();for(let c=-1;c<=2;c++)o.moveTo(-8,c*32+0),o.lineTo(72,c*32+80),o.moveTo(-8,c*32+80),o.lineTo(72,c*32);o.stroke();const a=new ds(r);a.wrapS=a.wrapT=vr,a.colorSpace=qe,a.anisotropy=4;const l=new Ce({map:a,alphaTest:.5,side:ze,roughness:.55,metalness:.8,vertexColors:!0});l.userData={env:.8},this.extra.chain=l,this.tiles.chain=1.4}const n=new Ce({color:789518,roughness:.6,metalness:.1});n.userData={env:.6},this.extra.cable=n;const i=new Ce({color:16777215,roughness:.62,metalness:.15,vertexColors:!0});i.userData={env:.6},this.mats.paint=i,this.tiles.paint=2}get(t){return this.mats[t]}register(t,e=1){return t.userData.env=e,this.external.add(t),ou(t,this.env,this.envIntensity),t}variant(t,e={}){const n=this.mats[t].clone();return n.vertexColors=!1,n.onBeforeCompile=()=>{},n.customProgramCacheKey=()=>`var_${t}`,e.color!==void 0&&n.color.setHex(e.color),e.roughness!==void 0&&(n.roughness=e.roughness),e.metalness!==void 0&&(n.metalness=e.metalness),e.normalScale!==void 0&&n.normalScale.set(e.normalScale,e.normalScale),n.userData={env:e.env??this.mats[t].userData.env??1,key:t},this.register(n,n.userData.env)}setEnvironment(t,e=1){this.env=t,this.envIntensity=e;const n=i=>{const r=i;r.envMap=t,r.envMapIntensity=(r.userData.env??1)*e,r.needsUpdate=!0};for(const i of Object.values(this.mats))n(i);for(const i of Object.values(this.extra))n(i);for(const i of this.external)n(i)}get environment(){return this.env}get envScale(){return this.envIntensity}setFloorAO(t,e=1){if(!t){this.floorUniforms.uAOStr.value=0;return}this.floorUniforms.uAO.value=t.tex,this.floorUniforms.uAORect.value.set(t.minX,t.minZ,1/t.sizeX,1/t.sizeZ),this.floorUniforms.uAOStr.value=e}stencil(t,e={}){const n=Kx(t,{weathered:!0,...e}),i=new Ce({map:n,transparent:!0,roughness:.7,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return i.userData={env:.2},ou(i,this.env,this.envIntensity),i}dispose(){for(const t of Object.values(this.mats))t.dispose();for(const t of Object.values(this.extra))t.dispose()}}function ou(s,t,e){s.envMap=t,s.envMapIntensity=(s.userData.env??1)*e}function Jx(){const s=new Pr(new Uint8Array([255,255,255,255]),1,1,wn);return s.needsUpdate=!0,s}function Ar(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=au(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const m=au(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function au(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new De(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const ut={Concrete:0,Metal:1,Wood:2,Glass:3,Dirt:4,Sand:5,Flesh:6,Water:7},ne={MOVE:1,BULLET:2,SIGHT:4,GLASS:8,ALL:7},We=8;class Qx{constructor(){v(this,"boxes",[]);v(this,"minX",-64);v(this,"minZ",-56);v(this,"maxX",72);v(this,"maxZ",56);v(this,"gw",0);v(this,"gh",0);v(this,"grid",[]);v(this,"stamp",new Int32Array(0));v(this,"stampN",0);v(this,"floorY",0);v(this,"built",!1);v(this,"tmp",[]);v(this,"_hit",{t:0,nx:0,ny:0,nz:0,box:null,x:0,y:0,z:0,ground:!1})}add(t,e,n,i,r,o,a=ne.ALL,l=ut.Concrete,c){const h={id:this.boxes.length,x0:Math.min(t,i),y0:Math.min(e,r),z0:Math.min(n,o),x1:Math.max(t,i),y1:Math.max(e,r),z1:Math.max(n,o),flags:a,surf:l,enabled:!0,tag:c};return this.boxes.push(h),this.built&&this.insert(h),h}addCenter(t,e,n,i,r,o,a=ne.ALL,l=ut.Concrete,c){return this.add(t-i/2,e-r/2,n-o/2,t+i/2,e+r/2,n+o/2,a,l,c)}build(){this.gw=Math.ceil((this.maxX-this.minX)/We),this.gh=Math.ceil((this.maxZ-this.minZ)/We),this.grid=Array.from({length:this.gw*this.gh},()=>[]),this.built=!0;for(const t of this.boxes)this.insert(t);this.stamp=new Int32Array(this.boxes.length+4096)}insert(t){const e=Math.max(0,Math.floor((t.x0-this.minX)/We)),n=Math.min(this.gw-1,Math.floor((t.x1-this.minX)/We)),i=Math.max(0,Math.floor((t.z0-this.minZ)/We)),r=Math.min(this.gh-1,Math.floor((t.z1-this.minZ)/We));for(let o=i;o<=r;o++)for(let a=e;a<=n;a++)this.grid[o*this.gw+a].push(t);this.stamp.length<this.boxes.length&&(this.stamp=new Int32Array(this.boxes.length+4096))}query(t,e,n,i,r){r.length=0;const o=Math.max(0,Math.floor((t-this.minX)/We)),a=Math.min(this.gw-1,Math.floor((n-this.minX)/We)),l=Math.max(0,Math.floor((e-this.minZ)/We)),c=Math.min(this.gh-1,Math.floor((i-this.minZ)/We));this.stampN++;for(let h=l;h<=c;h++)for(let u=o;u<=a;u++)for(const d of this.grid[h*this.gw+u])this.stamp[d.id]===this.stampN||!d.enabled||(this.stamp[d.id]=this.stampN,d.x1>t&&d.x0<n&&d.z1>e&&d.z0<i&&r.push(d));return r}moveXZ(t,e,n,i,r,o,a=ne.MOVE){let l=0;const c=Math.hypot(e,n),h=Math.max(1,Math.ceil(c/(i*.8))),u=e/h,d=n/h;for(let f=0;f<h;f++)u!==0&&(t.x+=u,this.pushOut(t,i,r,o,0,a)&&(l|=1)),d!==0&&(t.z+=d,this.pushOut(t,i,r,o,1,a)&&(l|=2));return l}pushOut(t,e,n,i,r,o){const a=this.query(t.x-e,t.z-e,t.x+e,t.z+e,this.tmp);let l=!1;const c=t.y+i+.001,h=t.y+n-.02;for(const u of a){if(!(u.flags&o)||u.y1<=c||u.y0>=h)continue;const d=t.x+e-u.x0,f=u.x1-(t.x-e),m=t.z+e-u.z0,x=u.z1-(t.z-e);d<=0||f<=0||m<=0||x<=0||(r===0?t.x+=d<f?-d:f:t.z+=m<x?-m:x,l=!0)}return l}groundAt(t,e,n,i,r){let o=this.floorY;const a=this.query(t-i,e-i,t+i,e+i,this.tmp),l=n+r+.001;for(const c of a)c.flags&ne.MOVE&&c.y1<=l&&c.y1>o&&(o=c.y1);return o}ceilingAt(t,e,n,i){let r=1/0;const o=this.query(t-i,e-i,t+i,e+i,this.tmp);for(const a of o)a.flags&ne.MOVE&&a.y0>=n-.02&&a.y0<r&&(r=a.y0);return r}isFree(t,e,n,i,r,o,a=ne.MOVE){const l=this.query(t-i,n-i,t+i,n+i,this.tmp);for(const c of l)if(c.flags&a&&!(c.y1<=e+o+.001||c.y0>=e+r-.02))return!1;return!0}raycast(t,e,n,i,r,o,a,l=ne.BULLET,c=!0,h){let u=a,d=null,f=0,m=0,x=0;const g=t+i*a,p=n+o*a;let y=Math.floor((t-this.minX)/We),M=Math.floor((n-this.minZ)/We);const b=Math.floor((g-this.minX)/We),T=Math.floor((p-this.minZ)/We),E=i>0?1:-1,_=o>0?1:-1,w=i!==0?Math.abs(We/i):1/0,L=o!==0?Math.abs(We/o):1/0;let R=i!==0?(i>0?(y+1)*We+this.minX-t:y*We+this.minX-t)/i:1/0,P=o!==0?(o>0?(M+1)*We+this.minZ-n:M*We+this.minZ-n)/o:1/0;this.stampN++;let D=0;for(;;){if(y>=0&&y<this.gw&&M>=0&&M<this.gh)for(const k of this.grid[M*this.gw+y]){if(this.stamp[k.id]===this.stampN||!k.enabled||!(k.flags&l)||k===h)continue;this.stamp[k.id]=this.stampN;let W=0,B=u,it=0,Y=0,j=0,K=!0;if(i!==0){const rt=1/i;let st=(k.x0-t)*rt,G=(k.x1-t)*rt,lt=-1;if(st>G){const wt=st;st=G,G=wt,lt=1}st>W&&(W=st,it=lt,Y=0,j=0),G<B&&(B=G),W>B&&(K=!1)}else(t<k.x0||t>k.x1)&&(K=!1);if(K)if(r!==0){const rt=1/r;let st=(k.y0-e)*rt,G=(k.y1-e)*rt,lt=-1;if(st>G){const wt=st;st=G,G=wt,lt=1}st>W&&(W=st,it=0,Y=lt,j=0),G<B&&(B=G),W>B&&(K=!1)}else(e<k.y0||e>k.y1)&&(K=!1);if(K)if(o!==0){const rt=1/o;let st=(k.z0-n)*rt,G=(k.z1-n)*rt,lt=-1;if(st>G){const wt=st;st=G,G=wt,lt=1}st>W&&(W=st,it=0,Y=0,j=lt),G<B&&(B=G),W>B&&(K=!1)}else(n<k.z0||n>k.z1)&&(K=!1);K&&W<u&&B>=0&&W>=0&&(it!==0||Y!==0||j!==0)&&(u=W,d=k,f=it,m=Y,x=j)}if(y===b&&M===T||++D>512)break;if(R<P){if(R>u)break;y+=E,R+=w}else{if(P>u)break;M+=_,P+=L}}let O=!1;if(c&&r<0){const k=(this.floorY-e)/r;k>=0&&k<u&&(u=k,d=null,f=0,m=1,x=0,O=!0)}if(!d&&!O)return null;const N=this._hit;return N.t=u,N.nx=f,N.ny=m,N.nz=x,N.box=d,N.ground=O,N.x=t+i*u,N.y=e+r*u,N.z=n+o*u,N}lineOfSight(t,e){const n=e.x-t.x,i=e.y-t.y,r=e.z-t.z,o=Math.hypot(n,i,r);return o<1e-4?!0:this.raycast(t.x,t.y,t.z,n/o,i/o,r/o,o-.05,ne.SIGHT,!0)===null}los(t,e,n,i,r,o){const a=i-t,l=r-e,c=o-n,h=Math.hypot(a,l,c);return h<1e-4?!0:this.raycast(t,e,n,a/h,l/h,c/h,h-.05,ne.SIGHT,!0)===null}clampToBounds(t,e=.5){t.x=Math.min(this.maxX-e,Math.max(this.minX+e,t.x)),t.z=Math.min(this.maxZ-e,Math.max(this.minZ+e,t.z))}}const nr=4,oo=.55,jx=.8,t2=1.75;class e2{constructor(t){v(this,"world");v(this,"cell",1);v(this,"minX",-42);v(this,"minZ",-44);v(this,"w",102);v(this,"h",90);v(this,"count",0);v(this,"nx",new Float32Array(0));v(this,"ny",new Float32Array(0));v(this,"nz",new Float32Array(0));v(this,"nbr",new Int32Array(0));v(this,"cost",new Float32Array(0));v(this,"cellNodes",new Int32Array(0));v(this,"cellCount",new Uint8Array(0));v(this,"covers",[]);v(this,"coverBuckets",new Map);v(this,"g",new Float32Array(0));v(this,"parent",new Int32Array(0));v(this,"stampArr",new Uint32Array(0));v(this,"closed",new Uint32Array(0));v(this,"stampN",0);v(this,"heapF",[]);v(this,"heapN",[]);v(this,"blocked",new Uint8Array(0));v(this,"stair",new Uint8Array(0));v(this,"reach",null);this.world=t}build(){const{w:t,h:e,cell:n}=this,i=[],r=[],o=[],a=[];this.cellNodes=new Int32Array(t*e*nr).fill(-1),this.cellCount=new Uint8Array(t*e);const l=.46,c=[];for(let u=0;u<e;u++)for(let d=0;d<t;d++){const f=this.minX+(d+.5)*n,m=this.minZ+(u+.5)*n,x=this.world.query(f-l,m-l,f+l,m+l,c).filter(M=>M.flags&ne.MOVE),g=[0],p=[];for(const M of x){if(M.tag==="fence"||M.tag==="railing"||M.tag==="glass")continue;const b=M.tag==="stairs";!b&&(M.x1-M.x0<.8||M.z1-M.z0<.8)||f<M.x0||f>M.x1||m<M.z0||m>M.z1||M.y1>.05&&M.y1<9&&(g.push(M.y1),b&&p.push(M.y1))}g.sort((M,b)=>M-b);const y=[];for(const M of g){if(y.some(E=>Math.abs(E-M)<.05))continue;let b=!0;for(const E of x)if(E.y1>M+oo&&E.y0<M+t2){b=!1;break}if(b&&M===0){for(const E of x)if(f>=E.x0&&f<=E.x1&&m>=E.z0&&m<=E.z1&&E.y0<=.05&&E.y1>.05){b=!1;break}}if(!b)continue;y.push(M);const T=this.cellCount[u*t+d];T>=nr||(this.cellNodes[(u*t+d)*nr+T]=i.length,this.cellCount[u*t+d]=T+1,p.some(E=>Math.abs(E-M)<.01)&&a.push(i.length),i.push(f),r.push(M),o.push(m))}}this.count=i.length,this.nx=Float32Array.from(i),this.ny=Float32Array.from(r),this.nz=Float32Array.from(o),this.nbr=new Int32Array(this.count*8).fill(-1),this.cost=new Float32Array(this.count),this.blocked=new Uint8Array(this.count),this.stair=new Uint8Array(this.count);for(const u of a)this.stair[u]=1;this.g=new Float32Array(this.count),this.parent=new Int32Array(this.count),this.stampArr=new Uint32Array(this.count),this.closed=new Uint32Array(this.count);const h=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];for(let u=0;u<this.count;u++){const d=Math.floor((this.nx[u]-this.minX)/n),f=Math.floor((this.nz[u]-this.minZ)/n),m=this.ny[u];let x=0;const g=this.stair[u]?jx:oo;for(let p=0;p<8;p++){const[y,M]=h[p],b=this.nodeAt(d+y,f+M,m,g);if(b<0){x++;continue}if(y!==0&&M!==0){const P=this.nodeAt(d+y,f,m,g),D=this.nodeAt(d,f+M,m,g);if(P<0||D<0)continue}const T=this.nx[u],E=this.nz[u],_=this.nx[b],w=this.nz[b],L=Math.max(m,this.ny[b])+.9,R=Math.hypot(_-T,w-E);if(this.world.raycast(T,L,E,(_-T)/R,0,(w-E)/R,R,ne.MOVE,!1)){x++;continue}this.nbr[u*8+p]=b}this.cost[u]=x>0?.35+x*.05:0}this.buildCovers()}nodeAt(t,e,n,i=oo){if(t<0||e<0||t>=this.w||e>=this.h)return-1;const r=(e*this.w+t)*nr;let o=-1,a=i+.001;for(let l=0;l<this.cellCount[e*this.w+t];l++){const c=this.cellNodes[r+l],h=Math.abs(this.ny[c]-n);h<=a&&(a=h,o=c)}return o}nearest(t,e,n,i=8,r=!1){const o=Math.floor((t-this.minX)/this.cell),a=Math.floor((n-this.minZ)/this.cell);let l=-1,c=1/0;for(let h=0;h<=i;h++){for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++){if(Math.max(Math.abs(d),Math.abs(u))!==h)continue;const f=o+d,m=a+u;if(f<0||m<0||f>=this.w||m>=this.h)continue;const x=(m*this.w+f)*nr;for(let g=0;g<this.cellCount[m*this.w+f];g++){const p=this.cellNodes[x+g];if(this.blocked[p]||r&&this.reach&&!this.reach[p])continue;const y=this.nx[p]-t,M=this.nz[p]-n,b=(this.ny[p]-e)*2,T=y*y+M*M+b*b;T<c&&(c=T,l=p)}}if(l>=0&&c<(h*.8)**2)break}return l}heapPush(t,e){const n=this.heapF,i=this.heapN;let r=n.length;for(n.push(t),i.push(e);r>0;){const o=r-1>>1;if(n[o]<=n[r])break;[n[o],n[r]]=[n[r],n[o]],[i[o],i[r]]=[i[r],i[o]],r=o}}heapPop(){const t=this.heapF,e=this.heapN,n=e[0],i=t.pop(),r=e.pop();if(t.length){t[0]=i,e[0]=r;let o=0;for(;;){const a=o*2+1,l=a+1;let c=o;if(a<t.length&&t[a]<t[c]&&(c=a),l<t.length&&t[l]<t[c]&&(c=l),c===o)break;[t[c],t[o]]=[t[o],t[c]],[e[c],e[o]]=[e[o],e[c]],o=c}}return n}findPath(t,e,n,i,r,o,a,l,c=6e3){a.length=0;const h=this.nearest(t,e,n,4,!0),u=this.nearest(i,r,o,8,!0);if(h<0||u<0)return!1;if(h===u)return a.push(new S(this.nx[u],this.ny[u],this.nz[u])),!0;this.stampN++;const d=this.stampN;this.heapF.length=0,this.heapN.length=0,this.g[h]=0,this.parent[h]=-1,this.stampArr[h]=d,this.heapPush(0,h);const f=this.nx[u],m=this.ny[u],x=this.nz[u];let g=!1,p=0;for(;this.heapN.length;){const T=this.heapPop();if(this.closed[T]===d)continue;if(this.closed[T]=d,T===u){g=!0;break}if(++p>c)break;const E=this.nx[T],_=this.ny[T],w=this.nz[T];for(let L=0;L<8;L++){const R=this.nbr[T*8+L];if(R<0||this.blocked[R]||this.closed[R]===d)continue;const P=this.nx[R]-E,D=this.nz[R]-w;let O=P!==0&&D!==0?1.4142:1;O+=Math.abs(this.ny[R]-_)*.4+this.cost[R]+(l?l(R):0);const N=this.g[T]+O;if(this.stampArr[R]!==d||N<this.g[R]){this.stampArr[R]=d,this.g[R]=N,this.parent[R]=T;const k=Math.abs(this.nx[R]-f),W=Math.abs(this.nz[R]-x),B=Math.max(k,W)+.4142*Math.min(k,W)+Math.abs(this.ny[R]-m)*.4;this.heapPush(N+B,R)}}}if(!g)return!1;const y=[];for(let T=u;T>=0&&T!==h;T=this.parent[T])y.push(T);y.reverse();let M=-1,b=h;for(;M<y.length-1;){let T=Math.min(y.length-1,M+14);for(;T>M+1&&!this.canWalk(b,y[T]);T--);a.push(new S(this.nx[y[T]],this.ny[y[T]],this.nz[y[T]])),b=y[T],M=T}return!0}canWalk(t,e){const n=this.nx[t],i=this.nz[t],r=this.nx[e],o=this.nz[e],a=Math.hypot(r-n,o-i),l=Math.ceil(a/.5);let c=this.ny[t];for(let h=1;h<l;h++){const u=h/l,d=n+(r-n)*u,f=i+(o-i)*u,m=Math.floor((d-this.minX)/this.cell),x=Math.floor((f-this.minZ)/this.cell),g=this.nodeAt(m,x,c);if(g<0||this.blocked[g])return!1;c=this.ny[g]}return Math.abs(c-this.ny[e])<=oo+.01}buildCovers(){this.covers=[];const t=[[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];for(let e=0;e<this.count;e++){const n=Math.floor((this.nx[e]-this.minX)/this.cell),i=Math.floor((this.nz[e]-this.minZ)/this.cell);if((n+i&1)!==0||this.cost[e]>.9||this.stair[e])continue;const r=this.nx[e],o=this.ny[e],a=this.nz[e];let l=0;for(const[c,h]of t){if(l>=2)break;if(!this.world.raycast(r,o+.7,a,c,0,h,1.1,ne.BULLET,!1))continue;const d=this.world.raycast(r,o+1.6,a,c,0,h,1.1,ne.BULLET,!1),f={node:e,x:r,y:o,z:a,dx:c,dz:h,high:!!d};this.covers.push(f),l++}}this.coverBuckets.clear();for(const e of this.covers){const n=this.bucketKey(e.x,e.z);let i=this.coverBuckets.get(n);i||(i=[],this.coverBuckets.set(n,i)),i.push(e)}}bucketKey(t,e){return(Math.floor((t-this.minX)/8)+100)*1e3+(Math.floor((e-this.minZ)/8)+100)}coversNear(t,e,n,i){i.length=0;const r=Math.floor((t-n-this.minX)/8),o=Math.floor((t+n-this.minX)/8),a=Math.floor((e-n-this.minZ)/8),l=Math.floor((e+n-this.minZ)/8),c=n*n;for(let h=a;h<=l;h++)for(let u=r;u<=o;u++){const d=this.coverBuckets.get((u+100)*1e3+(h+100));if(d)for(const f of d){const m=f.x-t,x=f.z-e;m*m+x*x<=c&&i.push(f)}}return i}randomNear(t,e,n,i,r,o=14){for(let a=0;a<o;a++){const l=Math.random()*Math.PI*2,c=n+Math.random()*(i-n),h=this.nearest(t+Math.cos(l)*c,0,e+Math.sin(l)*c,2,!0);if(h>=0)return r.set(this.nx[h],this.ny[h],this.nz[h]),!0}return!1}computeReach(t,e){const n=this.nearest(t,0,e,4);if(n<0)return this.reach=null,0;const i=this.floodCount(n);return this.reach=i.reach,i.n}floodCount(t){const e=new Uint8Array(this.count),n=[t];e[t]=1;let i=1;for(;n.length;){const r=n.pop();for(let o=0;o<8;o++){const a=this.nbr[r*8+o];a>=0&&!e[a]&&(e[a]=1,i++,n.push(a))}}return{reach:e,n:i}}}const n2={concrete:ut.Concrete,floor:ut.Concrete,block:ut.Concrete,asphalt:ut.Dirt,dirt:ut.Dirt,steel:ut.Metal,corrugated:ut.Metal,tread:ut.Metal,paint:ut.Metal,hazard:ut.Metal,rubber:ut.Metal,wood:ut.Wood,burlap:ut.Sand,glass:ut.Glass},lu=new S,i2=new S,ao=new $e,cu=new yn,lo=new Wt;class s2{constructor(t,e){v(this,"lib");v(this,"world");v(this,"group",new de);v(this,"batches",new Map);v(this,"stack",[]);v(this,"cur",new Wt);v(this,"detailMeshes",[]);v(this,"instanced",[]);v(this,"chunk",28);v(this,"seed",1);this.lib=t,this.world=e,this.group.name="arena"}push(t=0,e=0,n=0,i=0,r=1){return this.stack.push(this.cur.clone()),ao.setFromEuler(cu.set(0,i,0)),lo.compose(lu.set(t,e,n),ao,new S(r,r,r)),this.cur.multiply(lo),this}pushEuler(t,e,n,i,r,o){return this.stack.push(this.cur.clone()),ao.setFromEuler(cu.set(i,r,o)),lo.compose(lu.set(t,e,n),ao,new S(1,1,1)),this.cur.multiply(lo),this}pop(){return this.cur.copy(this.stack.pop()),this}get matrix(){return this.cur}toWorld(t,e,n,i=new S){return i.set(t,e,n).applyMatrix4(this.cur)}addGeo(t,e,n={},i){let r=t;r.index&&(r=r.toNonIndexed()),r===t&&(r=t.clone());for(const g of Object.keys(r.attributes))g!=="position"&&g!=="normal"&&g!=="uv"&&r.deleteAttribute(g);r.attributes.uv||r.setAttribute("uv",new De(new Float32Array(r.attributes.position.count*2),2)),r.attributes.normal||r.computeVertexNormals();const o=i?this.cur.clone().multiply(i):this.cur;r.applyMatrix4(o);const a=(this.lib.tiles[e]??2)*(n.uvScale??1);this.projectUV(r,a,n.uvJitter??!1,e),this.colorize(r,n.color),r.computeBoundingBox();const l=r.boundingBox,c=(l.min.x+l.max.x)/2,h=(l.min.z+l.max.z)/2,u=n.cast??!0,d=n.detail??!1,m=`${`${Math.floor(c/this.chunk)}_${Math.floor(h/this.chunk)}`}|${e}|${u?1:0}|${d?1:0}`;let x=this.batches.get(m);return x||(x={key:m,matKey:e,geos:[],cast:u,detail:d},this.batches.set(m,x)),x.geos.push(r),r}projectUV(t,e,n,i){if(i==="glass"||!(i in this.lib.tiles))return;const r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,l=1/e;let c=0,h=0;if(n){t.computeBoundingBox();const u=t.boundingBox.min;c=iu(Math.floor(u.x*7),Math.floor(u.z*7)),h=iu(Math.floor(u.z*13),Math.floor(u.y*5+3))}for(let u=0;u<r.count;u++){const d=r.getX(u),f=r.getY(u),m=r.getZ(u),x=Math.abs(o.getX(u)),g=Math.abs(o.getY(u)),p=Math.abs(o.getZ(u));let y,M;g>=x&&g>=p?(y=d,M=m):x>=p?(y=m,M=f):(y=d,M=f),a.setXY(u,y*l+c,M*l+h)}}colorize(t,e){const n=new Pt(e??16777215),i=t.attributes.position.count,r=new Float32Array(i*3);for(let o=0;o<i;o++)r[o*3]=n.r,r[o*3+1]=n.g,r[o*3+2]=n.b;t.setAttribute("color",new De(r,3))}collideBox(t,e,n){if(e.col===!1)return null;const i=typeof e.col=="number"?e.col:ne.ALL,r=e.surf??n2[n]??ut.Concrete;return this.world.add(t.min.x,t.min.y,t.min.z,t.max.x,t.max.y,t.max.z,i,r,e.tag)}box(t,e,n,i,r,o,a,l={}){const c=new nn(i,r,o);return c.translate(t,e,n),this.addGeo(c,a,l),l.col===!1?null:this.colBox(t,e,n,i,r,o,a,l)}colBox(t,e,n,i,r,o,a,l){const c=new ln(new S(t-i/2,e-r/2,n-o/2),new S(t+i/2,e+r/2,n+o/2));return c.applyMatrix4(this.cur),this.collideBox(c,l,a)}deco(t,e,n,i,r,o,a,l={}){this.box(t,e,n,i,r,o,a,{col:!1,...l})}boxMM(t,e,n,i,r,o,a,l={}){return this.box((t+i)/2,(e+r)/2,(n+o)/2,Math.abs(i-t),Math.abs(r-e),Math.abs(o-n),a,l)}cyl(t,e,n,i,r,o,a,l=14,c={}){const h=new Oe(i,r,o,l,1);if(h.translate(t,e,n),this.addGeo(h,a,c),c.col===!0||typeof c.col=="number"){const u=Math.max(i,r);return this.colBox(t,e,n,u*2,o,u*2,a,c)}return null}rod(t,e,n,i,r=8,o={}){const a=t.distanceTo(e);if(a<1e-4)return;const l=new Oe(n,n,a,r,1),c=new $e().setFromUnitVectors(new S(0,1,0),i2.copy(e).sub(t).normalize()),h=t.clone().add(e).multiplyScalar(.5);l.applyMatrix4(new Wt().compose(h,c,new S(1,1,1))),this.addGeo(l,i,{col:!1,...o})}sphere(t,e,n,i,r,o={},a=1,l=1,c=1){const h=new Ei(i,12,8);h.scale(a,l,c),h.translate(t,e,n),this.addGeo(h,r,{col:!1,...o})}geo(t,e,n={}){const i=this.addGeo(t,e,{col:!1,...n});n.col&&(i.computeBoundingBox(),this.collideBox(i.boundingBox.clone(),n,e))}extrude(t,e,n,i={},r=0){const o=new pd(t.map(([l,c])=>new at(l,c))),a=new vc(o,{depth:e,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,curveSegments:4});a.translate(0,0,-e/2),this.geo(a,n,i)}tube(t,e,n,i={}){const r=new Uo(t,i.closed??!1,"catmullrom",i.tension??.3),o=new Mc(r,i.seg??Math.max(8,t.length*8),e,6,i.closed??!1);this.addGeo(o,n,{col:!1,...i})}instances(t,e,n,i=!0){if(!n.length)return null;const r=new uc(t,e,n.length);return n.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.castShadow=i,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r),this.instanced.push(r),r}matFor(t){return this.lib.mats[t]??this.lib.extra[t]}finish(){for(const t of this.batches.values()){if(!t.geos.length)continue;const e=Ar(t.geos,!1);for(const r of t.geos)r.dispose();if(!e){console.warn("Merge fehlgeschlagen",t.key);continue}e.computeBoundingSphere();const n=this.matFor(t.matKey),i=new Ot(e,n);if(i.castShadow=t.cast&&t.matKey!=="glass",i.receiveShadow=t.matKey!=="glass",i.name=t.key,t.matKey==="glass"&&(i.renderOrder=2),this.group.add(i),t.detail){const r=e.boundingSphere;this.detailMeshes.push({mesh:i,cx:r.center.x,cz:r.center.z,r:r.radius})}}return this.batches.clear(),this.group}}const r2=`
attribute vec4 aColor;
varying vec2 vUv; varying vec4 vCol; varying vec3 vN; varying vec3 vVd; varying float vDist;
void main(){
  vUv = uv; vCol = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vVd = normalize(-mv.xyz);
  vDist = length(mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,o2=`
varying vec2 vUv; varying vec4 vCol; varying vec3 vN; varying vec3 vVd; varying float vDist;
uniform float uTime, uIntensity;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){
  float f = abs(dot(normalize(vN), normalize(vVd)));
  float edge = pow(f, 1.3);
  float g = pow(clamp(vUv.y, 0.0, 1.0), 1.15);
  float nn = n(vec2(vUv.x * 7.0 + uTime * 0.03, vUv.y * 3.5 - uTime * 0.06)) * 0.5 + 0.5;
  float near = smoothstep(0.4, 4.0, vDist);
  float a = vCol.a * edge * g * nn * near * uIntensity;
  gl_FragColor = vec4(vCol.rgb, a);
}`;class a2{constructor(t){v(this,"lights");v(this,"emitters",[]);v(this,"shafts",[]);v(this,"animators",[]);v(this,"lamps",[]);v(this,"blink",[]);v(this,"shaftGeos",{});v(this,"poolGeos",{});v(this,"shaftMeshes",{});v(this,"poolMeshes",{});v(this,"curGroup","main");v(this,"shaftMat");v(this,"shaftIntensity",1);this.lights=t,this.shaftMat=new qn({vertexShader:r2,fragmentShader:o2,transparent:!0,depthWrite:!1,blending:Wn,side:ze,uniforms:{uTime:{value:0},uIntensity:{value:1}},fog:!1})}addLamp(t,e,n,i,r=0,o){const a=this.lights.addLamp(t,e,n,i,r,o);return this.lamps.push(a),a}addCone(t,e,n,i,r,o,a,l=14,c=!0){var f,m;const h=new Oe(i,r,n,l,1,!0),u=new $e().setFromUnitVectors(new S(0,-1,0),e.clone().normalize()),d=t.clone().addScaledVector(e.clone().normalize(),n/2);h.applyMatrix4(new Wt().compose(d,u,new S(1,1,1))),this.pushColor(h,o,a),((f=this.shaftGeos)[m=this.curGroup]??(f[m]=[])).push(h),c&&this.curGroup==="main"&&this.shafts.push({a:t.clone(),dir:e.clone().normalize(),len:n,radius:(i+r)/2,color:new Pt(o)})}addBeam(t,e,n,i,r=!0){var d,f;const o=[],a=[],l=[],c=[],h=t.map(m=>m.clone().add(e));for(let m=0;m<4;m++){const x=(m+1)%4,g=t[m],p=t[x],y=h[x],M=h[m],b=o.length/3;o.push(g.x,g.y,g.z,p.x,p.y,p.z,y.x,y.y,y.z,M.x,M.y,M.z),a.push(0,1,1,1,1,0,0,0);const T=new S().subVectors(p,g).cross(new S().subVectors(M,g)).normalize();for(let E=0;E<4;E++)l.push(T.x,T.y,T.z);c.push(b,b+1,b+2,b,b+2,b+3)}const u=new Pe;if(u.setAttribute("position",new Kt(o,3)),u.setAttribute("normal",new Kt(l,3)),u.setAttribute("uv",new Kt(a,2)),u.setIndex(c),this.pushColor(u,n,i),((d=this.shaftGeos)[f=this.curGroup]??(d[f]=[])).push(u),r){const m=t.reduce((p,y)=>p.add(y),new S).multiplyScalar(.25),x=t[0].distanceTo(t[1]),g=t[1].distanceTo(t[2]);this.shafts.push({a:m,dir:e.clone().normalize(),len:e.length(),radius:Math.max(x,g)*.4,color:new Pt(n)})}}pushColor(t,e,n){const i=new Pt(e),r=t.attributes.position.count,o=new Float32Array(r*4);for(let a=0;a<r;a++)o[a*4]=i.r,o[a*4+1]=i.g,o[a*4+2]=i.b,o[a*4+3]=n;t.setAttribute("aColor",new De(o,4)),t.index;for(const a of Object.keys(t.attributes))["position","normal","uv","aColor"].includes(a)||t.deleteAttribute(a)}addPool(t,e,n,i,r,o,a=1,l=1,c=0){var m,x;const h=new xn(i*2*a,i*2*l);h.rotateX(-Math.PI/2),c&&h.rotateY(c),h.translate(t,e+.02,n);const u=new Pt(r),d=h.attributes.position.count,f=new Float32Array(d*3);for(let g=0;g<d;g++)f[g*3]=u.r*o,f[g*3+1]=u.g*o,f[g*3+2]=u.b*o;h.setAttribute("color",new De(f,3)),((m=this.poolGeos)[x=this.curGroup]??(m[x]=[])).push(h)}emitter(t,e,n,i=1,r,o){const a={kind:t,pos:e.clone(),dir:r?r.clone().normalize():new S(0,1,0),rate:n,size:i,acc:0,interval:o,next:Math.random()*(o??0),active:!0};return this.emitters.push(a),a}build(t,e){for(const[i,r]of Object.entries(this.shaftGeos)){if(!r.length)continue;const o=e(r.map(l=>l.index?l.toNonIndexed():l));if(!o)continue;const a=new Ot(o,this.shaftMat);a.frustumCulled=!1,a.renderOrder=3,a.name="shaft_"+i,t.add(a),this.shaftMeshes[i]=a}const n=new si({map:qx(),vertexColors:!0,blending:Wn,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});for(const[i,r]of Object.entries(this.poolGeos)){if(!r.length)continue;const o=e(r);if(!o)continue;const a=new Ot(o,n);a.renderOrder=1,a.frustumCulled=!1,a.name="pool_"+i,t.add(a),this.poolMeshes[i]=a}}setVariant(t,e){const n=i=>e&&(i==="main"||i==="sun"&&t==="dusk"||i==="flood"&&t!=="dusk");for(const[i,r]of Object.entries(this.shaftMeshes))r.visible=n(i);for(const[i,r]of Object.entries(this.poolMeshes))r.visible=i==="main"||i==="flood"&&t!=="dusk"||i==="sun";for(const i of this.lamps)i.tag==="flood"&&(i.enabled=t!=="dusk")}update(t,e){this.shaftMat.uniforms.uTime.value=e,this.shaftMat.uniforms.uIntensity.value=this.shaftIntensity;for(const n of this.animators)n(e,t);for(let n=0;n<this.blink.length;n++){const i=this.blink[n],r=.6+n*.37;i.emissiveIntensity=Math.sin(e*r*3+n)>(n%2?.2:-.3)?3.4:.15}}}class l2{constructor(t,e,n){v(this,"b");v(this,"env");v(this,"rng");v(this,"sandbag",[]);v(this,"barrels",[]);v(this,"explosives",[]);v(this,"glass",[]);v(this,"rocks",[]);v(this,"cones",[]);v(this,"stencilCount",0);this.b=t,this.env=e,this.rng=n}stencil(t,e,n={}){const i="st_"+t;return this.b.lib.extra[i]||(this.b.lib.extra[i]=this.b.lib.stencil(e,n),this.stencilCount++),i}sign(t,e,n,i,r,o,a,l,c,h={}){const u=this.stencil(l,c,{w:256,h:Math.max(64,Math.round(256*r/i)),...h});o==="z"?this.b.deco(t,e,n+a*.01,i,r,.02,u,{cast:!1,detail:!0}):this.b.deco(t+a*.01,e,n,.02,r,i,u,{cast:!1,detail:!0})}pane(t,e,n,i,r,o){const a=new xn(i,r),l=new Ot(a,this.b.lib.extra.glass);o==="x"&&(l.rotation.y=Math.PI/2),l.position.set(t,e,n),l.renderOrder=2,this.b.group.add(l);const c=o==="z"?i/2:.04,h=o==="x"?i/2:.04,u=this.b.world.add(t-c,e-r/2,n-h,t+c,e+r/2,n+h,ne.MOVE|ne.GLASS,ut.Glass,"glass"),d={mesh:l,box:u,broken:!1,pos:new S(t,e,n)};return u.ref=d,this.glass.push(d),d}}const rn={containers:[9059114,3099240,4020794,11569710,7238520,13223096,6957604,3817284,10115626]};function Ye(s,t,e,n,i,r,o,a,l,c=[],h,u,d=0,f){const m=s.b,x=[...c].sort((y,M)=>y.a0-M.a0),g=(y,M,b,T)=>{if(M-y<.01||T-b<.01)return;const E=(_,w,L)=>{const R=L===u?f??h:h;t==="x"?m.boxMM(y,_,e-a/2,M,w,e+a/2,L,{color:R}):m.boxMM(e-a/2,_,y,e+a/2,w,M,L,{color:R})};u&&d>b&&d<T?(E(b,d,l),E(d,T,u)):E(b,T,u&&b>=d?u:l)};let p=n;for(const y of x){g(p,y.a0,r,o),g(y.a0,y.a1,r,y.y0),g(y.a0,y.a1,y.y1,o);const M=(y.a0+y.a1)/2,b=y.a1-y.a0,T=y.y1-y.y0,E=(y.y0+y.y1)/2;if(y.glass&&(t==="x"?s.pane(M,E,e,b,T,"z"):s.pane(e,E,M,b,T,"x")),y.frame!==!1&&(y.glass||y.frame)){const w=(L,R,P,D)=>{t==="x"?m.boxMM(L,R,e-a/2-.03,P,D,e+a/2+.03,"steel",{col:!1,color:2829873,detail:!0}):m.boxMM(e-a/2-.03,R,L,e+a/2+.03,D,P,"steel",{col:!1,color:2829873,detail:!0})};w(y.a0,y.y0,y.a1,y.y0+.07),w(y.a0,y.y1-.07,y.a1,y.y1),w(y.a0,y.y0,y.a0+.07,y.y1),w(y.a1-.07,y.y0,y.a1,y.y1),y.glass&&b>1.6&&w(M-.07/2,y.y0,M+.07/2,y.y1),y.glass&&T>1.4&&w(y.a0,E-.07/2,y.a1,E+.07/2)}p=y.a1}g(p,i,r,o)}function be(s,t,e,n,i={}){const r=s.b,o=i.len??12.19,a=2.44,l=2.59,c=i.y??0,h=i.color??s.rng.pick(rn.containers);r.push(t,c,e,n),r.box(0,l/2,0,o,l,a,"corrugated",{color:h,uvJitter:!0,surf:ut.Metal});const u=2764080;for(const x of[-1,1])for(const g of[-1,1])r.deco(x*(o/2-.08),l/2,g*(a/2-.08),.18,l+.02,.18,"steel",{color:u,detail:!0});for(const x of[-1,1])r.deco(0,l-.07,x*(a/2+.01),o-.2,.14,.05,"steel",{color:u,detail:!0}),r.deco(0,.07,x*(a/2+.01),o-.2,.14,.05,"steel",{color:u,detail:!0});for(const x of[-1,1])r.deco(x*(o/2+.01),l-.07,0,.05,.14,a-.2,"steel",{color:u,detail:!0}),r.deco(x*(o/2+.01),.07,0,.05,.14,a-.2,"steel",{color:u,detail:!0});const d=o/2+.03;r.deco(d,l/2,0,.03,l-.3,.04,"steel",{color:u,detail:!0});for(const x of[-.88,-.5,.5,.88])r.cyl(d+.03,l/2,x,.018,.018,l-.34,"steel",6,{color:6975090,detail:!0,col:!1}),r.deco(d+.06,l/2+.05,x,.06,.22,.06,"steel",{color:9080466,detail:!0});const f=i.label??`KST ${Math.floor(1e3+s.rng.next()*8999)}-${Math.floor(s.rng.next()*9)}`,m=s.stencil("ct"+Math.floor(s.rng.next()*6),f,{w:256,h:64,fg:"#e6e2d4"});r.deco(-o/2+1.6,l-.35,a/2+.02,2.2,.28,.02,m,{cast:!1,detail:!0}),r.deco(o/2-2.4,l-.35,-a/2-.02,2.2,.28,.02,m,{cast:!1,detail:!0}),r.pop()}function Rn(s,t,e,n,i=3,r=9342086){const o=s.b;o.push(t,0,e,n),o.extrude([[-.3,0],[.3,0],[.3,.2],[.18,.5],[.1,.82],[-.1,.82],[-.18,.5],[-.3,.2]],i,"concrete",{color:r,uvJitter:!0,surf:ut.Concrete}),o.world.add(...(()=>{const a=new ln(new S(-.3,0,-i/2),new S(.3,.82,i/2)).applyMatrix4(o.matrix);return[a.min.x,a.min.y,a.min.z,a.max.x,a.max.y,a.max.z]})(),ne.ALL,ut.Concrete,"barrier"),o.deco(0,.4,i/2+.005,.5,.12,.01,"hazard",{cast:!1,detail:!0}),o.pop()}function Sc(s,t,e,n,i=3.2,r=3.6){const o=s.b;o.push(t,0,e,n),o.box(0,r/2,0,.55,r,i,"concrete",{color:10131602,uvJitter:!0}),o.box(0,.25,0,1.4,.5,i,"concrete",{color:10131602,uvJitter:!0}),o.deco(0,r-.2,0,.62,.1,i+.04,"steel",{color:3355443,detail:!0}),o.pop()}function Wi(s,t,e,n,i,r,o=.62){const a=s.b,l=.34,c=.2;a.push(t,0,e,n);const h=Math.floor(i/o),u=new Wt,d=new $e,f=new S,m=new S;for(let g=0;g<r;g++)for(let p=0;p<h;p++){const y=g%2*o*.5;m.set(-i/2+(p+.5)*o+y-(g%2,0),c*(g+.5),(s.rng.next()-.5)*.05),!(m.x>i/2)&&(d.setFromEuler(new yn((s.rng.next()-.5)*.1,(s.rng.next()-.5)*.14,(s.rng.next()-.5)*.08)),f.set(o*.5*(.95+s.rng.next()*.1),c*.55,l*.5),u.compose(m.clone().applyMatrix4(a.matrix.clone()),d.clone().premultiply(new $e().setFromRotationMatrix(a.matrix)),f),s.sandbag.push(u.clone()))}const x=new ln(new S(-i/2,0,-l/2),new S(i/2,c*r,l/2)).applyMatrix4(a.matrix);a.world.add(x.min.x,x.min.y,x.min.z,x.max.x,x.max.y,x.max.z,ne.ALL,ut.Sand,"sandbags"),a.pop()}function en(s,t,e,n,i,r,o=16777215){const a=s.b;a.push(t,e,n,r),a.box(0,i/2,0,i,i,i,"wood",{color:o,uvJitter:!0,surf:ut.Wood});const l=.07,c=4864550;for(const d of[-1,1])for(const f of[-1,1])a.deco(d*(i/2-l/2),i/2,f*(i/2-l/2),l,i+.02,l,"wood",{color:c,detail:!0});for(const d of[l/2,i-l/2])a.deco(0,d,i/2+.005,i,l,.02,"wood",{color:c,detail:!0}),a.deco(0,d,-i/2-.005,i,l,.02,"wood",{color:c,detail:!0}),a.deco(i/2+.005,d,0,.02,l,i,"wood",{color:c,detail:!0}),a.deco(-i/2-.005,d,0,.02,l,i,"wood",{color:c,detail:!0});const h=new S(-i/2+l,l,i/2+.012),u=new S(i/2-l,i-l,i/2+.012);a.rod(a.toWorld(h.x,h.y,h.z),a.toWorld(u.x,u.y,u.z),.035,"wood",4,{color:c,detail:!0}),a.pop()}function hu(s,t,e,n,i){const r=s.b;r.push(t,e,n,i),r.box(0,.17,0,.7,.34,.32,"paint",{color:5200442,uvJitter:!0,surf:ut.Metal}),r.deco(0,.35,0,.72,.03,.34,"paint",{color:4015664,detail:!0}),r.deco(0,.4,0,.06,.05,.12,"steel",{color:2236962,detail:!0}),r.pop()}function ii(s,t,e,n,i=0,r=12098152){const o=s.b;o.push(t,0,e,n);for(const a of[-.5,0,.5])o.box(a,.07,0,.12,.1,1,"wood",{color:11178096,surf:ut.Wood,col:!1,detail:!0});for(let a=0;a<6;a++)o.deco(0,.14,-.45+a*.18,1.2,.03,.12,"wood",{color:11573876,detail:!0});if(i>0){for(let a=0;a<i;a++)o.box(0,.16+.3+a*.6,0,1.12,.6,.92,"paint",{color:a%2?r:11046236,uvJitter:!0,surf:ut.Wood});o.deco(0,.16+i*.3,0,1.14,i*.6,.94,"rubber",{color:12633544,cast:!1,detail:!0})}else o.world.add(...(()=>{const a=new ln(new S(-.6,0,-.5),new S(.6,.16,.5)).applyMatrix4(o.matrix);return[a.min.x,a.min.y,a.min.z,a.max.x,a.max.y,a.max.z]})(),ne.MOVE,ut.Wood);o.pop()}let Ga=null;function kd(){if(Ga)return Ga;const s=[],t=(r,o)=>{s.push(new at(r,o))};t(0,0),t(.255,0),t(.28,.02),t(.28,.07),t(.262,.09),t(.262,.27),t(.275,.29),t(.275,.33),t(.262,.35),t(.262,.53),t(.275,.55),t(.275,.59),t(.262,.61),t(.262,.79),t(.28,.82),t(.28,.87),t(.26,.89),t(.22,.89),t(.215,.87),t(.12,.87),t(.1,.89),t(0,.89);const e=new xc(s,20),n=e.attributes.position.count,i=new Float32Array(n*3).fill(1);return e.setAttribute("color",new De(i,3)),Ga=e,e}function Bn(s,t,e,n,i=0){const r=s.b,o=new Wt().compose(new S(t,0,e),new $e().setFromEuler(new yn(0,s.rng.next()*6.28,i)),new S(1,1,1));s.barrels.push({m:o,color:new Pt(n)}),r.world.add(t-.27,0,e-.27,t+.27,.89,e+.27,ne.ALL,ut.Metal,"barrel")}function Fn(s,t,e,n=0){const i=kd().clone(),r=i.attributes.color,o=i.attributes.position,a=new Pt(11739930),l=new Pt(15119394);for(let d=0;d<o.count;d++){const f=o.getY(d),m=f>.35&&f<.5?l:a;r.setXYZ(d,m.r,m.g,m.b)}const c=new Ot(i,s.b.lib.mats.paint);c.position.set(t,n,e),c.rotation.y=s.rng.next()*6.28,c.castShadow=!0,c.receiveShadow=!0,s.b.group.add(c);const h=s.b.world.add(t-.27,n,e-.27,t+.27,n+.89,e+.27,ne.ALL,ut.Metal,"explosive"),u={mesh:c,box:h,hp:40,pos:new S(t,n+.45,e),alive:!0};h.ref=u,s.explosives.push(u),s.b.deco(t,n+.9,e,.001,.001,.001,"paint",{cast:!1})}function Oi(s,t,e,n,i,r=.9,o=3,a=4){const l=s.b;l.push(t,0,e,n);const h=Math.max(1,Math.round(i/2)),u=i/h,d=2902643,f=13131804;for(let m=0;m<=h;m++)for(const x of[-1,1])l.deco(-i/2+m*u,o/2,x*(r/2-.03),.06,o,.06,"paint",{color:d,detail:!0});for(let m=0;m<a;m++){const x=.15+m*(o-.3)/(a-1);for(let g=0;g<h;g++){l.deco(-i/2+(g+.5)*u,x,0,u-.02,.05,r,"paint",{color:f,detail:!0});const p=s.rng;let y=-i/2+g*u+.15;for(;y<-i/2+(g+1)*u-.35&&m<a;){if(p.chance(.18)){y+=.4;continue}const M=.3+p.next()*.35,b=.2+p.next()*.3,T=p.next(),E=T<.4?11046236:T<.65?5200442:T<.85?6975090:10107690;l.deco(y+M/2,x+.025+b/2,(p.next()-.5)*.15,M,b,r*.7,T<.4?"wood":"paint",{color:E,detail:!0,uvJitter:!0}),y+=M+.06}}}l.world.add(...(()=>{const m=new ln(new S(-i/2,0,-r/2),new S(i/2,o,r/2)).applyMatrix4(l.matrix);return[m.min.x,m.min.y,m.min.z,m.max.x,m.max.y,m.max.z]})(),ne.MOVE|ne.BULLET,ut.Metal,"shelf"),l.pop()}function ti(s,t,e=.12,n=4872778,i){const r=s.b,o=t.map(a=>new S(...a));for(let a=0;a<o.length-1;a++){r.rod(o[a],o[a+1],e,"steel",10,{color:n,detail:!1,cast:!1});const l=o[a].distanceTo(o[a+1]),c=o[a+1].clone().sub(o[a]).normalize();for(let h=1.5;h<l-.3;h+=3){const u=o[a].clone().addScaledVector(c,h);r.rod(u.clone().addScaledVector(c,-.04),u.clone().addScaledVector(c,.04),e*1.35,"steel",8,{color:3356216,detail:!0,cast:!1})}}for(let a=1;a<o.length-1;a++)r.sphere(o[a].x,o[a].y,o[a].z,e*1.02,"steel",{color:n,cast:!1});if(i==="floor")for(let a=0;a<o.length-1;a++){const l=o[a].distanceTo(o[a+1]);for(let c=1;c<l;c+=2.5){const h=o[a].clone().lerp(o[a+1],c/l);r.deco(h.x,h.y/2,h.z,.06,h.y,.06,"steel",{color:2961459,detail:!0})}}}function Ha(s,t,e,n=.5,i=.025,r="cable"){const o=new S(...t),a=new S(...e),l=[];for(let c=0;c<=8;c++){const h=c/8,u=o.clone().lerp(a,h);u.y-=Math.sin(h*Math.PI)*n,l.push(u)}s.b.tube(l,i,r,{cast:!1,seg:24,detail:!0})}function wi(s,t,e,n,i,r,o,a,l="tread",c=5593437,h=!0){const u=s.b,d=r/o,f=a/o,m=n==="+x"?1:n==="-x"?-1:0,x=n==="+z"?1:n==="-z"?-1:0;for(let y=0;y<o;y++){const M=t+m*(y+.5)*f,b=e+x*(y+.5)*f,T=(y+1)*d,E=m!==0?f:i,_=x!==0?f:i;u.world.add(M-E/2,0,b-_/2,M+E/2,T,b+_/2,ne.ALL,ut.Metal,"stairs"),u.deco(M,T-.03,b,E,.06,_,l,{color:c,detail:!1,uvJitter:!1}),u.deco(M,T/2-.02,b,E-.01,T-.05,_-.01,"steel",{color:3159098,cast:y%3===0})}const g=new S(t,0,e),p=new S(t+m*a,r,e+x*a);for(const y of[-1,1]){const M=new S(x!==0?y*(i/2+.03):0,0,m!==0?y*(i/2+.03):0);u.rod(g.clone().add(M).setY(.1),p.clone().add(M).setY(r+.12),.08,"steel",6,{color:2435115,cast:!1})}if(h)for(const y of[-1,1]){const M=new S(x!==0?y*(i/2+.05):0,0,m!==0?y*(i/2+.05):0),b=g.clone().add(M),T=p.clone().add(M);u.rod(b.clone().setY(1),T.clone().setY(r+1),.025,"steel",6,{color:13148702,cast:!1,detail:!0}),u.rod(b.clone().setY(.55),T.clone().setY(r+.55),.02,"steel",6,{color:13148702,cast:!1,detail:!0});for(let E=0;E<=o;E+=3){const _=E/o,w=b.clone().lerp(T,_);u.deco(w.x,w.y+.5-0,w.z,.04,1,.04,"steel",{color:13148702,detail:!0})}}}function As(s,t,e,n,i,r,o=1.1,a=13148702){const l=s.b,c=new S(t,r,e),h=new S(n,r,i),u=c.distanceTo(h),d=h.clone().sub(c).normalize(),f=Math.max(1,Math.round(u/1.6));for(let g=0;g<=f;g++){const p=c.clone().lerp(h,g/f);l.deco(p.x,r+o/2,p.z,.05,o,.05,"steel",{color:a,detail:!0})}l.rod(c.clone().setY(r+o),h.clone().setY(r+o),.03,"steel",6,{color:a,detail:!0,cast:!1}),l.rod(c.clone().setY(r+o*.5),h.clone().setY(r+o*.5),.02,"steel",6,{color:a,detail:!0,cast:!1}),Math.abs(d.x)>Math.abs(d.z)?l.deco((t+n)/2,r+.07,(e+i)/2,u,.14,.03,"steel",{color:3159098,detail:!0}):l.deco((t+n)/2,r+.07,(e+i)/2,.03,.14,u,"steel",{color:3159098,detail:!0});const x=.05;l.world.add(Math.min(t,n)-x,r,Math.min(e,i)-x,Math.max(t,n)+x,r+o,Math.max(e,i)+x,ne.MOVE,ut.Metal,"railing")}function wc(s,t,e,n,i,r){s.pushEuler(t,e,n,Math.PI/2,0,0),s.cyl(0,0,0,i,i,r,"rubber",16,{col:!1,color:1447446}),s.cyl(0,r*.52,0,i*.55,i*.55,.04,"steel",12,{col:!1,color:5593437,detail:!0}),s.cyl(0,-r*.52,0,i*.55,i*.55,.04,"steel",12,{col:!1,color:5593437,detail:!0}),s.pop()}function Oo(s,t,e,n,i={}){const r=s.b,o=i.color??4870710,a=i.burnt??!1,l=a?2038810:o;r.push(t,0,e,n),i.tilt&&r.pushEuler(0,0,0,0,0,i.tilt),r.box(0,.75,0,7.4,.28,1.5,"steel",{color:1908513,col:!1}),r.box(2.5,1.9,0,2,1.9,2.3,"paint",{color:l,col:!1,uvJitter:!0}),r.box(3.35,1.1,0,.7,.9,2.3,"paint",{color:l,col:!1}),r.box(3.7,.95,0,.25,.5,2,"steel",{color:2237478,col:!1}),r.deco(3.46,2.25,0,.04,.85,1.9,"paint",{color:a?328965:1714736,cast:!1}),r.deco(2.5,2.35,1.16,1.4,.7,.03,"paint",{color:1714736,cast:!1}),r.deco(2.5,2.35,-1.16,1.4,.7,.03,"paint",{color:1714736,cast:!1}),r.box(-1.15,1.15,0,4.6,.12,2.4,"wood",{color:5917234,col:!1});for(const u of[-1,1])r.deco(-1.15,1.55,u*1.2,4.6,.8,.08,"steel",{color:l,cast:!0});if(a)for(let u=0;u<4;u++)r.rod(new S(...r.toWorld(-3.2+u*1.4,1.2,-1.15).toArray()),new S(...r.toWorld(-3.2+u*1.4,3.2,-.9).toArray()),.04,"steel",5,{color:2104344,cast:!1});else r.box(-1.15,2.55,0,4.7,1.6,2.4,"burlap",{color:5857343,col:!1,uvJitter:!0}),r.deco(-1.15,3.38,0,4.7,.06,2.2,"burlap",{color:5857343});for(const u of[3,-.7,-2.5])for(const d of[-1.05,1.05])wc(r,u,.55,d,.55,.38);a||(r.deco(3.82,1.15,.8,.06,.18,.28,"lampWarm",{cast:!1}),r.deco(3.82,1.15,-.8,.06,.18,.28,"lampWarm",{cast:!1})),i.tilt&&r.pop(),r.pop();const c=new ln(new S(-3.7,.2,-1.2),new S(3.9,2.9,1.2)),h=new Wt().makeRotationY(n).setPosition(t,0,e);c.applyMatrix4(h),r.world.add(c.min.x,c.min.y,c.min.z,c.max.x,c.max.y,c.max.z,ne.ALL,ut.Metal,"truck"),a&&s.env.emitter("smoke",new S(t+Math.cos(n)*3,2.2,e-Math.sin(n)*3),4,1.3)}function Tc(s,t,e,n,i={}){const r=s.b,o=i.burnt?2170396:i.color??5660735,a=i.y??0;r.push(t,a,e,n),r.pushEuler(0,0,0,0,0,0);const l=[[-3.4,.5],[3,.5],[3.6,.95],[3.6,1.55],[2.2,2.05],[-3.4,2.05]];r.pushEuler(0,0,0,0,Math.PI/2,0),r.extrude(l.map(([h,u])=>[h,u]),2.9,"paint",{color:o,col:!1,uvJitter:!0}),r.pop(),r.pop(),r.box(0,.55,0,6.8,.2,3,"steel",{color:1579548,col:!1});for(const h of[-1,1])r.deco(0,1.3,h*1.47,6.2,.8,.07,"steel",{color:3093552,detail:!0});i.turret!==!1&&(r.cyl(-.4,2.2,0,.9,1,.3,"paint",16,{color:o,col:!1}),r.box(-.4,2.55,0,1.5,.45,1.3,"paint",{color:o,col:!1}),r.rod(new S(...r.toWorld(.2,2.62,.3).toArray()),new S(...r.toWorld(2.6,2.68,.3).toArray()),.07,"steel",8,{color:1579548,cast:!0}),r.rod(new S(...r.toWorld(.1,2.5,-.3).toArray()),new S(...r.toWorld(1.9,2.52,-.3).toArray()),.04,"steel",8,{color:1579548,cast:!1}));for(const h of[-2.4,-.8,.8,2.4])for(const u of[-1.6,1.6])wc(r,h,.6,u,.6,.5);r.deco(-2,2.1,0,.9,.08,.9,"steel",{color:2830124,detail:!0}),r.pop();const c=new ln(new S(-3.5,a,-1.6),new S(3.7,a+2.7,1.6));c.applyMatrix4(new Wt().makeRotationY(n).setPosition(t,0,e)),r.world.add(c.min.x,c.min.y,c.min.z,c.max.x,c.max.y,c.max.z,ne.ALL,ut.Metal,"apc"),i.burnt&&s.env.emitter("smoke",new S(t,a+2.5,e),5,1.5)}function Rr(s,t,e,n,i=6975314,r=!1){const o=s.b,a=r?1907481:i;o.push(t,0,e,n),o.box(0,.75,0,3.9,.5,1.7,"paint",{color:a,col:!1,uvJitter:!0}),o.box(.9,1.15,0,1.4,.4,1.6,"paint",{color:a,col:!1}),o.box(-.3,1.45,0,.1,.9,1.6,"paint",{color:a,col:!1}),o.box(-1.2,1.1,0,1.4,.7,1.6,"paint",{color:a,col:!1}),o.deco(.2,1.1,0,.7,.2,1.3,"rubber",{color:2236962});for(const c of[1.25,-1.25])for(const h of[-.85,.85])wc(o,c,.4,h,.4,.3);r||(o.deco(1.97,.9,.55,.05,.16,.2,"lampWarm",{cast:!1}),o.deco(1.97,.9,-.55,.05,.16,.2,"lampWarm",{cast:!1})),o.pop();const l=new ln(new S(-2,.1,-.95),new S(2,1.9,.95)).applyMatrix4(new Wt().makeRotationY(n).setPosition(t,0,e));o.world.add(l.min.x,l.min.y,l.min.z,l.max.x,l.max.y,l.max.z,ne.ALL,ut.Metal,"jeep"),r&&s.env.emitter("smoke",new S(t,1.4,e),3,1)}function c2(s,t,e,n){const i=s.b;i.push(t,0,e,n),i.box(0,.8,0,2.6,1.3,1.2,"paint",{color:12945948,uvJitter:!0,surf:ut.Metal}),i.box(0,.1,0,2.8,.2,1.4,"steel",{color:2237478,col:!1});for(let o=0;o<5;o++)i.deco(-.9+o*.45,1,.61,.32,.5,.03,"steel",{color:1381911,detail:!0});i.cyl(1,1.9,-.3,.07,.07,1,"steel",8,{color:1710618,col:!1,detail:!0}),i.deco(1.2,1.2,.61,.5,.4,.03,"paint",{color:2042402,detail:!0});const r=new Ot(new nn(.06,.06,.03),s.b.lib.extra.ledGreen);r.position.copy(i.toWorld(1.05,1.22,.63)),r.rotation.y=n,s.b.group.add(r),i.pop(),s.env.emitter("smoke",i.toWorld(1,2.4,-.3),.6,.5)}function Va(s,t,e,n,i=1,r=2,o=!0){const a=s.b;if(a.push(t,0,e,n),a.box(0,r/2,0,i,r,.5,"paint",{color:5857386,uvJitter:!0,surf:ut.Metal}),a.deco(0,r/2,.255,i-.1,r-.1,.02,"paint",{color:5001818,detail:!0}),a.deco(i/2-.12,r*.55,.275,.05,.14,.04,"steel",{color:10066329,detail:!0}),o){const l=["ledGreen","ledRed","ledAmber"];for(let c=0;c<3;c++){const h=s.b.lib.extra[l[(c+Math.floor(s.rng.next()*3))%3]],u=new Ot(new nn(.05,.05,.02),h);u.position.copy(a.toWorld(-i/2+.15+c*.12,r*.8,.27)),u.rotation.y=n,s.b.group.add(u)}}a.pop()}function Od(s,t,e,n=3.3,i=4.6,r=10133658){const o=s.b;o.cyl(t,i/2,e,n,n,i,"steel",28,{color:r,surf:ut.Metal,uvJitter:!0}),o.cyl(t,i+.2,e,n*.92,n,.4,"steel",28,{color:r,col:!1}),o.cyl(t,i*.18,e,n*1.01,n*1.01,.5,"steel",28,{color:5978658,col:!1});for(let l=0;l<3;l++)o.cyl(t,.9+l*1.4,e,n*1.012,n*1.012,.09,"steel",28,{color:7106924,col:!1,detail:!0});o.deco(t+n-.02,i/2,e+.5,.05,i,.04,"steel",{color:3355443,detail:!0}),o.deco(t+n-.02,i/2,e-.1,.05,i,.04,"steel",{color:3355443,detail:!0});for(let l=.4;l<i;l+=.35)o.deco(t+n-.02,l,e+.2,.04,.03,.6,"steel",{color:3355443,detail:!0});const a=s.stencil("flam","BRENNBAR",{w:256,h:64,fg:"#d9c23a"});o.deco(t-n*.99*0,2.4,e-n-.02,2.4,.5,.02,a,{cast:!1,detail:!0})}function Yi(s,t,e,n,i=3103290){const r=s.b;r.push(t,0,e,n),r.box(0,.62,0,1.9,1.15,1,"paint",{color:i,uvJitter:!0,surf:ut.Metal}),r.deco(0,1.2,0,2,.08,1.1,"paint",{color:2236962,detail:!0}),r.deco(-.6,.12,.55,.15,.2,.1,"rubber",{color:1118481}),r.deco(.6,.12,.55,.15,.2,.1,"rubber",{color:1118481}),r.pop()}function rs(s,t,e,n=4){const i=s.b;for(let r=0;r<n;r++){i.pushEuler(t+(s.rng.next()-.5)*.06,.17+r*.3,e+(s.rng.next()-.5)*.06,0,0,0);const o=new yc(.3,.14,8,16);o.rotateX(Math.PI/2),i.geo(o,"rubber",{color:1184274,cast:!0}),i.pop()}i.world.add(t-.45,0,e-.45,t+.45,.3*n+.05,e+.45,ne.ALL,ut.Metal,"tires")}function h2(s,t,e){const n=new Wt().compose(new S(t,0,e),new $e().setFromEuler(new yn(0,s.rng.next()*6,0)),new S(1,1,1));s.cones.push({m:n,color:new Pt(15228956)})}function Ti(s,t,e,n,i=10,r=7828847){for(let o=0;o<i;o++){const a=s.rng.next()*6.28,l=Math.sqrt(s.rng.next())*n,c=.1+s.rng.next()*.35,h=new Wt().compose(new S(t+Math.cos(a)*l,c*.3,e+Math.sin(a)*l),new $e().setFromEuler(new yn(s.rng.next()*3,s.rng.next()*3,s.rng.next()*3)),new S(c*(.7+s.rng.next()*.8),c*.7,c*(.7+s.rng.next()*.8)));s.rocks.push(h)}}function u2(s,t,e,n,i,r=2.4,o=!0){const a=s.b,l=new S(t,0,e),c=new S(n,0,i),h=l.distanceTo(c),u=Math.max(1,Math.round(h/3));for(let x=0;x<=u;x++){const g=l.clone().lerp(c,x/u);a.deco(g.x,r/2,g.z,.08,r,.08,"steel",{color:4869714,detail:!0})}const d=l.clone().lerp(c,.5),f=Math.atan2(c.x-l.x,c.z-l.z);if(a.push(d.x,0,d.z,f),a.deco(0,r/2,0,.02,r,h,"chain",{cast:!1,detail:!0}),a.pop(),a.rod(new S(t,r,e),new S(n,r,i),.025,"steel",6,{color:4869714,detail:!0,cast:!1}),o){const x=[],g=Math.floor(h/.5);for(let p=0;p<=g*6;p++){const y=p/(g*6),M=l.clone().lerp(c,y),b=y*g*Math.PI*2;x.push(new S(M.x+Math.cos(b)*.22*Math.cos(f),r+.22+Math.sin(b)*.22,M.z-Math.cos(b)*.22*Math.sin(f)))}a.tube(x,.008,"steel",{color:7830656,seg:x.length,tension:0,detail:!0,cast:!1})}const m=.1;s.b.world.add(Math.min(t,n)-m,0,Math.min(e,i)-m,Math.max(t,n)+m,r,Math.max(e,i)+m,ne.MOVE,ut.Metal,"fence")}function Bd(s,t,e,n,i,r={}){const o=s.b,a=s.env,l=r.color??16758891,c=e-i;o.deco(t,e-i/2,n,.025,i,.025,"steel",{color:1710618,detail:!0,cast:!1}),o.cyl(t,c+.05,n,.1,.45,.3,"paint",16,{color:2764080,col:!1,cast:!1,detail:!0}),o.cyl(t,c-.12,n,.14,.14,.08,r.cold?"lampCold":"lampWarm",10,{col:!1,cast:!1}),a.addLamp(new S(t,c-.3,n),l,r.intensity??90,r.range??18,r.flicker??0);const h=r.floorY??0,u=c-.2-h;a.addCone(new S(t,c-.15,n),new S(0,-1,0),Math.min(u,12),.12,Math.min(u,12)*.55,l,r.coneAlpha??.09),a.addPool(t,h,n,Math.min(u,12)*.55*1.15,l,.28)}function Cr(s,t,e,n,i,r,o={}){const a=s.b,l=i==="x"?r:0,c=i==="z"?r:0;a.deco(t+l*.1,e,n+c*.1,l!==0?.2:.34,.2,c!==0?.2:.34,"steel",{color:2829873,detail:!0,cast:!1}),a.deco(t+l*.21,e,n+c*.21,l!==0?.04:.28,.14,c!==0?.04:.28,o.cold?"lampCold":"lampWarm",{cast:!1});const h=o.color??(o.cold?13625087:16756848);s.env.addLamp(new S(t+l*.9,e-.1,n+c*.9),h,o.intensity??40,o.range??12,o.flicker??0)}function On(s,t,e,n,i,r,o=120){const a=s.b;a.cyl(t,n/2,e,.1,.16,n,"steel",8,{color:3882820,col:!0});const l=Math.atan2(i-t,r-e);a.push(t,n,e,l),a.deco(0,0,0,1.2,.08,.1,"steel",{color:2829873,detail:!0});for(const g of[-.4,0,.4])a.deco(g,0,.2,.3,.22,.22,"steel",{color:2237478,detail:!0}),a.deco(g,0,.32,.26,.18,.03,"lampCold",{cast:!1});a.pop();const c=i-t,h=r-e,u=Math.hypot(c,h)||1,d=new S(t+c/u*9,0,e+h/u*9),f=new S(t+c/u*.5,n-.2,e+h/u*.5);s.env.addLamp(f,14674687,o,30,0,"flood");const m=d.clone().sub(f),x=s.env.curGroup;s.env.curGroup="flood",s.env.addCone(f,m,m.length(),.1,6.5,13623551,.05,16,!1),s.env.addPool(d.x,0,d.z,8,13623551,.22),s.env.curGroup=x}function Ns(s,t,e,n,i){const r=s.b;r.push(t,0,e,n),r.box(0,.74,0,1.8,.05,.8,"wood",{color:9276806,surf:ut.Wood,col:!1}),r.box(-.8,.37,0,.05,.74,.75,"steel",{color:4212042,col:!1}),r.box(.8,.37,0,.05,.74,.75,"steel",{color:4212042,col:!1}),r.world.add(...(()=>{const o=new ln(new S(-.9,0,-.4),new S(.9,.78,.4)).applyMatrix4(r.matrix);return[o.min.x,o.min.y,o.min.z,o.max.x,o.max.y,o.max.z]})(),ne.MOVE|ne.BULLET,ut.Wood);for(const o of[-.45,.45])r.deco(o,.9,-.2,.55,.32,.03,i,{cast:!1}),r.deco(o,.9,-.225,.6,.37,.025,"paint",{color:1118481,cast:!1}),r.deco(o,.78,-.2,.08,.04,.08,"paint",{color:1118481,cast:!1});r.pop()}const Gn=-35.5,An=7.5,ql=-19.5,Gd=19.5,es=11,gn=4.2,co=13618114,ir=9148818;function d2(s){const t={playerSpawn:{x:-22,z:3,yaw:-Math.PI/2},spawns:[],patrol:[],menuPath:[],menuLook:[]};return f2(s),p2(s),m2(s),g2(s),v2(s),y2(s,t),S2(s,t),w2(s,t),T2(s,t),E2(s),A2(s),C2(t),t}function f2(s){const t=(e,n)=>{const i=document.createElement("canvas");i.width=128,i.height=72;const r=i.getContext("2d"),o=new ds(i);o.colorSpace=qe;const a=new Ce({color:329223,emissive:16777215,emissiveMap:o,emissiveIntensity:1.7,roughness:.3,metalness:0});a.userData={env:.2},s.b.lib.extra[e]=a;let l=0;s.env.animators.push((c,h)=>{l+=h,!(l<.12)&&(l=0,n(r,c),o.needsUpdate=!0)}),n(r,0)};t("screenRadar",(e,n)=>{e.fillStyle="#031a0e",e.fillRect(0,0,128,72),e.strokeStyle="#1fbf5c",e.lineWidth=1;for(let o=10;o<=30;o+=10)e.beginPath(),e.arc(64,36,o,0,6.3),e.stroke();e.beginPath(),e.moveTo(34,36),e.lineTo(94,36),e.moveTo(64,6),e.lineTo(64,66),e.stroke();const i=n*2,r=e.createLinearGradient(64,36,64+Math.cos(i)*30,36+Math.sin(i)*30);r.addColorStop(0,"rgba(60,255,120,0.9)"),r.addColorStop(1,"rgba(60,255,120,0)"),e.strokeStyle=r,e.lineWidth=2,e.beginPath(),e.moveTo(64,36),e.lineTo(64+Math.cos(i)*30,36+Math.sin(i)*30),e.stroke(),e.fillStyle="#9dffbf";for(let o=0;o<4;o++){const a=o*1.7+.4,l=12+o*5;e.fillRect(64+Math.cos(a)*l,36+Math.sin(a)*l,2,2)}}),t("screenText",(e,n)=>{e.fillStyle="#04101c",e.fillRect(0,0,128,72),e.fillStyle="#58b4ff",e.font="7px monospace";for(let i=0;i<9;i++){const r=20+(Math.sin(i*3.1+Math.floor(n*.7))+1)*40;e.fillRect(6,6+i*7,r,3)}e.fillStyle="#ffae3a",e.fillRect(6,66,30+(Math.sin(n)+1)*40,3)}),t("screenCam",(e,n)=>{e.fillStyle="#10181a",e.fillRect(0,0,128,72),e.fillStyle="#2a3a3c";for(let i=0;i<6;i++)e.fillRect(10+i*18,20+i*7%20,12,40-i*7%20);e.fillStyle="rgba(160,255,200,0.15)";for(let i=0;i<72;i+=3)e.fillRect(0,i,128,1);e.fillStyle="#e44",e.beginPath(),e.arc(8,8,3,0,6.3),Math.floor(n*1.5)%2&&e.fill()})}function p2(s){const t=s.b;for(let r=-44;r<62;r+=26)for(let o=-46;o<46;o+=23)t.boxMM(r,-.3,o,Math.min(r+26,62),-.02,Math.min(o+23,46),"asphalt",{col:!1,cast:!1});for(let r=Gn-.5;r<An+.5;r+=22)t.boxMM(r,-.3,ql-.5,Math.min(r+22,An+.5),0,Gd+.5,"floor",{col:!1,cast:!1,color:14276303});const e=9075300;for(const[r,o,a,l]of[[-40,-42,-36,42],[-40,-42,58,-40.4],[-40,40.4,58,42],[56.4,-42,58,42]])t.boxMM(r,-.025,o,a,0,l,"dirt",{col:!1,cast:!1,color:e});const n=(r,o,a,l,c=.15,h=14209716)=>{t.boxMM(Math.min(r,a)-(r===a?c/2:0),.004,Math.min(o,l)-(o===l?c/2:0),Math.max(r,a)+(r===a?c/2:0),.014,Math.max(o,l)+(o===l?c/2:0),"paint",{col:!1,cast:!1,color:h})};n(9,-9,56,-9),n(9,9,56,9),n(30,-9,30,9,.15,14725152);for(let r=0;r<6;r++)n(12+r*3,14,12+r*3,20,.12);for(let r=0;r<6;r++)n(12+r*3,-20,12+r*3,-14,.12);t.boxMM(An-.4,.004,-6,An+.6,.016,6,"hazard",{col:!1,cast:!1});const i=14725152;n(Gn+1.4,-16.5,Gn+1.4,16,.14,i),n(Gn+1.4,16,-14,16,.14,i),n(-10,-9,3,-9,.14,i),n(-10,9,3,9,.14,i),s.sign(-8,.02,0,3.2,1.2,"z",1,"f1","SEKTOR B-3",{fg:"#d9c23a",bg:null})}function m2(s){const t=s.b,e=s.env,n=.5,i=(h,u,d=5.4,f=8.4)=>({a0:h,a1:u,y0:d,y1:f,glass:!0});Ye(s,"z",7.75,-20.25,20.25,0,es,n,"concrete",[{a0:-6,a1:6,y0:0,y1:6.5,frame:!1},{a0:12.5,a1:14.1,y0:0,y1:2.4,frame:!0},i(-18,-14),i(-11.5,-7.5),i(8,12),i(15,18.5)],co,"corrugated",3.2,ir),Ye(s,"x",-19.75,-36.25,8.25,0,es,n,"concrete",[{a0:-17,a1:-13.8,y0:1.2,y1:3.8,frame:!0},i(-34,-29.5),i(-27,-22.5),i(-11,-6.5),i(-4,.5),i(3,7)],co,"corrugated",3.2,ir),Ye(s,"x",19.75,-36.25,8.25,0,es,n,"concrete",[{a0:-9.5,a1:-6.5,y0:0,y1:3,frame:!0},i(-34,-28,5.4,9),i(-26,-20,5.4,9),i(-18,-12,5.4,9),i(-4,2,5.4,9),i(3.5,7,5.4,9)],co,"corrugated",3.2,ir),Ye(s,"z",-35.75,-20.25,20.25,0,es,n,"concrete",[{a0:-1.2,a1:1.2,y0:0,y1:2.5,frame:!0},i(-17,-11,5.4,9),i(-8.5,-3.5,5.4,9),i(3.5,8.5,5.4,9),i(11,17,5.4,9)],co,"corrugated",3.2,ir),t.boxMM(An+.5,0,-20.3,An+.62,.35,20.3,"concrete",{col:!1,color:8947328,detail:!0});for(const h of[-6.15,6.15])t.box(An+.25,3.5,h,.8,7,.4,"steel",{color:3159610,col:!0});t.box(An+.25,6.8,0,.8,.7,12.7,"steel",{color:3159610,col:!1});for(let h=0;h<6;h++)t.deco(An+.05,7.25+h*.5,0,.12,.42,11.8,"corrugated",{color:6318700,detail:!0});const r=s.stencil("hang","HANGAR 3",{w:256,h:64,fg:"#e2dccb"});t.deco(An+.52,9.2,0,.02,1.3,5.2,r,{cast:!1});const o=Math.atan2(1.6,20),a=Math.hypot(20,1.6)+.5;for(const h of[-1,1])t.pushEuler((Gn+An)/2-.5,11.9,h*10,h*o,0,0),t.box(0,0,0,45.5,.3,a,"corrugated",{color:5002586,col:!1}),t.pop();for(const h of[Gn-.25,An+.25])t.pushEuler(h,0,0,0,Math.PI/2,0),t.extrude([[-20.25,es],[20.25,es],[0,es+1.65]],.5,"corrugated",{color:ir,col:!1}),t.pop();for(const h of[-1,1])t.boxMM(Gn-.6,10.9,h*20.25-.2,An+.6,11.4,h*20.25+.2,"steel",{col:!1,color:3028024,cast:!1});const l=new S(-4,9.9,-20);t.box(l.x,l.y,l.z-.12,2.6,2.6,.3,"steel",{color:3357246,col:!1});const c=new de;for(let h=0;h<4;h++){const u=new Ot(new nn(1.1,.22,.02),s.b.lib.mats.steel);u.position.set(.55,0,0);const d=new de;d.rotation.z=h*Math.PI/2,d.add(u),c.add(d)}c.position.set(l.x,l.y,l.z+.08),t.group.add(c),e.animators.push(h=>{c.rotation.z=h*3.2}),e.emitter("steam",new S(-4,12,-20.5),0,1)}function g2(s){const t=s.b,e=s.env,n=[-33,-27,-21,-15,-9,-3,3,6.8],i=2764852,r=w=>11.1+(1-Math.abs(w)/20)*1.6-.25,o=9.7;for(const w of n){t.box(w,o,0,.28,.32,39.6,"steel",{color:i,col:!1});const L=[-19.5,-14.6,-9.75,-4.9,0,4.9,9.75,14.6,19.5];for(let R=0;R<L.length-1;R++){const P=new S(w,r(L[R]),L[R]),D=new S(w,r(L[R+1]),L[R+1]);t.rod(P,D,.11,"steel",6,{color:i,cast:!1});const O=new S(w,o,L[R]),N=new S(w,o,L[R+1]);Math.abs(L[R])<18&&t.rod(L[R]<0?O:N,L[R]<0?D:P,.06,"steel",5,{color:i,cast:!1,detail:!0}),R>0&&t.rod(O,P,.07,"steel",5,{color:i,cast:!1,detail:!0})}}for(const w of[-1,1])for(let L=1;L<=4;L++){const R=w*L*4.6;t.box(-14,r(R)+.05,R,44,.14,.2,"steel",{color:i,col:!1,cast:!1,detail:!0})}const a=8.8;for(const w of[-1,1])t.box(-14,a,w*18.8,43,.35,.3,"steel",{color:3159610,col:!1,cast:!1,detail:!0});const l=new de,c=s.b.lib.mats.steel,h=new Ot(new nn(.7,.8,38),c);h.position.set(0,0,0),l.add(h);const u=new de,d=new Ot(new nn(1.2,.5,1.4),c);u.add(d);const f=new Ot(new Oe(.03,.03,3.6,5),s.b.lib.extra.cable);f.position.y=-2,u.add(f);const m=new Ot(new nn(.35,.5,.25),s.b.lib.mats.paint);m.position.y=-3.9,u.add(m),m.material=s.b.lib.mats.paint;const x=new Pt(13672480),g=m.geometry,p=g.attributes.position.count;g.setAttribute("color",new De(new Float32Array(p*3).fill(0).map((w,L)=>[x.r,x.g,x.b][L%3]),3)),l.add(u),l.position.set(-21,a-.55,0),t.group.add(l),l.traverse(w=>{w.isMesh&&(w.castShadow=!0)}),e.animators.push(w=>{l.position.x=-21+Math.sin(w*.07)*6,u.position.z=Math.sin(w*.13)*9,f.rotation.z=Math.sin(w*.7)*.015});const y=16758896,M=14216447,b=[[-30,-8,0,!1,0],[-30,8,0,!0,.8],[-18,-8,0,!1,0],[-18,8,0,!1,0],[-6,-8,0,!1,.5],[-6,8,0,!1,0],[3,-8,0,!0,0],[3,8,0,!1,0],[-24,0,0,!0,0],[-12,0,0,!1,0],[0,0,0,!1,0]];for(const[w,L,,R,P]of b)Bd(s,w,o-.1,L,1.6,{color:R?M:y,cold:R,intensity:R?190:230,range:26,flicker:P,coneAlpha:.085});const E=new S(...Ds.dusk.sunDir).normalize().clone().negate();e.curGroup="sun";const _=(w,L,R,P,D,O,N=.62)=>{const k=w==="x"?[new S(R,D,L),new S(P,D,L),new S(P,O,L),new S(R,O,L)]:[new S(L,D,R),new S(L,D,P),new S(L,O,P),new S(L,O,R)],W=(D+O)/2/-E.y*N;e.addBeam(k,E.clone().multiplyScalar(W),16757611,.11,!1),e.shafts.push({a:k[0].clone().lerp(k[2],.5),dir:E.clone(),len:W,radius:Math.min(P-R,O-D)*.35,color:new Pt(16761469)})};for(const[w,L]of[[-34,-28],[-26,-20],[-18,-12],[-4,2],[3.5,7]])_("x",19.6,w,L,5.4,9);for(const[w,L]of[[-17,-11],[-8.5,-3.5],[3.5,8.5],[11,17]])_("z",-35.6,w,L,5.4,9);e.curGroup="main"}function v2(s){const t=s.b,e=s.env,n=s.rng,i=(c,h,u,d)=>{t.boxMM(c,gn-.25,h,u,gn,d,"tread",{color:6975090,uvJitter:!1,surf:ut.Metal}),t.boxMM(c,gn-.65,h,u,gn-.25,d,"steel",{color:2961974,col:!1,cast:!1})};i(Gn,ql,An,-13),i(-16.2,-13,-13.8,13),i(Gn,13,-13.8,Gd);for(let c=-12;c<13;c+=2)t.deco(-15,gn-.35,c,2.5,.3,.16,"steel",{color:2961974,detail:!0});const r=(c,h,u=gn-.25)=>{t.box(c,u/2,h,.5,u,.5,"steel",{color:3554368}),t.deco(c,.12,h,.8,.24,.8,"concrete",{color:7829367})};for(const c of[-19,-10,-2,6])r(c,-13.4);for(const c of[-7,0,7])r(-15,c);r(-25.5,-13.4),r(-20,13.4),r(-27,13.4),As(s,Gn,-13,-16.2,-13,gn),As(s,-13.8,-13,5.2,-13,gn),As(s,-16.2,-13,-16.2,13,gn),As(s,-13.8,-13,-13.8,13,gn),As(s,Gn,13,-34.4,13,gn),As(s,-32.8,13,-16.2,13,gn),wi(s,6.2,-5.8,"-z",1.7,gn,21,7.4),wi(s,-33.6,4.8,"+z",1.6,gn,21,8);for(const[c,h]of[[-30,-5],[-30,8],[-22,8],[-4,6],[-4,-5],[2,12]])t.box(c,5.4,h,.7,10.8,.7,"concrete",{color:11907496,uvJitter:!0}),t.deco(c,.3,h,1,.6,1,"concrete",{color:10131086}),t.deco(c,1,h,.74,.5,.74,"hazard",{cast:!1,detail:!0});const o=Gn-.1;Ye(s,"z",-25.5,ql,-13,0,gn-.25,.25,"block",[{a0:-17.2,a1:-15.8,y0:0,y1:2.2,frame:!0}],11907238),Ye(s,"x",-13.1,o,-25.5,0,gn-.25,.25,"block",[{a0:-34,a1:-31,y0:1,y1:2.9,glass:!0},{a0:-30.2,a1:-27,y0:1,y1:2.9,glass:!0}],11907238),s.sign(-30,3.25,-13,3.2,.5,"z",1,"ctl","LEITSTAND",{fg:"#e8e2d0",bg:"#1a2a38"}),Ns(s,-33,-18.5,0,"screenRadar"),Ns(s,-31,-18.5,0,"screenText"),Ns(s,-29,-18.5,0,"screenCam"),Ns(s,-30.5,-15.2,Math.PI,"screenText");for(let c=0;c<3;c++)Va(s,-26.4,-19+c*0,0,.9,2.1,!0);t.deco(-32,1.2,-19.45,2.6,1.6,.02,"screenRadar",{cast:!1}),e.addLamp(new S(-30,3.4,-16),12573951,45,11,.2),t.deco(-30,3.75,-16,.8,.08,.3,"lampCold",{cast:!1}),e.addPool(-30,0,-16,5.5,10470655,.18);for(const c of[-24.2,-21.2,-18.4]){t.box(c,.46,-19,2.4,.92,.9,"steel",{color:4147798,surf:ut.Metal}),t.deco(c,.96,-19,2.5,.06,1,"wood",{color:11176546}),t.deco(c,1.35,-19.42,2.2,.8,.04,"paint",{color:5127982,detail:!0});for(let h=0;h<7;h++)t.deco(c-.9+h*.3,1.45+h%2*.1,-19.38,.04,.3,.04,"steel",{color:[13378082,13412898,8947848,2263210][h%4],detail:!0})}Cr(s,-22,3,-19.4,"z",1,{intensity:60,range:14}),e.addLamp(new S(-17,3.2,-16),7317247,40,9,.9,"weld"),e.emitter("sparks",new S(-16.2,1,-17.4),0,.8,new S(0,1,0),2.2),Fn(s,-25,-17.5),Bn(s,-24.6,-16.3,2902643),Bn(s,-23.9,-16.7,5791818);const a=(c,h,u,d)=>u2(s,c,h,u,d,3.2,!1);a(-13,-13.4,-6.5,-13.4),a(-3.5,-13.4,.5,-13.4),a(.5,-13.4,.5,-19.3),Oi(s,-9,-18.7,0,5.6,.8,2.6),Oi(s,-5,-15.2,0,3.8,.8,2.6),Oi(s,-2.5,-18.7,0,3.6,.8,2.6),e.addLamp(new S(-6,3.4,-16),16726570,30,9,.5),t.deco(-6,3.75,-16,.25,.1,.25,"lampRed",{cast:!1}),e.addPool(-6,0,-16,5,16724770,.12),s.sign(-6,2.6,-13.5,2,.5,"z",1,"lag","LAGER · BEFUGTE",{fg:"#f0d060",bg:"#401010"}),Oi(s,-29,18.7,0,9,.9,3),Oi(s,-29,15.2,0,7,.9,3),Oi(s,-19.5,18.7,0,4,.9,3),Cr(s,-22,3,19.4,"z",-1,{cold:!0,intensity:35,range:12,flicker:.6}),Tc(s,-6.5,2.5,0,{color:5989698,turret:!1});for(const[c,h]of[[-9.6,1],[-3.4,4],[-9.6,4.2],[-3.4,.8]])t.deco(c,.3,h,.4,.6,.4,"steel",{color:13148702,detail:!0});t.box(-25.5,.8,10,2.8,1.6,1.6,"paint",{color:3818057,uvJitter:!0,surf:ut.Metal}),t.deco(-25.5,1.8,10,1.8,.5,1,"steel",{color:7830656}),t.deco(-25.5,2.2,10,.4,.5,.4,"steel",{color:3355443});const l=[[-31,-11,.2],[-27.5,15.5,1.2],[-1,10,.5],[-12,-14.6,0],[4,-3,.4]];for(const[c,h,u]of l)en(s,c,0,h,1.2,u),en(s,c+1.3,0,h+.2,.9,u+.3),en(s,c+.1,1.2,h,.9,u-.2),en(s,c-1.2,0,h-.4,1,u+.8);ii(s,-12,12,.1,2),ii(s,-10.6,12.4,0,1,6978133),ii(s,1,-8,1.6,2,10123862),ii(s,-18,-10.5,.3,0);for(const[c,h]of[[-33,9],[-33.8,8.2],[-32.4,8.6]])Bn(s,c,h,n.pick([2902643,5791818,9059114]));Fn(s,-20,11),Fn(s,5.2,4),Fn(s,-12.5,-6.5),Bn(s,5.9,3.2,3817284),Bn(s,-12.2,-5.8,5791818),hu(s,-11,0,5,.4),hu(s,-11,.34,5,.6),Rn(s,-13,-3,Math.PI/2,3),Rn(s,-13,.1,Math.PI/2,3),Rn(s,-2,7.5,0,3),Wi(s,-22,5.5,.1,3,3),x2(s,2.8,15.2,2.9),ti(s,[[-35.2,7,-19],[-35.2,7,18]],.16,5204559,"none"),ti(s,[[-35.2,6.4,-19],[-35.2,6.4,-4],[-35.2,2.2,-4]],.1,7024423),ti(s,[[7.1,7.4,-19],[7.1,7.4,-7],[7.1,6,-7]],.14,5204559),ti(s,[[7.1,7,7],[7.1,7,19]],.18,6975348),ti(s,[[-34,8,19.2],[-5,8,19.2],[-5,6.5,19.2]],.14,6974034),Ha(s,[-18,9.3,-19.3],[-6,9.3,-19.3],.8),Ha(s,[-30,9.3,19.3],[-10,9.3,19.3],1.1),Ha(s,[-15,9.4,-4],[-15,9.4,6],.9,.04),c2(s,5.2,-9.5,Math.PI),Va(s,5.6,8,-Math.PI/2,1.2,2.2),Va(s,5.6,9.3,-Math.PI/2,1.2,2.2),e.emitter("smoke",new S(-33,1,-9.5),1.2,.8),e.emitter("steam",new S(-35,2.2,-4),4,.7,new S(1,.2,0)),e.emitter("sparks",new S(5.4,2,9),0,.6,new S(-1,.3,0),4.5),s.sign(7.2,2.4,13.3,1.2,.5,"x",-1,"exit","AUSGANG",{fg:"#7fe08a",bg:"#10301a"}),s.sign(-35.2,2.2,0,1.2,.5,"x",1,"exit","AUSGANG",{fg:"#7fe08a",bg:"#10301a"}),s.sign(-35.25,4.8,-10,3,1,"x",1,"w1","WARTUNG",{fg:"#e8e2d0",bg:"#2d3d52"}),s.sign(7.2,3.6,-3.5,2,.8,"x",-1,"gef","⚠ GEFAHR",{fg:"#111",bg:"#d6a81c"});for(const c of[-27,-9])for(let h=0;h<6;h++)t.deco(c,9.4-h*.18,15.5,.05,.14,.03,"steel",{color:3159098,cast:!1,detail:!0});for(const[c,h,u]of[[6.5,3.2,-4.8],[-33.6,3.2,4.2]])t.deco(c,h,u,.2,.2,.2,"lampRed",{cast:!1}),e.addLamp(new S(c,h,u),16722458,14,7,.4);Ti(s,-33.5,12.5,2,9),Ti(s,6,-17,1.6,6)}function x2(s,t,e,n){const i=s.b;i.push(t,0,e,n),i.box(0,.7,0,2.2,.8,1.15,"paint",{color:14262811,surf:ut.Metal,uvJitter:!0}),i.box(-.7,1.45,0,.9,.7,1.05,"paint",{color:14262811,col:!1});for(const r of[-.5,.5])i.deco(.4,1.95,r,.06,1.2,.06,"steel",{color:2236962,detail:!0});i.deco(.4,2.55,0,.06,.06,1.1,"steel",{color:2236962,detail:!0});for(const r of[-.4,.4])i.deco(1.3,1.1,r*.9,.12,2.2,.1,"steel",{color:2237478,cast:!1});for(const r of[-.38,.38])i.deco(1.9,.08,r,1.3,.06,.12,"steel",{color:2237478,cast:!1});i.pushEuler(-.7,.35,.62,Math.PI/2,0,0),i.cyl(0,0,0,.35,.35,.3,"rubber",12,{col:!1,color:1250067}),i.pop(),i.pushEuler(-.7,.35,-.62,Math.PI/2,0,0),i.cyl(0,0,0,.35,.35,.3,"rubber",12,{col:!1,color:1250067}),i.pop(),i.pushEuler(.7,.3,.6,Math.PI/2,0,0),i.cyl(0,0,0,.3,.3,.25,"rubber",12,{col:!1,color:1250067}),i.pop(),i.pushEuler(.7,.3,-.6,Math.PI/2,0,0),i.cyl(0,0,0,.3,.3,.25,"rubber",12,{col:!1,color:1250067}),i.pop(),i.pop()}function y2(s,t){const e=s.b,n=s.env,i=s.rng;Rn(s,14,-10.5,Math.PI/2,3),Rn(s,14,-13,0,3),Rn(s,18,10.5,Math.PI/2,3),Rn(s,18,13,0,3),Rn(s,24,-4,0,3),Rn(s,24,4,0,3),Sc(s,20,0,Math.PI/2,3.2,3.2),Wi(s,12,-7.5,0,3.4,3),Wi(s,12,7.5,0,3.4,3),Wi(s,30,-6,Math.PI/2,4,4),Wi(s,35,6,.2,3.6,3),Oo(s,36,0,0,{burnt:!0}),Tc(s,20,-17,0,{burnt:!0,turret:!0}),Rr(s,42,14,1.2,6975314,!0),Rr(s,14,18,0,6975314,!1),Oo(s,46,-8,Math.PI/2,{color:5200445}),be(s,30,-34,0,{color:rn.containers[0]}),be(s,30,-29.2,0,{color:rn.containers[1]}),be(s,30,-34,0,{y:2.59,color:rn.containers[4]}),be(s,44,-22,Math.PI/2,{color:rn.containers[2]}),be(s,38,-22,0,{len:6.06,color:rn.containers[3]}),be(s,38,-22,0,{len:6.06,color:rn.containers[5],y:2.59}),be(s,50,-16,0,{len:6.06,color:rn.containers[6]}),be(s,24,-24,Math.PI/2,{len:6.06,color:rn.containers[7]}),wi(s,22.2,-35.5,"+x",1.5,2.59,12,4.2,"tread",5593694),wi(s,34.6,-17,"-x",1.5,2.59,12,4.2,"tread",5593694),be(s,54,6,Math.PI/2,{color:rn.containers[8]}),be(s,54,6,Math.PI/2,{color:rn.containers[4],y:2.59}),wi(s,51,-3,"+z",1.5,2.59,12,4.2,"tread",5593694),M2(s,52,-37),_2(s,18,-27),b2(s,32,32);for(const o of[16,24])Od(s,51,o,3,4.2,10791074);ti(s,[[48,.7,16],[48,.7,24],[48,.7,32]],.12,7024423,"none"),ti(s,[[48,.7,20],[44,.7,20],[44,.7,12]],.1,5204559,"none"),Fn(s,45.5,10),Fn(s,45.8,11.3),Bn(s,46.5,10.2,3817284),en(s,28,0,12,1.2,.4),en(s,29.4,0,12.4,.9,.9),en(s,28.4,1.2,12.2,.9,.2),ii(s,24,16,.2,2),ii(s,26,16.3,.1,1,6978133),rs(s,40,22),rs(s,41,23.1,3);for(let o=0;o<7;o++)h2(s,12+o*1.7,-4.5+o%2*9);for(let o=0;o<10;o++)Bn(s,24+o%5*.62,30+Math.floor(o/5)*.6,i.pick([2902643,5791818,9059114,3817284]));Fn(s,26.3,31),Fn(s,38,-9.4),Yi(s,56,-24,Math.PI/2),Yi(s,56,-26.2,Math.PI/2,2771552),Ti(s,22,8,3,10),Ti(s,40,-3,2.5,8),Ti(s,48,-28,2,6),On(s,12,-22,10,22,-10,130),On(s,14,22,10,24,8,130),On(s,44,0,10,36,0,130),On(s,54,20,10,48,12,120),On(s,40,-30,10,36,-22,120),On(s,36,36,10,36,28,120);for(const[o,a]of[[24,0],[32,-12],[34,14]]){e.cyl(o,3.2,a,.07,.09,6.4,"steel",8,{color:2961459,col:!1}),e.deco(o,6.45,a,.9,.12,.35,"steel",{color:2237478,detail:!0}),e.deco(o,6.37,a,.7,.04,.25,"lampWarm",{cast:!1}),n.addLamp(new S(o,6.2,a),16754768,160,22,o===32?.7:0,"flood");const l=n.curGroup;n.curGroup="flood",n.addCone(new S(o,6.3,a),new S(0,-1,0),6.3,.2,3.6,16754768,.05,14,!1),n.addPool(o,0,a,5.2,16754768,.25),n.curGroup=l}const r=58.2;e.box(r,2.6,-5.8,.8,5.2,1,"concrete",{color:10131086}),e.box(r,2.6,5.8,.8,5.2,1,"concrete",{color:10131086}),e.box(r,2.2,0,.3,4.4,10.8,"corrugated",{color:4871520}),e.box(r-.2,4.9,0,.4,.5,11.8,"steel",{color:2896438,col:!1}),s.sign(r-.2,3,0,4.2,1.2,"x",-1,"tor","ZUTRITT VERBOTEN",{fg:"#e03a2a",bg:null}),Bo(s,26.5,13),Bo(s,8.8,-13),t.patrol.push({x:20,z:0},{x:30,z:-10},{x:40,z:10},{x:48,z:0})}function Bo(s,t,e){Bn(s,t,e,3817284),s.env.emitter("fire",new S(t,.95,e),14,.5),s.env.emitter("smoke",new S(t,1.4,e),2.5,.6),s.env.addLamp(new S(t,1.5,e),16747050,38,9,1),s.env.addPool(t,0,e,2.4,16742944,.3)}function M2(s,t,e){const n=s.b,i=s.env,r=6.2;for(const p of[-2,2])for(const y of[-2,2])n.box(t+p,r/2,e+y,.35,r,.35,"steel",{color:3883334,col:!0});for(const p of[2.2,4.2])for(const y of[-1,1])n.deco(t+y*2,p,e,.1,.1,4,"steel",{color:3159610,detail:!0}),n.deco(t,p,e+y*2,4,.1,.1,"steel",{color:3159610,detail:!0}),n.rod(new S(t+2,p-2,e+y*2),new S(t-2,p,e+y*2),.05,"steel",5,{color:3159610,cast:!1,detail:!0});n.boxMM(t-2.6,r-.2,e-2.6,t+2.6,r,e+2.6,"tread",{color:5922659});const o=(p,y,M,b)=>{n.boxMM(p,r,y,M,r+1.1,b,"block",{color:11183772})};o(t-2.6,e-2.6,t+2.6,e-2.4),o(t-2.6,e+2.4,t-.8,e+2.6),o(t+.8,e+2.4,t+2.6,e+2.6),o(t-2.6,e-2.4,t-2.4,e+2.4),o(t+2.4,e-2.4,t+2.6,e+2.4),n.boxMM(t-2.8,r+3.4,e-2.8,t+2.8,r+3.7,e+2.8,"corrugated",{color:4870744,col:!1});for(const p of[-2.6,2.6])for(const y of[-2.6,2.6])n.deco(t+p,r+1.8+.55,e+y,.14,2.3,.14,"steel",{color:3028024});const a=new de,l=new Ot(new Oe(.4,.45,.7,12),s.b.lib.mats.steel);l.rotation.z=Math.PI/2,a.add(l);const c=new Ot(new Gs(.38,12),s.b.lib.extra.lampCold);c.rotation.y=Math.PI/2,c.position.x=.36,a.add(c),a.position.set(t,r+4.1,e),n.group.add(a);const h=38,u=new Oe(.2,6,h,18,1,!0);u.translate(0,-h/2,0),u.rotateZ(Math.PI/2*1);const d=new Float32Array(u.attributes.position.count*4);for(let p=0;p<u.attributes.position.count;p++)d[p*4]=.8,d[p*4+1]=.9,d[p*4+2]=1,d[p*4+3]=.07;u.setAttribute("aColor",new De(d,4));const f=i.shaftMat,m=new Ot(u,f);m.frustumCulled=!1,m.renderOrder=3,a.add(m),i.animators.push(p=>{a.rotation.y=p*.35+1,a.rotation.z=-.28+Math.sin(p*.2)*.04}),i.addLamp(new S(t,r+1.5,e),13623551,40,10,.2);const x=new de,g=new Ot(new Ei(.7,12,8,0,Math.PI*2,0,1),s.b.lib.mats.steel);g.rotation.x=-Math.PI/2+.3,x.add(g),x.position.set(t+1.8,r+4,e+1.8),n.group.add(x),i.animators.push(p=>{x.rotation.y=p*.9}),n.rod(new S(t+1.8,r+3.7,e+1.8),new S(t+1.8,r+4,e+1.8),.05,"steel",5,{color:3355443})}function _2(s,t,e){const n=s.b,i=s.env,r=8,o=6,a=3.2,l=t-r/2,c=t+r/2,h=e-o/2,u=e+o/2,d="block",f=12104356;Ye(s,"x",u,l,c,0,a,.3,d,[{a0:t-1,a1:t+.2,y0:0,y1:2.2,frame:!0},{a0:t+1.5,a1:t+3.5,y0:1,y1:2.5,glass:!0},{a0:t-3.5,a1:t-1.5,y0:1,y1:2.5,glass:!0}],f),Ye(s,"x",h,l,c,0,a,.3,d,[{a0:t-2,a1:t+2,y0:1,y1:2.5,glass:!0}],f),Ye(s,"z",l,h,u,0,a,.3,d,[{a0:e-1,a1:e+1,y0:1,y1:2.5,glass:!0}],f),Ye(s,"z",c,h,u,0,a,.3,d,[],f),n.boxMM(l-.3,a,h-.3,c+.3,a+.25,u+.3,"concrete",{color:9078398}),n.boxMM(l-.3,a+.25,h-.3,c+.3,a+.5,h-.15,"concrete",{color:9078398,col:!1}),Ns(s,t+1,e-2.2,0,"screenCam"),Ns(s,t-1.6,e-2.2,0,"screenText"),i.addLamp(new S(t,2.9,e),13625087,40,9,.5),n.deco(t,3.12,e,.9,.06,.3,"lampCold",{cast:!1}),i.addPool(t,0,e,3.4,11194367,.15),en(s,c-.8,0,e+1.8,.9,.2),s.sign(t+3,2.4,u+.16,1.4,.5,"z",1,"wache","WACHE",{fg:"#e8e2d0",bg:"#2d3d52"})}function b2(s,t,e){const n=s.b;s.env;const i=s.rng,r=20,o=12,a=5.5,l=t-r/2,c=t+r/2,h=e-o/2,u=e+o/2,d=12630958,f=8292996;Ye(s,"x",h,l,c,0,a,.35,"concrete",[{a0:t-3,a1:t+3,y0:0,y1:4,frame:!1},{a0:t+6,a1:t+8,y0:3,y1:4.5,glass:!0}],d,"corrugated",3,f),Ye(s,"x",u,l,c,0,a,.35,"concrete",[{a0:t-8,a1:t-5,y0:3,y1:4.5,glass:!0},{a0:t+2,a1:t+5,y0:3,y1:4.5,glass:!0}],d,"corrugated",3,f),Ye(s,"z",l,h,u,0,a,.35,"concrete",[{a0:e-.7,a1:e+.7,y0:0,y1:2.3,frame:!0}],d,"corrugated",3,f),Ye(s,"z",c,h,u,0,a,.35,"concrete",[{a0:e-4,a1:e-2,y0:3,y1:4.5,glass:!0}],d,"corrugated",3,f),n.boxMM(l-.4,a,h-.4,c+.4,a+.35,u+.4,"corrugated",{color:4870744,col:!1});for(let m=0;m<=5;m++)n.box(l+.4+m*(r-.8)/5,a-.25,e,.25,.4,o,"steel",{color:2764852,col:!1,cast:!1,detail:!0});for(let m=0;m<3;m++)Oi(s,t-4,h+2.2+m*3.3,0,12,.9,3.2);Oi(s,c-1,e-1,Math.PI/2,8,.9,3.2),ii(s,t-8,u-1.5,.1,2),ii(s,t-6.4,u-1.4,0,1,6978133),en(s,t+5,0,h+1.5,1.2,.3),en(s,t+6.3,0,h+1.7,.9,.1),Fn(s,t+8,u-1.2);for(let m=0;m<4;m++)Bn(s,t+6.8+m%2*.6,u-1-Math.floor(m/2)*.6,i.pick([2902643,5791818]));for(const m of[-6,2,8])Bd(s,t+m,a-.4,e,1.2,{color:16760960,intensity:100,range:15,flicker:m===2?.8:0,coneAlpha:.07});Cr(s,l+.25,3,e,"x",1,{cold:!0,intensity:35,range:10}),s.sign(t-.2,4.7,h-.2,3,.9,"z",-1,"lagerb","LAGER B",{fg:"#e8e2d0",bg:"#2d3d52"})}function S2(s,t){const e=s.b,n=s.env,i=s.rng;e.boxMM(-21,0,-24.5,-11.5,1.2,-20,"concrete",{color:11183774}),e.boxMM(-21.1,1.2,-24.6,-11.4,1.3,-19.95,"concrete",{color:8025710,col:!1}),wi(s,-21,-22.2,"-x",2.2,1.2,6,1.9,"tread",5922659),e.deco(-12,.6,-22.5,.3,.5,2.4,"rubber",{color:1118481});for(const[r,o]of[[-33,-35],[-25.5,-36.5],[-33,-27]])Od(s,r,o,3.2,4.4,10396572);ti(s,[[-33,.8,-31],[-29,.8,-31],[-29,.8,-36]],.13,7024423,"none"),ti(s,[[-29,.8,-31],[-25.5,.8,-31],[-25.5,.8,-33.3]],.1,5204559,"none"),e.boxMM(-38,0,-40,-21.5,.9,-39.6,"concrete",{color:9078398,col:!0}),Fn(s,-22.5,-29.5),Fn(s,-22.2,-28.3),Oo(s,-10,-31,0,{burnt:!0}),Tc(s,-3,-37,Math.PI/2,{burnt:!0}),Rr(s,-16,-27.5,1.6,6975314,!0),Rr(s,3,-28,0,6975314,!1),rs(s,-19,-34),rs(s,-19.9,-34.8,3),rs(s,5,-33),be(s,-20,-39,0,{color:rn.containers[2]}),be(s,-6,-40,0,{len:6.06,color:rn.containers[0]}),be(s,4,-39.5,0,{color:rn.containers[4]}),be(s,4,-39.5,0,{color:rn.containers[1],y:2.59}),be(s,-28,-22,Math.PI/2,{len:6.06,color:rn.containers[3]}),wi(s,-9,-41,"-x",1.4,2.59,12,4,"tread",5593694),Rn(s,-12,-24,0,3),Rn(s,0,-23.5,0,3),Sc(s,-3,-26,Math.PI/2,3.2,3),Wi(s,-17,-22,0,3.4,3),en(s,-14,0,-36,1.2,.2),en(s,-12.7,0,-36.2,.9,.5),en(s,-13.8,1.2,-36,.9,.9),ii(s,-6,-30,.1,2),ii(s,0,-34,1.6,1,6978133);for(let r=0;r<6;r++)Bn(s,-26+r%3*.62,-21.8+Math.floor(r/3)*.62,i.pick([2902643,5791818,9059114]));Yi(s,-1,-21.4,0),Yi(s,-7,-21.4,0,2771552),Ti(s,-14,-31,3,12),Ti(s,5,-23,2,6),On(s,-30,-22,10,-20,-32,130),On(s,-2,-24,10,-8,-32,120),On(s,6,-36,10,-2,-30,110),Bo(s,-17.5,-25.5),n.emitter("smoke",new S(-31,4.8,-31),1.4,1.6),t.patrol.push({x:-10,z:-30},{x:-26,z:-30},{x:0,z:-32})}function w2(s,t){s.b;const e=s.env,n=s.rng,i=rn.containers;be(s,-30,25,0,{color:i[3]}),be(s,-16,25,0,{len:6.06,color:i[0]}),be(s,-5,25,0,{color:i[4]}),be(s,-30,29.4,0,{color:i[1]}),be(s,-17,29.4,0,{color:i[2]}),be(s,-4,29.4,0,{len:6.06,color:i[7]}),be(s,-30,25,0,{y:2.59,color:i[5]}),be(s,-17,29.4,0,{y:2.59,color:i[6]}),be(s,-35,35,Math.PI/2,{color:i[8]}),be(s,-9,36,Math.PI/2,{color:i[3]}),be(s,0,34,Math.PI/2,{len:6.06,color:i[1]}),be(s,-22,36,0,{color:i[0]}),be(s,-22,38.6,0,{len:6.06,color:i[5]}),wi(s,-37.5,25,"+x",1.5,2.59,12,4.4,"tread",5593694),wi(s,-9.2,31.2,"+x",1.5,2.59,12,4.4,"tread",5593694),Oo(s,-26,21.6,0,{burnt:!1,color:4870710}),Rr(s,-12,21.5,.1,6975314,!0),Sc(s,-20,21.8,0,3.2,3),Rn(s,-8,22,0,3),Rn(s,2.5,22.5,0,3),Wi(s,-1,24,Math.PI/2,3.4,3),Wi(s,-14,33,0,3,2),en(s,5,0,30,1.2,.2),en(s,6.3,0,30.5,.9,.4),en(s,5.4,1.2,30,.9,.9),ii(s,2,38,.1,2);for(let r=0;r<5;r++)Bn(s,-37+r*.62,21.3,n.pick([2902643,5791818,9059114]));Fn(s,-24.5,31.8),Fn(s,-13,27.2),Yi(s,4,22,0,3103290),Yi(s,6.5,22,0,2771552),rs(s,-37,33),rs(s,6,36),Ti(s,-10,31,2.4,9),Ti(s,2,26,2,6),On(s,-24,22.8,10,-20,32,130),On(s,-2,21.5,10,-6,30,120),On(s,-36,39,10,-26,31,110),Bo(s,-6.5,27.5),e.emitter("smoke",new S(-12,1.8,21.5),3,1),t.patrol.push({x:-20,z:27},{x:-8,z:32},{x:0,z:28})}function T2(s,t){s.b;const e=s.env;Yi(s,-38.6,-12,Math.PI/2),Yi(s,-38.6,14,Math.PI/2,2771552),ti(s,[[-36.1,5.5,-20],[-36.1,5.5,20]],.14,6974034),ti(s,[[-36.1,2.2,-8],[-36.1,2.2,8]],.1,5204559);for(let n=0;n<4;n++)Bn(s,-38.8,-4+n*.62,5791818);en(s,-38.4,0,6,1,.2),en(s,-38.5,0,7.2,.8,.5),Rn(s,-38,3,0,3),Cr(s,-36,3.2,-8,"x",-1,{intensity:70,range:13}),Cr(s,-36,3.2,10,"x",-1,{intensity:70,range:13,flicker:.9}),e.addPool(-37.8,0,-8,3.4,16756848,.2),e.addPool(-37.8,0,10,3.4,16756848,.2),e.emitter("steam",new S(-38.5,.3,-16),3.5,.8,new S(0,1,.2)),t.patrol.push({x:-38,z:-14},{x:-38,z:14})}function E2(s){const t=s.b,e=4.6,n=11183773;Ye(s,"x",-41.7,-41,59,0,e,.7,"concrete",[],n),Ye(s,"x",41.7,-41,59,0,e,.7,"concrete",[],n),Ye(s,"z",-40.7,-42,42,0,e,.7,"concrete",[],n),Ye(s,"z",58.7,-42,-6.4,0,e,.7,"concrete",[],n),Ye(s,"z",58.7,6.4,42,0,e,.7,"concrete",[],n);for(let r=-40;r<=58;r+=6)for(const o of[-41.35,41.35])t.deco(r,e/2+.1,o,.9,e+.2,.9,"concrete",{color:10131086,detail:!0});for(let r=-40;r<=42;r+=6)t.deco(-40.35,e/2+.1,r,.9,e+.2,.9,"concrete",{color:10131086,detail:!0}),t.deco(58.35,e/2+.1,r,.9,e+.2,.9,"concrete",{color:10131086,detail:!0});const i=(r,o,a,l)=>{const c=new S(r,e+.3,o),h=new S(a,e+.3,l),u=c.distanceTo(h),d=Math.floor(u/.6),f=Math.atan2(h.x-c.x,h.z-c.z),m=[];for(let x=0;x<=d*5;x++){const g=x/(d*5),p=c.clone().lerp(h,g),y=g*d*Math.PI*2;m.push(new S(p.x+Math.cos(y)*.3*Math.cos(f),p.y+Math.sin(y)*.3,p.z-Math.cos(y)*.3*Math.sin(f)))}t.tube(m,.012,"steel",{color:9080724,seg:m.length,tension:0,detail:!0,cast:!1})};i(-40.5,-41.7,58.5,-41.7),i(-40.5,41.7,58.5,41.7),i(-40.7,-41.5,-40.7,41.5),i(58.7,-41.5,58.7,41.5),s.sign(-18,2.4,41.3,4,1,"z",-1,"p1","FORWARD BASE KESTREL",{fg:"#d8d2c0",bg:null}),s.sign(12,2.4,-41.3,4,1,"z",1,"p2","KEIN ZUTRITT",{fg:"#c93a2a",bg:null})}function A2(s){const t=s.b;t.boxMM(-420,-.6,-420,420,-.06,420,"dirt",{col:!1,cast:!1,color:7234640,uvScale:6});const e=330,n=96,i=[],r=[],o=s.rng;for(let y=0;y<=n;y++){const M=y/n*Math.PI*2,b=20+Math.sin(M*3+1)*14+Math.sin(M*7)*8+o.next()*8+Math.max(0,Math.sin(M*2+.4))*30;i.push(Math.cos(M)*e,-2,Math.sin(M)*e,Math.cos(M)*(e+30),b,Math.sin(M)*(e+30))}for(let y=0;y<n;y++){const M=y*2;r.push(M,M+1,M+2,M+1,M+3,M+2)}const a=new Pe;a.setAttribute("position",new Kt(i,3)),a.setIndex(r),a.computeVertexNormals();const l=new si({color:2633775,fog:!0,side:ze}),c=new Ot(a,l);c.frustumCulled=!1,c.name="mountains",t.group.add(c);const h=new Oe(.2,.3,2.2,5);h.translate(0,1.1,0);const u=new _r(2.2,7.5,7);u.translate(0,5.5,0);const d=new _r(1.6,5.5,7);d.translate(0,8.6,0);const f=[h,u,d].map((y,M)=>{const b=y.toNonIndexed(),T=b.attributes.position.count,E=new Float32Array(T*3),_=M===0?new Pt(3812384):new Pt(2044710);for(let w=0;w<T;w++)E[w*3]=_.r,E[w*3+1]=_.g,E[w*3+2]=_.b;return b.setAttribute("color",new De(E,3)),b.deleteAttribute("uv"),b}),m=R2(f),x=[];for(let y=0;y<260;y++){const M=o.next()*Math.PI*2,b=70+Math.pow(o.next(),.7)*140,T=Math.cos(M)*b*1.2,E=Math.sin(M)*b;if(T>-50&&T<68&&E>-52&&E<52)continue;const _=.8+o.next()*1.3;x.push(new Wt().compose(new S(T,0,E),new $e().setFromEuler(new yn(0,o.next()*6,0)),new S(_,_*(.9+o.next()*.4),_)))}const g=new Ce({vertexColors:!0,roughness:1,metalness:0});g.userData={env:.3},s.b.lib.extra.tree=g;const p=s.b.instances(m,g,x,!1);p&&(p.name="trees");for(let y=0;y<14;y++){const M=o.next()*Math.PI*2,b=130+o.next()*60,T=Math.cos(M)*b,E=Math.sin(M)*b;Math.abs(T)<70&&Math.abs(E)<60||t.box(T,8+o.next()*6,E,8+o.next()*12,16+o.next()*12,8+o.next()*10,"concrete",{col:!1,cast:!1,color:5002584,detail:!0})}}function R2(s){let t=0;for(const a of s)t+=a.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*3);let r=0;for(const a of s)e.set(a.attributes.position.array,r*3),n.set(a.attributes.normal.array,r*3),i.set(a.attributes.color.array,r*3),r+=a.attributes.position.count;const o=new Pe;return o.setAttribute("position",new De(e,3)),o.setAttribute("normal",new De(n,3)),o.setAttribute("color",new De(i,3)),o}function C2(s){const t=(e,n,i)=>{s.spawns.push({x:e,z:n,zone:i})};t(54,-20,"east"),t(55,0,"east"),t(54,20,"east"),t(50,-10,"east"),t(46,12,"east"),t(40,-26,"east"),t(44,32,"east"),t(-10,-38,"north"),t(0,-30,"north"),t(-35,-38,"north"),t(8,-38,"north"),t(-24,-24,"north"),t(-10,38,"south"),t(-30,36.5,"south"),t(2,32,"south"),t(-36,28,"south"),t(5,39,"south"),t(-38,-16,"west"),t(-38,16,"west"),t(-33,-9,"hall"),t(4,-10,"hall"),t(32,32,"warehouse"),s.menuPath.push(new S(5,1.9,14),new S(-8,2.4,14),new S(-22,2.6,12),new S(-30,2.1,2),new S(-24,2.8,-10),new S(-8,2.2,-10),new S(4,2,-4)),s.menuLook.push(new S(-14,1.6,4),new S(-18,2.2,2),new S(-10,1.5,-4),new S(-14,2.4,-8),new S(-6,1.3,0),new S(-4,1.7,4),new S(-14,2.2,4))}class P2{constructor(t,e){v(this,"lib");v(this,"lights");v(this,"world",new Qx);v(this,"nav");v(this,"group",new de);v(this,"env");v(this,"ctx");v(this,"info");v(this,"detail",[]);v(this,"detailT",0);v(this,"detailDist",80);v(this,"floorAO",null);v(this,"buildStats",{boxes:0,nodes:0,covers:0,ms:0});this.lib=t,this.lights=e,this.nav=new e2(this.world)}get explosives(){return this.ctx.explosives}get glass(){return this.ctx.glass}build(){const t=performance.now(),e=new s2(this.lib,this.world);this.env=new a2(this.lights),this.ctx=new l2(e,this.env,new vx(1337)),this.info=d2(this.ctx),this.buildInstanced(e),e.finish(),this.env.build(e.group,n=>Ar(n,!1)),this.group.add(e.group),this.detail=e.detailMeshes,this.world.build(),this.nav.build(),this.nav.computeReach(this.info.playerSpawn.x,this.info.playerSpawn.z),this.floorAO=this.buildFloorAO(),this.lib.setFloorAO(this.floorAO,1),this.buildStats.boxes=this.world.boxes.length,this.buildStats.nodes=this.nav.count,this.buildStats.covers=this.nav.covers.length,this.buildStats.ms=performance.now()-t}buildInstanced(t){const e=this.ctx,n=x=>{const g=x.attributes.position.count;return x.setAttribute("color",new De(new Float32Array(g*3).fill(1),3)),x},i=n(new Ei(1,10,7)),r=this.lib.mats.burlap;t.instances(i,r,e.sandbag);const o=e.barrels.map(x=>x.m),a=t.instances(kd(),this.lib.mats.paint,o);a&&e.barrels.forEach((x,g)=>a.setColorAt(g,x.color)),a?.instanceColor&&(a.instanceColor.needsUpdate=!0);const l=new _r(.17,.62,10);l.translate(0,.35,0);const c=new nn(.42,.04,.42);c.translate(0,.02,0);const h=Ar([l.toNonIndexed(),c.toNonIndexed()],!1);n(h);const u=t.instances(h,this.lib.mats.paint,e.cones.map(x=>x.m),!1);u&&e.cones.forEach((x,g)=>u.setColorAt(g,x.color));const d=n(new Yo(1,0)),f=this.lib.mats.concrete,m=t.instances(d,f,e.rocks,!1);if(m){const x=new Pt(7828847);for(let g=0;g<e.rocks.length;g++)m.setColorAt(g,x.clone().multiplyScalar(.7+Math.random()*.5))}}buildFloorAO(){const o=document.createElement("canvas");o.width=648,o.height=552;const a=o.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,o.width,o.height);const l=[[1,.07],[.7,.09],[.45,.11],[.25,.14],[.1,.18],[0,.22]],c=new Set(["stairs","railing","fence","glass"]),h=(d,f,m,x,g,p)=>{a.fillStyle=`rgba(0,0,0,${p})`,a.fillRect((d-g- -44)*6,(f-g- -46)*6,(m-d+2*g)*6,(x-f+2*g)*6)};for(const d of this.world.boxes){if(c.has(d.tag??""))continue;if(d.y0>.6||d.y1<.25){d.y0>2&&d.y0<6&&(d.x1-d.x0)*(d.z1-d.z0)>12&&h(d.x0,d.z0,d.x1,d.z1,.2,.26);continue}const f=d.y1>1.2;for(const[m,x]of l)h(d.x0,d.z0,d.x1,d.z1,m*(f?1.25:.9),x*(f?1:.8))}const u=new ds(o);return u.flipY=!1,u.colorSpace=Qn,u.wrapS=u.wrapT=Un,u.generateMipmaps=!0,u.minFilter=ei,u.anisotropy=4,{tex:u,minX:-44,minZ:-46,sizeX:108,sizeZ:92}}setVariant(t,e){this.env.setVariant(t,e.shafts),this.env.shaftIntensity=t==="night"?.9:t==="fog"?1.2:1;for(const n of this.env.lamps)n.tag;this.detailDist=e.detailDistance}update(t,e,n){if(this.env.update(t,e),this.detailT-=t,this.detailT<=0){this.detailT=.3;for(const i of this.detail){const r=i.cx-n.x,o=i.cz-n.z;i.mesh.visible=Math.hypot(r,o)-i.r<this.detailDist}}}breakGlass(t){t.broken||(t.broken=!0,t.mesh.visible=!1,t.box.enabled=!1)}killBarrel(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,t.box.enabled=!1)}reset(){for(const t of this.ctx.glass)t.broken=!1,t.mesh.visible=!0,t.box.enabled=!0;for(const t of this.ctx.explosives)t.alive=!0,t.hp=40,t.mesh.visible=!0,t.box.enabled=!0}}const uu={quality:"auto",resolutionScale:1,fov:62,sensMouse:1,sensTouch:1,adsSens:.7,invertY:!1,aimAssist:!0,masterVol:.8,sfxVol:1,musicVol:.55,haptics:!0,showFps:!1,touchOpacity:.85,touchScale:1,leftFire:!0,autoSprint:!0,crouchToggle:!0,adsToggle:!1,screenShake:1,touchLayout:{}},ho={games:0,kills:0,headshots:0,shotsFired:0,shotsHit:0,deaths:0,bestWave:0,bestScore:0,totalScore:0,playTime:0,damageDealt:0,longestKill:0,maxCombo:0,multiKills:0,challengesDone:0,weaponKills:{ar:0,sg:0,sr:0}},Wa={skin:"black",gloves:"black",sleeves:"olive",optic:"reddot",arena:"dusk"},du="kestrel.save.v1";function Ni(s){return JSON.parse(JSON.stringify(s))}class L2{constructor(){v(this,"data",{v:1,settings:Ni(uu),profile:{xp:0,stats:Ni(ho),loadout:Ni(Wa)}});v(this,"timer",0)}load(){try{const t=localStorage.getItem(du);if(t){const e=JSON.parse(t);this.data={v:1,settings:{...Ni(uu),...e.settings??{}},profile:{xp:e.profile?.xp??0,stats:{...Ni(ho),...e.profile?.stats??{},weaponKills:{...ho.weaponKills,...e.profile?.stats?.weaponKills??{}}},loadout:{...Ni(Wa),...e.profile?.loadout??{}}}}}}catch{}return this.data}get settings(){return this.data.settings}get profile(){return this.data.profile}save(){clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.saveNow(),250)}saveNow(){try{localStorage.setItem(du,JSON.stringify(this.data))}catch{}}resetProgress(){this.data.profile={xp:0,stats:Ni(ho),loadout:Ni(Wa)},this.saveNow()}}const It=new L2;class I2{constructor(){v(this,"moveX",0);v(this,"moveY",0);v(this,"lookX",0);v(this,"lookY",0);v(this,"fire",!1);v(this,"ads",!1);v(this,"sprintHeld",!1);v(this,"crouchHeld",!1);v(this,"edges",new Set);v(this,"switchTo",-1);v(this,"switchDir",0);v(this,"touchActive",!1);v(this,"pointerLocked",!1);v(this,"crouchToggle",!1);v(this,"adsToggle",!1)}press(t){this.edges.add(t)}consume(t){return this.edges.delete(t)}clearEdges(){this.edges.clear(),this.switchTo=-1,this.switchDir=0}reset(){this.moveX=this.moveY=0,this.lookX=this.lookY=0,this.fire=this.ads=this.sprintHeld=this.crouchHeld=!1,this.crouchToggle=this.adsToggle=!1,this.clearEdges()}}class D2{constructor(t,e){v(this,"input");v(this,"canvas");v(this,"keys",new Set);v(this,"enabled",!1);v(this,"onPause",null);v(this,"onLockChange",null);this.input=t,this.canvas=e,window.addEventListener("keydown",n=>this.keyDown(n)),window.addEventListener("keyup",n=>this.keyUp(n)),window.addEventListener("blur",()=>{this.keys.clear(),this.sync(),this.input.fire=!1,this.input.ads=!1}),e.addEventListener("mousedown",n=>this.mouseDown(n)),window.addEventListener("mouseup",n=>this.mouseUp(n)),window.addEventListener("mousemove",n=>this.mouseMove(n)),e.addEventListener("wheel",n=>{this.enabled&&(n.preventDefault(),this.input.switchDir=n.deltaY>0?1:-1)},{passive:!1}),e.addEventListener("contextmenu",n=>n.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.input.pointerLocked=document.pointerLockElement===this.canvas,this.onLockChange?.(this.input.pointerLocked)})}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.sync(),this.input.fire=!1,this.input.ads=!1)}lock(){const t=this.canvas,e=()=>{try{t.requestPointerLock()}catch{}};try{const n=t.requestPointerLock({unadjustedMovement:!0});n&&typeof n.catch=="function"&&n.catch(e)}catch{e()}}unlock(){document.pointerLockElement&&document.exitPointerLock()}sync(){const t=this.keys;this.input.moveX=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),this.input.moveY=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),this.input.sprintHeld=t.has("ShiftLeft")||t.has("ShiftRight"),this.input.crouchHeld=t.has("ControlLeft")||t.has("KeyC")}keyDown(t){if(this.enabled&&((t.code==="Tab"||t.code==="Space"||t.code.startsWith("Arrow"))&&t.preventDefault(),!t.repeat)){switch(this.keys.add(t.code),t.code){case"Space":this.input.press("jump");break;case"KeyR":this.input.press("reload");break;case"KeyQ":this.input.press("lastWeapon");break;case"Digit1":this.input.switchTo=0;break;case"Digit2":this.input.switchTo=1;break;case"Digit3":this.input.switchTo=2;break;case"KeyP":this.onPause?.();break}this.sync()}}keyUp(t){this.keys.delete(t.code),this.sync()}mouseDown(t){if(this.enabled){if(!this.input.pointerLocked){this.lock();return}t.button===0&&(this.input.fire=!0),t.button===2&&(It.data.settings.adsToggle?this.input.ads=!this.input.ads:this.input.ads=!0)}}mouseUp(t){t.button===0&&(this.input.fire=!1),t.button===2&&!It.data.settings.adsToggle&&(this.input.ads=!1)}mouseMove(t){!this.enabled||!this.input.pointerLocked||(this.input.lookX+=t.movementX,this.input.lookY+=t.movementY)}}const Ui=.34,Xa=1.82,fu=1.12,N2=1.66,U2=1,uo=.52,F2=19,z2=5.6;class k2{constructor(t){v(this,"world");v(this,"pos",new S);v(this,"vel",new S);v(this,"yaw",0);v(this,"pitch",0);v(this,"onGround",!0);v(this,"crouch",0);v(this,"wantCrouch",!1);v(this,"sprinting",!1);v(this,"moving",0);v(this,"health",100);v(this,"maxHealth",100);v(this,"alive",!0);v(this,"lastDamageT",-99);v(this,"time",0);v(this,"ev",{});v(this,"bobPhase",0);v(this,"bobAmp",0);v(this,"landDip",0);v(this,"landVel",0);v(this,"stepSmooth",0);v(this,"stride",0);v(this,"trauma",0);v(this,"shakeT",0);v(this,"recoil",{pitch:0,yaw:0,roll:0});v(this,"camKick",{pitch:0,yaw:0,roll:0,back:0});v(this,"swayX",0);v(this,"swayY",0);v(this,"fovScale",1);v(this,"adsAmount",0);v(this,"sensScale",1);v(this,"eye",new S);v(this,"forward",new S);v(this,"surf",ut.Concrete);v(this,"hitInvuln",0);v(this,"frozen",!1);v(this,"safePos",new S);v(this,"safeT",0);this.world=t}get height(){return Sn(Xa,fu,this.crouch)}get eyeHeight(){return Sn(N2,U2,this.crouch)}get radius(){return Ui}get speed(){return Math.hypot(this.vel.x,this.vel.z)}get isCrouching(){return this.crouch>.5}spawn(t,e,n){this.pos.set(t,this.world.groundAt(t,e,1,Ui,1.5),e),this.vel.set(0,0,0),this.yaw=n,this.pitch=0,this.health=this.maxHealth,this.alive=!0,this.crouch=0,this.wantCrouch=!1,this.sprinting=!1,this.recoil.pitch=this.recoil.yaw=this.recoil.roll=0,this.camKick.pitch=this.camKick.yaw=this.camKick.roll=this.camKick.back=0,this.trauma=0,this.landDip=0,this.landVel=0,this.stepSmooth=0,this.bobAmp=0,this.onGround=!0,this.lastDamageT=-99,this.hitInvuln=0,this.safePos.copy(this.pos),this.frozen=!1,this.updateEye()}addShake(t){this.trauma=Math.min(1,this.trauma+t*It.settings.screenShake)}addRecoil(t,e){this.recoil.pitch+=t,this.recoil.yaw+=e}heal(t){this.alive&&(this.health=Math.min(this.maxHealth,this.health+t),this.ev.onHeal?.())}damage(t,e,n){if(!this.alive||this.hitInvuln>0)return;this.health-=t,this.lastDamageT=this.time;const i=Math.atan2(e-this.pos.x,n-this.pos.z);this.ev.onDamage?.(t,i),this.addShake(.25+t*.015),this.camKick.roll+=(Math.random()-.5)*.05,this.camKick.pitch+=.015,this.health<=0&&(this.health=0,this.alive=!1,this.ev.onDeath?.())}look(t,e){const n=It.settings,i=(t.touchActive?.0036*n.sensTouch:.0021*n.sensMouse)*this.sensScale,r=n.invertY?-1:1,o=t.lookX*i,a=t.lookY*i*r;t.lookX=0,t.lookY=0,this.yaw-=o,this.pitch=zt(this.pitch-a,-85*Nn,85*Nn);const l=e>0?1/e:0;this.swayX=pe(this.swayX,zt(-o*l,-6,6),14,e),this.swayY=pe(this.swayY,zt(-a*l,-6,6),14,e)}update(t,e){if(this.time+=t,this.hitInvuln=Math.max(0,this.hitInvuln-t),this.frozen||!this.alive){e.lookX=e.lookY=0,this.moveVec(t,0,0,!1),this.updateCamera(t,0);return}this.look(e,t),It.settings.crouchToggle&&e.touchActive?e.consume("crouchToggle")&&(this.wantCrouch=!this.wantCrouch):this.wantCrouch=e.crouchHeld;const n=this.crouch>.01&&this.world.ceilingAt(this.pos.x,this.pos.z,this.pos.y+fu,Ui*.9)<this.pos.y+Xa+.02,i=this.wantCrouch||n&&this.crouch>.5?1:0;this.crouch=pe(this.crouch,i,14,t),Math.abs(this.crouch-i)<.01&&(this.crouch=i);let r=e.moveX,o=e.moveY;const a=Math.hypot(r,o);a>1&&(r/=a,o/=a);const l=o>.3&&Math.abs(r)<.75,c=(e.sprintHeld||It.settings.autoSprint&&e.touchActive&&a>.92)&&l&&this.crouch<.3&&this.adsAmount<.3&&this.onGround;this.sprinting=c&&!e.fire,this.moveVec(t,r,o,this.sprinting),e.consume("jump")&&this.onGround&&this.crouch<.4&&(this.vel.y=z2,this.onGround=!1,this.ev.onJump?.(),this.wantCrouch&&(this.wantCrouch=!1)),this.updateCamera(t,a)}moveVec(t,e,n,i){const r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=-r*n+o*e,l=-o*n-r*e;let c=4.3;i&&(c=7),this.crouch>.5&&(c=2.3),this.adsAmount>.4&&(c*=.62),this.alive||(c=0);const h=this.onGround?55:9,u=a*c,d=l*c;if(this.onGround){const p=u-this.vel.x,y=d-this.vel.z,M=Math.hypot(p,y),b=(M>.001?h*(e!==0||n!==0?1:1.2):0)*t;M<=b||M<.001?(this.vel.x=u,this.vel.z=d):(this.vel.x+=p/M*b,this.vel.z+=y/M*b)}else this.vel.x+=(u-this.vel.x)*Math.min(1,h*t*.25),this.vel.z+=(d-this.vel.z)*Math.min(1,h*t*.25);const f=this.height,m=this.pos.y,x=this.world.moveXZ(this.pos,this.vel.x*t,this.vel.z*t,Ui,f,uo);x&1&&(this.vel.x=0),x&2&&(this.vel.z=0);const g=this.world.groundAt(this.pos.x,this.pos.z,this.pos.y,Ui*.85,uo);if(this.onGround){const p=g-this.pos.y;p>0&&p<=uo+.01?(this.pos.y=g,this.stepSmooth-=p):p<0&&p>-.6?(this.pos.y=g,this.stepSmooth-=p):p<=-.6&&(this.onGround=!1),this.vel.y=0}if(!this.onGround){this.vel.y-=F2*t,this.pos.y+=this.vel.y*t;const p=this.world.ceilingAt(this.pos.x,this.pos.z,m+f*.5,Ui*.9);this.pos.y+f>p&&(this.pos.y=p-f,this.vel.y>0&&(this.vel.y=0));const y=this.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.001,Ui*.85,.001+Math.max(0,-this.vel.y*t));if(this.pos.y<=y&&this.vel.y<=0){const M=-this.vel.y;this.pos.y=y,this.onGround=!0,this.surf=this.surfaceUnder(),this.ev.onLand?.(M,this.surf),M>4&&(this.landVel=-Math.min(.2,M*.022)),this.vel.y=0}}this.pos.y<-8&&this.pos.copy(this.safePos),this.world.clampToBounds(this.pos,.6),this.safeT-=t,this.onGround&&this.safeT<=0&&this.world.isFree(this.pos.x,this.pos.y,this.pos.z,Ui,Xa,uo)&&(this.safePos.copy(this.pos),this.safeT=.5),this.moving=this.speed}surfaceUnder(){const t=this.world.raycast(this.pos.x,this.pos.y+.4,this.pos.z,0,-1,0,1,ne.MOVE,!1);return t?.box?t.box.surf:ut.Concrete}updateCamera(t,e){const n=this.onGround?this.moving:0,i=zt(n/4.3,0,1.6);this.bobAmp=pe(this.bobAmp,i,9,t);const r=this.sprinting?2.15:this.crouch>.5?1.4:1.65;if(n>.3){const a=this.bobPhase;this.bobPhase+=t*n*r*1.55;const l=Math.floor(a/Math.PI);Math.floor(this.bobPhase/Math.PI)!==l&&this.onGround&&(this.surf=this.surfaceUnder(),this.ev.onFootstep?.(this.surf,this.sprinting,this.crouch>.5))}this.landVel+=(-this.landDip*180-this.landVel*16)*t,this.landDip+=this.landVel*t,this.stepSmooth=pe(this.stepSmooth,0,11,t);const o=6+Math.abs(this.recoil.pitch)*8;this.recoil.pitch=pe(this.recoil.pitch,0,o*.25,t),this.recoil.yaw=pe(this.recoil.yaw,0,3,t),this.camKick.pitch=pe(this.camKick.pitch,0,12,t),this.camKick.yaw=pe(this.camKick.yaw,0,12,t),this.camKick.roll=pe(this.camKick.roll,0,8,t),this.camKick.back=pe(this.camKick.back,0,14,t),this.trauma=Math.max(0,this.trauma-t*1.7),this.shakeT+=t*22}updateEye(){this.eye.set(this.pos.x,this.pos.y+this.eyeHeight+this.stepSmooth+this.landDip,this.pos.z)}applyCamera(t,e){const n=Math.cos(this.bobPhase)*.016*this.bobAmp*(1-this.adsAmount*.85),i=Math.abs(Math.sin(this.bobPhase))*.026*this.bobAmp*(1-this.adsAmount*.85)-.012*this.bobAmp,r=this.trauma*this.trauma,o=this.shakeT,a=(Math.sin(o*1.3)+Math.sin(o*2.7+1)*.5)*.02*r,l=(Math.sin(o*1.9+2)+Math.sin(o*3.3)*.5)*.02*r,c=Math.sin(o*1.1+4)*.025*r;this.updateEye();const h=Math.sin(this.yaw),u=Math.cos(this.yaw);t.position.set(this.eye.x+u*n,this.eye.y+i,this.eye.z-h*n),t.rotation.order="YXZ";const d=this.pitch+this.recoil.pitch+this.camKick.pitch+l,f=this.yaw+this.recoil.yaw+this.camKick.yaw+a;t.rotation.set(zt(d,-88*Nn,88*Nn),f,c+this.camKick.roll-this.swayX*.0015),t.fov=e*this.fovScale*(this.sprinting?1.04:1),t.updateProjectionMatrix(),t.getWorldDirection(this.forward)}get chest(){return O2.set(this.pos.x,this.pos.y+this.height*.7,this.pos.z)}get head(){return B2.set(this.pos.x,this.pos.y+this.height-.14,this.pos.z)}}const O2=new S,B2=new S;class jo{constructor(){v(this,"root",new de);v(this,"nodes",{});v(this,"markers",{});v(this,"acc",new Map);v(this,"seed",1);this.nodes.root=this.root}node(t,e="root",n=0,i=0,r=0){const o=new de;return o.name=t,o.position.set(n,i,r),this.nodes[e].add(o),this.nodes[t]=o,o}marker(t,e,n,i,r=[0,0,0],o="root"){const a=new Ke;return a.name=t,a.position.set(e,n,i),a.rotation.set(r[0],r[1],r[2]),this.nodes[o].add(a),this.markers[t]=a,a}push(t,e,n){let i=this.acc.get(t);i||(i=new Map,this.acc.set(t,i));let r=i.get(e);r||(r=[],i.set(e,r)),r.push(n)}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}box(t,e,n,i,r,o,a,l,c=[0,0,0],h=.25,u=0){let d=new nn(n,i,r);const f=d.attributes.uv,m=[[r,i],[r,i],[n,r],[n,r],[n,i],[n,i]],x=this.rnd(),g=this.rnd();for(let p=0;p<6;p++)for(let y=0;y<4;y++){const M=p*4+y;f.setXY(M,f.getX(M)*m[p][0]/h+x,f.getY(M)*m[p][1]/h+g)}u>0&&(d=this.chamfer(d,u)),d.rotateX(c[0]),d.rotateY(c[1]),d.rotateZ(c[2]),d.translate(o,a,l),this.push(t,e,d)}chamfer(t,e){const n=t.attributes.normal,i=t.attributes.position;t.computeBoundingBox();const r=t.boundingBox,o=(r.max.x-r.min.x)/2||1,a=(r.max.y-r.min.y)/2||1,l=(r.max.z-r.min.z)/2||1,c=new S;for(let h=0;h<i.count;h++)c.set(n.getX(h)+i.getX(h)/o*e,n.getY(h)+i.getY(h)/a*e,n.getZ(h)+i.getZ(h)/l*e).normalize(),n.setXYZ(h,c.x,c.y,c.z);return t}cyl(t,e,n,i,r,o,a,l,c="z",h=14,u=.25,d=!1){const f=new Oe(n,i,r,h,1,d),m=f.attributes.uv,x=Math.PI*(n+i);for(let g=0;g<m.count;g++)m.setXY(g,m.getX(g)*x/u,m.getY(g)*r/u);c==="z"?f.rotateX(Math.PI/2):c==="x"&&f.rotateZ(Math.PI/2),f.translate(o,a,l),this.push(t,e,f)}sphere(t,e,n,i,r,o,a=1,l=1,c=1,h=12){const u=new Ei(n,h,Math.max(6,h-4));u.scale(a,l,c),u.translate(i,r,o),this.push(t,e,u)}slab(t,e,n,i,r,o,a,l,c=.25){this.box(t,e,Math.abs(o-n),Math.abs(a-i),Math.abs(l-r),(n+o)/2,(i+a)/2,(r+l)/2,[0,0,0],c)}build(t=!1){for(const[e,n]of this.acc)for(const[i,r]of n){const o=r.map(c=>c.index?c.toNonIndexed():c);for(const c of o)c.attributes.uv||c.setAttribute("uv",new De(new Float32Array(c.attributes.position.count*2),2));const a=Ar(o,!1);if(!a)continue;const l=new Ot(a,i);l.castShadow=t,l.receiveShadow=!1,l.frustumCulled=!1,this.nodes[e].add(l)}return this.acc.clear(),this.root}}const Go=[{id:"black",name:"Taktisch Schwarz",desc:"Standard",rank:1,color:"#1b1d20",pattern:"solid"},{id:"tan",name:"Wüsten-Beige",desc:"Rang 2",rank:2,color:"#a08b64",pattern:"solid"},{id:"wood",name:"Waldtarn",desc:"Rang 4",rank:4,color:"#4a5a32",pattern:"camo-wood"},{id:"arctic",name:"Arktis",desc:"Rang 6",rank:6,color:"#cfd6dc",pattern:"camo-arctic"},{id:"urban",name:"Urban Digital",desc:"Rang 9",rank:9,color:"#59616b",pattern:"camo-urban"},{id:"carbon",name:"Carbon",desc:"Rang 13",rank:13,color:"#16181b",pattern:"carbon"},{id:"gold",name:"Gold-Veredelung",desc:"Rang 20",rank:20,color:"#c9a24a",pattern:"gold"}],Ho=[{id:"black",name:"Schwarz",desc:"Standard",rank:1,color:"#1d1f22",accent:"#2c3036"},{id:"tan",name:"Coyote",desc:"Rang 3",rank:3,color:"#8b7650",accent:"#6a5a3c"},{id:"olive",name:"Oliv",desc:"Rang 5",rank:5,color:"#4b5238",accent:"#353b27"},{id:"grey",name:"Grau-Orange",desc:"Rang 8",rank:8,color:"#5c6269",accent:"#d9701c"},{id:"white",name:"Schnee",desc:"Rang 11",rank:11,color:"#c9ced3",accent:"#8a9199"},{id:"red",name:"Rot-Akzent",desc:"Rang 15",rank:15,color:"#26282c",accent:"#b3261e"}],Vo=[{id:"olive",name:"Oliv",desc:"Standard",rank:1,color:"#4d5538",pattern:"solid"},{id:"black",name:"Schwarz",desc:"Rang 3",rank:3,color:"#212326",pattern:"solid"},{id:"desert",name:"Wüstentarn",desc:"Rang 6",rank:6,color:"#9b8860",pattern:"camo-desert"},{id:"wood",name:"Waldtarn",desc:"Rang 10",rank:10,color:"#4a5a32",pattern:"camo-wood"},{id:"urban",name:"Urban Digital",desc:"Rang 14",rank:14,color:"#59616b",pattern:"camo-urban"}],Ec=[{id:"iron",name:"Kimme & Korn",desc:"Offene Visierung",rank:1},{id:"reddot",name:"Rotpunkt",desc:"Standard",rank:1},{id:"holo",name:"Holo-Visier",desc:"Rang 5",rank:5},{id:"acog",name:"ACOG 3,5×",desc:"Rang 8",rank:8}],Hd=[{id:"dusk",name:"Abenddämmerung",desc:"Standard",wave:0},{id:"night",name:"Nachteinsatz",desc:"Erreiche Welle 5",wave:5},{id:"fog",name:"Nebel im Morgengrauen",desc:"Erreiche Welle 8",wave:8}],pu=["Rekrut","Soldat","Gefreiter","Obergefreiter","Stabsgefreiter","Unteroffizier","Feldwebel","Oberfeldwebel","Leutnant","Oberleutnant","Hauptmann","Major","Oberstleutnant","Oberst","Brigadegeneral"];function Yl(s){const t=s-1;return Math.round(600*t*(1+t*.15))}function Wo(s){let t=1;for(;t<60&&s>=Yl(t+1);)t++;return t}function mu(s){return pu[Math.min(pu.length-1,Math.floor((s-1)/2))]}function Kl(s,t,e){return t>=(s.rank??0)&&e>=(s.wave??0)}function G2(s,t){const e=Go.find(d=>d.id===t)??Go[0],n=s.variant("gunmetal",{roughness:1.15,metalness:.85,env:.9,normalScale:.25});n.color.setRGB(3.4,3.45,3.55);const i=s.variant("gunmetal",{roughness:1.3,metalness:.8,env:.75,normalScale:.25});i.color.setRGB(1.5,1.52,1.6);const r=s.variant("polymer",{color:4869458,env:.6,normalScale:.18});let o;switch(e.pattern){case"camo-wood":o=s.variant("camoWood",{color:16777215,env:.7});break;case"camo-urban":o=s.variant("camoUrban",{color:16777215,env:.7});break;case"camo-desert":o=s.variant("camoDesert",{color:16777215,env:.7});break;case"camo-arctic":o=s.variant("camoUrban",{color:15331058,env:.8});break;case"carbon":o=s.variant("carbon",{color:16777215,env:1});break;case"gold":o=s.variant("gunmetal",{color:14726482,metalness:1,roughness:.55,env:1.8});break;default:o=s.variant("polymer",{color:new Pt(e.color??"#1b1d20").multiplyScalar(1.7).getHex(),env:.6,normalScale:.18})}const a=s.register(new Ce({color:13081157,roughness:.35,metalness:1}),1.5),l=s.register(new Ce({color:1315861,roughness:.95,metalness:0}),.3),c=s.register(new Ce({color:659992,roughness:.05,metalness:.3,transparent:!0,opacity:.8}),3),h=s.register(new Ce({color:9116180,roughness:.5,metalness:0}),.5),u=new si({color:16726570,toneMapped:!1});return{metal:n,dark:i,poly:r,skin:o,brass:a,rubber:l,lens:c,red:h,glow:u}}function Vn(s,t,e){return{pos:new S(...s),finger:new S(...t).normalize(),palm:new S(...e).normalize()}}function qa(s,t,e){const n=new si({map:Yx(s),transparent:!0,blending:Wn,depthWrite:!1,toneMapped:!1,side:ze});n.color.setRGB(2.6,2.6,2.6);const i=new Ot(new xn(t,t),n);return i.position.set(...e),i.renderOrder=5,i.frustumCulled=!1,i}function H2(s,t){const e=new jo;e.node("mag","root",0,-.055,-.045),e.node("charge","root",0,.04,.095),e.node("bolt","root",0,.016,-.02),e.box("root",s.skin,.04,.054,.27,0,.012,-.045,[0,0,0],.4,.5),e.box("root",s.skin,.04,.05,.2,0,-.04,0,[0,0,0],.4,.5),e.box("root",s.skin,.037,.045,.075,0,-.07,-.045,[0,0,0],.4,.4),e.box("root",s.dark,.0415,.004,.265,0,-.015,-.045,[0,0,0],.2),e.box("root",s.dark,.003,.02,.05,.0205,.016,-.02),e.box("root",s.metal,.004,.006,.04,.0215,.003,-.02),e.slab("root",s.metal,-.011,.0385,-.505,.011,.047,.095);for(let h=0;h<31;h++)e.box("root",s.dark,.024,.0025,.007,0,.0475,-.49+h*.019);e.box("root",s.skin,.048,.054,.33,0,.002,-.345,[0,0,0],.4,.5),e.box("root",s.metal,.004,.014,.28,.0265,.002,-.35),e.box("root",s.metal,.004,.014,.28,-.0265,.002,-.35),e.box("root",s.metal,.016,.006,.26,0,-.027,-.35);for(let h=0;h<6;h++)e.box("root",s.dark,.0505,.012,.014,0,.012,-.22-h*.045),e.box("root",s.dark,.0505,.012,.014,0,-.012,-.24-h*.045);e.cyl("root",s.dark,.0245,.0245,.012,0,.002,-.185,"z",14),e.cyl("root",s.metal,.0085,.0085,.16,0,.004,-.58,"z",12,.2),e.box("root",s.dark,.02,.024,.036,0,.012,-.505),e.box("root",s.dark,.014,.05,.022,0,.04,-.505),e.box("root",s.metal,.0035,.022,.004,0,.074,-.505),e.cyl("root",s.dark,.0115,.0115,.07,0,.004,-.655,"z",14,.2),e.cyl("root",s.metal,.0125,.0125,.008,0,.004,-.62,"z",14);for(let h=0;h<3;h++){const u=h*Math.PI*2/3+Math.PI/2;e.box("root",s.dark,.003,.012,.03,Math.cos(u)*.0115,.004+Math.sin(u)*.0115,-.67,[0,0,u-Math.PI/2])}e.box("root",s.poly,.033,.105,.044,0,-.118,.1,[-.36,0,0],.15,.6);for(let h=0;h<5;h++)e.box("root",s.rubber,.0345,.005,.046,0,-.095-h*.017,.1+0+h*0,[-.36,0,0]);e.box("root",s.dark,.006,.008,.075,0,-.1,.046),e.box("root",s.dark,.006,.045,.006,0,-.078,.01),e.box("root",s.metal,.006,.03,.009,0,-.082,.032,[-.35,0,0]),e.cyl("root",s.metal,.0165,.0165,.2,0,-.002,.2,"z",12,.2),e.box("root",s.poly,.04,.072,.16,0,-.014,.27,[.07,0,0],.2,.7),e.box("root",s.rubber,.042,.082,.02,0,-.016,.356,[.07,0,0]),e.box("root",s.dark,.012,.018,.03,0,-.058,.2),e.cyl("root",s.metal,.005,.005,.008,.0215,-.03,0,"x",10),e.box("root",s.dark,.006,.014,.012,.022,-.048,.015),e.box("root",s.metal,.01,.02,.01,0,-.063,.093-.14),e.box("charge",s.dark,.022,.01,.045,0,0,.02),e.box("charge",s.metal,.03,.006,.012,0,.004,.044),e.box("bolt",s.metal,.004,.012,.03,.0195,0,0),e.box("mag",s.dark,.027,.09,.05,0,-.045,0,[0,0,0],.15,.5),e.box("mag",s.dark,.027,.075,.05,0,-.12,.012,[-.14,0,0],.15,.5),e.box("mag",s.metal,.03,.01,.054,0,-.16,.02,[-.14,0,0]);for(let h=0;h<5;h++)e.box("mag",s.metal,.0285,.003,.0508,0,-.025-h*.025,h>2?.006:0);let n=new S(0,.062,.058),i=.27,r;const o=Ec.find(h=>h.id===t)?.id??"iron";if(o==="iron")e.box("root",s.dark,.02,.022,.03,0,.0585,.058),e.box("root",s.dark,.0045,.024,.012,.0085,.07,.058),e.box("root",s.dark,.0045,.024,.012,-.0085,.07,.058),e.box("root",s.dark,.026,.006,.012,0,.083,.058);else if(o==="reddot"){e.box("root",s.metal,.03,.012,.07,0,.0535,-.01),e.box("root",s.dark,.034,.012,.075,0,.082,-.01),e.box("root",s.dark,.009,.034,.075,.0165,.066,-.01),e.box("root",s.dark,.009,.034,.075,-.0165,.066,-.01),e.box("root",s.dark,.04,.012,.02,0,.058,.03),e.cyl("root",s.metal,.0045,.0045,.008,.021,.066,-.01,"x",10);const h=new Ot(new xn(.024,.032),s.lens);h.position.set(0,.066,-.0455),h.rotation.y=Math.PI,s.lens.side=ze,e.nodes.root.add(h),r=qa("reddot",.02,[0,.067,-.044]),e.nodes.root.add(r),n=new S(0,.067,-.04),i=.32}else if(o==="holo"){e.box("root",s.metal,.034,.012,.09,0,.0535,-.012),e.box("root",s.dark,.044,.007,.086,0,.0915,-.012),e.box("root",s.dark,.006,.036,.086,.0205,.0725,-.012),e.box("root",s.dark,.006,.036,.086,-.0205,.0725,-.012),e.box("root",s.dark,.044,.012,.03,0,.06,.036),e.box("root",s.dark,.036,.004,.003,0,.0885,-.055);const h=new Ot(new xn(.036,.034),s.lens);h.position.set(0,.0725,-.0535),h.rotation.y=Math.PI,e.nodes.root.add(h),r=qa("holo",.036,[0,.0725,-.05]),e.nodes.root.add(r),n=new S(0,.0725,-.05),i=.33}else{e.box("root",s.dark,.034,.03,.12,0,.0575,-.02),e.cyl("root",s.dark,.0215,.0215,.13,0,.088,-.02,"z",16,.2),e.cyl("root",s.dark,.0275,.0215,.05,0,.088,-.12,"z",16),e.cyl("root",s.dark,.0255,.0255,.03,0,.088,.062,"z",16),e.cyl("root",s.metal,.0095,.0095,.012,.0285,.088,-.02,"x",10),e.box("root",s.dark,.012,.016,.1,0,.115,-.02);const h=new Ot(new Gs(.0205,16),s.lens);h.position.set(0,.088,-.1455),h.rotation.y=Math.PI,e.nodes.root.add(h),r=qa("acog",.034,[0,.088,.045]),e.nodes.root.add(r),n=new S(0,.088,.047),i=.3}e.build();const a=e.marker("muzzle",0,.004,-.695),l=e.marker("eject",.024,.014,-.02);e.marker("grip",0,0,0);const c={grip:Vn([.04,-.1,.152],[0,-.28,-1],[-1,0,-.1]),fore:Vn([-.075,-.052,-.35],[.98,0,-.12],[0,1,0]),mag:Vn([-.058,-.105,-.04],[.75,.1,0],[0,1,.15]),charge:Vn([-.045,.06,.11],[.9,0,-.3],[0,-1,0])};return{id:"ar",root:e.root,nodes:e.nodes,markers:e.markers,hands:c,sight:n,sightDist:i,muzzle:a,eject:l,length:.72,reticle:r}}function V2(s){const t=new jo;t.node("pump","root",0,-.022,-.28),t.node("bolt","root",0,0,0),t.box("root",s.dark,.045,.07,.25,0,0,0,[0,0,0],.3,.6),t.box("root",s.metal,.0465,.012,.255,0,.035,0,[0,0,0],.3),t.box("root",s.dark,.003,.022,.08,.0235,.012,0),t.box("root",s.metal,.004,.012,.055,.0245,.012,0),t.box("root",s.dark,.032,.004,.06,0,-.037,-.03),t.cyl("root",s.dark,.0138,.0138,.6,0,.026,-.42,"z",14,.25),t.box("root",s.metal,.011,.005,.58,0,.0425,-.42);for(let r=0;r<18;r++)t.box("root",s.dark,.012,.0015,.004,0,.0455,-.14-r*.03);t.cyl("root",s.metal,.0125,.0125,.52,0,-.012,-.375,"z",12,.25),t.cyl("root",s.dark,.0165,.0165,.024,0,-.012,-.655,"z",14),t.cyl("root",s.dark,.0148,.0148,.028,0,.026,-.73,"z",14),t.cyl("root",s.dark,.0185,.0185,.01,0,.026,-.72,"z",14),t.box("root",s.dark,.006,.014,.006,0,.0535,-.74),t.box("root",s.metal,.003,.012,.003,0,.0645,-.74),t.box("root",s.dark,.03,.01,.3,0,.052,-.33,[0,0,0],.2);for(let r=0;r<8;r++)t.box("root",s.metal,.031,.0112,.008,0,.052,-.2-r*.035);t.box("root",s.poly,.04,.09,.05,0,-.075,.07,[-.3,0,0],.15,.6),t.box("root",s.poly,.042,.082,.3,0,-.012,.275,[.045,0,0],.25,.6),t.box("root",s.rubber,.044,.1,.024,0,-.018,.435,[.045,0,0]),t.box("root",s.dark,.044,.01,.06,0,.032,.17),t.box("root",s.dark,.006,.008,.08,0,-.095,.02),t.box("root",s.dark,.006,.035,.006,0,-.078,-.02),t.box("root",s.metal,.006,.03,.009,0,-.07,.018,[-.35,0,0]);for(let r=0;r<6;r++)t.cyl("root",s.red,.0098,.0098,.032,-.0285,0+r%3*0,-.065+r*.022-(r>2,0),"y",10),t.cyl("root",s.brass,.0102,.0102,.01,-.0285,-.0215,-.065+r*.022,"y",10);t.box("root",s.dark,.004,.044,.15,-.0252,0,-.01),t.box("pump",s.poly,.052,.046,.19,0,0,0,[0,0,0],.15,.7);for(let r=0;r<7;r++)t.box("pump",s.rubber,.0535,.048,.007,0,0,-.075+r*.025);t.box("pump",s.dark,.03,.012,.2,0,.026,0),t.box("root",s.dark,.016,.02,.03,0,.055,.075),t.box("root",s.dark,.0045,.02,.012,.0075,.068,.075),t.box("root",s.dark,.0045,.02,.012,-.0075,.068,.075),t.build();const e=t.marker("muzzle",0,.026,-.75),n=t.marker("eject",.026,.012,0);t.marker("shellPort",0,-.045,-.03);const i={grip:Vn([.04,-.07,.115],[0,-.28,-1],[-1,0,-.1]),fore:Vn([-.07,-.062,0],[.98,0,-.12],[0,1,0]),shell:Vn([-.045,-.07,-.01],[.6,.6,-.4],[0,.3,1]),pumpRight:Vn([.04,-.07,.115],[0,-.28,-1],[-1,0,-.1])};return{id:"sg",root:t.root,nodes:t.nodes,markers:t.markers,hands:i,sight:new S(0,.062,.075),sightDist:.29,muzzle:e,eject:n,length:.85}}function W2(s){const t=new jo;t.node("bolt","root",0,.012,.06),t.node("handle","bolt",0,0,.05),t.node("mag","root",0,-.03,.03),t.box("root",s.dark,.042,.062,.3,0,0,0,[0,0,0],.3,.5),t.box("root",s.metal,.044,.01,.28,0,.034,0),t.box("root",s.dark,.003,.016,.1,.0225,.014,.01),t.box("root",s.skin,.046,.075,.34,0,-.045,-.32,[0,0,0],.4,.5),t.box("root",s.skin,.048,.082,.3,0,-.045,.19,[0,0,0],.4,.5),t.box("root",s.poly,.044,.045,.2,0,.012,.36,[.05,0,0],.3,.6),t.box("root",s.skin,.044,.11,.2,0,-.04,.4,[.05,0,0],.4,.6),t.box("root",s.rubber,.047,.125,.022,0,-.045,.505,[.05,0,0]),t.box("root",s.rubber,.046,.034,.14,0,.04,.38,[.05,0,0]),t.box("root",s.poly,.034,.105,.046,0,-.12,.085,[-.33,0,0],.15,.6),t.box("root",s.dark,.006,.008,.07,0,-.088,.03),t.box("root",s.metal,.006,.026,.009,0,-.078,.02,[-.35,0,0]),t.cyl("root",s.dark,.0105,.0138,.62,0,.008,-.76,"z",16,.25),t.cyl("root",s.metal,.0172,.0172,.1,0,.008,-1.07,"z",16,.2);for(let l=0;l<4;l++)t.box("root",s.dark,.036,.0035,.008,0,.008,-1.04-l*.02),t.box("root",s.dark,.0035,.036,.008,0,.008,-1.04-l*.02);t.cyl("root",s.dark,.0138,.0138,.01,0,.008,-.45,"z",12),t.slab("root",s.metal,-.011,.039,-.2,.011,.046,.14);for(let l=0;l<14;l++)t.box("root",s.dark,.024,.0025,.007,0,.046,-.19+l*.024);t.cyl("root",s.dark,.0045,.0045,.28,.024,-.075,-.5,"z",8),t.cyl("root",s.dark,.0045,.0045,.28,-.024,-.075,-.5,"z",8),t.box("root",s.dark,.06,.012,.03,0,-.075,-.35);const e=.092;t.cyl("root",s.dark,.0185,.0185,.4,0,e,0,"z",18,.3),t.cyl("root",s.dark,.0305,.0188,.09,0,e,-.245,"z",18,.3),t.cyl("root",s.dark,.0268,.0268,.02,0,e,-.29,"z",18),t.cyl("root",s.dark,.0185,.026,.06,0,e,.226,"z",18),t.cyl("root",s.dark,.026,.026,.012,0,e,.262,"z",18),t.cyl("root",s.metal,.0115,.0115,.02,0,e+.0235,0,"y",14),t.cyl("root",s.metal,.0115,.0115,.02,.0235,e,0,"x",14),t.cyl("root",s.dark,.0125,.0125,.03,0,e+.012,0,"y",14),t.box("root",s.metal,.03,.026,.02,0,.06,-.09),t.box("root",s.metal,.03,.026,.02,0,.06,.12),t.cyl("root",s.metal,.0225,.0225,.014,0,e,-.09,"z",16),t.cyl("root",s.metal,.0225,.0225,.014,0,e,.12,"z",16);const n=new Ot(new Gs(.0285,18),s.lens);n.position.set(0,e,-.2905),n.rotation.y=Math.PI,t.nodes.root.add(n);const i=new Ot(new Gs(.0215,18),s.lens);i.position.set(0,e,.2565),t.nodes.root.add(i),t.cyl("bolt",s.metal,.0095,.0095,.16,0,0,-.03,"z",12,.2),t.cyl("bolt",s.dark,.0105,.0105,.04,0,0,.065,"z",12),t.cyl("handle",s.metal,.0055,.0055,.06,.03,0,0,"x",8),t.sphere("handle",s.dark,.0135,.066,0,0,1,1,1,12),t.box("mag",s.dark,.032,.05,.085,0,-.04,0,[0,0,0],.2,.4),t.box("mag",s.metal,.034,.008,.09,0,-.068,0),t.build();const r=t.marker("muzzle",0,.008,-1.13),o=t.marker("eject",.026,.016,.02),a={grip:Vn([.04,-.115,.14],[0,-.28,-1],[-1,0,-.1]),fore:Vn([-.065,-.048,-.33],[.98,0,-.12],[0,1,0]),bolt:Vn([.055,.016,.1],[-.35,-.2,-1],[-.9,.2,0]),mag:Vn([-.05,-.08,.02],[.75,.1,0],[0,1,.15])};return{id:"sr",root:t.root,nodes:t.nodes,markers:t.markers,hands:a,sight:new S(0,e,.13),sightDist:.34,muzzle:r,eject:o,length:1.2}}function X2(s,t,e){return s==="ar"?H2(t,e):s==="sg"?V2(t):W2(t)}const q2=new S(0,1,0),bi=new S,ui=new S,Ao=new S,gu=new Wt;function Ya(s,t){const e=new fc(s,Math.max(.001,t-2*s),4,8);return e.translate(0,t/2,0),e}class Y2{constructor(t,e,n){v(this,"side");v(this,"root",new de);v(this,"fingers",[]);v(this,"thumb",[]);v(this,"thumbBase");v(this,"curl",.7);v(this,"index",.7);v(this,"thumbCurl",.5);this.side=t;const i=t,r=new Ot(new nn(.082,.088,.032),e);r.position.set(0,.044,0),this.root.add(r);const o=new Ot(new nn(.07,.07,.008),n);o.position.set(0,.05,-.019),this.root.add(o);const a=new Ot(new Oe(.037,.04,.05,14),n);a.position.set(0,-.012,0),this.root.add(a);const l=[.029,.0095,-.0095,-.028],c=[[.041,.027,.021],[.045,.03,.022],[.042,.028,.021],[.034,.022,.018]];for(let d=0;d<4;d++){const f=[];let m=this.root;for(let x=0;x<3;x++){const g=new de;g.position.set(x===0?l[d]*i:0,x===0?.088:c[d][x-1],0);const p=.0092-x*7e-4-(d===3?.001:0),y=new Ot(Ya(p,c[d][x]+p),e);g.add(y),m.add(g),f.push(g),m=g}this.fingers.push(f)}this.thumbBase=new de,this.thumbBase.position.set(.04*i,.022,.005),this.root.add(this.thumbBase);const h=new de;h.add(new Ot(Ya(.0105,.045),e));const u=new de;u.position.y=.04,u.add(new Ot(Ya(.0095,.034),e)),this.thumbBase.add(h),h.add(u),this.thumb.push(h,u),this.root.traverse(d=>{d.isMesh&&(d.frustumCulled=!1)}),this.setPose(.7,.7,.5)}setPose(t,e,n){this.curl=t,this.index=e,this.thumbCurl=n;const i=this.side;for(let r=0;r<4;r++){const o=r===0?e:t*(1-r*.04),a=this.fingers[r];a[0].rotation.set(o*1.25+.05,0,-i*(r-1.5)*-.045*(1-o)),a[1].rotation.x=o*1.5,a[2].rotation.x=o*.95}this.thumbBase.rotation.set(.25+n*.5,-i*(.35-n*.55),-i*(.95-n*.8)),this.thumb[0].rotation.x=.1+n*.55,this.thumb[1].rotation.x=.1+n*.85}place(t,e,n){ui.copy(e).normalize(),Ao.copy(n).addScaledVector(ui,-n.dot(ui)).normalize(),bi.crossVectors(ui,Ao),gu.makeBasis(bi,ui,Ao),this.root.position.copy(t),this.root.quaternion.setFromRotationMatrix(gu)}}class vu{constructor(t,e,n,i){v(this,"side");v(this,"root",new de);v(this,"upper");v(this,"fore");v(this,"elbowBall");v(this,"hand");v(this,"shoulder",new S);v(this,"elbow",new S);v(this,"l1",.31);v(this,"l2",.27);this.side=t;const r=new Oe(.047,.043,1,14,1,!1);r.translate(0,.5,0);const o=new Oe(.043,.036,1,14,1,!1);o.translate(0,.5,0);for(const a of[r,o]){const l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*9,l.getY(c)*4)}this.upper=new Ot(r,e),this.fore=new Ot(o,e),this.elbowBall=new Ot(new Ei(.046,14,10),e),this.hand=new Y2(t,n,i);for(const a of[this.upper,this.fore,this.elbowBall])a.frustumCulled=!1,this.root.add(a);this.root.add(this.hand.root)}solve(t,e,n){const i=this.l1,r=this.l2;bi.subVectors(e,t);let o=bi.length();const a=i+r-.004;o>a&&(t=Ao.copy(e).addScaledVector(bi.normalize(),-a),o=a),this.shoulder.copy(t),o=Math.max(o,.08),bi.subVectors(e,t).normalize();const l=(i*i-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(0,i*i-l*l));ui.copy(n).addScaledVector(bi,-n.dot(bi)).normalize(),this.elbow.copy(t).addScaledVector(bi,l).addScaledVector(ui,c),this.seg(this.upper,t,this.elbow),this.seg(this.fore,this.elbow,e),this.elbowBall.position.copy(this.elbow)}seg(t,e,n){ui.subVectors(n,e);const i=ui.length();t.position.copy(e),t.scale.set(1,Math.max(.001,i),1),t.quaternion.setFromUnitVectors(q2,ui.multiplyScalar(1/Math.max(i,1e-5)))}}function K2(s,t,e){const n=Ho.find(u=>u.id===t)??Ho[0],i=Vo.find(u=>u.id===e)??Vo[0],r=s.variant("rubber",{color:new Pt(n.color).getHex(),env:.5,roughness:.9,normalScale:.6}),o=s.variant("rubber",{color:new Pt(n.accent??n.color).getHex(),env:.5,roughness:.9,normalScale:.6});let a;switch(i.pattern){case"camo-desert":a=s.variant("camoDesert",{color:16777215,env:.4});break;case"camo-wood":a=s.variant("camoWood",{color:16777215,env:.4});break;case"camo-urban":a=s.variant("camoUrban",{color:16777215,env:.4});break;default:a=s.variant("burlap",{color:new Pt(i.color).getHex(),env:.4,roughness:1,normalScale:.5})}const l=new de,c=new vu(-1,a,r,o),h=new vu(1,a,r,o);return l.add(c.root,h.root),{root:l,left:c,right:h,materials:[r,o,a]}}const $2=new Set(["mag","hm"]),Z2=s=>s*s*(3-2*s);class J2{constructor(t){v(this,"tl");v(this,"tracks",new Map);this.tl=t;for(const e of t.keys)for(const n of Object.keys(e)){if(n==="t")continue;let i=this.tracks.get(n);i||(i=[],this.tracks.set(n,i)),i.push([e.t,e[n]])}}sample(t,e){for(const[n,i]of this.tracks){if(t<=i[0][0]){e[n]=i[0][1];continue}const r=i[i.length-1];if(t>=r[0]){e[n]=r[1];continue}let o=0;for(;o<i.length-2&&i[o+1][0]<=t;)o++;const[a,l]=i[o],[c,h]=i[o+1];if($2.has(n)){e[n]=l;continue}e[n]=l+(h-l)*Z2((t-a)/(c-a))}}}const St=(s,t)=>({t:s,...t}),Q2={keys:[St(0,{wx:0,wy:0,wz:0,wrx:0,wry:0,wrz:0,lh:0,rh:0,mag:1,hm:0,charge:0,magY:0,lhCurl:.75}),St(.1,{wy:-.01,wrz:-.22,wrx:.06,wry:.05,lh:1,lhCurl:.7}),St(.22,{lh:1,lhCurl:.5,magY:0}),St(.3,{mag:0,hm:1,lh:1.15,magY:-.02}),St(.4,{lh:2,lhCurl:.35,wrz:-.28}),St(.44,{hm:0}),St(.52,{lh:2,lhCurl:.45}),St(.54,{hm:1}),St(.66,{lh:1.08,lhCurl:.5,wrz:-.22}),St(.74,{lh:1,magY:0,hm:1}),St(.78,{mag:1,hm:0,magY:0,wz:.025,wrx:.1}),St(.86,{lh:.6,wz:0,wrx:.04,lhCurl:.6}),St(.96,{lh:0,wrz:0,wrx:0,wry:0,wy:0,lhCurl:.75}),St(1,{lh:0})],events:[[.28,"magOut"],[.41,"pouch"],[.76,"magIn"],[.98,"done"]]},j2={keys:[St(0,{wx:0,wy:0,wz:0,wrx:0,wry:0,wrz:0,lh:0,rh:0,mag:1,hm:0,charge:0,magY:0,lhCurl:.75}),St(.08,{wy:-.01,wrz:-.22,wrx:.06,wry:.05,lh:1,lhCurl:.7}),St(.17,{lh:1,lhCurl:.5}),St(.22,{mag:0,hm:1,lh:1.15,magY:-.02}),St(.31,{lh:2,lhCurl:.35,wrz:-.28}),St(.34,{hm:0}),St(.42,{lh:2,lhCurl:.45}),St(.44,{hm:1}),St(.55,{lh:1.08,lhCurl:.5,wrz:-.22}),St(.61,{lh:1,hm:1}),St(.65,{mag:1,hm:0,wz:.025,wrx:.1}),St(.72,{lh:3,wz:0,wrx:0,wrz:-.1,lhCurl:.45,charge:0}),St(.78,{charge:.04,wrz:-.1}),St(.84,{charge:0,wz:.02}),St(.93,{lh:0,wz:0,wrz:0,wry:0,wy:0,lhCurl:.75}),St(1,{lh:0})],events:[[.2,"magOut"],[.32,"pouch"],[.64,"magIn"],[.75,"charge"],[.84,"chargeRelease"],[.99,"done"]]},ty={keys:[St(0,{wx:0,wy:0,wz:0,wrx:0,wry:0,wrz:0,lh:0,rh:0,hm:0,pump:0,lhCurl:.7}),St(.6,{wrz:.32,wrx:.1,wry:-.08,wy:-.015,lh:0,lhCurl:.6}),St(1,{wrz:.34,wrx:.1,wry:-.08,wy:-.015})],events:[]},ey={keys:[St(0,{wrz:.34,wrx:.1,wry:-.08,wy:-.015,lh:2,hm:0,lhCurl:.3}),St(.08,{lh:2,lhCurl:.5}),St(.1,{hm:1}),St(.46,{lh:1,lhCurl:.55,hm:1}),St(.62,{lh:1,hm:1,lhCurl:.45,wx:0,wz:0}),St(.68,{hm:0,wz:.012,lhCurl:.3}),St(.78,{lh:1.5,wz:0}),St(1,{lh:2,lhCurl:.3})],events:[[.64,"shellIn"]]},ny={keys:[St(0,{wrz:.34,wrx:.1,wry:-.08,wy:-.015,lh:2,hm:0,pump:0}),St(.25,{wrz:.1,wrx:.04,wry:-.03,lh:0,wy:0}),St(.45,{lh:0,pump:.075,wz:.02,lhCurl:.7}),St(.7,{pump:0,wz:-.01}),St(1,{wrz:0,wrx:0,wry:0,wy:0,wz:0,lh:0})],events:[[.45,"pumpBack"],[.7,"pumpFwd"]]},iy={keys:[St(0,{pump:0,lh:0,wz:0}),St(.12,{pump:0,lh:0,wz:0}),St(.4,{pump:.085,wz:.012,lhCurl:.8}),St(.62,{pump:.085}),St(.9,{pump:0,wz:0}),St(1,{pump:0})],events:[[.4,"pumpBack"],[.88,"pumpFwd"]]},sy={keys:[St(0,{rh:0,handle:0,bolt:0,wrz:0}),St(.12,{rh:1,handle:0,wrz:.05}),St(.26,{rh:1,handle:1.25,bolt:0,wrz:.07}),St(.46,{rh:1,handle:1.25,bolt:.075,wrz:.06}),St(.58,{rh:1,handle:1.25,bolt:.075}),St(.76,{rh:1,handle:1.25,bolt:0}),St(.88,{rh:1,handle:0,bolt:0,wrz:.02}),St(1,{rh:0,wrz:0})],events:[[.26,"boltUp"],[.46,"boltBack"],[.76,"boltFwd"],[.88,"boltDown"]]},xu={keys:[St(0,{wx:0,wy:0,wz:0,wrx:0,wry:0,wrz:0,lh:0,rh:0,mag:1,hm:0,handle:0,bolt:0,lhCurl:.7}),St(.1,{wrz:-.2,wrx:.05,wy:-.01,lh:1,lhCurl:.5}),St(.2,{lh:1,mag:1,lhCurl:.5}),St(.26,{mag:0,hm:1,lh:1.15}),St(.38,{lh:2,lhCurl:.35,hm:1,wrz:-.26}),St(.42,{hm:0}),St(.52,{lh:2,lhCurl:.45}),St(.54,{hm:1}),St(.7,{lh:1.08,wrz:-.2,lhCurl:.5}),St(.76,{lh:1,hm:1}),St(.8,{mag:1,hm:0,wz:.02}),St(.86,{lh:0,wz:0,wrz:0,wrx:0,wy:0,lhCurl:.7,rh:0,handle:0}),St(1,{lh:0})],events:[[.25,"magOut"],[.4,"pouch"],[.78,"magIn"],[.99,"done"]]},ry={keys:[St(0,{wy:-.26,wz:.06,wrx:-.85,wrz:.25,wry:.2,lh:0,rh:0}),St(.55,{wy:-.04,wz:.01,wrx:-.15,wrz:.05,wry:.04}),St(1,{wy:0,wz:0,wrx:0,wrz:0,wry:0})],events:[[.4,"drawClick"]]},oy={keys:[St(0,{wy:0,wz:0,wrx:0,wrz:0,wry:0}),St(1,{wy:-.3,wz:.06,wrx:-.9,wrz:.25,wry:.2})],events:[]},ay={"ar.reload":Q2,"ar.reloadEmpty":j2,"sg.shellStart":ty,"sg.shell":ey,"sg.shellEnd":ny,"sg.pump":iy,"sr.bolt":sy,"sr.reload":xu,"sr.reloadEmpty":xu,draw:ry,holster:oy},yu=new Map;function ly(s,t){const e=t==="draw"||t==="holster"?t:`${s}.${t}`,n=ay[e];if(!n)return null;let i=yu.get(e);return i||(i=new J2(n),yu.set(e,i)),i}const En=["ar","sg","sr"],Gi={ar:{id:"ar",name:"KS-4 Karabiner",tagline:"Sturmgewehr · Vollautomat",desc:"Zuverlässiges 5,56-mm-Sturmgewehr mit kontrollierbarem Rückstoß. Gut auf jede Distanz.",auto:!0,rpm:760,damage:23,pellets:1,headMul:2.2,limbMul:.75,mag:30,reserve:180,reloadTime:2.05,reloadEmptyTime:2.55,cycleTime:0,hipSpread:2.1,adsSpread:.22,moveSpread:1.4,perShotSpread:.16,recoilPitch:[.38,.62],recoilYaw:[-.26,.26],adsRecoilMul:.7,kick:.018,range:[35,90],farMul:.55,adsTime:.2,drawTime:.55,adsFov:.82,scope:!1,moveMul:1,flash:1,tracerEvery:3,pierce:.25,casing:"rifle",startMags:5},sg:{id:"sg",name:"M-870 Pumpgun",tagline:"Schrotflinte · Pump-Action",desc:"Verheerend im Nahkampf. 8 Schrotkugeln pro Schuss, jede Patrone wird einzeln nachgeladen.",auto:!1,rpm:90,damage:12.5,pellets:9,headMul:1.6,limbMul:.8,mag:8,reserve:48,reloadTime:0,reloadEmptyTime:0,shell:{start:.55,per:.52,end:.5},cycleTime:.62,hipSpread:3.9,adsSpread:2.6,moveSpread:1,perShotSpread:0,recoilPitch:[3.2,4],recoilYaw:[-.9,.9],adsRecoilMul:.8,kick:.07,range:[9,26],farMul:.2,adsTime:.24,drawTime:.65,adsFov:.9,scope:!1,moveMul:.96,flash:1.4,tracerEvery:0,pierce:0,casing:"shell",startMags:3},sr:{id:"sr",name:"Falke-7 Scharfschütze",tagline:"Repetierer · 6× Zielfernrohr",desc:"Ein Schuss, ein Treffer. Kopftreffer töten fast alles, aber jeder Schuss muss sitzen.",auto:!1,rpm:60,damage:118,pellets:1,headMul:2.6,limbMul:.8,mag:5,reserve:30,reloadTime:2.9,reloadEmptyTime:2.9,cycleTime:1.05,hipSpread:5.2,adsSpread:.02,moveSpread:2.2,perShotSpread:0,recoilPitch:[2.6,3],recoilYaw:[-.3,.3],adsRecoilMul:.8,kick:.09,range:[120,300],farMul:.9,adsTime:.3,drawTime:.8,adsFov:.17,scope:!0,moveMul:.9,flash:1.6,tracerEvery:1,pierce:.8,casing:"sniper",startMags:3}},cy={ar:{p:[.155,-.205,-.36],r:[0,.05,0]},sg:{p:[.155,-.215,-.38],r:[0,.05,0]},sr:{p:[.16,-.225,-.42],r:[0,.05,0]}},Ka={pos:new S(-.2,-.4,-.06),finger:new S(.25,.9,-.35).normalize(),palm:new S(.9,.1,.4).normalize()},Jn=new S,Mu=new S,$a=new S,_u=new S,bu=new S,sr=new Wt,Za=new Wt;class hy{constructor(t,e,n){v(this,"lib");v(this,"scene");v(this,"camera");v(this,"root",new de);v(this,"wn",new de);v(this,"guns");v(this,"arms");v(this,"current","ar");v(this,"onEvent",null);v(this,"anim",null);v(this,"ch",{});v(this,"flashGroup",new de);v(this,"flashT",0);v(this,"flashMats",[]);v(this,"flashLight",new zo(16754768,0,3.2,1.6));v(this,"bob",0);v(this,"sprintA",0);v(this,"moveA",0);v(this,"airA",0);v(this,"kz",{x:0,v:0});v(this,"kr",{x:0,v:0});v(this,"ky",{x:0,v:0});v(this,"kroll",{x:0,v:0});v(this,"handMag",new de);v(this,"handShell",new de);v(this,"drops",[]);v(this,"pose",{lh:0,rh:0});v(this,"hidden",!1);v(this,"debugPose",null);v(this,"bump",{x:0,y:0,z:0});v(this,"lhOut",{p:new S,f:new S,q:new S});v(this,"rhOut",{p:new S,f:new S,q:new S});v(this,"trigAmt",0);this.lib=t,this.scene=e,this.camera=n,this.root.add(this.wn),n.add(this.root),e.add(n),this.root.add(this.flashLight),this.buildFlash()}setLoadout(t,e,n,i){if(this.guns)for(const o of Object.values(this.guns))this.wn.remove(o.root);this.arms&&this.root.remove(this.arms.root);const r=G2(this.lib,t);this.guns={};for(const o of En){const a=X2(o,r,i);a.root.visible=!1,this.wn.add(a.root),this.guns[o]=a}this.arms=K2(this.lib,e,n),this.root.add(this.arms.root),this.wn.add(this.flashGroup),this.setupProps(),this.equip(this.current)}setupProps(){this.handMag.clear(),this.handShell.clear();const t=this.arms.left.hand.root;t.add(this.handMag),t.add(this.handShell);const e=this.guns.ar.nodes.mag;for(const a of e.children){const l=a.clone();this.handMag.add(l)}this.handMag.position.set(0,.07,.03),this.handMag.rotation.set(0,0,Math.PI/2+.2),this.handMag.visible=!1;const n=this.lib.register(new Ce({color:10822426,roughness:.45,metalness:0}),.6),i=this.lib.register(new Ce({color:13081157,roughness:.35,metalness:1}),1.4),r=new Ot(new Oe(.0098,.0098,.04,10),n);r.rotation.x=Math.PI/2;const o=new Ot(new Oe(.0102,.0102,.012,10),i);o.rotation.x=Math.PI/2,o.position.z=.025,this.handShell.add(r,o),this.handShell.position.set(0,.07,.03),this.handShell.rotation.set(0,0,Math.PI/2-.4),this.handShell.visible=!1}buildFlash(){const t=Wx(),e=()=>{const o=new si({map:t,transparent:!0,blending:Wn,depthWrite:!1,toneMapped:!1,side:ze});return o.color.setRGB(3.2,2.2,1.2),this.flashMats.push(o),o},n=new Ot(new xn(.34,.34),e());n.rotation.y=0;const i=new Ot(new xn(.5,.17),e());i.rotation.set(0,Math.PI/2,0),i.position.z=-.2;const r=new Ot(new xn(.5,.17),e());r.rotation.set(Math.PI/2,Math.PI/2,0),r.position.z=-.2;for(const o of[n,i,r])o.frustumCulled=!1,o.renderOrder=9,this.flashGroup.add(o);this.flashGroup.visible=!1}equip(t){this.current=t;for(const e of En)this.guns[e].root.visible=e===t;this.guns[t].nodes.root.add(this.flashGroup),this.flashGroup.position.copy(this.guns[t].muzzle.position),this.anim=null}get gun(){return this.guns[this.current]}adsPos(){const t=this.gun;return Jn.set(-t.sight.x,-t.sight.y,-t.sightDist-t.sight.z)}play(t,e){const n=ly(this.current,t);return n?(this.anim={name:t,player:n,t:0,dur:e,next:0,events:n.tl.events},!0):!1}get animName(){return this.anim?.name??null}stopAnim(){this.anim=null}kick(t,e=0){this.kz.v+=t*2.4*(.85+Math.random()*.3),this.kr.v+=t*11*(.8+Math.random()*.4),this.ky.v+=(Math.random()-.5)*t*7,this.kroll.v+=e+(Math.random()-.5)*t*5}muzzleFlash(t=1){this.flashT=.055,this.flashGroup.visible=!0,this.flashGroup.rotation.z=H(0,Math.PI*2),this.flashGroup.scale.setScalar((.75+Math.random()*.5)*t),this.flashLight.intensity=3.2*t}jolt(t,e,n){this.bump.x+=t,this.bump.y+=e,this.bump.z+=n}update(t,e){const n=this.gun;this.sprintA=pe(this.sprintA,e.sprint?1:0,8,t),this.moveA=pe(this.moveA,e.onGround?zt(e.speed01,0,1.5):0,7,t),this.airA=pe(this.airA,e.onGround?0:1,8,t),this.bump.x=pe(this.bump.x,0,10,t),this.bump.y=pe(this.bump.y,0,10,t),this.bump.z=pe(this.bump.z,0,10,t);const i=this.ch;if(this.anim){const p=this.anim;p.t+=t/p.dur;const y=Math.min(1,p.t);for(p.player.sample(y,i);p.next<p.events.length&&p.events[p.next][0]<=y;){const M=p.events[p.next][1];p.next++,this.handleEvent(M),this.onEvent?.(M,this.current)}if(p.t>=1){const M=p.name;this.anim=null,this.onEvent?.("anim:"+M,this.current)}}else for(const p of Object.keys(i))p==="mag"?i[p]=1:p==="hm"?i[p]=0:p==="lhCurl"?i[p]=pe(i[p]??.75,.75,14,t):i[p]=pe(i[p]??0,0,14,t);const r=e.ads,o=cy[this.current],a=this.adsPos(),l=$a.set(Sn(o.p[0],a.x,r),Sn(o.p[1],a.y,r),Sn(o.p[2],a.z,r));let c=Sn(o.r[0],0,r),h=Sn(o.r[1],0,r),u=0;this.bob+=t*(6.5+this.moveA*4.5+(e.sprint?3:0));const d=1-r*.85,f=Math.sin(this.bob),m=Math.sin(this.bob*2),x=this.moveA*d*(1-this.sprintA*.2);l.x+=f*.0065*x,l.y+=(Math.abs(m)*.0045-.002)*x+Math.sin(e.time*1.35)*9e-4*(1-r*.7),l.z+=m*.002*x,u+=f*.012*x,h+=f*.01*x,l.x+=-e.swayX*.0016*(1-r*.6),l.y+=e.swayY*.0012*(1-r*.6),h+=-e.swayX*.0045,c+=e.swayY*.0035,u+=-e.swayX*.0035,l.x+=-.075*this.sprintA,l.y+=-.07*this.sprintA,l.z+=.03*this.sprintA,c+=-.32*this.sprintA,h+=.62*this.sprintA,u+=.22*this.sprintA,l.x+=Math.sin(this.bob*.5)*.012*this.sprintA,l.y+=Math.abs(Math.sin(this.bob))*.014*this.sprintA,l.y+=-.015*this.airA,c+=.04*this.airA,l.y+=.012*e.crouch,l.x+=-.006*e.crouch,e.wallPush>.01&&(l.z+=.12*e.wallPush,l.y+=-.05*e.wallPush,c+=.7*e.wallPush,h+=-.35*e.wallPush),this.spring(this.kz,t,220,22),this.spring(this.kr,t,190,17),this.spring(this.ky,t,190,17),this.spring(this.kroll,t,170,16),l.z+=this.kz.x*(1-r*.45),c+=this.kr.x*(1-r*.3),h+=this.ky.x,u+=this.kroll.x,l.x+=this.bump.x,l.y+=this.bump.y,l.z+=this.bump.z,l.x+=i.wx??0,l.y+=i.wy??0,l.z+=i.wz??0,c+=i.wrx??0,h+=i.wry??0,u+=i.wrz??0,this.debugPose&&(l.set(...this.debugPose.p),c=this.debugPose.r[0],h=this.debugPose.r[1],u=this.debugPose.r[2]),this.wn.position.copy(l),this.wn.rotation.set(c,h,u,"YXZ"),this.wn.updateMatrix();const g=n.nodes;if(g.mag&&(g.mag.visible=(i.mag??1)>=.5,g.mag.position.y=(this.current==="ar"?-.055:-.03)+(i.magY??0)),g.charge&&(g.charge.position.z=.095+(i.charge??0)),g.pump&&(g.pump.position.z=-.28+(i.pump??0)),g.bolt&&this.current==="sr"&&(g.bolt.position.z=.06+(i.bolt??0)),g.handle&&(g.handle.rotation.z=i.handle??0),n.reticle&&(n.reticle.visible=!0),this.flashT>0){this.flashT-=t;const p=zt(this.flashT/.055,0,1);for(const y of this.flashMats)y.opacity=p;this.flashLight.intensity=3.2*p*p,this.flashT<=0&&(this.flashGroup.visible=!1,this.flashLight.intensity=0)}this.positionFlashLight(),this.updateHands(t,e,r),this.updateDrops(t),this.handMag.visible=(i.hm??0)>=.5&&this.current!=="sg",this.handShell.visible=(i.hm??0)>=.5&&this.current==="sg",this.root.visible=!this.hidden}positionFlashLight(){Jn.copy(this.gun.muzzle.position),Jn.applyMatrix4(this.wn.matrix),this.flashLight.position.copy(Jn).add(Mu.set(0,.02,.12))}spring(t,e,n,i){const r=Math.ceil(e/.008),o=e/r;for(let a=0;a<r;a++)t.v+=(-n*t.x-i*t.v)*o,t.x+=t.v*o}handleEvent(t){t==="magOut"&&(this.current==="ar"||this.current==="sr")&&this.dropMag()}dropMag(){const t=this.gun.nodes.mag;if(!t)return;const e=new de;for(const n of t.children)e.add(n.clone());sr.copy(this.wn.matrix).multiply(Za.compose(t.position,t.quaternion,t.scale)),e.applyMatrix4(sr),this.root.add(e),this.drops.push({mesh:e,v:new S(H(-.1,.2),-.5,H(0,.3)),w:new S(H(-3,3),H(-2,2),H(-4,4)),life:.9})}updateDrops(t){for(let e=this.drops.length-1;e>=0;e--){const n=this.drops[e];n.life-=t,n.v.y-=7*t,n.mesh.position.addScaledVector(n.v,t),n.mesh.rotation.x+=n.w.x*t,n.mesh.rotation.y+=n.w.y*t,n.mesh.rotation.z+=n.w.z*t,n.life<=0&&(this.root.remove(n.mesh),this.drops.splice(e,1))}}toCam(t,e=0,n=0,i=0){$a.set(t.pos.x+n,t.pos.y+i,t.pos.z+e).applyMatrix4(this.wn.matrix),_u.copy(t.finger).transformDirection(this.wn.matrix),bu.copy(t.palm).transformDirection(this.wn.matrix)}blendedHand(t,e,n,i){const r=zt(e,0,t.length-1),o=Math.floor(r),a=Math.min(t.length-1,o+1),l=r-o,c=(f,m,x,g)=>{if(f==="pouch"){m.copy(Ka.pos),x.copy(Ka.finger),g.copy(Ka.palm);return}const p=this.gun.hands[f],y=i(f);this.toCam(p,y[2],y[0],y[1]),m.copy($a),x.copy(_u),g.copy(bu)},h=new S,u=new S,d=new S;c(t[o],n.p,n.f,n.q),l>.001&&a!==o&&(c(t[a],h,u,d),n.p.lerp(h,l),n.f.lerp(u,l).normalize(),n.q.lerp(d,l).normalize())}updateHands(t,e,n){const i=this.ch,r=this.current,o=r==="ar"?["fore","mag","pouch","charge"]:r==="sg"?["fore","shell","pouch"]:["fore","mag","pouch"],a=r==="sr"?["grip","bolt"]:["grip"],l=i.lh??0,c=i.rh??0,h=y=>y==="fore"&&r==="sg"?[0,0,i.pump??0]:y==="charge"?[0,0,i.charge??0]:[0,0,0],u=y=>{if(y==="bolt"){const M=i.handle??0;return[-.012*Math.sin(M)+0,.03*(Math.sin(M)-0)*.5,i.bolt??0]}return[0,0,0]};this.blendedHand(o,l,this.lhOut,h),this.blendedHand(a,c,this.rhOut,u);const d=this.arms,f=Jn.set(.21,-.36,.2),m=Mu.set(-.21,-.36,.2);d.right.solve(f.clone(),this.rhOut.p,new S(.35,-1,.15)),d.left.solve(m.clone(),this.lhOut.p,new S(-.45,-1,.1)),d.right.hand.place(this.rhOut.p,this.rhOut.f,this.rhOut.q),d.left.hand.place(this.lhOut.p,this.lhOut.f,this.lhOut.q);const x=i.lhCurl??.75,g=zt(this.trigAmt,0,1);this.trigAmt=pe(this.trigAmt,e.firing?1:0,e.firing?40:18,t);const p=r==="sr"&&c>.5?.45:.8;d.right.hand.setPose(p,r==="sr"&&c>.5?.4:.32+g*.28,r==="sr"&&c>.5?.3:.55),d.left.hand.setPose(x,x*.95,l>1.5?.2:.35)}worldPoint(t,e,n){this.wn.updateMatrix(),Jn.set(0,0,0);let i=t;sr.identity();const r=[];for(;i&&i!==this.wn;)r.push(i),i=i.parent;for(let d=r.length-1;d>=0;d--)r[d].updateMatrix(),sr.multiply(r[d].matrix);Za.copy(this.wn.matrix).multiply(sr),Jn.setFromMatrixPosition(Za);const o=this.camera,a=-Jn.z,l=Jn.x/a*o.projectionMatrix.elements[0],c=Jn.y/a*o.projectionMatrix.elements[5],h=l/e.projectionMatrix.elements[0]*a,u=c/e.projectionMatrix.elements[5]*a;return n.set(h,u,Jn.z),e.localToWorld(n)}}const uy={iron:.88,reddot:.82,holo:.8,acog:.5},Fe=new S,Ue=new S,ns=new S,Ja=new S,Qa=new S,Fi=new S,ci=new S,dy=new S;class fy{constructor(t,e,n,i,r,o,a,l){v(this,"player");v(this,"input");v(this,"vm");v(this,"fx");v(this,"lights");v(this,"ballistics");v(this,"enemies");v(this,"camera");v(this,"current","ar");v(this,"ammo",{ar:{mag:30,reserve:180},sg:{mag:8,reserve:48},sr:{mag:5,reserve:30}});v(this,"st","draw");v(this,"stT",0);v(this,"stDur",.5);v(this,"fireCd",0);v(this,"heat",0);v(this,"prevFire",!1);v(this,"shotCount",0);v(this,"pending",null);v(this,"last","sr");v(this,"shellInserted",!1);v(this,"pendingCasing",!1);v(this,"noiseT",0);v(this,"adsT",0);v(this,"adsAmount",0);v(this,"optic","reddot");v(this,"enabled",!0);v(this,"spreadDeg",1);v(this,"scopeAmount",0);v(this,"overEnemy",!1);v(this,"overT",0);v(this,"stats",{shots:0,hits:0,headshots:0,kills:0,damage:0,longestKill:0});v(this,"onShot",null);v(this,"onDry",null);v(this,"onViewEvent",null);v(this,"onHit",null);v(this,"onImpact",null);v(this,"onSwitch",null);v(this,"onReloadStart",null);v(this,"onKill",null);this.player=t,this.input=e,this.vm=n,this.fx=i,this.lights=r,this.ballistics=o,this.enemies=a,this.camera=l,n.onEvent=(c,h)=>this.handleViewEvent(c,h),this.reset()}get def(){return Gi[this.cur]}get cur(){return this.current}get state(){return this.st}get isReloading(){return this.st==="reload"||this.st==="shellStart"||this.st==="shell"||this.st==="shellEnd"}get reloadProgress(){return this.isReloading?zt(this.stT/Math.max(.01,this.stDur),0,1):0}get mag(){return this.ammo[this.current].mag}get reserve(){return this.ammo[this.current].reserve}get scoped(){return this.def.scope&&this.scopeAmount>.5}setOptic(t){this.optic=t}setEnabled(t){this.enabled=t}reset(){for(const t of En){const e=Gi[t];this.ammo[t].mag=e.mag,this.ammo[t].reserve=e.reserve}this.current="ar",this.last="sr",this.pending=null,this.fireCd=0,this.heat=0,this.prevFire=!1,this.shotCount=0,this.adsAmount=0,this.scopeAmount=0,this.pendingCasing=!1,this.noiseT=0,this.vm.equip("ar"),this.beginDraw(),this.stats.shots=this.stats.hits=this.stats.headshots=this.stats.kills=this.stats.damage=this.stats.longestKill=0}addAmmo(t){let e=!1;for(const n of En){const i=Gi[n],r=this.ammo[n],o=Math.round(i.reserve*1.5),a=Math.max(1,Math.round(i.reserve*t)),l=r.reserve;r.reserve=Math.min(o,r.reserve+a),r.reserve>l&&(e=!0)}return e}ammoFraction(){let t=0;for(const e of En){const n=Gi[e];t+=(this.ammo[e].reserve+this.ammo[e].mag)/(n.reserve+n.mag)}return t/En.length}beginDraw(){const t=this.def;this.st="draw",this.stT=0,this.stDur=t.drawTime,this.vm.play("draw",t.drawTime)}handleViewEvent(t,e){this.onViewEvent?.(t,e),(t==="pumpBack"||t==="boltBack")&&this.pendingCasing&&(this.pendingCasing=!1,this.ejectCasing(e==="sg"?"shell":"sniper"))}ejectCasing(t){const e=this.vm.gun;this.vm.worldPoint(e.eject,this.camera,Fi),this.camera.matrixWorld.extractBasis(Ja,Qa,ns),this.fx.casing(t,Fi,Ja,Qa)}update(t){const e=this.player,n=this.input,i=this.def;if(!this.enabled||!e.alive){this.prevFire=n.fire,this.adsAmount=pe(this.adsAmount,0,12,t),this.scopeAmount=pe(this.scopeAmount,0,14,t),this.applyCamera();return}this.fireCd-=t,this.noiseT-=t,this.heat=Math.max(0,this.heat-t*(i.id==="ar"?4.2:3)),this.stT+=t;let r=null;if(n.switchTo>=0&&n.switchTo<En.length)r=En[n.switchTo];else if(n.switchDir!==0){const h=En.indexOf(this.current);r=En[(h+n.switchDir+En.length)%En.length]}else n.consume("lastWeapon")&&(r=this.last);r&&r!==this.current&&this.st!=="holster"&&this.st!=="draw"&&this.startSwitch(r),n.consume("reload")&&this.tryReload(),this.advanceState(t);const o=(this.st==="ready"||this.st==="cycle"&&i.id!=="sr")&&!e.sprinting,a=n.ads&&o;this.adsT=a?1:0;const l=1/Math.max(.08,i.adsTime);this.adsAmount=zt(this.adsAmount+(this.adsT>.5?l:-l*1.3)*t,0,1),this.scopeAmount=i.scope?eu(.78,.97,this.adsAmount):0;const c=n.fire&&!this.prevFire;this.prevFire=n.fire,n.fire&&(this.current==="sg"&&(this.st==="shell"||this.st==="shellEnd")&&this.ammo.sg.mag>0&&(this.st="ready",this.vm.stopAnim()),this.st==="ready"&&this.fireCd<=0&&!e.sprinting&&(i.auto||c)&&(this.ammo[this.current].mag>0?this.fireShot():c?(this.onDry?.(this.current),this.fireCd=.25,this.tryReload()):i.auto&&(this.fireCd=.2,this.tryReload()))),this.st==="ready"&&this.ammo[this.current].mag===0&&this.ammo[this.current].reserve>0&&this.fireCd<=0&&!n.fire&&this.tryReload(),this.applyCamera(),this.aimTarget(t),this.updateSpread()}applyCamera(){const t=this.player,e=this.def,n=this.current==="ar"?uy[this.optic]??e.adsFov:e.adsFov,i=this.adsAmount,r=i*i*(3-2*i);t.adsAmount=i,t.fovScale=Sn(1,n,r),t.sensScale=Sn(1,It.settings.adsSens*(.35+.65*n),r),this.overEnemy&&this.input.touchActive&&It.settings.aimAssist&&(t.sensScale*=.7)}advanceState(t){const e=this.def;switch(this.st){case"draw":this.stT>=this.stDur&&(this.st="ready");break;case"holster":this.stT>=this.stDur&&this.pending&&(this.last=this.current,this.current=this.pending,this.pending=null,this.vm.equip(this.current),this.adsAmount=0,this.fireCd=.05,this.onSwitch?.(this.current),this.beginDraw());break;case"cycle":this.stT>=this.stDur&&(this.st="ready");break;case"reload":this.stT>=this.stDur&&(this.completeReload(),this.st="ready");break;case"shellStart":this.stT>=this.stDur&&this.nextShellOrEnd();break;case"shell":{const n=this.ammo.sg;!this.shellInserted&&this.stT>=this.stDur*.64&&(this.shellInserted=!0,n.reserve>0&&n.mag<e.mag&&(n.mag++,n.reserve--)),this.stT>=this.stDur&&this.nextShellOrEnd();break}case"shellEnd":this.stT>=this.stDur&&(this.st="ready");break}}nextShellOrEnd(){const t=this.ammo.sg,e=Gi.sg;t.mag<e.mag&&t.reserve>0?(this.st="shell",this.stT=0,this.stDur=e.shell.per,this.shellInserted=!1,this.vm.play("shell",this.stDur)):(this.st="shellEnd",this.stT=0,this.stDur=e.shell.end,this.vm.play("shellEnd",this.stDur))}startSwitch(t){this.pending=t,this.st="holster",this.stT=0,this.stDur=.2,this.vm.play("holster",.2),this.pendingCasing=!1}tryReload(){const t=this.def,e=this.ammo[this.current];if(this.st!=="ready"&&!(this.st==="cycle"&&t.id!=="sg"&&!1)||e.mag>=t.mag||e.reserve<=0)return!1;if(this.onReloadStart?.(this.current),t.shell)return this.st="shellStart",this.stT=0,this.stDur=t.shell.start,this.vm.play("shellStart",this.stDur),!0;const n=e.mag===0;return this.st="reload",this.stT=0,this.stDur=n?t.reloadEmptyTime:t.reloadTime,this.vm.play(n?"reloadEmpty":"reload",this.stDur),!0}completeReload(){const t=this.def,e=this.ammo[this.current],n=t.mag-e.mag,i=Math.max(0,Math.min(n,e.reserve));e.mag+=i,e.reserve-=i}currentSpreadDeg(){const t=this.player,e=this.def,n=this.adsAmount;let i=Sn(e.hipSpread,e.adsSpread,n*n*(3-2*n));const r=zt(t.speed/4.3,0,1.6);return i+=e.moveSpread*r*(1-n*.7),i+=this.heat*e.perShotSpread*6*(1-n*.5),t.onGround||(i+=e.moveSpread*2.2),t.crouch>.5&&(i*=.75),i}updateSpread(){this.spreadDeg=this.currentSpreadDeg()}fireShot(){const t=this.def,e=this.ammo[this.current],n=this.player;e.mag=Math.max(0,e.mag-1),this.shotCount++,this.stats.shots++,this.fireCd=60/t.rpm;const i=this.currentSpreadDeg();this.heat=Math.min(1.6,this.heat+1),this.camera.updateMatrixWorld(!0),this.camera.getWorldPosition(Fe),this.camera.matrixWorld.extractBasis(Ja,Qa,ns),ns.negate(),this.vm.worldPoint(this.vm.gun.muzzle,this.camera,Fi);let r=null,o=!1,a=!1,l=0,c=0;const h=t.range[1]*1.5,u=t.pellets;for(let g=0;g<u;g++){Ud(Ue,ns,i*Nn,t.pellets>1?.62:1.15),this.assist(Ue);const p=this.ballistics.trace(Fe.x,Fe.y,Fe.z,Ue.x,Ue.y,Ue.z,h,"enemies",t.damage);if(c=Math.max(c,p.t),dy.set(Fe.x+Ue.x*p.t,Fe.y+Ue.y*p.t,Fe.z+Ue.z*p.t),p.kind==="enemy"&&p.enemy){const y=Sn(1,t.farMul,eu(t.range[0],t.range[1],p.t)),M=p.zone==="head"?t.headMul:p.zone==="limb"?t.limbMul:1,b=t.damage*y*M,T=p.enemy,E=T.alive,_=this.enemies.damageEnemy(T,b,p.zone,Ue.x,Ue.z);if(E){o=!0,l+=b,this.fx.blood(p.x,p.y,p.z,Ue.x,Ue.y,Ue.z,p.zone==="head"?1.6:t.pellets>1?.5:1,p.zone==="head");const w={zone:p.zone,killed:_,headshot:p.zone==="head",damage:b,enemy:T,dist:p.t,weapon:t.id};(!r||w.killed&&!r.killed||w.headshot&&!r.headshot&&!r.killed)&&(r=w),_&&(a=!0,this.stats.kills++,this.stats.longestKill=Math.max(this.stats.longestKill,p.t))}}else p.kind==="world"?(this.fx.impact({x:p.x,y:p.y,z:p.z,nx:p.nx,ny:p.ny,nz:p.nz,surf:p.surf},Ue.x,Ue.y,Ue.z,t.pellets>1?.6:1),(g===0||t.pellets===1)&&this.onImpact?.(p.surf,p.x,p.y,p.z)):p.glass>0&&this.onImpact?.(ut.Glass,p.x,p.y,p.z);if(t.tracerEvery>0&&this.shotCount%t.tracerEvery===0&&g===0){const y=Math.min(p.t,140);ci.set(Fe.x+Ue.x*y,Fe.y+Ue.y*y,Fe.z+Ue.z*y),this.fx.tracer(Fi,ci,!1)}else t.pellets>1&&g<3&&p.t>3&&(ci.set(Fe.x+Ue.x*Math.min(p.t,30),Fe.y+Ue.y*Math.min(p.t,30),Fe.z+Ue.z*Math.min(p.t,30)),this.fx.tracer(Fi,ci,!1))}o&&this.stats.hits++,r&&(a&&(r.killed=!0),r.damage=l,r.headshot&&this.stats.headshots++,this.stats.damage+=l,this.onHit?.(r),a&&this.onKill?.(r));const d=Sn(1,t.adsRecoilMul,this.adsAmount),f=n.crouch>.5?.85:1,m=H(t.recoilPitch[0],t.recoilPitch[1])*Nn*d*f,x=H(t.recoilYaw[0],t.recoilYaw[1])*Nn*d*f;n.addRecoil(m,x),n.camKick.pitch+=t.kick*.5*d,n.addShake(t.id==="sg"?.35:t.id==="sr"?.3:.06),this.vm.kick(t.kick*(1-this.adsAmount*.35),(Math.random()-.5)*.02),this.vm.muzzleFlash(t.flash*(this.adsAmount>.5?.75:1)),this.lights.flash(Fi,16757610,t.id==="sg"?55:t.id==="sr"?60:38,.06,t.id==="ar"?14:18),this.fx.muzzleSmoke(Fi,ns,t.id==="ar"?.8:1.4,t.id!=="ar"),t.casing==="rifle"?this.ejectCasing("rifle"):this.pendingCasing=!0,t.id==="sg"?(this.st="cycle",this.stT=0,this.stDur=t.cycleTime,this.vm.play("pump",t.cycleTime)):t.id==="sr"&&(this.st="cycle",this.stT=0,this.stDur=t.cycleTime,this.vm.play("bolt",t.cycleTime)),this.fireCd=Math.max(this.fireCd,t.cycleTime>0?t.cycleTime:0),this.noiseT<=0&&(this.noiseT=.3,this.enemies.noise(n.pos.x,n.pos.y,n.pos.z,t.id==="ar"?62:78,!0)),this.onShot?.(this.current,t,Fi)}assist(t){if(!this.input.touchActive||!It.settings.aimAssist)return;const e=this.nearestTargetInCone(t,3.2*Nn);if(!e)return;const n=e.enemy;ci.set(n.pos.x,n.pos.y+(e.err<1.2*Nn?1.55:1.25),n.pos.z).sub(Fe).normalize(),t.lerp(ci,.45).normalize()}nearestTargetInCone(t,e){let n=null;for(const i of this.enemies.enemies){if(!i.alive)continue;ci.set(i.pos.x-Fe.x,i.pos.y+1.3-Fe.y,i.pos.z-Fe.z);const r=ci.length();if(r<2||r>70)continue;ci.divideScalar(r);const o=Math.acos(zt(ci.dot(t),-1,1));o<e&&(!n||o<n.err)&&(n={enemy:i,err:o})}return n}aimTarget(t){if(this.overT-=t,this.overT>0)return;this.overT=.08,this.camera.getWorldPosition(Fe),this.camera.getWorldDirection(ns);const e=this.nearestTargetInCone(ns,2.2*Nn);let n=!1;if(e){const i=e.enemy;n=this.ballistics!==null&&this.enemies.ctx.world.los(Fe.x,Fe.y,Fe.z,i.pos.x,i.pos.y+1.3,i.pos.z)}this.overEnemy=n}get vmFiring(){return this.input.fire&&this.st==="ready"&&this.ammo[this.current].mag>0}}const py=`
attribute vec3 aPos; attribute vec3 aVel; attribute vec4 aData; attribute vec4 aColor; attribute vec2 aMisc;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  vec4 mv = viewMatrix * vec4( aPos, 1.0 );
  vec2 q = position.xy;
  float size = aData.x; float rot = aData.y;
  vec2 off;
  #ifdef SPARK
    vec3 vv = ( viewMatrix * vec4( aVel, 0.0 ) ).xyz;
    vec2 dir = vv.xy; float dl = length( dir ); dir = dl > 1e-4 ? dir / dl : vec2( 0.0, 1.0 );
    float len = length( aVel ) * aMisc.y;
    vec2 perp = vec2( -dir.y, dir.x );
    off = dir * q.y * ( size + len ) + perp * q.x * size;
  #else
    float c = cos( rot ), s = sin( rot );
    off = vec2( c * q.x - s * q.y, s * q.x + c * q.y ) * size;
    vRot = vec2( c, s );
  #endif
  mv.xy += off;
  gl_Position = projectionMatrix * mv;
  vUv = q + 0.5; vColor = aColor; vAge = aData.z; vLight = aMisc.x;
}`,my=`
uniform sampler2D uTex; uniform vec3 uLightView; uniform vec3 uSun; uniform vec3 uAmb;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  // Textur dreht mit dem Sprite
  vec2 p = vUv - 0.5;
  vec2 uv = vec2( vRot.x * p.x + vRot.y * p.y, -vRot.y * p.x + vRot.x * p.y ) + 0.5;
  vec4 t = texture2D( uTex, uv );
  vec3 n = t.xyz * 2.0 - 1.0;
  n.xy = vec2( vRot.x * n.x - vRot.y * n.y, vRot.y * n.x + vRot.x * n.y );
  float ndl = dot( normalize( n ), uLightView ) * 0.5 + 0.5;
  vec3 col = vColor.rgb * ( uAmb + uSun * ndl * ndl * vLight );
  float a = t.a * vColor.a;
  if ( a < 0.003 ) discard;
  gl_FragColor = vec4( col, a );
}`,gy=`
uniform sampler2D uTex;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  vec2 p = vUv - 0.5;
  vec2 uv = vec2( vRot.x * p.x + vRot.y * p.y, -vRot.y * p.x + vRot.x * p.y ) + 0.5;
  float t = texture2D( uTex, uv ).a;
  // Farbverlauf nach Alter: weiß-gelb → orange → dunkelrot
  vec3 hot = vec3( 1.0, 0.86, 0.5 ), mid = vec3( 1.0, 0.42, 0.1 ), cool = vec3( 0.5, 0.08, 0.02 );
  vec3 c = mix( mix( hot, mid, smoothstep( 0.0, 0.35, vAge ) ), cool, smoothstep( 0.3, 1.0, vAge ) );
  gl_FragColor = vec4( c * vColor.rgb * t * vColor.a, t * vColor.a );
}`,vy=`
uniform sampler2D uTex;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  vec4 t = texture2D( uTex, vUv );
  gl_FragColor = vec4( vColor.rgb * t.a * vColor.a, t.a * vColor.a );
}`;class fo{constructor(t,e,n,i,r){v(this,"kind");v(this,"max");v(this,"mesh");v(this,"geo",new bd);v(this,"n",0);v(this,"pos");v(this,"vel");v(this,"data");v(this,"col");v(this,"misc");v(this,"life");v(this,"age");v(this,"s0");v(this,"s1");v(this,"rs");v(this,"drag");v(this,"grav");v(this,"a0");v(this,"fin");v(this,"bnc");v(this,"fpow");v(this,"aPos");v(this,"aVel");v(this,"aData");v(this,"aCol");v(this,"aMisc");v(this,"material");this.kind=t,this.max=e;const o=new xn(1,1);this.geo.index=o.index,this.geo.setAttribute("position",o.attributes.position),this.geo.setAttribute("uv",o.attributes.uv);const a=c=>{const h=new Float32Array(e*c),u=new Vi(h,c);return u.setUsage(Ls),[h,u]};[this.pos,this.aPos]=a(3),[this.vel,this.aVel]=a(3),[this.data,this.aData]=a(4),[this.col,this.aCol]=a(4),[this.misc,this.aMisc]=a(2),this.geo.setAttribute("aPos",this.aPos),this.geo.setAttribute("aVel",this.aVel),this.geo.setAttribute("aData",this.aData),this.geo.setAttribute("aColor",this.aCol),this.geo.setAttribute("aMisc",this.aMisc),this.life=new Float32Array(e),this.age=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.rs=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.a0=new Float32Array(e),this.fin=new Float32Array(e),this.bnc=new Float32Array(e),this.fpow=new Float32Array(e),this.geo.instanceCount=0;const l=t==="spark"?{SPARK:""}:{};this.material=new qn({vertexShader:py,fragmentShader:t==="lit"?my:t==="fire"?gy:vy,uniforms:{uTex:{value:n},uLightView:r.uLightView,uSun:r.uSun,uAmb:r.uAmb},transparent:!0,depthWrite:!1,depthTest:!0,blending:i?Wn:Fs,defines:l,fog:!1}),this.mesh=new Ot(this.geo,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?11:10}emit(t){let e;this.n>=this.max?e=Math.floor(Math.random()*this.max):e=this.n++;const n=e*3,i=e*4;this.pos[n]=t.x,this.pos[n+1]=t.y,this.pos[n+2]=t.z,this.vel[n]=t.vx??0,this.vel[n+1]=t.vy??0,this.vel[n+2]=t.vz??0,this.life[e]=t.life,this.age[e]=0,this.s0[e]=t.size0,this.s1[e]=t.size1??t.size0,this.rs[e]=t.rotSpeed??0,this.data[i]=t.size0,this.data[i+1]=t.rot??H(0,6.283),this.data[i+2]=0,this.data[i+3]=t.a??1,this.col[i]=t.r??1,this.col[i+1]=t.g??1,this.col[i+2]=t.b??1,this.col[i+3]=t.a??1,this.misc[e*2]=t.light??1,this.misc[e*2+1]=t.stretch??.03,this.drag[e]=t.drag??0,this.grav[e]=t.gravity??0,this.a0[e]=t.a??1,this.fin[e]=t.fadeIn??.08,this.bnc[e]=t.bounce??0,this.fpow[e]=t.fadePow??1}kill(t){const e=--this.n;if(t===e)return;const n=(i,r)=>{for(let o=0;o<r;o++)i[t*r+o]=i[e*r+o]};n(this.pos,3),n(this.vel,3),n(this.data,4),n(this.col,4),n(this.misc,2),this.life[t]=this.life[e],this.age[t]=this.age[e],this.s0[t]=this.s0[e],this.s1[t]=this.s1[e],this.rs[t]=this.rs[e],this.drag[t]=this.drag[e],this.grav[t]=this.grav[e],this.a0[t]=this.a0[e],this.fin[t]=this.fin[e],this.bnc[t]=this.bnc[e],this.fpow[t]=this.fpow[e]}update(t){for(let e=this.n-1;e>=0;e--){const n=this.age[e]+=t,i=this.life[e];if(n>=i){this.kill(e);continue}const r=n/i,o=e*3,a=e*4,l=this.vel;l[o+1]-=this.grav[e]*t;const c=1/(1+this.drag[e]*t);l[o]*=c,l[o+1]*=c,l[o+2]*=c,this.pos[o]+=l[o]*t,this.pos[o+1]+=l[o+1]*t,this.pos[o+2]+=l[o+2]*t,this.bnc[e]>0&&this.pos[o+1]<.03&&l[o+1]<0&&(this.pos[o+1]=.03,l[o+1]*=-this.bnc[e],l[o]*=.7,l[o+2]*=.7);const h=this.data,u=1-(1-r)*(1-r);h[a]=this.s0[e]+(this.s1[e]-this.s0[e])*u,h[a+1]+=this.rs[e]*t,h[a+2]=r;const d=this.fin[e],f=d>0?zt(r/d,0,1):1;this.col[a+3]=this.a0[e]*f*Math.pow(1-r,this.fpow[e])}if(this.geo.instanceCount=this.n,this.n>0){this.aPos.needsUpdate=!0,this.aVel.needsUpdate=!0,this.aData.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aMisc.needsUpdate=!0;for(const e of[this.aPos,this.aVel,this.aData,this.aCol,this.aMisc])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize)}this.mesh.visible=this.n>0}clear(){this.n=0,this.geo.instanceCount=0,this.mesh.visible=!1}dispose(){this.geo.dispose(),this.material.dispose()}}class xy{constructor(t){v(this,"group",new de);v(this,"smoke");v(this,"fire");v(this,"spark");v(this,"glow");v(this,"uni",{uLightView:{value:new S(.3,.8,.5)},uSun:{value:new S(1,.8,.6)},uAmb:{value:new S(.3,.32,.38)}});v(this,"scale",1);const e=Math.max(200,t);this.smoke=new fo("lit",e,Gx(0),!1,this.uni),this.fire=new fo("fire",Math.floor(e*.4),Hx(),!0,this.uni),this.spark=new fo("spark",Math.floor(e*.6),Vx(),!0,this.uni),this.glow=new fo("soft",Math.floor(e*.3),Bx(),!0,this.uni),this.group.add(this.smoke.mesh,this.fire.mesh,this.spark.mesh,this.glow.mesh)}setLight(t,e,n,i,r){this.uni.uLightView.value.copy(e).transformDirection(t.matrixWorldInverse).normalize(),this.uni.uSun.value.set(n.r*i,n.g*i,n.b*i),this.uni.uAmb.value.set(r.r,r.g,r.b)}update(t){this.smoke.update(t),this.fire.update(t),this.spark.update(t),this.glow.update(t)}clear(){this.smoke.clear(),this.fire.clear(),this.spark.clear(),this.glow.clear()}get count(){return this.smoke.n+this.fire.n+this.spark.n+this.glow.n}dispose(){this.smoke.dispose(),this.fire.dispose(),this.spark.dispose(),this.glow.dispose()}}const $l=new S,pr=new $e,Xo=new Wt,Vd=new S,Zl=new Pt,Su=new S(0,0,1);class rr{constructor(t,e,n=16777215,i=!0){v(this,"cap");v(this,"mesh");v(this,"n",0);v(this,"head",0);this.cap=e;const r=i?new $f({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,color:n}):new si({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,color:n});this.mesh=new uc(new xn(1,1),r,e),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.receiveShadow=!1}add(t,e,n,i){pr.setFromUnitVectors(Su,e),$l.copy(t).addScaledVector(e,.004);const r=new $e().setFromAxisAngle(Su,i);pr.multiply(r),Xo.compose($l,pr,Vd.set(n,n,n)),this.mesh.setMatrixAt(this.head,Xo),this.head=(this.head+1)%this.cap,this.n=Math.min(this.cap,this.n+1),this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.n=0,this.head=0,this.mesh.count=0}}const yy=`
attribute vec3 aTail; attribute vec3 aHead; attribute vec4 aColor; attribute float aWidth;
varying vec2 vUv; varying vec4 vColor;
uniform vec3 uCam;
void main() {
  vec4 a = viewMatrix * vec4( aTail, 1.0 ), b = viewMatrix * vec4( aHead, 1.0 );
  vec3 d = normalize( b.xyz - a.xyz + 1e-5 );
  vec3 mid = ( a.xyz + b.xyz ) * 0.5;
  vec3 side = normalize( cross( d, mid ) );
  float t = position.y + 0.5;
  vec3 p = mix( a.xyz, b.xyz, t ) + side * position.x * aWidth;
  gl_Position = projectionMatrix * vec4( p, 1.0 );
  float camDist = length( mix( aTail, aHead, t ) - uCam );
  vUv = vec2( position.x + 0.5, t );
  vColor = aColor;
  vColor.a *= smoothstep( 1.5, 7.0, camDist );
}`,My=`
varying vec2 vUv; varying vec4 vColor;
void main() {
  float across = 1.0 - abs( vUv.x - 0.5 ) * 2.0;
  float along = smoothstep( 0.0, 0.85, vUv.y ) * smoothstep( 1.02, 0.9, vUv.y );
  float a = pow( across, 1.5 ) * along * vColor.a;
  gl_FragColor = vec4( vColor.rgb * a * 4.0, a );
}`;class _y{constructor(t){v(this,"max");v(this,"mesh");v(this,"items",[]);v(this,"geo",new bd);v(this,"aTail");v(this,"aHead");v(this,"aCol");v(this,"aW");v(this,"uCam",{value:new S});this.max=t;const e=new xn(1,1);this.geo.index=e.index,this.geo.setAttribute("position",e.attributes.position),this.aTail=new Vi(new Float32Array(t*3),3).setUsage(Ls),this.aHead=new Vi(new Float32Array(t*3),3).setUsage(Ls),this.aCol=new Vi(new Float32Array(t*4),4).setUsage(Ls),this.aW=new Vi(new Float32Array(t),1).setUsage(Ls),this.geo.setAttribute("aTail",this.aTail),this.geo.setAttribute("aHead",this.aHead),this.geo.setAttribute("aColor",this.aCol),this.geo.setAttribute("aWidth",this.aW),this.geo.instanceCount=0;const n=new qn({vertexShader:yy,fragmentShader:My,uniforms:{uCam:this.uCam},transparent:!0,depthWrite:!1,blending:Wn,side:ze,fog:!1});this.mesh=new Ot(this.geo,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12;for(let i=0;i<t;i++)this.items.push({alive:!1,sx:0,sy:0,sz:0,dx:0,dy:0,dz:0,dist:0,head:0,speed:0,len:0,r:1,g:1,b:1,w:.02})}add(t,e,n,i,r,o,a,l){let c=this.items.find(u=>!u.alive);c||(c=this.items[Math.floor(Math.random()*this.max)]);const h=t.distanceTo(e);h<.5||(c.alive=!0,c.sx=t.x,c.sy=t.y,c.sz=t.z,c.dx=(e.x-t.x)/h,c.dy=(e.y-t.y)/h,c.dz=(e.z-t.z)/h,c.dist=h,c.head=0,c.speed=n,c.len=i,c.r=r,c.g=o,c.b=a,c.w=l)}update(t,e){this.uCam.value.copy(e);let n=0;const i=this.aTail.array,r=this.aHead.array,o=this.aCol.array,a=this.aW.array;for(const l of this.items){if(!l.alive)continue;l.head+=l.speed*t;const c=Math.max(0,l.head-l.len);if(c>=l.dist){l.alive=!1;continue}const h=Math.min(l.head,l.dist);i[n*3]=l.sx+l.dx*c,i[n*3+1]=l.sy+l.dy*c,i[n*3+2]=l.sz+l.dz*c,r[n*3]=l.sx+l.dx*h,r[n*3+1]=l.sy+l.dy*h,r[n*3+2]=l.sz+l.dz*h;const u=l.head>l.dist?zt(1-(l.head-l.dist)/l.len,0,1):1;o[n*4]=l.r,o[n*4+1]=l.g,o[n*4+2]=l.b,o[n*4+3]=u,a[n]=l.w,n++}this.geo.instanceCount=n,this.aTail.needsUpdate=this.aHead.needsUpdate=this.aCol.needsUpdate=this.aW.needsUpdate=n>0,this.mesh.visible=n>0}clear(){for(const t of this.items)t.alive=!1;this.geo.instanceCount=0,this.mesh.visible=!1}}class by{constructor(t,e){v(this,"max");v(this,"world");v(this,"meshes");v(this,"items",[]);v(this,"counts",{brass:0,shell:0,chunk:0,shard:0,sniper:0});v(this,"onBounce",null);this.max=t,this.world=e;const n=(f,m,x)=>{const g=new uc(f,m,x);return g.count=0,g.frustumCulled=!1,g.castShadow=!1,g.receiveShadow=!1,g.instanceMatrix.setUsage(Ls),g},i=new Ce({color:13673034,metalness:1,roughness:.3}),r=new Ce({color:11545120,metalness:0,roughness:.5}),o=new Ce({color:16777215,roughness:1,metalness:0}),a=new Ce({color:12574952,roughness:.1,metalness:.2,transparent:!0,opacity:.55,side:ze}),l=new Oe(.0028,.0032,.019,8);l.rotateZ(Math.PI/2);const c=new Oe(.0095,.0095,.05,8);c.rotateZ(Math.PI/2);const h=new Oe(.0045,.0055,.065,8);h.rotateZ(Math.PI/2);const u=new Yo(.5,0),d=new Pe;d.setAttribute("position",new Kt([0,.5,0,-.3,-.4,0,.35,-.3,0],3)),d.computeVertexNormals(),this.meshes={brass:n(l,i,60),shell:n(c,r,24),sniper:n(h,i,12),chunk:n(u,o,t),shard:n(d,a,80)},this.meshes.chunk.instanceColor=new Vi(new Float32Array(t*3),3);for(let f=0;f<t+180;f++)this.items.push({alive:!1,kind:"chunk",x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,life:0,size:1,rest:!1,bounces:0,cr:1,cg:1,cb:1})}get group(){return Object.values(this.meshes)}spawn(t,e,n,i,r,o,a,l=1,c){const h=this.meshes[t].instanceMatrix.count;let u=0;for(const f of this.items)f.alive&&f.kind===t&&u++;let d;if(u>=h){if(d=this.items.find(f=>f.alive&&f.kind===t&&f.rest),!d)return}else d=this.items.find(f=>!f.alive);d&&(d.alive=!0,d.kind=t,d.x=e,d.y=n,d.z=i,d.vx=r,d.vy=o,d.vz=a,d.rx=H(0,6.28),d.ry=H(0,6.28),d.rz=H(0,6.28),d.wx=H(-18,18),d.wy=H(-18,18),d.wz=H(-18,18),d.life=t==="chunk"?H(4,7):t==="shard"?H(5,8):H(8,14),d.size=l,d.rest=!1,d.bounces=0,c?(d.cr=c.r,d.cg=c.g,d.cb=c.b):d.cr=d.cg=d.cb=1)}update(t){const e=this.counts;e.brass=e.shell=e.chunk=e.shard=e.sniper=0;for(const n of this.items){if(!n.alive)continue;if(n.life-=t,n.life<=0){n.alive=!1;continue}if(!n.rest){n.vy-=9.8*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.rx+=n.wx*t,n.ry+=n.wy*t,n.rz+=n.wz*t;const l=n.kind==="chunk"?n.size*.3:n.kind==="shard"?.01:.005,c=n.y<4.5?this.world.groundAt(n.x,n.z,n.y+.15,.01,.4):-10;if(n.y-l<=c&&n.vy<0){n.y=c+l;const h=Math.abs(n.vy);h>.8&&n.bounces<3?(n.vy=-n.vy*.38,n.vx*=.6,n.vz*=.6,n.wx*=.5,n.wy*=.5,n.wz*=.5,n.bounces++,this.onBounce?.(n.kind,n.x,n.y,n.z,h)):(n.rest=!0,n.vx=n.vy=n.vz=0,n.rx=n.kind==="shard"?Math.PI/2:n.rx)}}const i=this.meshes[n.kind],r=e[n.kind]++;if(r>=i.instanceMatrix.count){e[n.kind]--;continue}const o=n.life<1?n.life:1,a=n.kind==="chunk"?n.size*(.6+.4*o):n.kind==="shard"?n.size*o:o;pr.setFromEuler(new yn(n.rx,n.ry,n.rz)),Xo.compose($l.set(n.x,n.y,n.z),pr,Vd.set(a*(n.kind==="chunk"?1.2:1),a*(n.kind==="chunk"?.8:1),a)),i.setMatrixAt(r,Xo),n.kind==="chunk"&&i.instanceColor&&i.setColorAt(r,Zl.setRGB(n.cr,n.cg,n.cb))}for(const n of Object.keys(this.meshes)){const i=this.meshes[n];i.count=e[n],i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.visible=e[n]>0}}clear(){for(const t of this.items)t.alive=!1;for(const t of Object.values(this.meshes))t.count=0,t.visible=!1}}const wu={[ut.Concrete]:[.62,.6,.57],[ut.Metal]:[.5,.5,.52],[ut.Wood]:[.55,.42,.28],[ut.Glass]:[.75,.85,.9],[ut.Dirt]:[.5,.42,.32],[ut.Sand]:[.7,.6,.42],[ut.Flesh]:[.5,.05,.05],[ut.Water]:[.7,.8,.9]};class Sy{constructor(t,e,n){v(this,"world");v(this,"lights");v(this,"group",new de);v(this,"particles");v(this,"holes");v(this,"scorch");v(this,"bloodDecals");v(this,"tracers");v(this,"debris");v(this,"q");v(this,"onExplosion",null);v(this,"ringMesh",[]);v(this,"rings",[]);v(this,"sunDir",new S);v(this,"sunColor",new Pt);v(this,"ambCol",new Pt);v(this,"sunStrength",.3);v(this,"tmpHit",new S);v(this,"tmpN",new S);v(this,"indoor",()=>!1);this.world=t,this.lights=e,this.q=n,this.particles=new xy(n.particles),this.holes={concrete:new rr(Ba("concrete"),n.decals),metal:new rr(Ba("metal"),Math.floor(n.decals*.6)),wood:new rr(Ba("wood"),Math.floor(n.decals*.5))},this.scorch=new rr(Xx(),12),this.bloodDecals=new rr($x(),Math.floor(n.decals*.5),16777215,!0),this.tracers=new _y(48),this.debris=new by(Math.max(30,Math.floor(n.particles*.08)),t),this.group.add(this.particles.group,this.tracers.mesh,this.scorch.mesh,this.bloodDecals.mesh,...Object.values(this.holes).map(r=>r.mesh),...this.debris.group);const i=new Ko(.2,1,32);i.rotateX(-Math.PI/2);for(let r=0;r<4;r++){const o=new Ot(i,new si({color:16756848,transparent:!0,opacity:0,blending:Wn,depthWrite:!1,toneMapped:!1}));o.visible=!1,o.renderOrder=13,this.group.add(o),this.ringMesh.push(o)}}setQuality(t){this.q=t}setEnvironment(t,e){this.sunDir.copy(e),this.sunColor.setRGB(...t.sunColor),this.sunStrength=t.sunLight*.07,this.ambCol.setRGB(t.hemiSky[0]*t.hemiIntensity*.9+.05,t.hemiSky[1]*t.hemiIntensity*.9+.05,t.hemiSky[2]*t.hemiIntensity*.9+.05)}update(t,e){e.updateMatrixWorld(),this.particles.setLight(e,this.sunDir,this.sunColor,this.sunStrength,this.ambCol),this.particles.update(t),this.tracers.update(t,e.position),this.debris.update(t);for(let n=this.rings.length-1;n>=0;n--){const i=this.rings[n];i.t+=t;const r=i.t/i.dur;if(r>=1){i.mesh.visible=!1,this.rings.splice(n,1);continue}const o=i.r*(1-Math.pow(1-r,3));i.mesh.scale.set(o,1,o),i.mesh.material.opacity=(1-r)*.55}}lightFactor(t,e,n){return this.indoor(t,e,n)?.12:1}puff(t,e,n,i,r,o,a,l,c,h=.5,u=2.5,d=2.2){this.particles.smoke.emit({x:t,y:e,z:n,vx:i,vy:r,vz:o,life:l,size0:a,size1:a*u,r:c[0],g:c[1],b:c[2],a:h,drag:d,rotSpeed:H(-.8,.8),light:this.lightFactor(t,e,n),fadeIn:.15,fadePow:1.3})}impact(t,e,n,i,r=1){const o=this.particles,a=this.tmpN.set(t.nx,t.ny,t.nz),l=wu[t.surf]??wu[0],c=this.lightFactor(t.x,t.y,t.z);t.surf!==ut.Flesh&&t.surf!==ut.Glass&&(t.surf===ut.Metal?this.holes.metal:t.surf===ut.Wood?this.holes.wood:this.holes.concrete).add(this.tmpHit.set(t.x,t.y,t.z),a,H(.07,.11)*r,H(0,6.28));const h=this.q.particles>1e3?4:3;for(let f=0;f<h;f++)this.puff(t.x+t.nx*.03,t.y+t.ny*.03,t.z+t.nz*.03,(t.nx+H(-.6,.6))*.9,(t.ny+H(-.3,.8))*.9,(t.nz+H(-.6,.6))*.9,H(.07,.12)*r,H(.45,.9),l,.42*Math.max(c,.5),3.2,3);const u=t.surf===ut.Metal?10:t.surf===ut.Concrete?4:(t.surf===ut.Wood,0);for(let f=0;f<u;f++){const m=H(2.5,7);o.spark.emit({x:t.x,y:t.y,z:t.z,vx:(t.nx+H(-.8,.8))*m,vy:(t.ny+H(-.5,.9))*m,vz:(t.nz+H(-.8,.8))*m,life:H(.18,.45),size0:.012,size1:.006,r:1,g:.62,b:.25,a:1,gravity:9,drag:.8,stretch:.022,bounce:.35,fadeIn:0})}t.surf===ut.Metal&&o.glow.emit({x:t.x+t.nx*.02,y:t.y+t.ny*.02,z:t.z+t.nz*.02,life:.07,size0:.14*r,size1:.04,r:2.4,g:1.5,b:.7,a:1,fadeIn:0});const d=t.surf===ut.Concrete||t.surf===ut.Wood?3:t.surf===ut.Dirt?2:0;if(d&&this.q.particles>400){const f=Zl.setRGB(l[0]*.8,l[1]*.8,l[2]*.8);for(let m=0;m<d;m++)this.debris.spawn("chunk",t.x+t.nx*.04,t.y+t.ny*.04,t.z+t.nz*.04,(t.nx+H(-.7,.7))*H(1.5,4),(t.ny+H(.1,1))*H(1.5,4),(t.nz+H(-.7,.7))*H(1.5,4),H(.012,.03)*r,f)}}blood(t,e,n,i,r,o,a=1,l=!1){const c=this.particles,h=Math.ceil((l?7:4)*a);for(let d=0;d<h;d++)c.smoke.emit({x:t,y:e,z:n,vx:i*H(.5,2.5)+H(-.8,.8),vy:r*1.5+H(-.3,1),vz:o*H(.5,2.5)+H(-.8,.8),life:H(.35,.7),size0:H(.05,.09),size1:H(.11,.2),r:.32,g:.02,b:.03,a:.75,drag:3,gravity:3.5,light:this.lightFactor(t,e,n)*.6+.2,fadeIn:.05,fadePow:1.6});for(let d=0;d<3*a;d++)c.spark.emit({x:t,y:e,z:n,vx:i*H(1,5)+H(-1.5,1.5),vy:H(0,3),vz:o*H(1,5)+H(-1.5,1.5),life:H(.25,.5),size0:.014,r:.5,g:.02,b:.03,a:.9,gravity:10,drag:.5,stretch:.03,fadeIn:0});const u=this.world.raycast(t,e,n,i,r,o,3.2,ne.BULLET);u&&this.q.decals>20&&this.bloodDecals.add(this.tmpHit.set(u.x,u.y,u.z),this.tmpN.set(u.nx,u.ny,u.nz),H(.25,.6)*(l?1.4:1),H(0,6.28))}muzzleSmoke(t,e,n=1,i=!1){const r=this.lightFactor(t.x,t.y,t.z),o=i?3:1;for(let a=0;a<o;a++)this.puff(t.x+e.x*.1*a,t.y+e.y*.1*a,t.z+e.z*.1*a,e.x*H(1.5,3.5)+H(-.3,.3),e.y*1.2+H(.2,.7),e.z*H(1.5,3.5)+H(-.3,.3),.06*n,H(.5,.9),[.78,.76,.72],.22*Math.max(r,.5),5,2.6);if(this.q.particles>600)for(let a=0;a<2;a++)this.particles.spark.emit({x:t.x,y:t.y,z:t.z,vx:e.x*H(5,12)+H(-1.2,1.2),vy:e.y*H(5,12)+H(-1,1.5),vz:e.z*H(5,12)+H(-1.2,1.2),life:H(.08,.2),size0:.01,r:1,g:.7,b:.35,a:1,gravity:4,drag:1.8,stretch:.02,fadeIn:0})}tracer(t,e,n=!1){n?this.tracers.add(t,e,260,5.5,1,.25,.12,.05):this.tracers.add(t,e,420,9,1,.82,.45,.035)}casing(t,e,n,i){if(this.q.casings<=0)return;const r=t==="rifle"?"brass":t==="shell"?"shell":"sniper",o=H(2.2,3.6);this.debris.spawn(r,e.x,e.y,e.z,n.x*o+i.x*H(.8,1.8)+H(-.3,.3),n.y*o+i.y*H(1.5,2.6),n.z*o+i.z*H(.8,1.8)+H(-.3,.3))}glassBreak(t,e,n,i,r,o,a){const l=this.q.particles>800?26:14;for(let c=0;c<l;c++)this.debris.spawn("shard",t+H(-o/2,o/2),e+H(-a/2,a/2),n+H(-o/2,o/2)*Math.abs(i),i*H(.5,2.5)+H(-.5,.5),H(0,1.5),r*H(.5,2.5)+H(-.5,.5),H(.05,.14));for(let c=0;c<6;c++)this.particles.glow.emit({x:t+H(-o/2,o/2),y:e+H(-a/2,a/2),z:n,life:H(.1,.25),size0:.1,size1:.2,r:1.2,g:1.4,b:1.5,a:.7,fadeIn:0});this.puff(t,e,n,0,.3,0,.3,.9,[.8,.85,.88],.25,3)}explosion(t,e,n,i=5){const r=this.particles,o=this.lightFactor(t,e,n),a=this.q.particles>1e3?1:.7;for(let h=0;h<14*a;h++){const u=H(0,6.28),d=H(-.1,1),f=H(1.5,6);r.fire.emit({x:t+H(-.3,.3),y:e+H(0,.4),z:n+H(-.3,.3),vx:Math.cos(u)*f*.6,vy:d*f+.8,vz:Math.sin(u)*f*.6,life:H(.5,1.1),size0:H(.9,1.5),size1:H(2.2,3.6),a:1.15,drag:2,rotSpeed:H(-1.5,1.5),fadeIn:.02})}for(let h=0;h<16*a;h++){const u=H(0,6.28),d=H(1,4.5);this.puff(t+H(-.5,.5),e+H(.2,1),n+H(-.5,.5),Math.cos(u)*d,H(1.5,4.5),Math.sin(u)*d,H(1.1,1.9),H(2.2,4.2),[.18,.17,.16],.6*Math.max(o,.6),2.2,1.4)}for(let h=0;h<34*a;h++){const u=H(0,6.28),d=H(.1,1.2),f=H(4,15);r.spark.emit({x:t,y:e+.3,z:n,vx:Math.cos(u)*Math.cos(d)*f,vy:Math.sin(d)*f,vz:Math.sin(u)*Math.cos(d)*f,life:H(.6,1.5),size0:.03,size1:.01,r:1.3,g:.62,b:.2,a:1,gravity:10,drag:.5,stretch:.03,bounce:.4,fadeIn:0})}for(let h=0;h<10;h++)r.glow.emit({x:t,y:e+.5,z:n,vx:H(-1,1),vy:H(0,2),vz:H(-1,1),life:H(.15,.4),size0:H(3,5),size1:H(5,8),r:3,g:1.6,b:.6,a:.6,fadeIn:0});if(this.q.particles>500){const h=Zl.setRGB(.3,.3,.3);for(let u=0;u<14;u++){const d=H(0,6.28),f=H(3,9);this.debris.spawn("chunk",t,e+.3,n,Math.cos(d)*f,H(4,9),Math.sin(d)*f,H(.04,.12),h)}}const l=this.ringMesh.find(h=>!h.visible);l&&(l.visible=!0,l.position.set(t,Math.max(.05,e-.2),n),l.scale.set(.1,1,.1),this.rings.push({mesh:l,t:0,dur:.55,r:i*.9}));const c=this.world.raycast(t,e+.5,n,0,-1,0,3,ne.BULLET);c&&this.scorch.add(this.tmpHit.set(c.x,c.y,c.z),this.tmpN.set(c.nx,c.ny,c.nz),i*H(.9,1.3),H(0,6.28)),this.lights.flash(this.tmpHit.set(t,e+1,n),16752720,900,.7,i*3.5),this.onExplosion?.(t,e,n,i)}footDust(t,e,n,i){this.q.particles<600||this.puff(t,e+.03,n,H(-.2,.2),.25,H(-.2,.2),.08,.5,[.55,.52,.48],i?.16:.09,3,3)}sparkShower(t,e,n,i=12){for(let r=0;r<i;r++)this.particles.spark.emit({x:t,y:e,z:n,vx:H(-2,2),vy:H(0,3),vz:H(-2,2),life:H(.3,.8),size0:.012,r:1.2,g:.7,b:.3,a:1,gravity:9,drag:.4,stretch:.02,bounce:.4,fadeIn:0})}clear(){this.particles.clear(),this.tracers.clear(),this.debris.clear();for(const t of Object.values(this.holes))t.clear();this.scorch.clear(),this.bloodDecals.clear();for(const t of this.rings)t.mesh.visible=!1;this.rings.length=0}}function Tu(s,t,e,n,i,r,o,a,l){const c=a.x-o.x,h=a.y-o.y,u=a.z-o.z,d=s-o.x,f=t-o.y,m=e-o.z,x=c*c+h*h+u*u,g=c*n+h*i+u*r,p=c*d+h*f+u*m,y=n*d+i*f+r*m,M=d*d+f*f+m*m,b=x-g*g,T=x*y-p*g,E=x*M-p*p-l*l*x,_=(L,R,P)=>{const D=s-L,O=t-R,N=e-P,k=n*D+i*O+r*N,W=D*D+O*O+N*N-l*l,B=k*k-W;if(B<0)return-1;const it=-k-Math.sqrt(B);return it>=0?it:-k+Math.sqrt(B)>=0?0:-1};if(b<1e-8||x<1e-10){const L=_(o.x,o.y,o.z),R=_(a.x,a.y,a.z);return L<0?R:R<0?L:Math.min(L,R)}const w=T*T-b*E;if(w>=0){const L=(-T-Math.sqrt(w))/b,R=p+L*g;return R>0&&R<x?L>=0?L:-1:R<=0?_(o.x,o.y,o.z):_(a.x,a.y,a.z)}return-1}function wy(s,t,e,n,i,r,o,a){const l=s-o.x,c=t-o.y,h=e-o.z,u=n*l+i*c+r*h,d=l*l+c*c+h*h-a*a,f=u*u-d;if(f<0)return-1;const m=-u-Math.sqrt(f);return m>=0?m:-1}class Ty{constructor(t,e,n){v(this,"world");v(this,"arena");v(this,"fx");v(this,"onGlassBreak",null);v(this,"onBarrelHit",null);v(this,"enemyRay",null);v(this,"playerRay",null);v(this,"res",{kind:"miss",t:0,x:0,y:0,z:0,nx:0,ny:1,nz:0,surf:ut.Concrete,enemy:null,zone:"torso",glass:0,barrel:null});this.world=t,this.arena=e,this.fx=n}trace(t,e,n,i,r,o,a,l,c=0){const h=this.res;h.kind="miss",h.enemy=null,h.glass=0,h.barrel=null,h.t=a,h.x=t+i*a,h.y=e+r*a,h.z=n+o*a;let u=0,d=null;for(let f=0;f<4;f++){const m=a-u,x=this.world.raycast(t,e,n,i,r,o,m,ne.BULLET|ne.GLASS,!0,d),g=x?x.t:m;if(l==="enemies"&&this.enemyRay){const y=this.enemyRay(t,e,n,i,r,o,g,null);if(y)return h.kind="enemy",h.enemy=y.enemy,h.zone=y.zone,h.t=u+y.t,h.x=t+i*y.t,h.y=e+r*y.t,h.z=n+o*y.t,h.nx=-i,h.ny=-r,h.nz=-o,h.surf=ut.Flesh,h}else if(l==="player"&&this.playerRay){const y=this.playerRay(t,e,n,i,r,o,g);if(y>=0)return h.kind="player",h.t=u+y,h.x=t+i*y,h.y=e+r*y,h.z=n+o*y,h.nx=-i,h.ny=-r,h.nz=-o,h.surf=ut.Flesh,h}if(!x)return h.kind="miss",h.t=a,h.x=t+i*m,h.y=e+r*m,h.z=n+o*m,h;const p=x.box;if(p&&p.flags&ne.GLASS&&p.ref){const y=p.ref;y.broken||(this.arena.breakGlass(y),this.onGlassBreak?.(y),this.fx.glassBreak(x.x,x.y,x.z,x.nx,x.nz,1.2,1),h.glass++),t=x.x+i*.02,e=x.y+r*.02,n=x.z+o*.02,u+=x.t+.02,d=p;continue}return h.kind="world",h.t=u+x.t,h.x=x.x,h.y=x.y,h.z=x.z,h.nx=x.nx,h.ny=x.ny,h.nz=x.nz,h.surf=x.ground?ut.Concrete:p?p.surf:ut.Concrete,p&&p.tag==="explosive"&&p.ref&&(h.barrel=p.ref,this.onBarrelHit?.(h.barrel,c)),h}return h}}const po=7.5;class Ey{constructor(t,e,n,i){v(this,"arena");v(this,"enemies");v(this,"player");v(this,"fx");v(this,"queue",[]);v(this,"onExplode",null);v(this,"onKill",null);this.arena=t,this.enemies=e,this.player=n,this.fx=i}reset(){this.queue.length=0}hit(t,e){t.alive&&(t.hp-=Math.max(10,e),t.hp<=0?this.schedule(t,.05):this.fx.sparkShower(t.pos.x,t.pos.y+.6,t.pos.z,6))}schedule(t,e){for(const n of this.queue)if(n.def===t)return;t.hp=Math.min(t.hp,0),this.queue.push({def:t,t:e})}update(t){for(let e=this.queue.length-1;e>=0;e--){const n=this.queue[e];n.t-=t,n.t<=0&&(this.queue.splice(e,1),this.explode(n.def))}}explode(t){if(!t.alive)return;this.arena.killBarrel(t);const{x:e,y:n,z:i}=t.pos,r=n+.5;this.fx.explosion(e,r,i,5.5);let o=0;this.enemies.radialDamage(e,r,i,po,150,h=>{o++,this.onKill?.(h)});const a=this.player,l=Math.hypot(a.pos.x-e,a.pos.y+1-r,a.pos.z-i);let c=!1;if(l<po+3&&(a.addShake(zt(1.2-l/14,.15,1)),l<po&&a.alive)){const h=this.arena.world.los(e,r,i,a.pos.x,a.pos.y+1.2,a.pos.z),d=75*(Math.pow(1-l/po,1.2)*(h?1:.2));d>=3&&(a.damage(d,e,i),c=!0)}for(const h of this.arena.explosives){if(!h.alive||h===t)continue;const u=Math.hypot(h.pos.x-e,h.pos.z-i);u<4.2&&this.schedule(h,.1+u*.07+Math.random()*.08)}this.enemies.noise(e,n,i,70,!0),this.onExplode?.(e,r,i,o,c)}}function Ay(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d");t.fillStyle="#e8ecef",t.fillRect(0,0,128,128),t.fillStyle="#c4262e",t.fillRect(50,24,28,80),t.fillRect(24,50,80,28),t.strokeStyle="rgba(0,0,0,.25)",t.lineWidth=6,t.strokeRect(3,3,122,122);const e=new ds(s);return e.colorSpace=qe,e.anisotropy=4,e}function Ry(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d");t.fillStyle="#4b5a34",t.fillRect(0,0,128,128),t.fillStyle="#d9b227";for(let n=0;n<3;n++)t.fillRect(22+n*30,30,16,68);t.strokeStyle="rgba(0,0,0,.3)",t.lineWidth=6,t.strokeRect(3,3,122,122);const e=new ds(s);return e.colorSpace=qe,e.anisotropy=4,e}class Cy{constructor(t,e,n){v(this,"world");v(this,"player");v(this,"lights");v(this,"group",new de);v(this,"items",[]);v(this,"matHealth");v(this,"matAmmo");v(this,"matPlain");v(this,"geo",new nn(.34,.22,.24));v(this,"glowMat");v(this,"onPickup",null);this.world=t,this.player=e,this.lights=n,this.matHealth=new Ce({map:Ay(),roughness:.55,metalness:.1,emissive:3346705,emissiveIntensity:.6}),this.matAmmo=new Ce({map:Ry(),roughness:.6,metalness:.2,emissive:2761224,emissiveIntensity:.6}),this.matPlain=new Ce({color:4475456,roughness:.7,metalness:.3}),this.glowMat=[new si({color:new Pt(.2,1.4,.5),transparent:!0,opacity:.55,blending:Wn,depthWrite:!1,toneMapped:!1,side:ze}),new si({color:new Pt(1.5,1,.25),transparent:!0,opacity:.55,blending:Wn,depthWrite:!1,toneMapped:!1,side:ze})]}spawn(t,e,n){this.items.length>=7&&this.remove(0);const i=this.world.groundAt(e,n,3,.2,2.5),r=new de,o=t==="health"?this.matHealth:this.matAmmo,a=new Ot(this.geo,[this.matPlain,this.matPlain,o,this.matPlain,this.matPlain,this.matPlain]);a.castShadow=!0;const l=[this.matPlain,this.matPlain,o,this.matPlain,o,o];a.material=l,r.add(a);const c=new Ot(new Ko(.28,.5,24),this.glowMat[t==="health"?0:1]);c.rotation.x=-Math.PI/2,c.position.y=-.02,c.renderOrder=11,r.add(c),r.position.set(e,i+.35,n),this.group.add(r),this.items.push({kind:t,mesh:r,t:Math.random()*6,baseY:i,life:28})}remove(t){const e=this.items[t];this.group.remove(e.mesh),this.items.splice(t,1)}clear(){for(;this.items.length;)this.remove(this.items.length-1)}update(t){const e=this.player;for(let n=this.items.length-1;n>=0;n--){const i=this.items[n];i.t+=t,i.life-=t;const r=i.mesh;r.position.y=i.baseY+.4+Math.sin(i.t*2.4)*.07,r.rotation.y+=t*1.4;const o=r.children[1];if(o.position.y=-(r.position.y-i.baseY)+.04,r.visible=i.life>5||Math.sin(i.t*14)>-.2,i.life<=0){this.remove(n);continue}if(!e.alive)continue;const a=e.pos.x-r.position.x,l=e.pos.z-r.position.z;a*a+l*l<1.6*1.6&&Math.abs(e.pos.y+.8-r.position.y)<1.8&&this.onPickup?.(i.kind)&&this.remove(n)}}}const Wd={assault:{scale:1,width:1,camo:"camoDesert",tint:14866109,vest:5920328,helmet:7170648,band:15095068,skin:12160108,gun:"rifle"},tactical:{scale:1,width:.94,camo:"camoUrban",tint:11844806,vest:2369580,helmet:1908772,band:2074329,skin:10976350,gun:"smg"},heavy:{scale:1.08,width:1.28,camo:"camoWood",tint:11845786,vest:3882808,helmet:2961707,band:14725152,skin:10121304,gun:"lmg"}},Bi=new S,zi=new S,Xi=new $e,Py=new $e,Eu=new S(0,1,0),ja=["hips","spine1","spine2","neck","head","upperL","foreL","handL","upperR","foreR","handR","thighL","shinL","footL","thighR","shinR","footR"];class Ly{constructor(t){v(this,"parts",[]);v(this,"idx",{});t.forEach((e,n)=>this.idx[e]=n)}finish(t,e,n,i,r){const o=t.attributes.position.count,a=new Uint16Array(o*4),l=new Float32Array(o*4),c=new Float32Array(o*3),h=new S;for(let u=0;u<o;u++){h.fromBufferAttribute(t.attributes.position,u);const d=r?r(h):0;a[u*4]=e[0][0],a[u*4+1]=e[1]?e[1][0]:e[0][0],l[u*4]=1-d,l[u*4+1]=d,c[u*3]=n.r,c[u*3+1]=n.g,c[u*3+2]=n.b}t.setAttribute("skinIndex",new No(a,4)),t.setAttribute("skinWeight",new Kt(l,4)),t.setAttribute("color",new Kt(c,3)),this.parts.push({geo:t,mat:i})}box(t,e,n,i,r,o,a,l,c="fabric",h=.5,u,d=0){const f=new nn(t,e,n,1,1,1).toNonIndexed();this.uvScale(f,h),d>0&&this.bend(f,d),u&&(f.rotateX(u[0]),f.rotateY(u[1]),f.rotateZ(u[2])),f.translate(i,r,o),this.finish(f,[[this.idx[a],0]],new Pt(l),c)}bend(t,e){const n=t.attributes.normal,i=t.attributes.position;t.computeBoundingBox();const r=t.boundingBox,o=(r.max.x-r.min.x)/2||1,a=(r.max.y-r.min.y)/2||1,l=(r.max.z-r.min.z)/2||1;for(let c=0;c<i.count;c++)Bi.set(n.getX(c)+i.getX(c)/o*e,n.getY(c)+i.getY(c)/a*e,n.getZ(c)+i.getZ(c)/l*e).normalize(),n.setXYZ(c,Bi.x,Bi.y,Bi.z)}uvScale(t,e){const n=t.attributes.position,i=t.attributes.normal,r=t.attributes.uv;for(let o=0;o<n.count;o++){const a=Math.abs(i.getX(o)),l=Math.abs(i.getY(o));let c,h;a>.5?(c=n.getZ(o),h=n.getY(o)):l>.5?(c=n.getX(o),h=n.getZ(o)):(c=n.getX(o),h=n.getY(o)),r.setXY(o,c/e,h/e)}}sphere(t,e,n,i,r,o,a="fabric",l=1,c=1,h=1,u=.5,d=Math.PI){const f=new Ei(t,14,10,0,Math.PI*2,0,d).toNonIndexed();f.scale(l,c,h),f.translate(e,n,i);const m=f.attributes.uv;for(let x=0;x<m.count;x++)m.setXY(x,m.getX(x)*(t*6.28)/u,m.getY(x)*(t*3.14)/u);this.finish(f,[[this.idx[r],0]],new Pt(o),a)}limb(t,e,n,i,r,o,a,l,c="fabric",h=.3,u=.5){const d=t.distanceTo(e),f=new Oe(i,n,d,10,6,!1).toNonIndexed(),m=f.attributes.uv;for(let R=0;R<m.count;R++)m.setXY(R,m.getX(R)*((n+i)*3.14)/u,m.getY(R)*d/u);const x=Bi.copy(e).sub(t).normalize().clone();Xi.setFromUnitVectors(Eu,x),f.applyQuaternion(Xi),zi.copy(t).add(e).multiplyScalar(.5),f.translate(zi.x,zi.y,zi.z);const g=f.attributes.position.count,p=new Uint16Array(g*4),y=new Float32Array(g*4),M=new Float32Array(g*3),b=new Pt(l),T=this.idx[r],E=o?this.idx[o]:T,_=a?this.idx[a]:T,w=new S,L=R=>(R=zt(R,0,1),R*R*(3-2*R));for(let R=0;R<g;R++){w.fromBufferAttribute(f.attributes.position,R);const P=w.sub(t).dot(x)/d,D=o?.5*L((P-(1-h))/h):0,O=a?.5*(1-L(P/h)):0;p[R*4]=T,p[R*4+1]=E,p[R*4+2]=_,p[R*4+3]=T,y[R*4]=1-D-O,y[R*4+1]=D,y[R*4+2]=O,y[R*4+3]=0,M[R*3]=b.r,M[R*3+1]=b.g,M[R*3+2]=b.b}f.setAttribute("skinIndex",new No(p,4)),f.setAttribute("skinWeight",new Kt(y,4)),f.setAttribute("color",new Kt(M,3)),this.parts.push({geo:f,mat:c})}cyl(t,e,n,i,r,o,a="fabric",l=.5){const c=t.distanceTo(e),h=new Oe(i,n,c,10,1,!1).toNonIndexed(),u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setXY(d,u.getX(d)*((n+i)*3.14)/l,u.getY(d)*c/l);Xi.setFromUnitVectors(Eu,Bi.copy(e).sub(t).normalize()),h.applyQuaternion(Xi),zi.copy(t).add(e).multiplyScalar(.5),h.translate(zi.x,zi.y,zi.z),this.finish(h,[[this.idx[r],0]],new Pt(o),a)}}const Au=new Map;function Iy(s,t){let e=Au.get(t);if(e)return e;const n=Wd[t],i=s.variant(n.camo,{color:n.tint,env:.25,roughness:1,normalScale:.7});i.vertexColors=!0;const r=s.variant("polymer",{color:16777215,env:.5,normalScale:.2});r.vertexColors=!0;const o=s.register(new Ce({color:n.skin,roughness:.62,metalness:0}),.35),a=s.register(new Ce({color:658962,roughness:.08,metalness:.6,emissive:1319211,emissiveIntensity:.6}),2.5),l=s.variant("gunmetal",{roughness:1.2,metalness:.8,env:.7,normalScale:.2});l.color.setRGB(2.4,2.4,2.5);const c=s.variant("polymer",{color:2895667,env:.5,normalScale:.15});return e={fabric:i,gear:r,skin:o,lens:a,gunMetal:l,gunPoly:c,flash:[]},Au.set(t,e),e}class Ru{constructor(t,e){v(this,"root",new de);v(this,"bones");v(this,"skeleton");v(this,"meshes",[]);v(this,"gunNode",new de);v(this,"muzzle");v(this,"eject");v(this,"gripR");v(this,"gripL");v(this,"magM");v(this,"flash");v(this,"flashT",0);v(this,"flashMat",[]);v(this,"phase",Math.random()*6.28);v(this,"lenUpper",.29);v(this,"lenFore",.27);v(this,"breathT",Math.random()*10);v(this,"hitPitch",0);v(this,"hitRoll",0);v(this,"hitYaw",0);v(this,"hitV",[0,0,0]);v(this,"kick",0);v(this,"deathT",-1);v(this,"deathKind",0);v(this,"deathDir",1);v(this,"deathPose",{up:[0,0],fore:[0,0],thigh:[0,0],shin:0,sx:0});v(this,"scale");v(this,"hipsY",.98);v(this,"pelvisRest",new S);v(this,"shoulderOffset",{x:.2,y:.19});v(this,"type");v(this,"flashLight",new zo(16752720,0,6,2));this.type=e,this.root.rotation.order="YXZ";const n=Wd[e],i=Iy(t,e);this.scale=n.scale;const r=n.width,o=(K,rt,st,G,lt)=>{const wt=new rd;return wt.name=K,wt.position.set(rt,st,G),lt&&lt.add(wt),wt},a=o("hips",0,.98,0),l=o("spine1",0,.1,0,a),c=o("spine2",0,.2,0,l),h=o("neck",0,.26,0,c),u=o("head",0,.09,0,h),d=.2*r,f=o("upperL",-d,.19,0,c),m=o("foreL",0,-.29,0,f),x=o("handL",0,-.26,0,m),g=o("upperR",d,.19,0,c),p=o("foreR",0,-.29,0,g),y=o("handR",0,-.26,0,p),M=.095*r,b=o("thighL",-M,-.03,0,a),T=o("shinL",0,-.45,0,b),E=o("footL",0,-.44,0,T),_=o("thighR",M,-.03,0,a),w=o("shinR",0,-.45,0,_),L=o("footR",0,-.44,0,w);this.bones={hips:a,spine1:l,spine2:c,neck:h,head:u,upperL:f,foreL:m,handL:x,upperR:g,foreR:p,handR:y,thighL:b,shinL:T,footL:E,thighR:_,shinR:w,footR:L},this.root.add(a),this.root.updateMatrixWorld(!0);const R=K=>K.getWorldPosition(new S),P=Object.fromEntries(ja.map(K=>[K,R(this.bones[K])])),D=new Ly(ja),O=16777215,N=n.vest,k=n.band,W=e==="heavy",B=K=>K*(W?1.22:1)*(e==="tactical"?.95:1);D.box(.34*r,.2,.2*(W?1.15:1),0,.98,0,"hips",O,"fabric",.5,void 0,.5),D.box(.36*r,.26,.21,0,1.17,0,"spine1",O,"fabric",.5,void 0,.4),D.box(.4*r,.34,.235,0,1.4,0,"spine2",O,"fabric",.5,void 0,.5),D.box(.44*r,.36,.28,0,1.38,0,"spine2",N,"gear",.4,void 0,.6),D.box(.4*r,.2,.26,0,1.15,0,"spine1",N,"gear",.4,void 0,.5);for(let K=-1;K<=1;K++)D.box(.085*r,.12,.05,K*.1*r,1.28,-.16,"spine2",1776928,"gear",.3,void 0,.3);if(e==="tactical"&&(D.box(.34,.3,.14,0,1.36,.19,"spine2",1711135,"gear",.4,void 0,.5),D.box(.1,.16,.05,.19,1.05,0,"spine1",1711135,"gear",.3)),W){D.box(.5*r,.12,.3,0,1.58,0,"spine2",N,"gear",.4,void 0,.6);for(const K of[-1,1])D.box(.15,.1,.22,K*.3*r,1.54,0,"spine2",N,"gear",.4,[0,0,K*.2],.6);D.box(.34,.34,.12,0,1.36,.2,"spine2",2303530,"gear",.4,void 0,.5)}D.cyl(new S(0,1.5,0),new S(0,1.66,0),.055,.05,"neck",16777215,"skin"),D.sphere(.105,0,1.73,0,"head",16777215,"skin",.92,1.08,1),D.sphere(.125,0,1.755,.005,"head",n.helmet,"gear",1,.95,1.08,.4,Math.PI*.62),D.box(.25,.03,.27,0,1.745,0,"head",n.helmet,"gear",.4,void 0,.5),D.box(.255,.018,.27,0,1.775,0,"head",k,"gear",.3),D.box(.2,.06,.04,0,1.73,-.1,"head",16777215,"lens",.2,void 0,.4),D.box(.18,.07,.06,0,1.675,-.07,"head",1711134,"gear",.3,void 0,.5),e==="assault"&&D.box(.04,.05,.08,0,1.82,-.04,"head",1711134,"gear",.3),W&&(D.box(.28,.12,.12,0,1.69,-.1,"head",1711392,"gear",.4,void 0,.6),D.box(.26,.05,.05,0,1.745,-.14,"head",16777215,"lens",.2));for(const K of[-1,1]){const rt=K<0?"upperL":"upperR",st=K<0?"foreL":"foreR",G=K<0?"handL":"handR";D.limb(P[rt],P[st],B(.058),B(.05),rt,st,"spine2",O,"fabric",.3),D.limb(P[st],P[G],B(.05),B(.04),st,null,rt,O,"fabric",.3),D.sphere(B(.062),P[rt].x,P[rt].y,P[rt].z,rt,O,"fabric"),D.sphere(B(.05),P[st].x,P[st].y,P[st].z,st,O,"fabric"),D.box(.07,.09,.045,P[G].x,P[G].y-.045,P[G].z,G,1842463,"gear",.3,void 0,.5),D.box(.065,.025,.055,P[G].x,P[G].y-.1,P[G].z-.015,G,1842463,"gear",.3,void 0,.5),e!=="assault"&&D.box(.07,.07,.05,P[st].x,P[st].y+.02,P[st].z+.04,st,1711135,"gear",.3,void 0,.5),K>0&&D.box(.1,.045,.1,P[rt].x,P[rt].y-.14,P[rt].z,rt,k,"gear",.3)}for(const K of[-1,1]){const rt=K<0?"thighL":"thighR",st=K<0?"shinL":"shinR",G=K<0?"footL":"footR";D.limb(P[rt],P[st],B(.085),B(.062),rt,st,"hips",O,"fabric",.3),D.limb(P[st],P[G],B(.062),B(.047),st,null,rt,O,"fabric",.3),D.sphere(B(.065),P[st].x,P[st].y,P[st].z,st,O,"fabric"),D.box(.11,.11,.06,P[st].x,P[st].y+.01,P[st].z-.055,st,1711135,"gear",.3,void 0,.6),D.box(.105,.12,.13,P[G].x,P[G].y+.04,P[G].z-.01,G,1841945,"gear",.3,void 0,.5),D.box(.1,.07,.18,P[G].x,P[G].y-.005,P[G].z-.075,G,1841945,"gear",.3,void 0,.5),D.box(.108,.02,.2,P[G].x,P[G].y-.045,P[G].z-.06,G,789516,"gear",.3)}D.box(.37*r,.04,.22,0,1.06,0,"hips",1842463,"gear",.3,void 0,.5),D.box(.06,.15,.07,-.19*r,.93,0,"thighL",1842463,"gear",.3);const it={fabric:i.fabric,gear:i.gear,skin:i.skin,lens:i.lens};this.skeleton=new hc(ja.map(K=>this.bones[K]));for(const K of["fabric","gear","skin","lens"]){const rt=D.parts.filter(lt=>lt.mat===K).map(lt=>lt.geo);if(!rt.length)continue;const st=Ar(rt,!1),G=new cf(st,it[K]);G.frustumCulled=!1,G.castShadow=!0,G.receiveShadow=!1,this.root.add(G),G.bind(this.skeleton),this.meshes.push(G)}const Y=Dy(n.gun,i);this.gunNode.add(Y.root),this.muzzle=Y.muzzle,this.eject=Y.eject,this.gripR=Y.gripR,this.gripL=Y.gripL,this.magM=Y.mag,c.add(this.gunNode),this.gunNode.position.set(.12*r,0,-.3);const j=Ny();this.flash=new de;for(const K of[0,Math.PI/2]){const rt=new si({map:j,transparent:!0,blending:Wn,depthWrite:!1,toneMapped:!1,side:ze});rt.color.setRGB(3,2,1);const st=new Ot(new xn(.4,.4),rt);st.rotation.y=K,st.position.z=-.12,this.flash.add(st),this.flashMat.push(rt)}this.flash.visible=!1,this.muzzle.add(this.flash),this.root.scale.setScalar(n.scale),this.lenUpper=.29,this.lenFore=.27,this.root.updateMatrixWorld(!0),this.pelvisRest.copy(a.position)}setShadows(t){for(const e of this.meshes)e.castShadow=t}fire(){this.flashT=.06,this.flash.visible=!0,this.flash.rotation.z=Math.random()*6.28,this.flash.scale.setScalar(.8+Math.random()*.6),this.kick=1,this.flashLight.intensity=6}hitReact(t,e,n,i){const r=Math.cos(i),o=Math.sin(i),a=t*r-e*o,l=t*o+e*r;this.hitV[0]+=-l*n*2.2,this.hitV[2]+=a*n*1.6,this.hitV[1]+=(Math.random()-.5)*n*1.4}startDeath(t,e,n,i){this.deathT=0,this.deathKind=t;const r=Math.cos(i),o=Math.sin(i),a=e*o+n*r;this.deathDir=a<0?1:-1;const l=()=>Math.random()-.5;this.deathPose={up:[.6+l()*1.2,l()*1.6],fore:[.3+l()*.6,l()*1.2],thigh:[l()*.9,l()*.6],shin:.3+Math.random()*.8,sx:l()*.5},this.flash.visible=!1,this.flashLight.intensity=0}ik(t,e,n,i,r){t.updateWorldMatrix(!0,!1);const a=t.getWorldPosition(Bi).clone(),l=this.root.scale.x,c=this.lenUpper*l,h=this.lenFore*l,u=i.clone().sub(a);let d=u.length();d=zt(d,.05,c+h-.005),u.normalize();const f=(c*c-h*h+d*d)/(2*d),m=Math.sqrt(Math.max(0,c*c-f*f)),x=r.clone().addScaledVector(u,-r.dot(u)).normalize(),g=a.clone().addScaledVector(u,f).addScaledVector(x,m);this.aim(t,e.position,g.clone().sub(a).normalize()),t.updateWorldMatrix(!1,!0);const p=a.clone().addScaledVector(u,d);this.aim(e,n.position,p.sub(g).normalize())}aim(t,e,n){t.parent.getWorldQuaternion(Xi),Xi.invert();const i=n.clone().applyQuaternion(Xi).normalize(),r=e.clone().normalize();t.quaternion.setFromUnitVectors(r,i),t.updateMatrix(),t.updateWorldMatrix(!0,!1)}update(t,e,n){const i=this.bones;this.flashT>0&&(this.flashT-=t,this.flashT<=0?(this.flash.visible=!1,this.flashLight.intensity=0):this.flashLight.intensity=6*(this.flashT/.06)),this.kick=Math.max(0,this.kick-t*9),this.breathT+=t;for(let P=0;P<3;P++)this.hitV[P]+=(-this.hitPose(P)*260-this.hitV[P]*18)*t;this.hitPitch+=this.hitV[0]*t,this.hitYaw+=this.hitV[1]*t,this.hitRoll+=this.hitV[2]*t;const r=zt(this.hitPitch,-.7,.7),o=zt(this.hitRoll,-.6,.6);if(this.deathT>=0){this.updateDeath(t);return}const a=Math.hypot(e.vx,e.vz),l=1.9;this.phase+=t*a*l*(a>3.2?1.05:1.2);const c=zt(a/Math.max(.1,e.runSpeed),0,1.25),h=zt(a/5,0,1)*.55+(a>.1?.12:0),u=a>.01?e.vz/a:0,d=a>.01?e.vx/a:0,f=e.crouch,m=f*.46+Math.abs(Math.sin(this.phase))*.025*c;i.hips.position.y=this.pelvisRest.y-m,i.hips.position.x=Math.sin(this.phase)*.012*c;for(const P of[0,1]){const D=this.phase+P*Math.PI,O=P===0?i.thighL:i.thighR,N=P===0?i.shinL:i.shinR,k=P===0?i.footL:i.footR,W=Math.sin(D)*h*1.25,B=Math.max(0,Math.cos(D))*h*(1.4+c*.6)+.04,it=f,Y=W*u*(1-it*.5);O.rotation.set(Y+it*1.12,0,(P===0?-1:1)*(Math.abs(d)*Math.sin(D)*h*.7+.03)+d*Math.sin(D)*h*.5),N.rotation.set(-(B*(.4+Math.abs(u)*.6)+it*2.05),0,0),k.rotation.set(-(O.rotation.x+N.rotation.x)*.9+Math.sin(D)*.15*c,0,0)}const x=Math.sin(this.breathT*1.7)*.012,g=-c*.12-f*.18;i.spine1.rotation.set(g*.5+x+r*.5,e.aimYaw*.35+this.hitYaw*.4,o*.5+Math.sin(this.phase)*.02*c),i.spine2.rotation.set(g*.5+e.aimPitch*.7*e.aiming+r*.5,e.aimYaw*.65+Math.sin(this.phase+.5)*.04*c+this.hitYaw*.6,o*.5+Math.sin(this.phase)*.02*c),i.neck.rotation.set(-g*.3+(e.lookPitch-e.aimPitch*.7*e.aiming)*.4-r*.5,(e.lookYaw-e.aimYaw)*.5,0),i.head.rotation.set((e.lookPitch-e.aimPitch*.7*e.aiming)*.5+.05,(e.lookYaw-e.aimYaw)*.5,0);const p=e.aiming,y=1-p;this.gunNode.position.set(.1+(1-p)*.02,-.06*y-.01,-.3+this.kick*.05+y*.03-f*0),this.gunNode.rotation.set(-.55*y+this.kick*.04,0,0);let M=null,b=0;if(e.reload>=0){const P=e.reload;this.gunNode.rotation.z=Math.sin(zt(P*3,0,1)*Math.PI)*.3*(P<.85?1:0),this.gunNode.rotation.x+=-.25*Math.sin(zt(P,0,1)*Math.PI),b=P}this.gunNode.updateWorldMatrix(!0,!0);const T=this.gripR.getWorldPosition(new S);let E=this.gripL.getWorldPosition(new S);if(b>0){const P=b,D=this.magM.getWorldPosition(new S),O=i.spine2.localToWorld(new S(-.14,0,-.17)),N=D.clone().add(new S(0,-.28*this.root.scale.x,0));P<.18?E.lerp(D,P/.18):P<.34?E=D.clone().lerp(N,(P-.18)/.16):P<.52?E=N.clone().lerp(O,(P-.34)/.18):P<.72?E=O.clone().lerp(D,(P-.52)/.2):P<.84?E=D.clone():E=D.clone().lerp(this.gripL.getWorldPosition(new S),(P-.84)/.16),M=E}const _=M??E;this.root.scale.x;const w=this.root.getWorldQuaternion(Py),L=new S(.6,-1,.2).applyQuaternion(w),R=new S(-.6,-1,.2).applyQuaternion(w);this.ik(i.upperR,i.foreR,i.handR,T,L),this.ik(i.upperL,i.foreL,i.handL,_,R),i.handR.updateWorldMatrix(!0,!1)}hitPose(t){return t===0?this.hitPitch:t===1?this.hitYaw:this.hitRoll}updateDeath(t){const e=this.bones;this.deathT+=t;const n=this.deathT,i=zt(n/.85,0,1),r=i*i*(3-2*i),o=this.deathPose,a=this.deathDir,l=zt(n/.35,0,1);e.hips.position.y=this.pelvisRest.y-l*.38*(1-r*.4),e.thighL.rotation.set(.9*l+o.thigh[0]*r,0,-.1*r),e.thighR.rotation.set(1.1*l-o.thigh[0]*r,0,.1*r),e.shinL.rotation.set(-1.7*l-o.shin*r*.5,0,0),e.shinR.rotation.set(-1.9*l,0,0),e.footL.rotation.set(.5*l,0,0),e.footR.rotation.set(.4*l,0,0),e.spine1.rotation.set(a*.35*r,0,o.sx*r),e.spine2.rotation.set(a*.3*r,0,0),e.neck.rotation.set(a*.3*r,0,0),e.head.rotation.set(a*.2*r,o.sx*r,0),e.upperL.rotation.set(o.up[0]*r*a,0,.3+o.up[1]*.5*r),e.upperR.rotation.set(o.up[1]*r,0,-.3-o.up[0]*.5*r),e.foreL.rotation.set(-o.fore[0]*r,0,0),e.foreR.rotation.set(-o.fore[1]*r,0,0);const c=zt((n-.12)/.75,0,1),h=c*c*(3-2*c)+(c>=1?Math.sin((n-.87)*18)*.03*Math.exp(-(n-.87)*8):0);this.root.rotation.x=-a*h*(Math.PI/2-.12),this.root.position.y=0,this.gunNode.position.set(.12+.18*r*a,-.1*r,-.3+.1*r),this.gunNode.rotation.set(-.4*r,.4*r,.5*r)}getVolumes(t){const e=this.bones,n=this.root.scale.x,i=this.type==="heavy"?1.2:1,r=(h,u=0)=>{const d=h.getWorldPosition(new S);return u&&(d.y+=u*n),d},o=(h,u,d,f,m,x)=>{let g=t[h];g||(g={kind:u,zone:d,a:new S,b:new S,r:x},t[h]=g),g.kind=u,g.zone=d,g.a.copy(f),g.b.copy(m),g.r=x};e.head.updateWorldMatrix(!0,!1);const a=Bi.copy(e.head.getWorldPosition(new S)),l=new S(0,1,0).applyQuaternion(e.head.getWorldQuaternion(Xi)),c=a.clone().addScaledVector(l,.085*n);return o(0,"sphere","head",c,c,.125*n),o(1,"capsule","torso",r(e.hips,.02),r(e.spine2,.12),.2*n*Math.sqrt(i)),o(2,"capsule","limb",r(e.upperL),r(e.handL),.075*n*i),o(3,"capsule","limb",r(e.upperR),r(e.handR),.075*n*i),o(4,"capsule","limb",r(e.thighL),r(e.footL),.095*n*i),o(5,"capsule","limb",r(e.thighR),r(e.footR),.095*n*i),t}boneWorld(t,e){return this.bones[t].getWorldPosition(e)}}function Dy(s,t){const e=new jo,n=t.gunMetal,i=t.gunPoly,r=s==="lmg"?1.25:s==="smg"?.8:1;e.box("root",i,.045,.07,.26,0,0,0,[0,0,0],.3,.5),e.box("root",i,.05,.055,.3*r,0,0,-.27*r),e.slab("root",n,-.01,.033,-.4*r,.01,.042,.1),e.cyl("root",n,.009,.009,.14,0,.004,-.5*r,"z",8),e.cyl("root",n,.012,.012,.07,0,.004,-.58*r,"z",8),e.box("root",i,.034,.1,.045,0,-.1,.09,[-.35,0,0],.3,.5),e.box("root",i,.04,.075,.17,0,-.012,.25,[.05,0,0],.3,.5),e.cyl("root",n,.016,.016,.16,0,-.002,.18,"z",8),e.node("mag","root",0,-.06,-.045),s==="lmg"?(e.box("mag",i,.14,.12,.1,0,-.06,0,[0,0,0],.3,.5),e.box("root",n,.06,.05,.08,0,.056,-.15),e.cyl("root",n,.004,.004,.26,.03,-.08,-.58,"z",6),e.cyl("root",n,.004,.004,.26,-.03,-.08,-.58,"z",6)):e.box("mag",n,.028,.14,.05,0,-.07,0,[.05,0,0],.3,.5),s==="rifle"&&(e.box("root",i,.03,.04,.09,0,.065,-.02),e.box("root",n,.012,.012,.07,0,.085,-.02)),s==="smg"&&e.box("root",i,.032,.03,.12,0,.056,-.03),e.build();const o=e.marker("muzzle",0,.004,-.62*r-.03),a=e.marker("eject",.026,.014,-.02),l=e.marker("gripR",.012,-.095,.1),c=e.marker("gripL",-.012,-.03,-.3*r);return{root:e.root,muzzle:o,eject:a,gripR:l,gripL:c,mag:e.markers.mag??e.nodes.mag}}let mo=null;function Ny(){if(mo)return mo;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,220,140,0.8)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),mo=new ds(s),mo}const ta={assault:{hp:100,walk:1.9,run:4.6,dmg:5.5,burst:[3,6],pause:[.5,1.1],rpm:620,prefer:[9,24],spread:2.4,reload:2.3,mag:30,coverBias:.35,flankBias:.3,bodyMul:1,headMul:1,score:100,sight:60,reaction:[.45,.85],label:"Sturmsoldat"},tactical:{hp:120,walk:2.1,run:5.1,dmg:6.5,burst:[2,4],pause:[.6,1.5],rpm:780,prefer:[8,20],spread:1.7,reload:2,mag:28,coverBias:.85,flankBias:.6,bodyMul:1,headMul:1,score:160,sight:65,reaction:[.35,.7],label:"Taktiker"},heavy:{hp:340,walk:1.35,run:2.8,dmg:4.6,burst:[10,22],pause:[.7,1.5],rpm:680,prefer:[12,30],spread:3,reload:4.6,mag:90,coverBias:.1,flankBias:0,bodyMul:.68,headMul:.85,score:420,sight:60,reaction:[.6,1.1],label:"Schwerer Schütze"}},Cu=new S,go=new S,or=new S;let Uy=1;const ar=.34;class Fy{constructor(t,e,n){v(this,"type");v(this,"mgr");v(this,"id",Uy++);v(this,"pos",new S);v(this,"vel",new S);v(this,"yaw",0);v(this,"hp",100);v(this,"maxHp",100);v(this,"state","patrol");v(this,"stateT",0);v(this,"alive",!0);v(this,"deadT",0);v(this,"def");v(this,"model");v(this,"awareness",0);v(this,"canSee",!1);v(this,"seeT",0);v(this,"lostT",0);v(this,"lastKnown",new S);v(this,"hasLK",!1);v(this,"perceiveT",Math.random()*.2);v(this,"path",[]);v(this,"pathIdx",0);v(this,"repathT",0);v(this,"stuckT",0);v(this,"idleT",0);v(this,"idleSample",1);v(this,"idlePos",new S);v(this,"lastPos",new S);v(this,"speedTarget",0);v(this,"crouch",0);v(this,"crouchTarget",0);v(this,"burstLeft",0);v(this,"shotT",0);v(this,"pauseT",.5);v(this,"mag",30);v(this,"reloadT",-1);v(this,"reloadDur",2);v(this,"strafeDir",1);v(this,"strafeT",0);v(this,"aimYaw",0);v(this,"aimPitch",0);v(this,"aimErr",1);v(this,"reactT",0);v(this,"cover",null);v(this,"coverPhase","move");v(this,"coverT",0);v(this,"peeks",0);v(this,"flankTarget",null);v(this,"role","pusher");v(this,"patrolIdx",0);v(this,"stagger",0);v(this,"lookYaw",0);v(this,"lookT",0);v(this,"lookTarget",0);v(this,"diff",{acc:1,react:1,hp:1});v(this,"killedByHead",!1);v(this,"lastHitT",-9);v(this,"hitFlash",0);v(this,"alertedT",0);v(this,"searchPts",0);v(this,"fireSoundT",0);v(this,"walkMul",.9+Math.random()*.2);v(this,"yawTarget",0);v(this,"deathFade",0);v(this,"lastDamageDir",new S);v(this,"volumes",[]);v(this,"volumesT",-1);v(this,"desiredVelOverride",!1);v(this,"dvx",0);v(this,"dvz",0);v(this,"anim",{vx:0,vz:0,runSpeed:4.5,crouch:0,aimYaw:0,aimPitch:0,aiming:0,reload:-1,lookYaw:0,lookPitch:0});v(this,"aimingA",0);this.type=t,this.mgr=n,this.def=ta[t],this.model=e}init(t,e,n,i,r="patrol",o){this.diff=i,this.maxHp=Math.round(this.def.hp*i.hp),this.hp=this.maxHp,this.alive=!0,this.deadT=0,this.pos.set(t,o!==void 0?this.mgr.ctx.world.groundAt(t,e,o+.35,ar,.6):this.mgr.ctx.world.groundAt(t,e,2,ar,2.2),e),this.vel.set(0,0,0),this.yaw=n,this.yawTarget=n,this.state=r,this.stateT=0,this.awareness=0,this.canSee=!1,this.seeT=0,this.lostT=0,this.hasLK=!1,this.path=[],this.pathIdx=0,this.repathT=0,this.crouch=this.crouchTarget=0,this.burstLeft=0,this.shotT=0,this.pauseT=.5,this.mag=this.def.mag,this.reloadT=-1,this.cover=null,this.flankTarget=null,this.peeks=0,this.stagger=0,this.aimErr=1,this.reactT=0,this.role="pusher",this.model.root.visible=!0,this.model.deathT=-1,this.model.root.rotation.set(0,n,0),this.model.root.position.copy(this.pos),this.deathFade=0,this.killedByHead=!1,this.alertedT=0,this.volumesT=-1,this.idleT=0,this.idleSample=1,this.idlePos.copy(this.pos)}get isEngaged(){return this.state==="attack"||this.state==="cover"||this.state==="flank"||this.state==="retreat"||this.state==="spot"}get eyePos(){return Cu.set(this.pos.x,this.pos.y+(1.62-this.crouch*.6)*this.model.scale,this.pos.z)}setState(t){this.state!==t&&(this.state=t,this.stateT=0,t!=="cover"&&(this.cover=null))}getVolumes(){return this.volumesT!==this.mgr.frame&&(this.model.getVolumes(this.volumes),this.volumesT=this.mgr.frame),this.volumes}damage(t,e,n,i){if(!this.alive)return!1;const r=e==="head"?this.def.headMul:this.def.bodyMul,o=t*r;return this.hp-=o,this.lastHitT=this.mgr.time,this.lastDamageDir.set(n,0,i),this.hitFlash=1,this.model.hitReact(n,i,zt(o/40,.25,1.4),this.yaw),this.hp<=0?(this.die(e==="head",n,i),!0):(o>40&&this.type!=="heavy"&&(this.stagger=.25),this.isEngaged||(this.lastKnown.copy(this.mgr.ctx.player.pos),this.hasLK=!0,this.setState("spot"),this.reactT=H(.15,.3)),!1)}die(t,e,n){this.alive=!1,this.state="dead",this.stateT=0,this.deadT=0,this.killedByHead=t,this.model.startDeath(Math.floor(Math.random()*3),e,n,this.yaw),this.vel.set(0,0,0),this.cover=null}hear(t,e,n,i){!this.alive||this.state==="attack"||this.state==="spot"||(this.state==="patrol"||this.state==="search"||this.state==="lost"||this.state==="alert")&&(this.lastKnown.set(t+H(-2.5,2.5),e,n+H(-2.5,2.5)),this.hasLK=!0,this.state!=="alert"?(this.setState("alert"),this.reactT=0):this.stateT=0,this.alertedT=i?6:3.5,this.path=[],this.repathT=0)}tellSighting(t,e,n){this.alive&&(this.lastKnown.set(t,e,n),this.hasLK=!0,(this.state==="patrol"||this.state==="search"||this.state==="lost")&&(this.setState("alert"),this.alertedT=5,this.path=[],this.repathT=0))}update(t,e){if(this.mgr.ctx,!this.alive){this.deadT+=t,this.model.update(t,zy,e),this.model.root.position.set(this.pos.x,this.pos.y+(this.model.deathT>.5?.16:0),this.pos.z),this.model.root.rotation.y=this.yaw,this.deadT>7&&(this.deathFade=zt((this.deadT-7)/1.5,0,1),this.model.root.position.y-=this.deathFade*.5);return}this.stateT+=t,this.hitFlash=Math.max(0,this.hitFlash-t*6),this.stagger=Math.max(0,this.stagger-t),this.alertedT=Math.max(0,this.alertedT-t),this.fireSoundT-=t,this.perceive(t),this.think(t,e),this.move(t),this.animate(t,e)}perceive(t){const e=this.mgr.ctx,n=e.player;if(this.perceiveT-=t,this.perceiveT>0)return;if(this.perceiveT=.1+Math.random()*.06,!n.alive){this.canSee=!1;return}const i=this.eyePos,r=n.pos.x-i.x,o=n.pos.z-i.z;n.pos.y+n.height*.7-i.y;const a=Math.hypot(r,o);let l=!1;const c=this.def.sight*e.visibility*(n.crouch>.5?.78:1)*(n.sprinting?1.15:1);if(a<c){const h=Math.abs(Xl(Math.atan2(-r,-o)-this.yaw)),u=this.state==="patrol"?1.25:1.9;if(h<u||a<4){const d=n.chest,f=n.head;l=e.world.los(i.x,i.y,i.z,d.x,d.y,d.z)||e.world.los(i.x,i.y,i.z,f.x,f.y,f.z)}}if(l){const h=zt(1.6-a/45,.35,1.6)*(this.state==="patrol"?1.3:3)*(a<10?3:1);this.awareness=Math.min(1.5,this.awareness+h*.13),this.seeT+=.13,this.lostT=0,this.awareness>=1&&(this.canSee||this.mgr.reportSighting(this),this.canSee=!0,this.lastKnown.copy(n.pos),this.hasLK=!0,this.aimErr=Math.max(0,this.aimErr-.12))}else this.lostT+=.13,this.seeT=0,this.awareness=Math.max(0,this.awareness-.1),this.lostT>.45&&(this.canSee=!1);!this.canSee&&n.sprinting&&a<14&&!this.isEngaged&&this.hear(n.pos.x,n.pos.y,n.pos.z,!1)}think(t,e){const i=this.mgr.ctx.player;this.canSee&&this.state!=="attack"&&this.state!=="spot"&&this.state!=="cover"&&this.state!=="flank"&&this.state!=="retreat"&&(this.setState("spot"),this.reactT=H(this.def.reaction[0],this.def.reaction[1])*this.diff.react,this.path=[]),this.reloadT>=0&&(this.reloadT+=t,this.reloadT>=this.reloadDur&&(this.reloadT=-1,this.mag=this.def.mag,this.mgr.onEnemyReloadDone?.(this)));const r=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z);switch(this.state){case"patrol":this.doPatrol(t);break;case"alert":this.doAlert(t);break;case"spot":this.doSpot(t,r);break;case"attack":this.doAttack(t,r,e);break;case"cover":this.doCover(t,r,e);break;case"flank":this.doFlank(t,r,e);break;case"retreat":this.doRetreat(t,r,e);break;case"lost":this.doLost(t);break;case"search":this.doSearch(t);break}this.alive&&this.hp<this.maxHp*.28&&this.type!=="heavy"&&(this.state==="attack"||this.state==="cover")&&this.stateT>1&&Math.random()<t*.6&&(this.setState("retreat"),this.cover=null,this.path=[])}face(t,e){this.yawTarget=Math.atan2(-(t-this.pos.x),-(e-this.pos.z))}doPatrol(t){const e=this.mgr.ctx;if(this.crouchTarget=0,(this.path.length===0||this.pathIdx>=this.path.length)&&(this.repathT-=t,this.repathT<=0)){const o=this.mgr.huntTarget(this,go);o&&this.setPath(o.x,o.y,o.z),this.repathT=1.5+Math.random()}const n=e.player.pos,i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z),r=i>28?this.def.run*.66:i>14?this.def.walk*1.55:this.def.walk*1.15;this.speedTarget=r*this.walkMul,this.path.length===0&&(this.speedTarget=0),this.lookAround(t)}doAlert(t){this.crouchTarget=0,(this.path.length===0||this.pathIdx>=this.path.length)&&(this.repathT-=t,this.repathT<=0&&(this.setPath(this.lastKnown.x,this.lastKnown.y,this.lastKnown.z),this.repathT=1.2)),this.speedTarget=this.def.walk*1.35,this.path.length&&this.pathIdx>=this.path.length-1&&Cu.copy(this.pos).sub(this.lastKnown).setY(0).length()<2&&this.setState("search"),this.stateT>12&&this.setState("patrol"),this.lookAround(t)}doSpot(t,e){const n=this.mgr.ctx.player;this.face(n.pos.x,n.pos.z),this.speedTarget=0,this.crouchTarget=(this.type==="tactical",0),this.reactT-=t,this.reactT<=0&&this.mgr.chooseTactic(this,e)}shootGate(t,e,n){this.mgr.ctx.player;const i=this.def;if(!(this.reloadT>=0)){if(this.mag<=0){this.startReload();return}if(!(!this.canSee||this.stagger>0)){if(this.burstLeft<=0){this.pauseT-=t,this.pauseT<=0&&n&&this.aimErr<.5&&(this.burstLeft=Math.round(H(i.burst[0],i.burst[1])),this.shotT=0);return}this.shotT-=t,this.shotT<=0&&(this.shotT+=60/i.rpm,this.burstLeft--,this.mag--,this.mgr.enemyShoot(this,e),this.burstLeft<=0&&(this.pauseT=H(i.pause[0],i.pause[1])*(.8+.4*(1/this.diff.react))))}}}startReload(){this.reloadT>=0||(this.reloadT=0,this.reloadDur=this.def.reload,this.burstLeft=0,this.mgr.onEnemyReload?.(this))}doAttack(t,e,n){const i=this.mgr.ctx.player,r=this.def;if(!this.canSee){this.lookAtLK(),this.speedTarget=0,this.lostT>1.1&&(this.setState("lost"),this.path=[],this.repathT=0);return}this.face(i.pos.x,i.pos.z),this.aimErr=zt(this.aimErr+t*(.04+Math.min(1,i.speed/6)*.25)-t*.15,0,1),this.strafeT-=t;const[o,a]=r.prefer;let l=0;e>a?l=1:e<o*.7&&this.type!=="heavy"&&(l=-1);const c=this.burstLeft>0;if(l>0)this.repathT-=t,(this.repathT<=0||this.pathIdx>=this.path.length)&&(this.setPath(i.pos.x,i.pos.y,i.pos.z,12),this.repathT=.8+Math.random()*.4),this.speedTarget=(this.type==="heavy"?r.walk:r.run*.75)*(c?.55:1);else if(l<0)this.path=[],go.set(this.pos.x-i.pos.x,0,this.pos.z-i.pos.z).normalize(),this.setDesiredVel(go.x,go.z,r.walk*.9);else if(this.path=[],this.strafeT<=0&&(this.strafeT=H(.8,2),this.strafeDir=Math.random()<.5?-1:1,Math.random()<.3&&(this.strafeDir=0)),this.type!=="heavy"&&this.strafeDir!==0){const h=-(i.pos.z-this.pos.z),u=i.pos.x-this.pos.x,d=Math.hypot(h,u)||1,f=h/d*this.strafeDir,m=u/d*this.strafeDir;this.mgr.ctx.world.isFree(this.pos.x+f*.9,this.pos.y,this.pos.z+m*.9,ar,1.7,.5)&&this.mgr.nav_hasGround(this.pos.x+f*1.5,this.pos.y,this.pos.z+m*1.5)?this.setDesiredVel(f,m,r.walk*1.1):(this.strafeDir=-this.strafeDir,this.speedTarget=0,this.desiredVelOverride=!1)}else this.speedTarget=0,this.desiredVelOverride=!1;this.crouchTarget=this.type==="tactical"&&!c&&l===0?.5:0,this.shootGate(t,e,!0),this.role==="cover"&&this.stateT>1.5&&Math.random()<t*.8&&this.mag>0&&this.mgr.assignCover(this)&&this.setState("cover"),this.role==="flanker"&&this.stateT>1&&this.mgr.assignFlank(this)&&this.setState("flank")}lookAtLK(){this.hasLK&&this.face(this.lastKnown.x,this.lastKnown.z)}doCover(t,e,n){const i=this.mgr.ctx.player,r=this.cover;if(!r){this.setState("attack");return}const o=Math.hypot(r.x-this.pos.x,r.z-this.pos.z);if(this.coverPhase==="move"){this.crouchTarget=0,this.repathT-=t,(this.path.length===0||this.pathIdx>=this.path.length)&&o>.8&&this.repathT<=0&&(this.setPath(r.x,r.y,r.z),this.repathT=1),this.speedTarget=this.def.run*.95,this.canSee&&this.reloadT<0&&this.burstLeft>0&&this.face(i.pos.x,i.pos.z),(o<.7||this.stateT>9)&&(this.coverPhase="hide",this.coverT=H(.8,2),this.path=[],this.speedTarget=0);return}if(this.speedTarget=0,this.path=[],this.hasLK&&this.face(this.lastKnown.x,this.lastKnown.z),this.coverPhase==="hide"){this.crouchTarget=1,this.coverT-=t,this.mag<this.def.mag*.5&&this.reloadT<0&&this.mag<8&&this.startReload(),this.coverT<=0&&this.reloadT<0&&(this.coverPhase="peek",this.coverT=H(1.4,2.6),this.peeks++,this.pauseT=.1);return}this.crouchTarget=.05,this.coverT-=t,this.canSee?(this.face(i.pos.x,i.pos.z),this.aimErr=zt(this.aimErr-t*.4,0,1),this.shootGate(t,e,this.crouch<.3)):this.coverT<.9&&(this.coverT=0),this.coverT<=0&&this.burstLeft<=0&&(this.coverPhase="hide",this.coverT=H(.9,2.2),(this.peeks>=3+Math.floor(Math.random()*2)||!this.canSee)&&(this.peeks=0,this.role==="flanker"&&this.mgr.assignFlank(this)?this.setState("flank"):Math.random()<.5&&this.mgr.assignCover(this)||(this.setState(this.canSee?"attack":"lost"),this.path=[],this.repathT=0)))}doFlank(t,e,n){const i=this.mgr.ctx.player,r=this.flankTarget;if(!r){this.setState("attack");return}this.crouchTarget=0,this.repathT-=t,(this.path.length===0||this.pathIdx>=this.path.length)&&this.repathT<=0&&(this.setPath(r.x,r.y,r.z),this.repathT=1.2),this.speedTarget=this.def.run*.95;const o=Math.hypot(r.x-this.pos.x,r.z-this.pos.z);this.canSee&&(this.face(i.pos.x,i.pos.z),e<16&&(this.speedTarget*=.5,this.shootGate(t,e,!0))),(o<1.6||this.stateT>14)&&(this.flankTarget=null,this.role="pusher",this.setState(this.canSee?"attack":"lost"),this.path=[],this.repathT=0)}doRetreat(t,e,n){const i=this.mgr.ctx.player;if(this.crouchTarget=0,(!this.cover||this.coverPhase!=="move")&&!this.mgr.assignCover(this,!0)){this.setState("attack");return}const r=this.cover;this.repathT-=t,(this.path.length===0||this.pathIdx>=this.path.length)&&this.repathT<=0&&(this.setPath(r.x,r.y,r.z),this.repathT=1),this.speedTarget=this.def.run,this.canSee&&this.face(i.pos.x,i.pos.z),(Math.hypot(r.x-this.pos.x,r.z-this.pos.z)<.8||this.stateT>8)&&(this.speedTarget=0,this.crouchTarget=1,this.path=[],this.mag<this.def.mag&&this.startReload(),(this.stateT>6.5||this.stateT>4&&this.reloadT<0)&&(this.setState("cover"),this.coverPhase="hide",this.coverT=.8))}doLost(t){if(this.crouchTarget=0,!this.hasLK){this.setState("patrol");return}this.repathT-=t,(this.path.length===0||this.pathIdx>=this.path.length)&&this.repathT<=0&&(this.setPath(this.lastKnown.x,this.lastKnown.y,this.lastKnown.z),this.repathT=1.2),this.speedTarget=this.def.run*.8,this.lookAround(t,!0),(Math.hypot(this.lastKnown.x-this.pos.x,this.lastKnown.z-this.pos.z)<2.5||this.stateT>10)&&(this.setState("search"),this.searchPts=3,this.path=[],this.repathT=0)}doSearch(t){if(this.crouchTarget=0,this.repathT-=t,this.path.length===0||this.pathIdx>=this.path.length){if(this.speedTarget=0,this.lookAround(t,!0),this.repathT<=0){if(this.searchPts--<=0){this.setState("patrol"),this.repathT=0;return}this.mgr.ctx.nav.randomNear(this.lastKnown.x,this.lastKnown.z,3,12,or)&&this.setPath(or.x,or.y,or.z),this.repathT=H(1.5,3)}}else this.speedTarget=this.def.walk*1.2}lookAround(t,e=!1){this.lookT-=t,this.lookT<=0&&(this.lookT=H(e?.8:1.5,e?1.8:3.5),this.lookTarget=H(-1,1)),this.lookYaw=pe(this.lookYaw,this.lookTarget,4,t)}setDesiredVel(t,e,n){this.dvx=t*n,this.dvz=e*n,this.desiredVelOverride=!0,this.speedTarget=n}setPath(t,e,n,i=0){const r=this.mgr.ctx.nav,o=[];if(i>0&&Math.hypot(t-this.pos.x,n-this.pos.z)<i){this.path=[],this.pathIdx=0;return}this.mgr.takePathBudget()&&r.findPath(this.pos.x,this.pos.y,this.pos.z,t,e,n,o,void 0,5e3)?(this.path=o,this.pathIdx=o.length>1?1:0):(this.path=[],this.pathIdx=0,this.repathT=Math.max(this.repathT,.25))}move(t){const e=this.mgr.ctx;this.def,this.crouch=pe(this.crouch,this.crouchTarget,8,t);let n=0,i=0;if(this.desiredVelOverride)n=this.dvx,i=this.dvz,this.desiredVelOverride=!1;else if(this.path.length&&this.pathIdx<this.path.length&&this.speedTarget>0&&this.stagger<=0){const u=this.path[this.pathIdx];let d=u.x-this.pos.x,f=u.z-this.pos.z,m=Math.hypot(d,f);if(m<.5&&this.pathIdx<this.path.length&&(this.pathIdx++,this.pathIdx>=this.path.length),this.pathIdx<this.path.length){const x=this.path[this.pathIdx];d=x.x-this.pos.x,f=x.z-this.pos.z,m=Math.hypot(d,f)||1,n=d/m*this.speedTarget,i=f/m*this.speedTarget}}(this.stagger>0||this.reloadT>=0&&this.state==="patrol")&&(n*=.2,i*=.2),this.crouch>.6&&(n*=.4,i*=.4);const r=this.mgr.separation(this,or);n+=r.x*2.2,i+=r.z*2.2;const o=14;this.vel.x=pe(this.vel.x,n,o*.5,t),this.vel.z=pe(this.vel.z,i,o*.5,t);const a=Math.hypot(this.vel.x,this.vel.z);!this.isEngaged||this.state==="retreat"?a>.4&&(this.yawTarget=Math.atan2(-this.vel.x,-this.vel.z)):a>1&&(this.state==="flank"||this.state==="cover")&&!this.canSee?this.yawTarget=Math.atan2(-this.vel.x,-this.vel.z):a>1&&this.state==="attack"&&!this.canSee&&(this.yawTarget=Math.atan2(-this.vel.x,-this.vel.z)),this.yaw=gx(this.yaw,this.yawTarget,9,t);const l=Sn(1.8,1.15,this.crouch);if(this.pos.x,this.pos.z,e.world.moveXZ(this.pos,this.vel.x*t,this.vel.z*t,ar,l,.5),this.stuckT+=t,this.stuckT>.6&&(Math.hypot(this.pos.x-this.lastPos.x,this.pos.z-this.lastPos.z)<.15&&this.speedTarget>.5&&this.path.length&&(this.path=[],this.repathT=0,this.pathIdx=0,this.vel.multiplyScalar(.3)),this.lastPos.copy(this.pos),this.stuckT=0),this.idleSample-=t,this.idleSample<=0){this.idleSample=1;const u=Math.hypot(this.pos.x-this.idlePos.x,this.pos.z-this.idlePos.z);this.idlePos.copy(this.pos),this.idleT=u<1&&!this.isEngaged&&!this.canSee&&this.reloadT<0?this.idleT+1:0}const c=e.world.groundAt(this.pos.x,this.pos.z,this.pos.y,ar*.8,.55),h=c-this.pos.y;h>0?this.pos.y=h<.6?this.pos.y+Math.min(h,6*t+h*.3):c:this.pos.y=Math.max(c,this.pos.y-9*t),e.world.clampToBounds(this.pos,.6)}animate(t,e){const n=this.mgr.ctx.player,i=this.anim,r=Math.cos(this.yaw),o=Math.sin(this.yaw);i.vz=this.vel.x*-o+this.vel.z*-r,i.vx=this.vel.x*r+this.vel.z*-o,i.runSpeed=this.def.run,i.crouch=this.crouch;const a=this.isEngaged||this.alertedT>0||this.state==="lost"||this.state==="search";this.aimingA=pe(this.aimingA,a?1:0,6,t),i.aiming=this.aimingA;let l=0,c=0;if(this.isEngaged&&n.alive){const h=this.canSee?n.chest:this.lastKnown,u=h.x-this.pos.x,d=h.z-this.pos.z;l=Xl(Math.atan2(-u,-d)-this.yaw),c=Math.atan2(h.y-(this.pos.y+1.4),Math.hypot(u,d))}this.aimYaw=pe(this.aimYaw,zt(l,-1.3,1.3),12,t),this.aimPitch=pe(this.aimPitch,zt(c,-.7,.7),10,t),i.aimYaw=this.aimYaw,i.aimPitch=this.aimPitch,i.reload=this.reloadT>=0?this.reloadT/this.reloadDur:-1,i.lookYaw=this.aimYaw+(this.isEngaged?0:this.lookYaw),i.lookPitch=this.aimPitch,this.model.root.position.copy(this.pos),this.model.root.rotation.y=this.yaw,this.model.update(t,i,e),this.model.root.updateMatrixWorld(!0)}}const zy={vx:0,vz:0,runSpeed:4,crouch:0,aimYaw:0,aimPitch:0,aiming:0,reload:-1,lookYaw:0,lookPitch:0},Re=new S,vo=new S,Xe=new S,xo=new S,Rs=new S,tl=[];class ky{constructor(t,e){v(this,"ctx");v(this,"group",new de);v(this,"enemies",[]);v(this,"frame",0);v(this,"time",0);v(this,"free",{assault:[],tactical:[],heavy:[]});v(this,"pathBudget",3);v(this,"squadT",0);v(this,"reportT",-9);v(this,"rayRes",{enemy:null,t:0,zone:"torso"});v(this,"shadows",!0);v(this,"muzzleLightT",0);v(this,"onEnemyShoot",null);v(this,"onEnemyReload",null);v(this,"onEnemyReloadDone",null);v(this,"onEnemyKilled",null);v(this,"onPlayerShot",null);v(this,"onWhiz",null);v(this,"onSpotted",null);v(this,"onStuck",null);this.ctx=t,this.shadows=e,t.ballistics.enemyRay=(n,i,r,o,a,l,c)=>this.rayTest(n,i,r,o,a,l,c),t.ballistics.playerRay=(n,i,r,o,a,l,c)=>this.playerRay(n,i,r,o,a,l,c)}setShadows(t){this.shadows=t;for(const e of this.enemies)e.model.setShadows(t);for(const e of Object.keys(this.free))for(const n of this.free[e])n.setShadows(t)}get aliveCount(){let t=0;for(const e of this.enemies)e.alive&&t++;return t}prewarm(){for(const t of["assault","tactical","heavy"]){const e=new Ru(this.ctx.lib,t);e.setShadows(this.shadows),e.root.visible=!1,this.group.add(e.root),this.free[t].push(e)}}spawn(t,e,n,i,r,o="patrol",a){let l=this.free[t].pop();l||(l=new Ru(this.ctx.lib,t),l.setShadows(this.shadows),this.group.add(l.root));const c=new Fy(t,l,this);return c.init(e,n,i,r,o,a),c.mag=ta[t].mag,this.enemies.push(c),l.root.updateMatrixWorld(!0),c}release(t){t.model.root.visible=!1,t.model.flash.visible=!1,this.free[t.type].push(t.model)}clear(){for(const t of this.enemies)this.release(t);this.enemies.length=0,this.squadT=0}update(t,e){this.frame++,this.time=e,this.pathBudget=3,this.squadT-=t,this.squadT<=0&&(this.squadT=.4,this.squadUpdate()),this.muzzleLightT-=t;for(let n=this.enemies.length-1;n>=0;n--){const i=this.enemies[n];i.update(t,e),i.alive&&i.idleT>14&&(i.idleT=0,this.onStuck?.(i)),!i.alive&&i.deadT>8.6&&(this.release(i),this.enemies.splice(n,1))}}squadUpdate(){const t=this.ctx.player.pos,e=[];for(const r of this.enemies)r.alive&&r.isEngaged&&e.push(r);if(e.length===0)return;e.sort((r,o)=>Math.hypot(r.pos.x-t.x,r.pos.z-t.z)-Math.hypot(o.pos.x-t.x,o.pos.z-t.z));let n=0;for(const r of e)r.role==="flanker"&&n++;const i=e.length>=6?2:e.length>=3?1:0;for(let r=0;r<e.length;r++){const o=e[r];if(o.role==="flanker"){n>i&&(o.role="pusher",n--);continue}const a=o.def;if(n<i&&r>=1&&a.flankBias>0&&o.type!=="heavy"&&Math.random()<a.flankBias*.55&&Math.hypot(o.pos.x-t.x,o.pos.z-t.z)>12){o.role="flanker",n++;continue}o.type==="heavy"?o.role="pusher":Math.random()<a.coverBias*(r>=e.length/2?1:.55)?o.role="cover":o.role==="cover"&&Math.random()<.3&&(o.role="pusher")}}reportSighting(t){const e=this.ctx.player.pos;if(this.onSpotted?.(t),!(this.time-this.reportT<.8)){this.reportT=this.time;for(const n of this.enemies){if(n===t||!n.alive)continue;Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<45&&!n.isEngaged&&n.tellSighting(e.x,e.y,e.z)}}}huntTarget(t,e){const n=this.ctx.player.pos,[i,r]=t.def.prefer,o=Math.hypot(t.pos.x-n.x,t.pos.z-n.z),a=o<r?Math.max(4,i*.6):i,l=o<r?r:r+4;return this.ctx.nav.randomNear(n.x,n.z,a,l,e,10)?e:null}chooseTactic(t,e){const n=t.def;if(t.role==="flanker"&&e>10&&this.assignFlank(t)){t.setState("flank");return}if(t.type!=="heavy"&&e>7&&Math.random()<n.coverBias*(t.role==="cover"?1:.6)&&this.assignCover(t)){t.setState("cover");return}t.setState("attack")}assignCover(t,e=!1){const{nav:n,world:i,player:r}=this.ctx,o=r.pos.x,a=r.pos.z;if(n.coversNear(t.pos.x,t.pos.z,e?20:15,tl),tl.length===0)return!1;const l=r.pos.y+1.2,c=[];for(const d of tl){if(Math.abs(d.y-t.pos.y)>1.6)continue;const f=o-d.x,m=a-d.z,x=Math.hypot(f,m)||1,g=f/x*d.dx+m/x*d.dz;if(g<.45)continue;let p=!1;for(const T of this.enemies)if(T!==t&&T.alive&&T.cover&&Math.abs(T.cover.x-d.x)<1.6&&Math.abs(T.cover.z-d.z)<1.6){p=!0;break}if(p)continue;const y=Math.hypot(d.x-t.pos.x,d.z-t.pos.z),M=x;if(M<4.5)continue;let b=-y*.9+g*3;if(e)b+=M*.25-y*.4;else{const[T,E]=t.def.prefer;b-=Math.abs(M-(T+E)*.5)*.25,M>t.def.prefer[1]+8&&(b-=6)}d.high&&(b-=e?0:2),c.push({c:d,s:b})}if(c.length===0)return!1;c.sort((d,f)=>f.s-d.s);let h=null;const u=Math.min(c.length,8);for(let d=0;d<u;d++){const f=c[d].c,m=f.y+(f.high?1.55:.9);if(!i.los(f.x,m,f.z,o,l,a)&&!(!e&&!f.high&&!i.los(f.x,f.y+1.55,f.z,o,l,a))){h=f;break}}return h?(t.cover=h,t.coverPhase="move",t.stateT=0,t.peeks=0,t.path=[],t.pathIdx=0,!0):!1}assignFlank(t){const{nav:e,world:n,player:i}=this.ctx;let r=0;for(const d of this.enemies)d!==t&&d.alive&&(d.state==="flank"||d.flankTarget)&&r++;if(r>=2)return!1;const o=i.pos.x,a=i.pos.z,l=Math.atan2(t.pos.z-a,t.pos.x-o),c=Math.random()<.5?1:-1,[h,u]=t.def.prefer;for(let d=0;d<8;d++){const f=l+c*H(1,1.9)+(d>4?Math.PI*.2*c:0),m=H(h,u),x=o+Math.cos(f)*m,g=a+Math.sin(f)*m,p=e.nearest(x,i.pos.y,g,3);if(p<0)continue;const y=e.nx[p],M=e.ny[p],b=e.nz[p];if(!(Math.abs(M-t.pos.y)>4.5&&Math.abs(M-i.pos.y)>4.5)&&n.los(y,M+1.5,b,o,i.pos.y+1.2,a)&&!(Math.hypot(y-t.pos.x,b-t.pos.z)<6))return t.flankTarget||(t.flankTarget=new S),t.flankTarget.set(y,M,b),t.path=[],t.pathIdx=0,t.stateT=0,!0}return!1}takePathBudget(){return this.pathBudget-- >0}nav_hasGround(t,e,n){return this.ctx.nav.nearest(t,e,n,1)>=0}separation(t,e){e.set(0,0,0);for(const a of this.enemies){if(a===t||!a.alive)continue;const l=t.pos.x-a.pos.x,c=t.pos.z-a.pos.z,h=l*l+c*c;if(h<1.44&&h>1e-4&&Math.abs(t.pos.y-a.pos.y)<1.5){const u=Math.sqrt(h),d=(1.2-u)/1.2;e.x+=l/u*d,e.z+=c/u*d}}const n=this.ctx.player.pos,i=t.pos.x-n.x,r=t.pos.z-n.z,o=i*i+r*r;if(o<1&&o>1e-4){const a=Math.sqrt(o);e.x+=i/a,e.z+=r/a}return e}noise(t,e,n,i,r){const o=this.ctx.world;for(const a of this.enemies){if(!a.alive)continue;const l=Math.hypot(a.pos.x-t,a.pos.z-n);l>i||!o.los(t,e+.5,n,a.pos.x,a.pos.y+1.4,a.pos.z)&&l>i*.55||a.hear(t,e,n,r)}}enemyShoot(t,e){const{player:n,ballistics:i,fx:r,world:o}=this.ctx,a=t.def;t.model.muzzle.getWorldPosition(Re);const l=t.eyePos;o.los(l.x,l.y,l.z,Re.x,Re.y,Re.z)||Re.copy(l);const c=Math.random()<.12;xo.set(n.pos.x,n.pos.y+n.height*(c?.92:.62),n.pos.z),vo.subVectors(xo,Re);const h=vo.length()||1;vo.divideScalar(h);const u=zt(n.speed/5.5,0,1.2),d=a.spread*(.45+t.aimErr*1.15+u*.55)/Math.max(.3,t.diff.acc)*(n.isCrouching?.85:1),f=zt(.7+h/60,.7,1.6);Ud(Xe,vo,d*f*Math.PI/180,.8);const m=a.dmg*(h>30?Sn(1,.55,zt((h-30)/50,0,1)):1),x=95,g=i.trace(Re.x,Re.y,Re.z,Xe.x,Xe.y,Xe.z,x,"player",m);t.model.fire(),this.muzzleLightT<=0&&h<45&&(this.muzzleLightT=.07,Rs.copy(Re).addScaledVector(Xe,.25),this.ctx.lights.flash(Rs,16752736,2.2,.05,9));const p=g.kind==="miss"?Math.min(x,70):g.t;if(Math.random()<.55&&(Rs.set(Re.x+Xe.x*p,Re.y+Xe.y*p,Re.z+Xe.z*p),r.tracer(Re,Rs,!0)),g.kind==="player")n.damage(m*1,t.pos.x,t.pos.z),this.onPlayerShot?.(t,!0,m);else{g.kind==="world"&&r.impact({x:g.x,y:g.y,z:g.z,nx:g.nx,ny:g.ny,nz:g.nz,surf:g.surf},Xe.x,Xe.y,Xe.z,.8);const y=n.pos.x-Re.x,M=n.pos.y+n.height*.9-Re.y,b=n.pos.z-Re.z,T=y*Xe.x+M*Xe.y+b*Xe.z;if(T>2&&T<p){const E=Re.x+Xe.x*T-n.pos.x,_=Re.y+Xe.y*T-(n.pos.y+n.height*.9),w=Re.z+Xe.z*T-n.pos.z,L=Math.hypot(E,_,w);L<1.6&&this.onWhiz?.(t,Re.x+Xe.x*T,Re.y+Xe.y*T,Re.z+Xe.z*T,L)}this.onPlayerShot?.(t,!1,0)}this.onEnemyShoot?.(t,Re,h)}rayTest(t,e,n,i,r,o,a){let l=null,c=a,h="torso";for(const d of this.enemies){if(!d.alive||!d.model.root.visible)continue;const f=d.pos.x-t,m=d.pos.y+.95-e,x=d.pos.z-n,g=f*i+m*r+x*o;if(g<-1.5||g>a+1.5)continue;const p=t+i*g-d.pos.x,y=e+r*g-(d.pos.y+.95),M=n+o*g-d.pos.z;if(p*p+y*y+M*M>1.5*1.5)continue;const b=d.getVolumes();let T=1/0,E="torso",_=1/0;for(let w=0;w<b.length;w++){const L=b[w],R=L.kind==="sphere"?wy(t,e,n,i,r,o,L.a,L.r):Tu(t,e,n,i,r,o,L.a,L.b,L.r);R<0||(L.zone==="head"&&(_=Math.min(_,R)),R<T&&(T=R,E=L.zone))}_<1/0&&_<=T+.12&&(T=_,E="head"),T<c&&(c=T,l=d,h=E)}if(!l)return null;const u=this.rayRes;return u.enemy=l,u.t=c,u.zone=h,u}playerRay(t,e,n,i,r,o,a){const l=this.ctx.player;if(!l.alive)return-1;xo.set(l.pos.x,l.pos.y+.32,l.pos.z),Rs.set(l.pos.x,l.pos.y+Math.max(.5,l.height-.28),l.pos.z);const c=Tu(t,e,n,i,r,o,xo,Rs,.3);return c>=0&&c<=a?c:-1}damageEnemy(t,e,n,i,r){const o=t.damage(e,n,i,r);if(o){this.onEnemyKilled?.(t,n==="head");const a=this.ctx.player.pos;for(const l of this.enemies)l===t||!l.alive||l.isEngaged||Math.hypot(l.pos.x-t.pos.x,l.pos.z-t.pos.z)<30&&l.tellSighting(a.x,a.y,a.z)}return o}radialDamage(t,e,n,i,r,o){let a=0;const l=this.ctx.world;for(const c of this.enemies){if(!c.alive)continue;const h=c.pos.y+1,u=Math.hypot(c.pos.x-t,h-e,c.pos.z-n);if(u>i)continue;let d=1-u/i;l.los(t,e+.2,n,c.pos.x,h,c.pos.z)||(d*=.25);const f=r*d*d*1.4;if(f<4)continue;const m=Math.hypot(c.pos.x-t,c.pos.z-n)||1,x=this.damageEnemy(c,f,"torso",(c.pos.x-t)/m,(c.pos.z-n)/m);a++,x&&o?.(c)}return a}}class Oy{constructor(t,e,n){v(this,"enemies");v(this,"arena");v(this,"player");v(this,"wave",0);v(this,"phase","idle");v(this,"timer",0);v(this,"queue",[]);v(this,"spawnT",0);v(this,"cap",4);v(this,"total",0);v(this,"spawned",0);v(this,"maxAlive",9);v(this,"valid",[]);v(this,"groupZone","");v(this,"groupLeft",0);v(this,"groupPos",null);v(this,"lastSpawnT",-9);v(this,"time",0);v(this,"onWaveStart",null);v(this,"onWaveClear",null);v(this,"onIntermission",null);v(this,"onSpawn",null);this.enemies=t,this.arena=e,this.player=n}setMaxAlive(t){this.maxAlive=t}prepare(){const t=this.arena.nav,e=this.arena.info.playerSpawn,n=t.reach?{reach:t.reach}:null;this.valid.length=0;const i=this.arena.world;for(const r of this.arena.info.spawns){const o=t.nearest(r.x,r.y??0,r.z,3,!0);o<0||i.isFree(t.nx[o],t.ny[o],t.nz[o],.34,1.7,.5)&&this.valid.push({x:t.nx[o],z:t.nz[o],y:t.ny[o],zone:r.zone})}if(this.valid.length<10&&n)for(let r=0;r<400&&this.valid.length<18;r++){const o=Math.floor(Math.random()*t.count);if(!n.reach[o])continue;const a=t.nx[o],l=t.nz[o];Math.hypot(a-e.x,l-e.z)<30||this.valid.push({x:a,z:l,y:t.ny[o],zone:"grid"})}}get validSpawns(){return this.valid.length}get remaining(){return this.queue.length+this.enemies.aliveCount}get alive(){return this.enemies.aliveCount}reset(){this.wave=0,this.phase="idle",this.queue.length=0,this.timer=0,this.spawned=0,this.total=0,this.groupLeft=0,this.time=0,this.lastSpawnT=-9}start(){this.reset(),this.beginIntermission(3.5)}beginIntermission(t){this.phase="intermission",this.timer=t,this.onIntermission?.(t,this.wave+1)}config(t){const e=Math.min(44,5+Math.round(t*2.1)+Math.floor(t/3)),n=t%5===0?1+Math.floor(t/10):0,i=t<4?0:Math.min(.2,(t-3)*.035),r=t<2?0:Math.min(.55,.1+t*.05);let o=0,a=0,l=n;for(let c=n;c<e;c++){const h=Math.random();h<i?l++:h<i+r?a++:o++}return{wave:t,total:e,assault:o,tactical:a,heavy:l}}difficulty(){const t=this.wave;return{acc:zt(.75+t*.045,.75,1.7),react:zt(1.15-t*.035,.55,1.15),hp:1+Math.min(.6,t*.025)}}startWave(){this.wave++;const t=this.config(this.wave);this.queue.length=0;for(let i=0;i<t.assault;i++)this.queue.push("assault");for(let i=0;i<t.tactical;i++)this.queue.push("tactical");const e=[];for(let i=0;i<t.heavy;i++)e.push("heavy");for(let i=this.queue.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[this.queue[i],this.queue[r]]=[this.queue[r],this.queue[i]]}const n=Math.floor(this.queue.length*.4);this.queue.splice(n,0,...e),this.total=this.queue.length,this.spawned=0,this.cap=Math.min(this.maxAlive,3+Math.ceil(this.wave*.9)),this.phase="active",this.spawnT=.6,this.groupLeft=0,this.onWaveStart?.(t)}update(t){if(this.time+=t,this.phase!=="idle"){if(this.phase==="intermission"){this.timer-=t,this.timer<=0&&this.startWave();return}if(this.spawnT-=t,this.queue.length&&this.spawnT<=0&&this.enemies.aliveCount<this.cap&&(this.spawnOne()?this.spawnT=this.groupLeft>0?H(.35,.8):zt(2.6-this.wave*.11,1,2.6)*H(.8,1.3):this.spawnT=.5),this.queue.length===0&&this.enemies.aliveCount===0){const e=this.wave;this.onWaveClear?.(e),this.beginIntermission(7)}}}spawnOne(){const t=this.player.pos,e=this.queue[0];let n=null;if(this.groupLeft>0&&this.groupPos){const r=this.arena.nav,o=By;r.randomNear(this.groupPos.x,this.groupPos.z,1.5,4.5,o)&&this.spawnOk(o.x,o.y,o.z)&&(n={x:o.x,z:o.z,y:o.y,zone:this.groupZone}),this.groupLeft--}if(!n){let r=-1e9;const o=this.arena.world;for(let a=0;a<8;a++){const l=this.valid[Math.floor(Math.random()*this.valid.length)];if(!l)break;const c=Math.hypot(l.x-t.x,l.z-t.z);if(c<18||!this.spawnOk(l.x,l.y,l.z))continue;const h=o.los(l.x,l.y+1.6,l.z,t.x,t.y+1.5,t.z),u=Math.min(c,55)*.6+(h?-40:18)+Math.random()*12;u>r&&(r=u,n=l)}}if(!n)return!1;const i=Math.atan2(-(t.x-n.x),-(t.z-n.z));return this.queue.shift(),this.spawned++,this.enemies.spawn(e,n.x,n.z,i,this.difficulty(),"patrol",n.y),this.onSpawn?.(e),this.lastSpawnT=this.time,this.groupLeft<=0&&this.queue.length>1&&e!=="heavy"&&Math.random()<.55&&(this.groupLeft=1+Math.floor(Math.random()*2),this.groupPos={x:n.x,z:n.z},this.groupZone=n.zone),!0}relocate(t){const e=this.player.pos,n=this.arena.world;for(let i=0;i<10;i++){const r=this.valid[Math.floor(Math.random()*this.valid.length)];if(!(!r||Math.hypot(r.x-e.x,r.z-e.z)<22)&&!(!this.spawnOk(r.x,r.y,r.z)||n.los(r.x,r.y+1.6,r.z,e.x,e.y+1.5,e.z)))return t.pos.set(r.x,r.y,r.z),t.path=[],t.pathIdx=0,!0}return!1}spawnOk(t,e,n){for(const i of this.enemies.enemies)if(i.alive&&Math.hypot(i.pos.x-t,i.pos.z-n)<1.6)return!1;return this.arena.world.isFree(t,e,n,.34,1.7,.5)}}const By=new S,Gy=[{id:"head",name:"Präzisionsarbeit",desc:"8 Kopfschüsse",target:8,xp:260},{id:"sg",name:"Nahkampfspezialist",desc:"6 Kills mit der Pumpgun",target:6,xp:240},{id:"far",name:"Weitschuss",desc:"Ein Kill aus über 60 m",target:1,xp:280},{id:"barrel",name:"Kettenreaktion",desc:"3 Kills durch explosive Fässer",target:3,xp:300},{id:"clean",name:"Unantastbar",desc:"Eine Welle ohne Treffer überstehen",target:1,xp:320},{id:"multi",name:"Serienkiller",desc:"Einen Dreifach-Kill erzielen",target:1,xp:300},{id:"sr",name:"Scharfschütze",desc:"5 Kills mit dem Scharfschützengewehr",target:5,xp:250},{id:"wave",name:"Durchhalten",desc:"Welle 6 erreichen",target:6,xp:350},{id:"heavy",name:"Schwergewicht",desc:"2 Schwere Schützen ausschalten",target:2,xp:330},{id:"ar",name:"Feuerstoß",desc:"25 Kills mit dem Karabiner",target:25,xp:280}];class Hy{constructor(){v(this,"score",0);v(this,"kills",0);v(this,"headshots",0);v(this,"combo",0);v(this,"maxCombo",0);v(this,"multiKills",0);v(this,"wave",0);v(this,"time",0);v(this,"longestKill",0);v(this,"damageTaken",0);v(this,"waveDamage",0);v(this,"weaponKills",{ar:0,sg:0,sr:0});v(this,"challenges",[]);v(this,"xpBonus",0);v(this,"comboT",0);v(this,"recent",[]);v(this,"barrelKills",0);v(this,"shots",0);v(this,"hits",0);v(this,"damage",0);v(this,"onPoints",null);v(this,"onMulti",null);v(this,"onCombo",null);v(this,"onChallenge",null);this.reset()}reset(){this.score=0,this.kills=0,this.headshots=0,this.combo=0,this.maxCombo=0,this.multiKills=0,this.wave=0,this.time=0,this.longestKill=0,this.damageTaken=0,this.waveDamage=0,this.weaponKills={ar:0,sg:0,sr:0},this.comboT=0,this.recent=[],this.barrelKills=0,this.xpBonus=0,this.shots=this.hits=this.damage=0;const t=Gy.slice();this.challenges=[];for(let e=0;e<3&&t.length;e++){const n=Math.floor(Math.random()*t.length);this.challenges.push({def:t.splice(n,1)[0],progress:0,done:!1})}}get multiplier(){return 1+Math.min(this.combo,12)*.1}get comboTime(){return this.comboT}update(t){this.time+=t,this.comboT>0&&(this.comboT-=t,this.comboT<=0&&this.combo>0&&(this.combo=0,this.onCombo?.(0,1)));const e=this.time;for(;this.recent.length&&e-this.recent[0]>2.2;)this.recent.shift()}addProgress(t,e=1){const n=this.challenges.find(i=>i.def.id===t);!n||n.done||(n.progress=Math.min(n.def.target,n.progress+e),n.progress>=n.def.target&&(n.done=!0,this.xpBonus+=n.def.xp,It.profile.stats.challengesDone++,this.onChallenge?.(n)))}setProgress(t,e){const n=this.challenges.find(i=>i.def.id===t);!n||n.done||(n.progress=Math.min(n.def.target,Math.max(n.progress,e)),n.progress>=n.def.target&&(n.done=!0,this.xpBonus+=n.def.xp,It.profile.stats.challengesDone++,this.onChallenge?.(n)))}addKill(t){this.kills++,this.weaponKills[t.weapon]=(this.weaponKills[t.weapon]??0)+1,this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo),this.comboT=4.5,this.recent.push(this.time);let e=t.base,n=t.headshot?"KOPFSCHUSS":"ABGESCHOSSEN";t.headshot&&(e*=1.5,this.headshots++,this.addProgress("head")),t.dist>40&&(e+=Math.round((t.dist-40)*2.5),t.dist>60&&(this.addProgress("far"),n="WEITSCHUSS")),t.barrel&&(e+=60,n="EXPLOSION",this.barrelKills++,this.addProgress("barrel")),t.weapon==="sg"&&this.addProgress("sg"),t.weapon==="sr"&&this.addProgress("sr"),t.weapon==="ar"&&this.addProgress("ar"),t.type==="heavy"&&this.addProgress("heavy"),e=Math.round(e*this.multiplier),this.score+=e,this.longestKill=Math.max(this.longestKill,t.dist),this.onPoints?.(e,n,t.headshot),this.onCombo?.(this.combo,this.multiplier);const i=this.recent.length;if(i>=2){this.multiKills++;const r=(i-1)*75*i;this.score+=r,this.onMulti?.(i,r),i>=3&&this.addProgress("multi")}return e}taken(t){this.damageTaken+=t,this.waveDamage+=t}waveStarted(t){this.wave=t,this.waveDamage=0,this.setProgress("wave",t)}waveCleared(t){let e=150+t*50;return this.waveDamage<=.01&&(e+=200,this.addProgress("clean")),this.score+=e,e}finish(t,e,n){const i=It.profile,r=i.stats,o=Wo(i.xp),a=Math.round(this.score/12+this.wave*40+this.xpBonus),l=this.score>r.bestScore,c=this.wave>r.bestWave&&this.score>0,h=r.bestWave;r.games++,r.kills+=this.kills,r.headshots+=this.headshots,r.shotsFired+=t,r.shotsHit+=e,r.deaths++,r.bestWave=Math.max(r.bestWave,this.wave),r.bestScore=Math.max(r.bestScore,this.score),r.totalScore+=this.score,r.playTime+=this.time,r.damageDealt+=n,r.longestKill=Math.max(r.longestKill,this.longestKill),r.maxCombo=Math.max(r.maxCombo,this.maxCombo),r.multiKills+=this.multiKills;for(const f of Object.keys(this.weaponKills))r.weaponKills[f]=(r.weaponKills[f]??0)+this.weaponKills[f];i.xp+=a;const u=Wo(i.xp);It.saveNow();const d=[];for(const f of[Go,Ho,Vo,Ec,Hd])for(const m of f)Kl(m,u,r.bestWave)&&!Kl(m,o,h)&&d.push(m);return{score:this.score,kills:this.kills,headshots:this.headshots,wave:this.wave,time:this.time,accuracy:t>0?e/t:0,maxCombo:this.maxCombo,multiKills:this.multiKills,longestKill:this.longestKill,xpGained:a,rankBefore:o,rankAfter:u,newBest:l,newBestWave:c,unlocked:d,challenges:this.challenges.map(f=>({...f})),damage:n,weaponKills:{...this.weaponKills}}}}class Vy{constructor(){v(this,"map",new Map)}on(t,e){let n=this.map.get(t);return n||(n=new Set,this.map.set(t,n)),n.add(e),()=>n.delete(e)}emit(t,e){const n=this.map.get(t);if(n)for(const i of n)i(e)}clear(){this.map.clear()}}const Ln=s=>440*Math.pow(2,(s-69)/12),ss=class ss{constructor(){v(this,"ctx",null);v(this,"master");v(this,"sfxBus");v(this,"musicBus");v(this,"sfxFilter");v(this,"comp");v(this,"verb");v(this,"verbSend");v(this,"noiseBuf");v(this,"vol",{master:.8,sfx:1,music:.55});v(this,"mode","menu");v(this,"paused",!1);v(this,"voices",0);v(this,"indoor",!1);v(this,"listener",{x:0,y:0,z:0});v(this,"deafen",0);v(this,"tinnitus",null);v(this,"intensity",0);v(this,"targetIntensity",0);v(this,"nextStep",0);v(this,"step",0);v(this,"bar",0);v(this,"musicOn",!1);v(this,"ambient",null);v(this,"ambT",6);v(this,"heartT",0);v(this,"lowHp",!1);v(this,"lastStepSfx",0);v(this,"lastImpact",0);v(this,"lastEnemyVoice",0);v(this,"listenerFwd",{x:0,y:0,z:-1})}get ready(){return!!this.ctx&&this.ctx.state==="running"}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch{return}this.build()}this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}build(){const t=this.ctx;this.master=t.createGain(),this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=18,this.comp.ratio.value=5,this.comp.attack.value=.004,this.comp.release.value=.22,this.master.connect(this.comp),this.comp.connect(t.destination),this.sfxFilter=t.createBiquadFilter(),this.sfxFilter.type="lowpass",this.sfxFilter.frequency.value=2e4,this.sfxFilter.Q.value=.4,this.sfxBus=t.createGain(),this.sfxBus.connect(this.sfxFilter),this.sfxFilter.connect(this.master),this.musicBus=t.createGain(),this.musicBus.connect(this.master);const e=t.sampleRate*2;this.noiseBuf=t.createBuffer(1,e,t.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;this.verb=t.createConvolver(),this.verb.buffer=this.makeImpulse(1.9,2.6),this.verbSend=t.createGain(),this.verbSend.gain.value=1;const i=t.createGain();i.gain.value=.55,this.verbSend.connect(this.verb),this.verb.connect(i),i.connect(this.sfxFilter),this.applyVolumes(),this.buildAmbient(),this.nextStep=t.currentTime+.1}makeImpulse(t,e){const n=this.ctx,i=Math.floor(n.sampleRate*t),r=n.createBuffer(2,i,n.sampleRate);for(let o=0;o<2;o++){const a=r.getChannelData(o);let l=0;for(let c=0;c<i;c++){const h=c/i,u=Math.pow(1-h,e)*(c<400?c/400:1);l+=(Math.random()*2-1-l)*(.25+.5*(1-h)),a[c]=l*u}}return r}setVolumes(t,e,n){this.vol.master=t,this.vol.sfx=e,this.vol.music=n,this.applyVolumes()}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master,t,.05),this.sfxBus.gain.setTargetAtTime(this.vol.sfx*(this.paused?.15:1),t,.08),this.musicBus.gain.setTargetAtTime(this.vol.music*(this.paused?.35:1)*.7,t,.15)}setPaused(t){this.paused=t,this.applyVolumes(),this.ctx&&this.sfxFilter.frequency.setTargetAtTime(t?900:2e4,this.ctx.currentTime,.1)}setMode(t){if(this.mode=t,!this.ctx)return;const e=this.ctx.currentTime;this.ambient&&(this.ambient.wind.gain.setTargetAtTime(t==="over"?.03:t==="menu"?.09:.06,e,1),this.ambient.drone.gain.setTargetAtTime(t==="game"?.05:t==="menu"?.035:.05,e,1.5)),this.step=0,this.bar=0,this.nextStep=e+.15}setIndoor(t){t!==this.indoor&&(this.indoor=t,this.ctx&&this.verbSend.gain.setTargetAtTime(t?1.6:.8,this.ctx.currentTime,.2))}setIntensity(t,e,n){this.targetIntensity=n?.05:zt(t/5,0,1)*.85+(e<.4?.15:0),this.lowHp=e<.32&&e>0}out(t,e,n=1,i=.35){const r=this.ctx;if(!r||r.state!=="running"||this.voices>46&&n<2)return null;if(!t||!e){const d=r.createGain();if(d.connect(this.sfxBus),i>0){const f=r.createGain();f.gain.value=i*(this.indoor?1.5:.8),d.connect(f),f.connect(this.verbSend)}return d}const o=t.x-e.x,a=t.y-e.y,l=t.z-e.z,c=Math.hypot(o,a,l);if(c>220)return null;const h=r.createBiquadFilter();h.type="lowpass",h.frequency.value=zt(18e3/(1+c/12),700,18e3);const u=r.createPanner();if(u.panningModel="equalpower",u.distanceModel="inverse",u.refDistance=5,u.maxDistance=220,u.rolloffFactor=1.15,u.positionX.value=t.x,u.positionY.value=t.y,u.positionZ.value=t.z,h.connect(u),u.connect(this.sfxBus),i>0){const d=r.createGain();d.gain.value=i*zt(.5+c/40,.5,1.8)*(this.indoor?1.4:.8),u.connect(d),d.connect(this.verbSend)}return h}track(t){this.voices++,t.addEventListener("ended",()=>{this.voices--})}noise(t,e,n,i,r,o,a,l,c=.002){const h=this.ctx,u=h.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;const d=Math.random()*1.5,f=h.createBiquadFilter();f.type=i,f.Q.value=a,f.frequency.setValueAtTime(r,e),f.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);const m=h.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.linearRampToValueAtTime(l,e+c),m.gain.exponentialRampToValueAtTime(1e-4,e+n),u.connect(f),f.connect(m),m.connect(t),u.start(e,d),u.stop(e+n+.02),this.track(u)}tone(t,e,n,i,r,o,a,l=.003){const c=this.ctx,h=c.createOscillator();h.type=i,h.frequency.setValueAtTime(r,e),h.frequency.exponentialRampToValueAtTime(Math.max(10,o),e+n);const u=c.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(a,e+l),u.gain.exponentialRampToValueAtTime(1e-4,e+n),h.connect(u),u.connect(t),h.start(e),h.stop(e+n+.02),this.track(h)}now(){return this.ctx.currentTime}shot(t,e,n){const i=this.out(null,null,3,n?.9:.55);if(!i)return;const r=this.now(),o=H(.94,1.06);t==="ar"?(this.noise(i,r,.035,"highpass",2600*o,5e3,.7,.55,5e-4),this.noise(i,r,.14,"lowpass",2600*o,380,.8,.8),this.tone(i,r,.1,"sine",170*o,52,.85),this.noise(i,r+.01,.34,"bandpass",900,220,.5,.25,.02)):t==="sg"?(this.noise(i,r,.05,"highpass",1800,4200,.6,.6,5e-4),this.noise(i,r,.33,"lowpass",2e3*o,170,.7,1),this.tone(i,r,.24,"sine",120*o,34,1.1),this.noise(i,r+.02,.6,"bandpass",600,140,.4,.3,.03)):(this.noise(i,r,.03,"highpass",3500,7e3,.7,.7,4e-4),this.noise(i,r,.28,"lowpass",3200*o,260,.8,1),this.tone(i,r,.2,"sine",150*o,38,1.15),this.noise(i,r+.03,.9,"bandpass",700,120,.45,.35,.04))}dryFire(){const t=this.out(null,null,2,.1);if(!t)return;const e=this.now();this.noise(t,e,.02,"bandpass",3200,2400,3,.35,5e-4),this.tone(t,e,.03,"square",900,500,.06)}weaponEvent(t,e){const n=this.out(null,null,2,.15);if(!n)return;const i=this.now();switch(t){case"magOut":this.noise(n,i,.05,"bandpass",1500,900,2,.4),this.tone(n,i,.06,"triangle",240,140,.25);break;case"magIn":this.tone(n,i,.07,"triangle",190,90,.5),this.noise(n,i,.04,"bandpass",2400,1600,3,.45),this.noise(n,i+.06,.03,"bandpass",3e3,2200,4,.3);break;case"pouch":this.noise(n,i,.13,"bandpass",700,1100,.8,.12,.03);break;case"charge":this.noise(n,i,.1,"bandpass",2e3,4200,2.5,.35,.01),this.tone(n,i,.05,"square",1100,600,.05);break;case"chargeRelease":this.noise(n,i,.03,"bandpass",3400,2600,4,.55),this.tone(n,i,.05,"triangle",320,160,.4);break;case"shellIn":this.tone(n,i,.05,"triangle",600,300,.2),this.noise(n,i,.03,"bandpass",2800,2e3,4,.3);break;case"pumpBack":this.noise(n,i,.07,"bandpass",1400,700,2,.55),this.tone(n,i,.09,"triangle",200,100,.45);break;case"pumpFwd":this.tone(n,i,.08,"triangle",180,80,.6),this.noise(n,i,.05,"bandpass",2e3,1200,3,.55);break;case"boltUp":this.noise(n,i,.04,"bandpass",2600,1800,4,.4);break;case"boltBack":this.noise(n,i,.08,"bandpass",1800,900,2,.5),this.tone(n,i,.08,"triangle",260,120,.4);break;case"boltFwd":this.tone(n,i,.07,"triangle",220,90,.55),this.noise(n,i,.04,"bandpass",2400,1400,3,.5);break;case"boltDown":this.noise(n,i,.04,"bandpass",3e3,2e3,5,.45);break;case"drawClick":this.noise(n,i,.05,"bandpass",1800,1e3,2,.3),this.tone(n,i,.05,"triangle",280,140,.3);break}}switchWeapon(t){const e=this.out(null,null,2,.1);e&&this.noise(e,this.now(),.16,"bandpass",800,500,.7,.2,.02)}hitMarker(t,e){const n=this.out(null,null,3,0);if(!n)return;const i=this.now();e?(this.tone(n,i,.12,"sine",t?1500:1100,t?1100:800,.22),this.tone(n,i+.04,.12,"sine",t?2200:1700,1200,.14),this.tone(n,i,.18,"sine",120,60,.35)):this.tone(n,i,t?.07:.045,"sine",t?2300:1700,t?2e3:1400,t?.2:.14)}impact(t,e,n,i,r){const o=performance.now();if(o-this.lastImpact<28)return;this.lastImpact=o;const a=this.out({x:e,y:n,z:i},r,1,.25);if(!a)return;const l=this.now();switch(t){case ut.Metal:this.noise(a,l,.05,"bandpass",3400,2400,5,.55),this.tone(a,l,.28,"sine",H(1700,2500),H(1500,2100),.16);break;case ut.Wood:this.noise(a,l,.09,"lowpass",1600,400,1,.65),this.tone(a,l,.09,"triangle",180,90,.4);break;case ut.Glass:for(let c=0;c<4;c++)this.tone(a,l+c*.015,.2,"sine",H(3e3,6500),H(2500,5e3),.1);break;case ut.Flesh:this.noise(a,l,.08,"lowpass",900,250,1,.65),this.tone(a,l,.09,"sine",110,60,.5);break;case ut.Dirt:case ut.Sand:this.noise(a,l,.12,"lowpass",1200,300,.7,.5);break;default:this.noise(a,l,.06,"bandpass",2400,1400,2,.6),this.noise(a,l,.1,"lowpass",1400,300,.7,.4),this.tone(a,l,.05,"sine",400,200,.2);break}(t===ut.Concrete||t===ut.Metal)&&Math.random()<.12&&this.tone(a,l+.02,.3,"sine",H(2600,3600),H(900,1500),.05)}enemyShot(t,e,n,i){const r=this.out({x:e.x,y:e.y,z:e.z},i,1,.5);if(!r)return;const o=this.now(),a=H(.92,1.08),l=zt(1-n/80,.25,1);t==="heavy"?(this.noise(r,o,.2,"lowpass",2200*a,220,.8,.9*l),this.tone(r,o,.16,"sine",130*a,42,.9*l)):t==="tactical"?(this.noise(r,o,.03,"highpass",3200,6e3,.7,.4*l,5e-4),this.noise(r,o,.1,"lowpass",3e3*a,420,.8,.6*l),this.tone(r,o,.07,"sine",210*a,70,.55*l)):(this.noise(r,o,.035,"highpass",2400,4800,.7,.45*l,5e-4),this.noise(r,o,.13,"lowpass",2400*a,340,.8,.7*l),this.tone(r,o,.09,"sine",160*a,50,.7*l))}enemyReload(t,e){const n=this.out({x:t.x,y:t.y+1,z:t.z},e,1,.2);if(!n)return;const i=this.now();this.noise(n,i,.05,"bandpass",1500,900,2,.4),this.tone(n,i+.5,.07,"triangle",200,90,.45),this.noise(n,i+.9,.04,"bandpass",2400,1600,3,.4)}whiz(t,e,n){if(!this.ctx)return;const i=this.out({x:t,y:e,z:n},this.listener,2,.1);if(!i)return;const r=this.now();this.noise(i,r,.2,"bandpass",4200,1100,4,.5,.01),this.noise(i,r,.04,"highpass",3e3,6e3,.7,.2,.001)}voice(t,e,n,i,r,o,a,l=.2){const c=this.ctx;if(!c)return;const h=performance.now();if(h-this.lastEnemyVoice<140)return;this.lastEnemyVoice=h;const u=this.out({x:t.x,y:t.y+1.6,z:t.z},e,1,.3);if(!u)return;const d=c.currentTime,f=c.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(n*1.05,d),f.frequency.linearRampToValueAtTime(n*o,d+r);const m=c.createOscillator();m.frequency.value=5.5;const x=c.createGain();x.gain.value=n*.02,m.connect(x),x.connect(f.frequency);const g=c.createGain();g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(a,d+.04),g.gain.setValueAtTime(a,d+r*.6),g.gain.exponentialRampToValueAtTime(1e-4,d+r);for(const p of i){const y=c.createBiquadFilter();y.type="bandpass",y.frequency.value=p,y.Q.value=6;const M=c.createGain();M.gain.value=p<900?1:.5,f.connect(y),y.connect(M),M.connect(g)}g.connect(u),f.start(d),f.stop(d+r+.05),m.start(d),m.stop(d+r+.05),this.track(f),this.noise(u,d,r,"bandpass",2400,1800,.8,a*l,.03)}enemySpot(t,e,n){const i=t==="heavy"?88:t==="tactical"?128:112;this.voice(e,n,i*H(.93,1.07),Math.random()<.5?[700,1220]:[570,840],.38,1.25,.2)}enemyDeath(t,e,n,i){const r=t==="heavy"?80:t==="tactical"?120:104;if(n){const o=this.out({x:e.x,y:e.y+1.5,z:e.z},i,1,.2);o&&this.noise(o,this.now(),.1,"lowpass",900,200,1,.5);return}this.voice(e,i,r*H(.95,1.05),[500,900],.6,.55,.22,.35)}glass(t,e,n,i){const r=this.out({x:t,y:e,z:n},i,2,.4);if(!r)return;const o=this.now();this.noise(r,o,.5,"highpass",3e3,7e3,.7,.6,.002);for(let a=0;a<9;a++)this.tone(r,o+Math.random()*.35,.18,"sine",H(2800,7e3),H(2200,5e3),H(.04,.1))}explosion(t,e,n,i,r){const o=this.ctx;if(!o||o.state!=="running")return;const a=this.out({x:t,y:e,z:n},r,3,1.1);if(!a)return;const l=o.currentTime;this.tone(a,l,1.1,"sine",90,24,1.8),this.noise(a,l,.1,"highpass",1500,4e3,.7,.9,5e-4),this.noise(a,l,1.8,"lowpass",1800,90,.8,1.6,.005),this.noise(a,l+.1,1.4,"bandpass",500,120,.5,.5,.05);for(let h=0;h<6;h++)this.noise(a,l+.25+Math.random()*.9,.2,"bandpass",H(900,2800),500,3,H(.1,.25));const c=Math.hypot(t-r.x,e-r.y,n-r.z);c<i*3.2&&this.startDeafen(zt(1-c/(i*3.2),.2,1))}startDeafen(t){const e=this.ctx;if(!e)return;this.deafen=Math.max(this.deafen,2.6*t+.6);const n=e.currentTime;if(this.sfxFilter.frequency.cancelScheduledValues(n),this.sfxFilter.frequency.setValueAtTime(this.paused?900:700,n),!this.tinnitus){const i=e.createOscillator();i.type="sine",i.frequency.value=5800;const r=e.createGain();r.gain.value=0,i.connect(r),r.connect(this.sfxBus),i.start(),this.tinnitus={osc:i,gain:r}}this.tinnitus.gain.gain.cancelScheduledValues(n),this.tinnitus.gain.gain.setValueAtTime(.05*t,n),this.tinnitus.gain.gain.exponentialRampToValueAtTime(5e-4,n+3.2*t+.8)}casing(t,e,n,i,r){const o=this.out({x:e,y:n,z:i},r,0,.1);if(!o)return;const a=this.now();t==="shell"?(this.tone(o,a,.1,"triangle",H(700,900),H(400,500),.12),this.noise(o,a,.04,"bandpass",2400,1500,3,.1)):this.tone(o,a,.12,"sine",H(4200,5600),H(3800,4800),.07)}footstep(t,e,n){const i=this.out(null,null,1,.1);if(!i)return;const r=this.now(),o=(n?.4:e?1:.7)*H(.85,1.1);switch(t){case ut.Metal:this.noise(i,r,.07,"bandpass",1200,700,2,.35*o),this.tone(i,r,.2,"sine",H(420,520),380,.07*o);break;case ut.Wood:this.noise(i,r,.07,"lowpass",900,300,1,.4*o),this.tone(i,r,.08,"triangle",150,90,.3*o);break;case ut.Dirt:case ut.Sand:this.noise(i,r,.11,"lowpass",1100,350,.7,.35*o,.01);break;case ut.Glass:this.noise(i,r,.1,"highpass",2500,5e3,.7,.2*o),this.noise(i,r,.07,"lowpass",900,300,1,.3*o);break;default:this.noise(i,r,.06,"bandpass",600,280,1.2,.5*o,.003),this.tone(i,r,.06,"sine",90,55,.3*o);break}this.lastStepSfx=r}land(t,e){const n=this.out(null,null,2,.15);if(!n)return;const i=this.now(),r=zt(t/8,.3,1.2);this.noise(n,i,.12,"lowpass",900,200,1,.7*r),this.tone(n,i,.14,"sine",100,45,.7*r),e===ut.Metal&&this.tone(n,i,.25,"sine",460,380,.1*r)}jump(){const t=this.out(null,null,0,0);t&&this.noise(t,this.now(),.1,"bandpass",500,700,.8,.12,.02)}hurt(t,e){const n=this.out(null,null,3,.3);if(!n)return;const i=this.now(),r=zt(t/12,.4,1.4);this.noise(n,i,.1,"lowpass",1e3,220,1,.8*r),this.tone(n,i,.16,"sine",95,45,.9*r),e&&this.noise(n,i+.02,.4,"bandpass",500,300,.6,.15,.05)}death(){const t=this.ctx;if(!t)return;const e=this.out(null,null,3,1);if(!e)return;const n=t.currentTime;this.tone(e,n,1.6,"sine",80,24,1),this.noise(e,n,1.2,"lowpass",1200,80,.8,.6),this.sfxFilter.frequency.cancelScheduledValues(n),this.sfxFilter.frequency.setValueAtTime(1200,n),this.sfxFilter.frequency.exponentialRampToValueAtTime(380,n+2.2)}heal(){const t=this.out(null,null,2,.2);if(!t)return;const e=this.now();this.tone(t,e,.3,"sine",660,660,.12),this.tone(t,e+.09,.4,"sine",880,880,.12)}pickup(t){const e=this.out(null,null,2,.2);if(!e)return;const n=this.now();t==="health"?(this.tone(e,n,.35,"sine",523,523,.14),this.tone(e,n+.08,.35,"sine",659,659,.14),this.tone(e,n+.16,.5,"sine",784,784,.14)):(this.noise(e,n,.05,"bandpass",2e3,1200,3,.5),this.tone(e,n+.06,.07,"triangle",240,110,.5),this.noise(e,n+.11,.04,"bandpass",2800,2e3,4,.45),this.tone(e,n+.15,.25,"sine",880,880,.08))}uiClick(){const t=this.out(null,null,3,0);if(!t)return;const e=this.now();this.tone(t,e,.06,"triangle",700,520,.16),this.noise(t,e,.02,"bandpass",3e3,2400,3,.1)}uiHover(){const t=this.out(null,null,0,0);t&&this.tone(t,this.now(),.04,"sine",1300,1200,.05)}uiConfirm(){const t=this.out(null,null,3,.1);if(!t)return;const e=this.now();this.tone(t,e,.14,"triangle",440,440,.15),this.tone(t,e+.07,.22,"triangle",660,660,.15)}uiBack(){const t=this.out(null,null,3,0);t&&this.tone(t,this.now(),.1,"triangle",500,340,.14)}multiKill(t){const e=this.out(null,null,3,.4);if(!e)return;const n=this.now();for(let i=0;i<Math.min(t,5);i++)this.tone(e,n+i*.07,.3,"triangle",Ln(60+i*3+7*(i>2?1:0)),Ln(60+i*3+7*(i>2?1:0)),.14);this.tone(e,n,.5,"sine",70,40,.5)}challenge(){const t=this.out(null,null,3,.5);if(!t)return;const e=this.now();[64,68,71,76].forEach((n,i)=>this.tone(t,e+i*.09,.5,"sine",Ln(n),Ln(n),.13))}waveStart(t){const e=this.out(null,null,3,.9);if(!e)return;const n=this.now();this.tone(e,n,1.3,"sawtooth",55,55,.12,.3),this.tone(e,n,1.3,"sawtooth",82.4,82.4,.08,.3),this.noise(e,n,1.2,"lowpass",300,1400,.8,.25,.5),this.tone(e,n+.9,.5,"sine",70,35,.6)}waveClear(){const t=this.out(null,null,3,.7);if(!t)return;const e=this.now();[57,60,64,69].forEach((n,i)=>{this.tone(t,e+i*.1,1.2,"triangle",Ln(n),Ln(n),.1,.02)})}buildAmbient(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=420,n.Q.value=.6;const i=t.createGain();i.gain.value=.08;const r=t.createOscillator();r.frequency.value=.11;const o=t.createGain();o.gain.value=220,r.connect(o),o.connect(n.frequency),e.connect(n),n.connect(i),i.connect(this.sfxBus),e.start(),r.start();const a=t.createGain();a.gain.value=.04;for(const l of[55,82.6,110.3]){const c=t.createOscillator();c.type="sine",c.frequency.value=l;const h=t.createGain();h.gain.value=l===55?1:.35,c.connect(h),h.connect(a),c.start()}a.connect(this.sfxBus),this.ambient={wind:i,windF:n,drone:a}}ambientEvent(){const t=this.ctx;if(!t)return;const e=this.out(null,null,0,1);if(!e)return;const n=t.currentTime,i=Math.random(),r=t.createGain();if(r.gain.value=.25,r.connect(e),i<.4)this.noise(r,n,1.6,"lowpass",400,60,.8,.8,.1),this.tone(r,n,1.4,"sine",62,30,.6);else if(i<.75)for(let o=0;o<4;o++){const a=n+o*.09;this.noise(r,a,.16,"lowpass",700,200,.8,.7)}else this.tone(r,n,1.2,"triangle",H(180,240),H(150,200),.1,.1),this.noise(r,n,.8,"bandpass",900,700,5,.1,.2)}scheduleMusic(){const t=this.ctx;if(!t||t.state!=="running")return;const n=60/(this.mode==="menu"?80:this.mode==="over"?66:98)/4;let i=0;for(;this.nextStep<t.currentTime+.3&&i++<8;)this.musicStep(this.nextStep,this.step%16,Math.floor(this.step/16)%4,n),this.step++,this.nextStep+=n}musicStep(t,e,n,i){const r=this.ctx,o=this.intensity,a=this.musicBus,l=ss.ROOT[n];if(e===0){const h=ss.CH[n],u=i*16,d=this.mode==="game"?.05+o*.02:.07,f=r.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(500,t),f.frequency.linearRampToValueAtTime(900+o*1400,t+u*.6),f.frequency.linearRampToValueAtTime(500,t+u),f.connect(a);for(const m of h)for(const x of[-6,6]){const g=r.createOscillator();g.type="sawtooth",g.frequency.value=Ln(m)*(this.mode==="over"?.5:1),g.detune.value=x;const p=r.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.linearRampToValueAtTime(d*.35,t+u*.35),p.gain.linearRampToValueAtTime(1e-4,t+u*1.05),g.connect(p),p.connect(f),g.start(t),g.stop(t+u*1.1)}}if(this.mode==="menu"){(e===0||e===6||e===10)&&Math.random()<.7&&this.pluck(t,Ln(ss.CH[n][Math.floor(Math.random()*3)]+12),.06),e===0&&this.sub(t,Ln(l),i*14,.14);return}if(this.mode==="over"){e===0&&this.sub(t,Ln(l),i*15,.16);return}if([1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0][e]){const h=r.createOscillator();h.type="sawtooth";const u=Ln(l+(e===6||e===14?12:0));h.frequency.value=u;const d=r.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(180+o*900,t),d.frequency.exponentialRampToValueAtTime(90,t+i*2),d.Q.value=3;const f=r.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.1+o*.07,t+.008),f.gain.exponentialRampToValueAtTime(1e-4,t+i*2.2),h.connect(d),d.connect(f),f.connect(a),h.start(t),h.stop(t+i*2.4)}if(e===0&&this.sub(t,Ln(l),i*16,.12+o*.06),o>.22&&((e%4===0||o>.62&&(e===10||e===14))&&this.kick(t,.5+o*.25),o>.48&&(e===4||e===12)&&this.snare(t,.22+o*.1),o>.4&&e%2===0&&this.hat(t,e%4===2?.07:.04)),o>.55&&e%2===0){const h=[69,72,76,79,76,72,71,67];this.pluck(t,Ln(h[(e/2+n*2)%h.length]),.035+o*.025,!0)}}sub(t,e,n,i){const r=this.ctx,o=r.createOscillator();o.type="sine",o.frequency.value=e;const a=r.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(i,t+.1),a.gain.linearRampToValueAtTime(1e-4,t+n),o.connect(a),a.connect(this.musicBus),o.start(t),o.stop(t+n+.05)}pluck(t,e,n,i=!1){const r=this.ctx,o=r.createOscillator();o.type=i?"square":"triangle",o.frequency.value=e;const a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=i?1800:3200;const l=r.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+(i?.18:1.4)),o.connect(a),a.connect(l),l.connect(this.musicBus);const c=r.createGain();c.gain.value=.5,l.connect(c),c.connect(this.verbSend),o.start(t),o.stop(t+(i?.22:1.5))}kick(t,e){const n=this.ctx,i=n.createOscillator();i.type="sine",i.frequency.setValueAtTime(130,t),i.frequency.exponentialRampToValueAtTime(40,t+.14);const r=n.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.3),i.connect(r),r.connect(this.musicBus),i.start(t),i.stop(t+.32)}snare(t,e){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noiseBuf;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=.8;const o=n.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.2),i.connect(r),r.connect(o),o.connect(this.musicBus);const a=n.createGain();a.gain.value=.5,o.connect(a),a.connect(this.verbSend),i.start(t,Math.random()),i.stop(t+.22)}hat(t,e){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noiseBuf;const r=n.createBiquadFilter();r.type="highpass",r.frequency.value=7500;const o=n.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.05),i.connect(r),r.connect(o),o.connect(this.musicBus),i.start(t,Math.random()),i.stop(t+.06)}update(t,e){const n=this.ctx;if(!n||n.state!=="running")return;const i=e.position;this.listener.x=i.x,this.listener.y=i.y,this.listener.z=i.z;const r=e.matrixWorld.elements,o=-r[8],a=-r[9],l=-r[10];this.listenerFwd.x=o,this.listenerFwd.y=a,this.listenerFwd.z=l;const c=n.listener;if(c.positionX&&(c.positionX.value=i.x,c.positionY.value=i.y,c.positionZ.value=i.z,c.forwardX.value=o,c.forwardY.value=a,c.forwardZ.value=l,c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.intensity+=(this.targetIntensity-this.intensity)*Math.min(1,t*.6),this.scheduleMusic(),this.deafen>0&&(this.deafen-=t,this.deafen<=0&&this.sfxFilter.frequency.setTargetAtTime(this.paused?900:2e4,n.currentTime,.6)),this.lowHp&&this.mode==="game"&&(this.heartT-=t,this.heartT<=0)){this.heartT=.85;const h=this.out(null,null,2,0);if(h){const u=n.currentTime;this.tone(h,u,.14,"sine",62,38,.55),this.tone(h,u+.2,.12,"sine",56,36,.4)}}this.mode!=="over"&&(this.ambT-=t,this.ambT<=0&&(this.ambT=H(7,18),this.ambientEvent()))}};v(ss,"CH",[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]),v(ss,"ROOT",[33,29,36,31]);let Jl=ss;const Wy=[[-35.5,-19.5,7.5,19.5],[24,26,40,38]],Pu={dusk:1,night:.7,fog:.55};class Xy{constructor(){v(this,"canvas");v(this,"rs");v(this,"input",new I2);v(this,"events",new Vy);v(this,"run",new Hy);v(this,"desktop");v(this,"arena");v(this,"lib");v(this,"player");v(this,"vm");v(this,"fx");v(this,"ballistics");v(this,"enemies");v(this,"weapons");v(this,"hazards");v(this,"pickups");v(this,"waves");v(this,"audio",new Jl);v(this,"mobile",null);v(this,"preview",null);v(this,"quality");v(this,"qualityId","medium");v(this,"state","loading");v(this,"time",0);v(this,"frame",0);v(this,"fps",60);v(this,"frameMs",16);v(this,"summary",null);v(this,"envId","dusk");v(this,"last",0);v(this,"fpsAcc",0);v(this,"fpsN",0);v(this,"dmgFlash",0);v(this,"deadT",0);v(this,"timeScale",1);v(this,"menuT",0);v(this,"menuPos");v(this,"menuLook");v(this,"adaptT",0);v(this,"adaptSlow",0);v(this,"adaptFast",0);v(this,"dynScale",1);v(this,"regenWait",0);v(this,"running",!1);v(this,"wallPush",0);v(this,"lowAmmoWarned",!1);v(this,"hooks",[]);this.canvas=document.getElementById("gl"),this.rs=new Mx(this.canvas)}async init(t){It.load();const e=new URLSearchParams(location.search),n=It.settings.quality,i=e.get("q");this.qualityId=i&&i in Eo?i:n==="auto"?dx(this.rs.gpu):n,this.quality=Eo[this.qualityId],this.rs.applyQuality(this.quality),t(.05,"Texturen werden erzeugt …");const r=await Ox(this.quality.textureSize,this.quality.anisotropy,l=>t(.05+l*.5,"Texturen werden erzeugt …"));this.lib=new Zx(r),this.rs.onEnvChange=(l,c)=>this.lib.setEnvironment(l,c),this.envId=It.profile.loadout.arena in Ds?It.profile.loadout.arena:"dusk",this.rs.applyPreset(Ds[this.envId]),t(.6,"Arena wird gebaut …"),await Lu(),this.arena=new P2(this.lib,this.rs.lights),this.arena.build(),this.rs.scene.add(this.arena.group),this.arena.setVariant(this.envId,this.quality),t(.8,"Waffen und Gegner werden vorbereitet …"),await Lu(),this.player=new k2(this.arena.world),this.vm=new hy(this.lib,this.rs.vmScene,this.rs.vmCamera);const o=It.profile.loadout;this.vm.setLoadout(o.skin,o.gloves,o.sleeves,o.optic),this.fx=new Sy(this.arena.world,this.rs.lights,this.quality),this.fx.indoor=(l,c,h)=>{if(c>12)return!1;for(const u of Wy)if(l>u[0]&&l<u[2]&&h>u[1]&&h<u[3])return!0;return!1},this.fx.setEnvironment(this.rs.preset,this.rs.sunDir),this.rs.scene.add(this.fx.group),this.ballistics=new Ty(this.arena.world,this.arena,this.fx),this.enemies=new ky({world:this.arena.world,nav:this.arena.nav,player:this.player,fx:this.fx,lights:this.rs.lights,lib:this.lib,ballistics:this.ballistics,visibility:Pu[this.envId]},this.quality.enemyShadows),this.rs.scene.add(this.enemies.group),this.enemies.prewarm(),this.weapons=new fy(this.player,this.input,this.vm,this.fx,this.rs.lights,this.ballistics,this.enemies,this.rs.camera),this.weapons.setOptic(o.optic),this.hazards=new Ey(this.arena,this.enemies,this.player,this.fx),this.pickups=new Cy(this.arena.world,this.player,this.rs.lights),this.rs.scene.add(this.pickups.group),this.waves=new Oy(this.enemies,this.arena,this.player),this.waves.setMaxAlive(this.quality.maxEnemies),this.waves.prepare(),this.desktop=new D2(this.input,this.canvas),this.wire();const a=this.arena.info;this.menuPos=new Uo(a.menuPath,!0,"catmullrom",.5),this.menuLook=new Uo(a.menuLook,!0,"catmullrom",.5),window.addEventListener("resize",()=>this.rs.resize()),this.rs.resize(),this.applySettings(),t(1,"Bereit")}wire(){const t=this.player,e=this.weapons,n=this.run,i=this.audio;t.ev.onDamage=(a,l)=>{this.dmgFlash=Math.min(1,this.dmgFlash+.35+a*.02),this.regenWait=6.5,n.taken(a),this.events.emit("damage",{amount:a,angle:l}),i.hurt(a,t.health<30),this.vm.jolt((Math.random()-.5)*.02,-.01,.02)},t.ev.onDeath=()=>{this.onPlayerDeath()},t.ev.onFootstep=(a,l,c)=>{i.footstep(a,l,c)},t.ev.onLand=(a,l)=>{i.land(a,l),a>4&&this.vm.jolt(0,-.02,.01)},t.ev.onJump=()=>i.jump(),t.ev.onHeal=()=>i.heal(),e.onShot=(a,l,c)=>{i.shot(a,l,this.fx.indoor(c.x,c.y,c.z))},e.onDry=()=>i.dryFire(),e.onViewEvent=(a,l)=>i.weaponEvent(a,l),e.onImpact=(a,l,c,h)=>i.impact(a,l,c,h,this.rs.camera.position),e.onHit=a=>{this.events.emit("hit",a),i.hitMarker(a.headshot,a.killed)},e.onKill=a=>{this.onEnemyKilled(a.enemy,a.headshot,a.weapon,a.dist,!1)},e.onSwitch=a=>i.switchWeapon(a);const r=this.enemies;r.onEnemyShoot=(a,l,c)=>i.enemyShot(a.type,l,c,this.rs.camera.position),r.onEnemyReload=a=>i.enemyReload(a.pos,this.rs.camera.position),r.onWhiz=(a,l,c,h)=>i.whiz(l,c,h),r.onSpotted=a=>i.enemySpot(a.type,a.pos,this.rs.camera.position),r.onPlayerShot=(a,l)=>{l&&this.vm.jolt((Math.random()-.5)*.015,.01,.015)},r.onStuck=a=>this.waves.relocate(a),r.onEnemyKilled=(a,l)=>{i.enemyDeath(a.type,a.pos,l,this.rs.camera.position)},this.ballistics.onBarrelHit=(a,l)=>this.hazards.hit(a,l),this.ballistics.onGlassBreak=a=>{i.glass(a.pos.x,a.pos.y,a.pos.z,this.rs.camera.position),this.enemies.noise(a.pos.x,a.pos.y,a.pos.z,28,!1)},this.fx.onExplosion=(a,l,c,h)=>i.explosion(a,l,c,h,this.rs.camera.position),this.fx.debris.onBounce=(a,l,c,h,u)=>{u>1.4&&i.casing(a,l,c,h,this.rs.camera.position)},this.hazards.onKill=a=>this.onEnemyKilled(a,!1,"ar",Math.hypot(a.pos.x-t.pos.x,a.pos.z-t.pos.z),!0),this.pickups.onPickup=a=>{if(a==="health"){if(t.health>=t.maxHealth)return!1;t.heal(35),i.pickup("health")}else{if(!e.addAmmo(.45))return!1;i.pickup("ammo")}return this.events.emit("pickup",a),!0},n.onPoints=(a,l,c)=>this.events.emit("points",{pts:a,label:l,headshot:c}),n.onMulti=(a,l)=>{this.events.emit("multi",{n:a,bonus:l}),i.multiKill(a)},n.onCombo=(a,l)=>this.events.emit("combo",{n:a,mult:l}),n.onChallenge=a=>{this.events.emit("challenge",a),i.challenge()};const o=this.waves;o.onWaveStart=a=>{n.waveStarted(a.wave),this.events.emit("waveStart",a),i.waveStart(a.wave),this.lowAmmoWarned=!1},o.onWaveClear=a=>{const l=n.waveCleared(a);t.heal(30),e.addAmmo(.35),this.events.emit("waveClear",{wave:a,bonus:l}),i.waveClear()},o.onIntermission=(a,l)=>this.events.emit("intermission",{seconds:a,next:l}),this.desktop.onPause=()=>{this.state==="playing"&&this.pause()},this.desktop.onLockChange=a=>{!a&&this.state==="playing"&&!this.input.touchActive&&this.player.alive&&this.pause()}}onEnemyKilled(t,e,n,i,r){this.run.addKill({weapon:n,headshot:e,dist:i,base:ta[t.type].score,barrel:r,type:t.type});const o=Math.random(),l=this.player.health<this.player.maxHealth*.7?.26:.1;o<l?this.pickups.spawn("health",t.pos.x,t.pos.z):o<l+(this.weapons.ammoFraction()<.6?.34:.14)&&this.pickups.spawn("ammo",t.pos.x+.4,t.pos.z)}onPlayerDeath(){this.deadT=0,this.audio.death(),this.player.frozen=!0,this.input.reset()}setPreview(t){this.preview=t,this.vm&&(this.vm.arms.root.visible=t===null,t?this.vm.equip(t):(this.vm.debugPose=null,this.vm.equip(this.weapons.current)))}applySettings(){const t=It.settings;this.rs.setFov(t.fov),this.rs.setScale(t.resolutionScale,this.dynScale),this.audio.setVolumes(t.masterVol,t.sfxVol,t.musicVol)}setQuality(t){this.qualityId=t,this.quality=Eo[t],this.rs.applyQuality(this.quality),this.fx.setQuality(this.quality),this.enemies.setShadows(this.quality.enemyShadows),this.waves.setMaxAlive(this.quality.maxEnemies),this.arena.setVariant(this.envId,this.quality),this.events.emit("quality",t)}setArena(t){this.envId=t;const e=Ds[t];this.rs.applyPreset(e),this.arena.setVariant(t,this.quality),this.fx.setEnvironment(e,this.rs.sunDir),this.enemies.ctx.visibility=Pu[t],It.profile.loadout.arena=t,It.save()}applyLoadout(){const t=It.profile.loadout;this.vm.setLoadout(t.skin,t.gloves,t.sleeves,t.optic),this.weapons.setOptic(t.optic),t.arena!==this.envId&&t.arena in Ds&&this.setArena(t.arena)}adaptive(t){if(this.adaptT+=t,this.adaptT<.5)return;const e=this.frameMs;if(this.adaptT=0,e>21?(this.adaptSlow++,this.adaptFast=0):e<13.5?(this.adaptFast++,this.adaptSlow=0):(this.adaptSlow=Math.max(0,this.adaptSlow-1),this.adaptFast=Math.max(0,this.adaptFast-1)),this.adaptSlow>=3&&this.dynScale>.62)this.dynScale=Math.max(.62,this.dynScale-.08),this.rs.setScale(It.settings.resolutionScale,this.dynScale),this.adaptSlow=0;else if(this.adaptSlow>=6&&It.settings.quality==="auto"){const n=tu.indexOf(this.qualityId);n>0&&(this.dynScale=1,this.setQuality(tu[n-1]),this.rs.setScale(It.settings.resolutionScale,1)),this.adaptSlow=0}else this.adaptFast>=8&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.05),this.rs.setScale(It.settings.resolutionScale,this.dynScale),this.adaptFast=0)}setState(t){this.state=t,this.events.emit("state",t)}start(){if(this.running)return;this.running=!0,this.last=performance.now(),this.toMenu();const t=()=>{const e=performance.now(),n=Math.min(.1,(e-this.last)/1e3);this.last=e,this.frameMs=pe(this.frameMs,n*1e3,3,Math.min(.1,n)),this.update(Math.min(.05,n)),requestAnimationFrame(t)};requestAnimationFrame(t)}toMenu(){this.enemies.clear(),this.pickups.clear(),this.fx.clear(),this.arena.reset(),this.hazards.reset(),this.waves.reset(),this.desktop.setEnabled(!1),this.desktop.unlock(),this.input.reset(),this.timeScale=1,this.player.frozen=!0,this.menuT=Math.random()*40,this.setState("menu"),this.audio.setMode("menu")}startRun(){this.audio.unlock(),this.setPreview(null),this.enemies.clear(),this.pickups.clear(),this.fx.clear(),this.arena.reset(),this.hazards.reset(),this.run.reset(),this.summary=null;const t=this.arena.info.playerSpawn;this.player.spawn(t.x,t.z,t.yaw),this.player.frozen=!1,this.weapons.reset(),this.applyLoadout(),this.input.reset(),this.desktop.setEnabled(!0),this.dmgFlash=0,this.deadT=0,this.timeScale=1,this.regenWait=0,this.wallPush=0,this.lowAmmoWarned=!1,this.rs.postParams.damage=0,this.rs.postParams.lowHp=0,this.waves.start(),this.setState("playing"),this.audio.setMode("game"),this.input.touchActive||this.desktop.lock()}pause(){this.state==="playing"&&(this.input.reset(),this.desktop.unlock(),this.setState("paused"),this.audio.setPaused(!0))}resume(){this.state==="paused"&&(this.setState("playing"),this.audio.setPaused(!1),this.input.touchActive||this.desktop.lock())}update(t){this.frame++,this.fpsAcc+=t,this.fpsN++,this.fpsAcc>.5&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0);const e=this.rs.camera;switch(this.state){case"menu":this.updateMenu(t);break;case"playing":case"over":this.updateSim(t);break}for(const r of this.hooks)r(t);this.state==="playing"&&this.adaptive(t);const i=(this.state==="playing"||this.state==="paused"||this.state==="over")&&!this.weapons.scoped&&this.player.alive||this.state==="menu"&&this.preview!==null;this.rs.postParams.damage=this.dmgFlash,this.rs.postParams.lowHp=this.state==="playing"?zt(1-this.player.health/38,0,1):0,this.rs.render(this.state==="paused"?0:t,this.time,e.position,i),this.audio.update(t,e)}updateMenu(t){this.time+=t,this.menuT+=t*.022;const e=this.menuT%1,n=this.rs.camera;if(this.menuPos.getPointAt(e,n.position),this.menuLook.getPointAt((e+.03)%1,Cs),n.position.y+=Math.sin(this.time*.5)*.04,n.lookAt(Cs),n.fov=It.settings.fov,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.arena.update(t,this.time,n.position),this.fx.update(t,n),this.preview){const i=this.time;this.vm.debugPose={p:[.52,-.1,-1.6],r:[.12,Math.PI*.5+Math.sin(i*.45)*.75,0]},this.vm.update(t,{ads:0,sprint:!1,speed01:0,onGround:!0,crouch:0,swayX:0,swayY:0,wallPush:0,time:i,firing:!1})}}updateSim(t){let e=t;const n=this.player;n.alive||(this.deadT+=t,this.timeScale=pe(this.timeScale,.25,3,t),e=t*this.timeScale,this.deadT>2.4&&this.state==="playing"&&this.finishRun()),this.time+=e;const i=this.rs.camera;n.update(e,this.input),n.applyCamera(i,It.settings.fov),i.updateMatrixWorld(),this.weapons.update(e),this.run.update(e),this.enemies.update(e,this.time),this.hazards.update(e),this.pickups.update(e),this.waves.update(e),this.arena.update(e,this.time,i.position),this.fx.update(e,i),n.alive&&(this.regenWait-=e,this.regenWait<=0&&n.health<n.maxHealth*.6&&(n.health=Math.min(n.maxHealth*.6,n.health+7*e))),this.dmgFlash=Math.max(0,this.dmgFlash-e*1.6),this.updateWallPush(e);const r=this.weapons;this.vm.update(e,{ads:r.adsAmount,sprint:n.sprinting,speed01:n.speed/4.3,onGround:n.onGround,crouch:n.crouch,swayX:n.swayX,swayY:n.swayY,wallPush:this.wallPush,time:this.time,firing:r.vmFiring}),!this.lowAmmoWarned&&r.ammoFraction()<.2&&n.alive&&(this.lowAmmoWarned=!0,this.events.emit("toast",{text:"Munition knapp – Kisten einsammeln",kind:"warn"})),this.audio.setIntensity(this.enemies.aliveCount,n.health/n.maxHealth,this.waves.phase==="intermission"),this.audio.setIndoor(this.fx.indoor(n.pos.x,n.pos.y,n.pos.z)),this.input.clearEdges()}updateWallPush(t){const e=this.rs.camera,n=this.player;Cs.set(0,0,-1).applyQuaternion(e.quaternion);const i=this.arena.world.raycast(e.position.x,e.position.y,e.position.z,Cs.x,Cs.y,Cs.z,.85,ne.MOVE|ne.BULLET,!1),r=i?zt(1-i.t/.85,0,1):0;this.wallPush=pe(this.wallPush,r*(n.alive?1:0),r>this.wallPush?16:9,t)}finishRun(){const t=this.weapons.stats;this.run.wave=Math.max(this.run.wave,this.waves.wave);const e=this.run.finish(t.shots,t.hits,t.damage);this.summary=e,this.desktop.setEnabled(!1),this.desktop.unlock(),this.setState("over"),this.audio.setMode("over"),this.events.emit("gameover",e)}}const Cs=new S;function Lu(){return new Promise(s=>requestAnimationFrame(()=>s()))}class qy{constructor(t){v(this,"game");v(this,"root");v(this,"scope");v(this,"el");v(this,"last",{});v(this,"dmgDirs",[]);v(this,"dmgIdx",0);v(this,"hmT",0);v(this,"toastT",0);v(this,"sw",1);v(this,"pipsKey","");v(this,"hintOwn",!1);this.game=t,this.root=document.getElementById("hud"),this.scope=document.getElementById("scope"),this.build(),this.bind()}build(){this.root.innerHTML=`
      <div class="hud-wave hud-txt"><div class="w">WELLE <b id="h-wave">1</b></div><div class="e" id="h-en"></div><div class="hud-chal" id="h-chal"></div></div>
      <div class="hud-score hud-txt"><div class="s" id="h-score">0</div><div class="c" id="h-combo"></div><div class="cb"><i id="h-cb"></i></div></div>
      <div class="hud-fps hud-txt" id="h-fps"></div>
      <button class="pausebtn" id="h-pause" aria-label="Pause"></button>
      <div class="dmg-vig" id="h-vig"></div>
      <div class="xh" id="h-xh"><i class="u"></i><i class="d"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="hm" id="h-hm"><i></i><i></i><i></i><i></i></div>
      <div class="dmg-ring" id="h-dmg"></div>
      <div class="feed hud-txt" id="h-feed"></div>
      <div class="banner hud-txt" id="h-banner"><div class="a" id="h-ba"></div><div class="b" id="h-bb"></div></div>
      <div class="toast hud-txt" id="h-toast"></div>
      <div class="hint hud-txt" id="h-hint"></div>
      <div class="hud-health hud-txt"><div class="t"><span>GESUNDHEIT</span><b id="h-hp">100</b></div><div class="b"><u id="h-hg" style="width:100%"></u><i id="h-hb" style="width:100%"></i></div></div>
      <div class="hud-ammo hud-txt"><div class="wn" id="h-wn"></div><div class="mag" id="h-mag"></div><div class="pips" id="h-pips"></div><div class="rl" id="h-rl"><i id="h-rlf"></i></div><div class="slots" id="h-slots"></div></div>
      <div class="lock-hint" id="h-lock">KLICKEN, UM FORTZUFAHREN</div>`;const t=e=>this.root.querySelector("#"+e);this.el={wave:t("h-wave"),enemies:t("h-en"),chal:t("h-chal"),score:t("h-score"),combo:t("h-combo"),comboBar:t("h-cb"),fps:t("h-fps"),wname:t("h-wn"),mag:t("h-mag"),pips:t("h-pips"),slots:t("h-slots"),rl:t("h-rl"),rlFill:t("h-rlf"),hpNum:t("h-hp"),hpBar:t("h-hb"),hpGhost:t("h-hg"),xh:t("h-xh"),hm:t("h-hm"),dmg:t("h-dmg"),vig:t("h-vig"),feed:t("h-feed"),banner:t("h-banner"),bannerA:t("h-ba"),bannerB:t("h-bb"),toast:t("h-toast"),hint:t("h-hint"),lock:t("h-lock")};for(let e=0;e<4;e++){const n=document.createElement("i");this.el.dmg.appendChild(n),this.dmgDirs.push({el:n,t:0})}this.el.slots.innerHTML=En.map((e,n)=>`<span data-w="${e}">${n+1}</span>`).join(""),t("h-pause").addEventListener("pointerdown",e=>{e.preventDefault(),e.stopPropagation(),this.game.pause()}),this.el.lock.addEventListener("pointerdown",()=>{this.game.desktop.lock()})}setText(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}bind(){const t=this.game,e=t.events;e.on("state",n=>{this.root.classList.toggle("on",n==="playing"||n==="paused"||n==="over"),this.root.style.visibility=n==="paused"?"hidden":"visible",n==="playing"&&this.reset()}),e.on("hit",n=>{const i=this.el.hm;i.classList.remove("on","head","kill"),i.offsetWidth,i.classList.add("on"),n.headshot&&i.classList.add("head"),n.killed&&i.classList.add("kill"),this.hmT=.25}),e.on("points",n=>{const i=document.createElement("div");i.innerHTML=`${n.label}<b>+${n.pts}</b>`,n.headshot&&i.classList.add("head"),this.pushFeed(i)}),e.on("multi",n=>{const i=["","","DOPPEL-KILL","DREIFACH-KILL","VIERFACH-KILL","MASSAKER","MASSAKER"],r=document.createElement("div");r.className="multi",r.innerHTML=`${i[Math.min(n.n,6)]}<b>+${n.bonus}</b>`,this.pushFeed(r)}),e.on("combo",n=>{this.el.combo.classList.toggle("on",n.n>=2),this.el.combo.textContent=n.n>=2?`KOMBO ×${n.n} · ${n.mult.toFixed(1)}×`:""}),e.on("damage",n=>this.showDamage(n.angle,n.amount)),e.on("waveStart",n=>{this.banner(`WELLE <b>${n.wave}</b>`,`${n.total} GEGNER${n.heavy>0?" · SCHWERE EINHEIT":""}`),this.last.chal=""}),e.on("waveClear",n=>this.banner("WELLE <b>GESICHERT</b>",`BONUS +${n.bonus} · NACHSCHUB ERHALTEN`)),e.on("intermission",n=>{n.next>1&&this.hintText(`Nächste Welle ${n.next} in ${Math.ceil(n.seconds)} s`,n.seconds)}),e.on("challenge",n=>this.toast(`AUFGABE ERFÜLLT: ${n.def.name.toUpperCase()}  +${n.def.xp} XP`,"good")),e.on("toast",n=>this.toast(n.text,n.kind)),e.on("pickup",n=>this.toast(n==="health"?"Sanitätskasten aufgenommen":"Munition aufgenommen","good")),e.on("hit",()=>{It.settings.haptics&&t.input.touchActive&&jh(8)}),e.on("damage",n=>{It.settings.haptics&&t.input.touchActive&&jh(n.amount>12?60:30)}),t.hooks.push(n=>this.update(n))}reset(){this.last={},this.el.feed.innerHTML="",this.pipsKey="",this.el.hint.classList.remove("on")}pushFeed(t){const e=this.el.feed;for(;e.childElementCount>4;)e.firstElementChild?.remove();e.appendChild(t),setTimeout(()=>t.remove(),1750)}banner(t,e){const n=this.el.banner;this.el.bannerA.innerHTML=t,this.el.bannerB.textContent=e,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}toast(t,e="info"){const n=this.el.toast;n.textContent=t,n.className="toast hud-txt "+e,n.offsetWidth,n.classList.add("on"),this.toastT=3.2}hintText(t,e){this.el.hint.textContent=t,this.el.hint.classList.add("on"),window.setTimeout(()=>{this.el.hint.textContent===t&&this.el.hint.classList.remove("on")},Math.max(1500,e*1e3-300))}showDamage(t,e){const n=this.game.player,i=t-Math.atan2(-Math.sin(n.yaw),-Math.cos(n.yaw)),r=this.dmgDirs[this.dmgIdx++%this.dmgDirs.length],o=-i/Nn;r.el.style.transform=`rotate(${o}deg)`,r.el.style.transition="none",r.el.style.opacity=String(zt(.55+e*.03,.55,1)),r.el.offsetWidth,r.el.style.transition="opacity 1.4s ease-out",r.el.style.opacity="0";const a=this.el.vig;a.style.transition="none",a.style.opacity=String(zt(.4+e*.04,.4,1)),a.offsetWidth,a.style.transition="opacity .9s ease-out",a.style.opacity="0"}update(t){const e=this.game;if(e.state!=="playing"&&e.state!=="over")return;const n=e.player,i=e.weapons,r=e.run,o=i.def;this.setText("score",this.el.score,is(r.score)),this.setText("wave",this.el.wave,String(Math.max(1,e.waves.wave)));const a=e.waves.remaining;this.setText("en",this.el.enemies,e.waves.phase==="intermission"?"NACHSCHUB …":`${a} GEGNER ÜBRIG`),this.el.comboBar.style.width=(r.comboTime>0?zt(r.comboTime/4.5,0,1)*100:0)+"%";const l=r.challenges.map(_=>_.progress).join(",");this.last.chal!==l&&(this.last.chal=l,this.el.chal.innerHTML=r.challenges.map(_=>`<div class="${_.done?"done":""}"><span>${_.done?"✔ ":""}${_.def.desc}</span><span class="bar"><i style="width:${_.progress/_.def.target*100}%"></i></span></div>`).join(""));const c=Math.max(0,Math.ceil(n.health));this.setText("hp",this.el.hpNum,String(c));const h=zt(n.health/n.maxHealth,0,1);this.el.hpBar.style.width=h*100+"%",this.el.hpGhost.style.width=h*100+"%",this.el.hpBar.className=h<.3?"low":h<.6?"mid":"",this.setText("wn",this.el.wname,o.name);const u=i.mag,d=i.reserve,f=this.el.mag,m=`${u}<small>/ ${d}</small>`;this.last.mag!==m&&(this.last.mag=m,f.innerHTML=m),f.classList.toggle("low",u<=Math.ceil(o.mag*.25));const x=o.id+":"+u;if(x!==this.pipsKey){this.pipsKey=x;let _="";const w=o.mag;for(let L=0;L<w;L++)_+=`<i class="${L<u?"":"off"}"></i>`;this.el.pips.innerHTML=_}const g=i.isReloading;this.el.rl.classList.toggle("on",g),g&&(this.el.rlFill.style.width=i.reloadProgress*100+"%");const p=this.el.slots.children;for(let _=0;_<p.length;_++)p[_].classList.toggle("on",p[_].dataset.w===o.id);!e.input.touchActive&&n.alive&&u<=Math.ceil(o.mag*.25)&&!g&&d>0&&e.waves.phase==="active"?this.setHint("NACHLADEN [R]"):u===0&&d===0&&n.alive?this.setHint("KEINE MUNITION"):this.hintOwn&&this.clearHint(),It.settings.showFps?(this.el.fps.style.display="block",this.setText("fps",this.el.fps,`${Math.round(e.fps)} FPS · ${e.qualityId.toUpperCase()}`)):this.el.fps.style.display="none";const y=this.el.xh,M=i.adsAmount;y.classList.toggle("scoped",i.def.scope&&M>.5),y.classList.toggle("ads",M>.6&&this.game.weapons.current==="ar"&&It.profile.loadout.optic!=="iron"||M>.6&&i.def.scope),y.classList.toggle("over",i.overEnemy);const b=It.settings.fov*n.fovScale*Nn,T=Math.tan(i.spreadDeg*Nn)/Math.tan(b/2)*(window.innerHeight/2);y.style.setProperty("--g",zt(T,3,160).toFixed(1)+"px"),this.sw=i.scopeAmount,this.scope.style.opacity=String(this.sw),this.hmT>0&&(this.hmT-=t),this.toastT>0&&(this.toastT-=t);const E=e.state==="playing"&&!e.input.touchActive&&!e.input.pointerLocked&&n.alive;this.el.lock.classList.toggle("on",E)}setHint(t){this.hintOwn=!0,this.last.hint!==t&&(this.last.hint=t,this.el.hint.textContent=t),this.el.hint.classList.add("on")}clearHint(){this.hintOwn=!1,this.last.hint="",this.el.hint.classList.remove("on")}setScopeVisible(t){this.scope.style.display=t?"block":"none"}weaponInfo(){return Gi[this.game.weapons.current].name}}const Iu="kestrel.help.v1",In=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);class Yy{constructor(t){v(this,"game");v(this,"root");v(this,"screens",new Map);v(this,"current",null);v(this,"returnTo","main");v(this,"tab","weapons");v(this,"previewWeapon","ar");v(this,"setTab","allgemein");this.game=t,this.root=document.getElementById("screens");for(const e of["main","loadout","stats","settings","controls","pause","over"]){const n=document.createElement("div");n.className="screen",n.dataset.id=e,this.root.appendChild(n),this.screens.set(e,n)}this.root.addEventListener("click",e=>this.onClick(e)),this.root.addEventListener("pointerover",e=>{const n=e.target.closest(".btn,.tab,.item,.wcard");n&&!n.classList.contains("lock")&&t.audio.uiHover()}),window.addEventListener("keydown",e=>this.onKey(e)),t.events.on("state",e=>this.onState(e)),t.events.on("gameover",e=>this.renderOver(e))}show(t){this.current==="loadout"&&t!=="loadout"&&this.game.setPreview(null);for(const[e,n]of this.screens)n.classList.toggle("on",e===t);if(this.current=t,!!t)switch(t){case"main":this.renderMain();break;case"loadout":this.renderLoadout();break;case"stats":this.renderStats();break;case"settings":this.renderSettings();break;case"controls":this.renderControls();break;case"pause":this.renderPause();break}}onState(t){t==="menu"?this.show("main"):t==="playing"?this.show(null):t==="paused"?this.show("pause"):t==="over"&&this.show("over")}onKey(t){if(t.code==="Escape"){if(this.game.state==="playing"){this.game.pause();return}this.current==="pause"?(this.game.audio.uiBack(),this.game.resume()):(this.current==="settings"||this.current==="loadout"||this.current==="stats"||this.current==="controls")&&(this.game.audio.uiBack(),this.show(this.returnTo))}else t.code==="Enter"&&this.current==="main"&&this.start()}start(){const t=this.game;t.audio.unlock(),t.audio.uiConfirm(),(Er||t.input.touchActive)&&(hx(),ux());let e=!1;try{e=localStorage.getItem(Iu)==="1"}catch{}if(!e){this.returnTo="main",this.show("controls");return}t.startRun()}onClick(t){const n=t.target.closest("[data-act]");if(!n||n.classList.contains("lock")||n.hasAttribute("disabled"))return;const i=this.game;i.audio.unlock();const r=n.dataset.act,o=n.dataset.v??"";switch(r!=="toggle"&&r!=="seg"&&i.audio.uiClick(),r){case"start":this.start();break;case"restart":i.startRun();break;case"resume":i.resume();break;case"menu":i.toMenu();break;case"go":this.returnTo=this.current==="pause"?"pause":"main",this.show(o);break;case"back":this.show(this.returnTo);break;case"tab":this.tab=o,this.renderLoadout();break;case"settab":this.setTab=o,this.renderSettings();break;case"weapon":this.previewWeapon=o,this.game.setPreview(this.previewWeapon),this.renderLoadout();break;case"equip":this.equip(n.dataset.kind,o);break;case"helpdone":try{localStorage.setItem(Iu,"1")}catch{}this.returnTo==="main"&&this.game.state==="menu"?i.startRun():this.show(this.returnTo);break;case"toggle":{const a=n.dataset.k;It.settings[a]=!It.settings[a],It.save(),i.applySettings(),n.classList.toggle("on"),i.audio.uiClick();break}case"seg":this.setSeg(n.dataset.k,o);break;case"layout":i.mobile?.startEdit(),this.show(null);break;case"reset":confirm("Fortschritt und Statistik wirklich zurücksetzen?")&&(It.resetProgress(),i.applyLoadout(),this.show("main"));break}}setSeg(t,e){const n=this.game;t==="quality"&&(It.settings.quality=e,It.save(),e!=="auto"&&n.setQuality(e),this.renderSettings())}equip(t,e){const n=It.profile.loadout;t==="skin"?n.skin=e:t==="gloves"?n.gloves=e:t==="sleeves"?n.sleeves=e:t==="optic"?n.optic=e:t==="arena"&&(n.arena=e),It.save(),this.game.applyLoadout(),this.renderLoadout()}rankInfo(){const t=It.profile.xp,e=Wo(t),n=Yl(e),i=Yl(e+1);return{rank:e,title:mu(e),cur:t-n,need:i-n,frac:Math.min(1,(t-n)/Math.max(1,i-n))}}renderMain(){const t=this.rankInfo(),e=It.profile.stats,n=this.screens.get("main");n.className="screen dim on",n.innerHTML=`
      <div class="col">
        <div class="logo"><div class="k">TAKTISCHER ARENA-SHOOTER</div><h1>Operation<span>Kestrel</span></h1><div class="sub">HALTE DIE STELLUNG · WELLE FÜR WELLE</div></div>
        <button class="btn primary" data-act="start">Einsatz starten <small>${e.bestWave>0?"Beste Welle "+e.bestWave:"Enter"}</small></button>
        <button class="btn" data-act="go" data-v="loadout">Ausrüstung</button>
        <button class="btn" data-act="go" data-v="stats">Statistik</button>
        <button class="btn" data-act="go" data-v="settings">Einstellungen</button>
        <button class="btn" data-act="go" data-v="controls">Steuerung</button>
        <div class="rankbar"><div class="t"><span>RANG <b>${t.rank} · ${In(t.title.toUpperCase())}</b></span><span>${t.cur} / ${t.need} XP</span></div><div class="xpbar"><i style="width:${t.frac*100}%"></i></div></div>
      </div>
      <div class="ver">V1.0 · DREI WAFFEN · EINE ARENA · KEIN PAY-TO-WIN</div>`}statRow(t,e,n,i){return`<div class="stat"><span>${t}</span><span class="b"><i style="width:${Math.min(100,e/n*100)}%"></i></span><span>${i}</span></div>`}renderLoadout(){const t=this.game,e=this.screens.get("loadout");e.className="screen dim on",t.setPreview(this.previewWeapon);const n=It.profile.loadout,i=Wo(It.profile.xp),r=It.profile.stats.bestWave,o=Gi[this.previewWeapon],a=o.id==="sg"?o.damage*o.pellets*(60/o.cycleTime/60)*1:o.damage*(o.rpm/60),l=En.map(d=>{const f=Gi[d];return`<div class="wcard ${d===this.previewWeapon?"on":""}" data-act="weapon" data-v="${d}"><div class="n">${In(f.name)}</div><div class="t">${In(f.tagline)}</div></div>`}).join(""),c=(d,f,m)=>f.map(x=>{const g=Kl(x,i,r),p=x.wave?`Welle ${x.wave}`:`Rang ${x.rank}`,y=x.color?`<div class="sw2" style="background:${x.color}${x.accent?`;box-shadow:inset -1.6rem 0 0 ${x.accent}`:""}"></div>`:"";return`<div class="item ${x.id===m?"on":""} ${g?"":"lock"}" ${g?`data-act="equip" data-kind="${d}" data-v="${x.id}"`:""}>${y}<span>${In(x.name)}</span><small>${g?In(x.desc):"Freischaltung: "+p}</small></div>`}).join(""),h=[["weapons","Waffen"],["skins","Waffenlack"],["gloves","Handschuhe & Ärmel"],["optics","Visiere"],["arenas","Einsatzort"]];let u="";this.tab==="weapons"?u=`<h3 class="title" style="font-size:1.5rem">${In(o.name)}</h3><div class="desc">${In(o.desc)}</div>
        ${this.statRow("SCHADEN",o.damage*o.pellets,130,`${Math.round(o.damage)}${o.pellets>1?"×"+o.pellets:""}`)}
        ${this.statRow("FEUERRATE",o.id==="sg"?90:o.rpm,800,`${o.id==="sg"?90:o.rpm}`)}
        ${this.statRow("REICHWEITE",o.range[1],300,`${o.range[1]} m`)}
        ${this.statRow("PRÄZISION",6-o.adsSpread*2,6,o.adsSpread<.1?"SEHR HOCH":o.adsSpread<1?"HOCH":"NIEDRIG")}
        ${this.statRow("RÜCKSTOSS",o.recoilPitch[1],4,o.recoilPitch[1]>2?"STARK":"MITTEL")}
        ${this.statRow("MAGAZIN",o.mag,30,`${o.mag}`)}
        ${this.statRow("KOPFTREFFER",o.headMul,3,`×${o.headMul}`)}
        <div class="desc" style="margin-top:.6rem">≈ ${Math.round(a)} Schaden/s · Reserve ${o.reserve} Schuss</div>`:this.tab==="skins"?u=`<div class="subttl">Waffenlack</div><div class="grid">${c("skin",Go,n.skin)}</div>`:this.tab==="gloves"?u=`<div class="subttl">Handschuhe</div><div class="grid">${c("gloves",Ho,n.gloves)}</div><div class="subttl">Ärmel</div><div class="grid">${c("sleeves",Vo,n.sleeves)}</div>`:this.tab==="optics"?u=`<div class="subttl">Visier für den Karabiner</div><div class="grid">${c("optic",Ec,n.optic)}</div>`:u=`<div class="subttl">Einsatzort / Tageszeit</div><div class="grid">${c("arena",Hd,n.arena)}</div><div class="desc" style="margin-top:.6rem">Nacht und Nebel verkürzen die Sichtweite – für Spieler und Gegner.</div>`,e.innerHTML=`
      <div class="wide">
        <div class="head-row"><h2 class="title">Aus<b>rüstung</b></h2><button class="btn sm" data-act="back">Zurück</button></div>
        <div class="tabs">${h.map(([d,f])=>`<button class="tab ${this.tab===d?"on":""}" data-act="tab" data-v="${d}">${f}</button>`).join("")}</div>
        <div class="loadout">
          <div class="wlist">${l}</div>
          <div class="scroll">${u}</div>
        </div>
      </div>`}renderStats(){const t=this.screens.get("stats");t.className="screen dark on";const e=It.profile.stats,n=this.rankInfo(),i=e.shotsFired>0?Math.round(e.shotsHit/e.shotsFired*100):0,r=Math.round(e.playTime/60),o=(a,l)=>`<div><div class="k">${a}</div><div class="v">${l}</div></div>`;t.innerHTML=`
      <div class="wide">
        <div class="head-row"><h2 class="title">Sta<b>tistik</b></h2><button class="btn sm" data-act="back">Zurück</button></div>
        <div class="scroll">
          <div class="rankbar" style="margin:0 0 1rem"><div class="t"><span>RANG <b>${n.rank} · ${In(n.title.toUpperCase())}</b></span><span>${It.profile.xp} XP gesamt</span></div><div class="xpbar"><i style="width:${n.frac*100}%"></i></div></div>
          <div class="kv">
            ${o("Beste Welle",String(e.bestWave))}${o("Bester Punktestand",is(e.bestScore))}${o("Einsätze",String(e.games))}
            ${o("Abschüsse",is(e.kills))}${o("Kopfschüsse",is(e.headshots))}${o("Trefferquote",i+"<small> %</small>")}
            ${o("Weitester Abschuss",Math.round(e.longestKill)+"<small> m</small>")}${o("Höchste Kombo","×"+e.maxCombo)}${o("Mehrfach-Kills",String(e.multiKills))}
            ${o("Schaden verursacht",is(e.damageDealt))}${o("Spielzeit",r+"<small> min</small>")}${o("Aufgaben erfüllt",String(e.challengesDone))}
            ${o("Karabiner-Kills",String(e.weaponKills.ar??0))}${o("Pumpgun-Kills",String(e.weaponKills.sg??0))}${o("Scharfschützen-Kills",String(e.weaponKills.sr??0))}
          </div>
          <div class="subttl" style="margin-top:1rem">Gegnertypen</div>
          <div class="list">${Object.entries(ta).map(([a,l])=>`<div><b style="color:var(--accent)">${In(l.label)}</b> · ${l.hp} LP · ${l.score} Punkte${a==="heavy"?" · gepanzert, Kopf bleibt verwundbar":a==="tactical"?" · nutzt Deckung & Flanken":" · rückt vor"}</div>`).join("")}</div>
          <div style="margin-top:1.2rem"><button class="btn sm" data-act="reset">Fortschritt zurücksetzen</button></div>
        </div>
      </div>`}renderControls(){const t=this.screens.get("controls");t.className="screen dark on";const e=this.returnTo==="main"&&this.game.state==="menu";t.innerHTML=`
      <div class="wide">
        <div class="head-row"><h2 class="title">Steue<b>rung</b></h2></div>
        <div class="scroll"><div class="two">
          <div class="panel"><div class="subttl" style="margin-top:0">Tastatur & Maus</div><div class="keys">
            <kbd>W A S D</kbd><span>Bewegen</span><kbd>Maus</kbd><span>Umsehen</span><kbd>LMB</kbd><span>Feuern</span><kbd>RMB</kbd><span>Zielen (Visier / Zielfernrohr)</span>
            <kbd>Shift</kbd><span>Sprinten</span><kbd>Strg / C</kbd><span>Ducken</span><kbd>Leertaste</kbd><span>Springen</span><kbd>R</kbd><span>Nachladen</span>
            <kbd>1 2 3 / Rad</kbd><span>Waffe wechseln</span><kbd>Q</kbd><span>Letzte Waffe</span><kbd>Esc / P</kbd><span>Pause</span></div></div>
          <div class="panel"><div class="subttl" style="margin-top:0">Touch</div><div class="keys">
            <kbd>Links</kbd><span>Schwebender Joystick (weit drücken = Sprint)</span><kbd>Rechts</kbd><span>Wischen zum Umsehen</span>
            <kbd>Feuer</kbd><span>Schießen (Zielhilfe aktiv)</span><kbd>Ziel</kbd><span>Zielen</span><kbd>R</kbd><span>Nachladen</span>
            <kbd>▲ ▼</kbd><span>Springen / Ducken</span><kbd>⇄</kbd><span>Waffe wechseln</span><kbd>Layout</kbd><span>Tasten in den Einstellungen verschieben</span></div></div>
        </div>
        <div class="desc" style="margin-top:1rem;max-width:none">Überlebe Welle um Welle. Kopftreffer sind tödlicher. Explosive Fässer reißen Gegner mit. Gegner nutzen Deckung, flankieren und hören Schüsse – bleib in Bewegung. Sammle Munition und Sanitätskästen ein.</div></div>
        <div class="head-row" style="margin-top:.8rem"><span></span>${e?'<button class="btn primary" data-act="helpdone" style="min-width:16rem">Verstanden – los!</button>':'<button class="btn sm" data-act="back">Zurück</button>'}</div>
      </div>`}rangeRow(t,e,n,i,r,o=a=>String(a)){const a=It.settings[e];return`<label>${t}</label><div class="rng"><input type="range" data-k="${e}" min="${n}" max="${i}" step="${r}" value="${a}"><output>${o(a)}</output></div>`}toggleRow(t,e){return`<label>${t}</label><div><button class="sw ${It.settings[e]?"on":""}" data-act="toggle" data-k="${e}" aria-label="${t}"></button></div>`}renderSettings(){const t=this.screens.get("settings");t.className="screen dark on";const e=It.settings,n=a=>Math.round(a*100)+"%",i=["auto","low","medium","high","ultra"],r={auto:"Auto",low:"Niedrig",medium:"Mittel",high:"Hoch",ultra:"Ultra"};let o="";this.setTab==="allgemein"?o=`<div class="set">
        <div class="grp">Grafik</div>
        <label>Qualität</label><div class="seg">${i.map(a=>`<button class="${e.quality===a?"on":""}" data-act="seg" data-k="quality" data-v="${a}">${r[a]}</button>`).join("")}</div>
        ${this.rangeRow("Auflösung","resolutionScale",.5,1,.05,n)}
        ${this.rangeRow("Sichtfeld (FOV)","fov",50,90,1,a=>a+"°")}
        ${this.toggleRow("FPS-Anzeige","showFps")}
        ${this.rangeRow("Kamerawackeln","screenShake",0,1.5,.1,n)}
        <div class="grp">Ton</div>
        ${this.rangeRow("Gesamtlautstärke","masterVol",0,1,.05,n)}
        ${this.rangeRow("Effekte","sfxVol",0,1,.05,n)}
        ${this.rangeRow("Musik","musicVol",0,1,.05,n)}
        <div class="grp">Zielen</div>
        ${this.rangeRow("Maus-Empfindlichkeit","sensMouse",.2,3,.05,a=>a.toFixed(2))}
        ${this.rangeRow("Touch-Empfindlichkeit","sensTouch",.2,3,.05,a=>a.toFixed(2))}
        ${this.rangeRow("Empfindlichkeit beim Zielen","adsSens",.2,1.5,.05,n)}
        ${this.toggleRow("Y-Achse invertieren","invertY")}
        ${this.toggleRow("Zielen per Umschalten (Maus)","adsToggle")}
        ${this.toggleRow("Zielhilfe (Touch)","aimAssist")}
      </div>`:o=`<div class="set">
        <div class="grp">Touch-Steuerung</div>
        ${this.rangeRow("Tastentransparenz","touchOpacity",.2,1,.05,n)}
        ${this.rangeRow("Tastengröße","touchScale",.7,1.5,.05,n)}
        ${this.toggleRow("Automatisch sprinten","autoSprint")}
        ${this.toggleRow("Ducken umschalten","crouchToggle")}
        ${this.toggleRow("Vibration","haptics")}
        <label>Tastenlayout</label><div><button class="btn sm" data-act="layout">Layout bearbeiten</button></div>
      </div>`,t.innerHTML=`
      <div class="wide">
        <div class="head-row"><h2 class="title">Einstel<b>lungen</b></h2><button class="btn sm" data-act="back">Zurück</button></div>
        <div class="tabs"><button class="tab ${this.setTab==="allgemein"?"on":""}" data-act="settab" data-v="allgemein">Allgemein</button><button class="tab ${this.setTab==="touch"?"on":""}" data-act="settab" data-v="touch">Touch</button></div>
        <div class="scroll">${o}</div>
      </div>`,t.querySelectorAll("input[type=range]").forEach(a=>{a.addEventListener("input",()=>{const l=a,c=l.dataset.k,h=parseFloat(l.value);It.settings[c]=h;const u=l.nextElementSibling;u.textContent=c==="fov"?h+"°":c==="sensMouse"||c==="sensTouch"?h.toFixed(2):Math.round(h*100)+"%",It.save(),this.game.applySettings(),(c==="touchOpacity"||c==="touchScale")&&this.game.mobile?.layout()})})}renderPause(){const t=this.screens.get("pause");t.className="screen dark on";const e=this.game;t.innerHTML=`
      <div class="col" style="margin:0 auto;align-items:stretch">
        <h2 class="title" style="text-align:center;font-size:2.4rem">PAU<b>SE</b></h2>
        <div style="text-align:center;color:var(--dim);letter-spacing:.14em;margin-bottom:.6rem">WELLE ${e.waves.wave} · ${is(e.run.score)} PUNKTE</div>
        <button class="btn primary" data-act="resume">Fortsetzen</button>
        <button class="btn" data-act="go" data-v="settings">Einstellungen</button>
        <button class="btn" data-act="go" data-v="controls">Steuerung</button>
        <button class="btn" data-act="restart">Neustart</button>
        <button class="btn" data-act="menu">Hauptmenü</button>
      </div>`}renderOver(t){const e=this.screens.get("over");e.className="screen dark go";const n=Math.round(t.accuracy*100),i=(c,h)=>`<div><div class="k">${c}</div><div class="v">${h}</div></div>`,r=t.rankAfter>t.rankBefore?`<span class="tag g">RANGAUFSTIEG → ${t.rankAfter} · ${In(mu(t.rankAfter).toUpperCase())}</span>`:"",o=(t.newBest?'<span class="tag">NEUER REKORD</span>':"")+(t.newBestWave?'<span class="tag">BESTE WELLE</span>':""),a=t.unlocked.length?`<div class="list" style="margin-top:.5rem"><span class="tag g">FREIGESCHALTET</span> ${t.unlocked.map(c=>In(c.name)).join(" · ")}</div>`:"",l=t.challenges.map(c=>`<div>${c.done?"✔":"○"} ${In(c.def.name)} – ${In(c.def.desc)}${c.done?` <b style="color:var(--good)">+${c.def.xp} XP</b>`:` (${c.progress}/${c.def.target})`}</div>`).join("");e.innerHTML=`
      <h2>EINSATZ BEENDET</h2>
      <div class="big">${is(t.score)}</div>
      <div>${o}${r}</div>
      <div class="kv" style="max-width:56rem;width:100%">
        ${i("Welle",String(t.wave))}${i("Abschüsse",String(t.kills))}${i("Kopfschüsse",String(t.headshots))}${i("Trefferquote",n+"<small> %</small>")}
        ${i("Höchste Kombo","×"+t.maxCombo)}${i("Weitester Schuss",Math.round(t.longestKill)+"<small> m</small>")}${i("Überlebt",Math.floor(t.time/60)+":"+String(Math.floor(t.time%60)).padStart(2,"0"))}${i("Erfahrung","+"+t.xpGained+"<small> XP</small>")}
      </div>
      <div class="list">${l}</div>${a}
      <div class="row" style="margin-top:.8rem"><button class="btn primary" data-act="restart" style="min-width:14rem">Neustart</button><button class="btn" data-act="menu" style="min-width:14rem">Hauptmenü</button></div>`,this.show("over")}}const Du=[{id:"fire",label:"FEUER",icon:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>',d:{x:.9,y:.62,s:1},size:6.6,cls:"fire"},{id:"ads",label:"ZIEL",icon:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.5"/>',d:{x:.79,y:.78,s:1},size:4.8},{id:"jump",label:"SPRUNG",icon:'<path d="M12 19V6M6 11l6-6 6 6"/>',d:{x:.92,y:.87,s:1},size:4.2},{id:"reload",label:"LADEN",icon:'<path d="M5 12a7 7 0 1 1 2.2 5.1"/><path d="M5 18v-5h5"/>',d:{x:.79,y:.48,s:1},size:3.9},{id:"crouch",label:"DUCKEN",icon:'<path d="M12 5v14M6 13l6 6 6-6"/>',d:{x:.69,y:.9,s:1},size:3.8},{id:"switch",label:"WAFFE",icon:'<path d="M4 9h14l-3-3M20 15H6l3 3"/>',d:{x:.69,y:.66,s:1},size:3.8},{id:"sprint",label:"SPRINT",icon:'<path d="M13 4 6 14h5l-1 6 7-10h-5z"/>',d:{x:.3,y:.84,s:1},size:3.6},{id:"fire2",label:"FEUER",icon:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>',d:{x:.34,y:.62,s:1},size:4.6,cls:"fire"}];function yo(s,t){try{s.setPointerCapture(t)}catch{}}class Ky{constructor(t){v(this,"game");v(this,"root");v(this,"zoneL");v(this,"zoneR");v(this,"joy");v(this,"knob");v(this,"btns",new Map);v(this,"joyId",-1);v(this,"lookId",-1);v(this,"joyOx",0);v(this,"joyOy",0);v(this,"lookX",0);v(this,"lookY",0);v(this,"joyR",56);v(this,"editing",!1);v(this,"sel",null);v(this,"editBar",null);v(this,"dragId",-1);v(this,"dragBtn",null);v(this,"enabledState",!1);v(this,"onEditDone",null);this.game=t,this.root=document.getElementById("touch"),this.root.innerHTML='<div class="tz l"></div><div class="tz r"></div><div class="joy idle"><i></i></div>',this.zoneL=this.root.querySelector(".tz.l"),this.zoneR=this.root.querySelector(".tz.r"),this.joy=this.root.querySelector(".joy"),this.knob=this.joy.firstElementChild;for(const e of Du)this.makeButton(e);this.bindZones(),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"?this.setTouchMode(!0):e.pointerType==="mouse"&&!Er&&this.setTouchMode(!1)},{capture:!0,passive:!0}),Er&&this.setTouchMode(!0),t.events.on("state",e=>{this.enable(e==="playing")}),window.addEventListener("resize",()=>this.layout()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.layout(),200)),document.addEventListener("contextmenu",e=>{t.input.touchActive&&e.preventDefault()}),this.layout()}setTouchMode(t){this.game.input.touchActive=t,document.body.classList.toggle("touch",t),t&&this.layout()}enable(t){this.enabledState=t,this.root.classList.toggle("on",t||this.editing),t||this.releaseAll()}releaseAll(){const t=this.game.input;this.joyId=-1,this.lookId=-1,t.moveX=t.moveY=0,t.fire=!1,t.sprintHeld=!1,t.crouchHeld=!1,this.joy.classList.remove("on"),this.joy.classList.add("idle");for(const e of this.btns.values())e.pid=-1,e.el.classList.remove("down")}makeButton(t){const e=document.createElement("div");e.className="tbtn "+(t.cls??""),e.innerHTML=`<svg viewBox="0 0 24 24">${t.icon}</svg><span class="sub">${t.label}</span>`,this.root.appendChild(e);const n={def:t,el:e,pid:-1};this.btns.set(t.id,n),e.addEventListener("pointerdown",i=>this.btnDown(i,n)),e.addEventListener("pointerup",i=>this.btnUp(i,n)),e.addEventListener("pointercancel",i=>this.btnUp(i,n)),e.addEventListener("pointermove",i=>this.btnMove(i,n)),e.addEventListener("contextmenu",i=>i.preventDefault())}lay(t){const e=Du.find(n=>n.id===t);return It.settings.touchLayout[t]??e.d}layout(){const t=It.settings;this.root.style.opacity=String(t.touchOpacity);for(const[e,n]of this.btns){const i=this.lay(e),r=n.def.size*i.s*t.touchScale;n.el.style.left=i.x*100+"%",n.el.style.top=i.y*100+"%",n.el.style.width=n.el.style.height=r+"rem";const o=(e!=="sprint"||!t.autoSprint)&&(e!=="fire2"||t.leftFire);n.el.style.display=o||this.editing?"flex":"none"}this.joyR=Math.max(44,parseFloat(getComputedStyle(document.documentElement).fontSize)*4.1)}bindZones(){const t=this.game.input,e=this.zoneL,n=this.zoneR;e.addEventListener("pointerdown",o=>{this.editing||this.joyId>=0||(o.preventDefault(),yo(e,o.pointerId),this.joyId=o.pointerId,this.joyOx=o.clientX,this.joyOy=o.clientY,this.joy.style.left=o.clientX+"px",this.joy.style.top=o.clientY+"px",this.joy.classList.add("on"),this.joy.classList.remove("idle"),this.knob.style.transform="translate(0,0)")}),e.addEventListener("pointermove",o=>{if(o.pointerId!==this.joyId)return;o.preventDefault();let a=o.clientX-this.joyOx,l=o.clientY-this.joyOy;const c=Math.hypot(a,l),h=this.joyR;if(c>h*1.25){const p=(c-h*1.25)/c;this.joyOx+=a*p,this.joyOy+=l*p,this.joy.style.left=this.joyOx+"px",this.joy.style.top=this.joyOy+"px",a=o.clientX-this.joyOx,l=o.clientY-this.joyOy}const u=Math.min(Math.hypot(a,l),h*1.25)||1,d=a/(Math.hypot(a,l)||1),f=l/(Math.hypot(a,l)||1),m=zt(u/h,0,1),x=.12,g=m<x?0:(m-x)/(1-x);t.moveX=d*g,t.moveY=-f*g,this.knob.style.transform=`translate(${d*Math.min(u,h)}px, ${f*Math.min(u,h)}px)`});const i=o=>{o.pointerId===this.joyId&&(this.joyId=-1,t.moveX=0,t.moveY=0,this.joy.classList.remove("on"),this.joy.classList.add("idle"))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),n.addEventListener("pointerdown",o=>{this.editing||this.lookId>=0||(o.preventDefault(),yo(n,o.pointerId),this.lookId=o.pointerId,this.lookX=o.clientX,this.lookY=o.clientY)}),n.addEventListener("pointermove",o=>{if(o.pointerId!==this.lookId)return;o.preventDefault();const a=o.getCoalescedEvents?o.getCoalescedEvents():[o];for(const l of a.length?a:[o])t.lookX+=l.clientX-this.lookX,t.lookY+=l.clientY-this.lookY,this.lookX=l.clientX,this.lookY=l.clientY});const r=o=>{o.pointerId===this.lookId&&(this.lookId=-1)};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}btnDown(t,e){t.preventDefault(),t.stopPropagation();const n=e.def.id,i=this.game.input;if(this.editing){this.dragId=t.pointerId,this.dragBtn=n,this.sel=n,yo(e.el,t.pointerId);for(const r of this.btns.values())r.el.classList.toggle("sel",r===e);return}switch(yo(e.el,t.pointerId),e.pid=t.pointerId,e.el.classList.add("down"),n){case"fire":case"fire2":i.fire=!0;break;case"ads":i.ads=!i.ads,e.el.classList.toggle("down",i.ads);break;case"reload":i.press("reload");break;case"jump":i.press("jump");break;case"crouch":It.settings.crouchToggle?i.press("crouchToggle"):i.crouchHeld=!0;break;case"switch":i.switchDir=1;break;case"sprint":i.sprintHeld=!0;break}}btnUp(t,e){const n=this.game.input;if(this.editing){t.pointerId===this.dragId&&(this.dragId=-1,this.dragBtn=null,It.save());return}if(t.pointerId===e.pid)switch(e.pid=-1,e.def.id!=="ads"&&e.el.classList.remove("down"),e.def.id){case"fire":case"fire2":n.fire=!1;break;case"crouch":It.settings.crouchToggle||(n.crouchHeld=!1);break;case"sprint":n.sprintHeld=!1;break}}btnMove(t,e){if(!this.editing||t.pointerId!==this.dragId||this.dragBtn!==e.def.id)return;const n={...this.lay(e.def.id)};n.x=zt(t.clientX/window.innerWidth,.04,.96),n.y=zt(t.clientY/window.innerHeight,.06,.94),It.settings.touchLayout[e.def.id]=n,this.layout()}syncAds(t){this.btns.get("ads")?.el.classList.toggle("down",t)}startEdit(){this.editing=!0,this.sel=null,this.root.classList.add("on"),document.body.classList.add("touch"),this.game.input.touchActive=!0;for(const e of this.btns.values())e.el.classList.add("editing");this.layout();const t=document.createElement("div");t.className="edit-bar",t.innerHTML='<button class="btn sm" data-e="minus">Kleiner</button><button class="btn sm" data-e="plus">Größer</button><button class="btn sm" data-e="reset">Zurücksetzen</button><button class="btn sm primary" data-e="done">Fertig</button>',t.addEventListener("pointerdown",e=>e.stopPropagation()),t.addEventListener("click",e=>{const n=e.target.closest("[data-e]");if(!n)return;const i=n.dataset.e;if(i==="done")this.stopEdit();else if(i==="reset")It.settings.touchLayout={},It.save(),this.layout();else if((i==="plus"||i==="minus")&&this.sel){const r={...this.lay(this.sel)};r.s=zt(r.s*(i==="plus"?1.1:.9),.6,1.8),It.settings.touchLayout[this.sel]=r,It.save(),this.layout()}}),this.root.appendChild(t),this.editBar=t}stopEdit(){this.editing=!1,this.editBar?.remove(),this.editBar=null;for(const t of this.btns.values())t.el.classList.remove("editing","sel");this.layout(),this.root.classList.toggle("on",this.enabledState),It.saveNow(),this.onEditDone?.()}}function $y(s){const t=new qy(s),e=new Yy(s);return s.mobile=new Ky(s),s.mobile.onEditDone=()=>e.show("settings"),{hud:t,screens:e}}function Xd(s){console.error(s);const t=document.getElementById("fatal"),e=s instanceof Error?s.message:String(s);t&&(t.style.display="flex",t.innerHTML=`<div style="font-size:1.6rem;letter-spacing:.2em">FEHLER BEIM STARTEN</div><div style="max-width:40rem;opacity:.8">${e.replace(/[<>&]/g,"")}</div><div style="opacity:.6">Dein Browser benötigt WebGL 2. Bitte aktualisiere ihn oder versuche einen anderen.</div>`)}async function Zy(){const s=document.getElementById("ld-fill"),t=document.getElementById("ld-text"),e=new Xy;location.search.includes("debug")&&(window.__game=e);const n=()=>e.audio.unlock();for(const r of["pointerdown","touchend","keydown","click"])window.addEventListener(r,n,{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&e.pause()}),await e.init((r,o)=>{s&&(s.style.width=Math.round(r*100)+"%"),t&&(t.textContent=o)}),$y(e),e.start();const i=document.getElementById("loading");i&&(i.style.transition="opacity .5s",i.style.opacity="0",setTimeout(()=>i.remove(),520)),new URLSearchParams(location.search).has("autostart")&&e.startRun()}Zy().catch(Xd);window.addEventListener("error",s=>{document.getElementById("loading")&&Xd(s.error??s.message)});
