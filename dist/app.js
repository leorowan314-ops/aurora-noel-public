(()=>{var _e={camera:{fov:42,near:.1,far:120,position:[0,2.15,10.6],target:[0,1.95,0]},tree:{height:4.7,radius:2.05,particles:92e3,garland:7e3,ornaments:240,starY:4.98},galaxy:{radius:7,centerY:1.95},photos:{featuredCount:8},greeting:{text:"圣诞快乐！",sub:"一片会回应你手势的极光星夜"},storageKey:"aurora-noel-public-settings-v1",hand:{wasmBase:"assets/mediapipe/wasm",model:"assets/mediapipe/hand_landmarker.task"}},Cn=[{id:0,name:"极光",aurora:["#39f6e0","#2a5cff"],hint:"青蓝极光 · 雪夜森林"},{id:1,name:"雪夜",aurora:["#9b7bff","#ff5fa2"],hint:"紫粉极光 · 安静落雪"},{id:2,name:"暖星",aurora:["#ffd98a","#ff9d5c"],hint:"金色星屑 · 壁炉微光"}];var fg=0,Cf=1,pg=2;var vl=1,mg=2,Ha=3,ar=0,Ci=1,xn=2,As=0,or=1,di=2,Pf=3,If=4,gg=5;var Fr=100,_g=101,vg=102,xg=103,yg=104,Sg=200,Mg=201,bg=202,Eg=203,Lf=204,Df=205,wg=206,Tg=207,Ag=208,Rg=209,Cg=210,Pg=211,Ig=212,Lg=213,Dg=214,Yc=0,Kc=1,Zc=2,wa=3,jc=4,Jc=5,Qc=6,th=7,Rh=0,Ng=1,Fg=2,Qn=0,xl=1,yl=2,Sl=3,Ur=4,Ml=5,bl=6,El=7;var Nf=300,Or=301,Va=302,Ch=303,Ph=304,Ta=1e3,qn=1001,eh=1002,Mi=1003,Ug=1004;var wl=1005;var Ti=1006,Ih=1007;var Un=1008;var Ki=1009,Ff=1010,Uf=1011,Wa=1012,Lh=1013,On=1014,yn=1015,Pi=1016,Dh=1017,Nh=1018,Br=1020,Of=35902,Bf=35899,kf=1021,zf=1022,Bn=1023,bs=1026,Rs=1027,Fh=1028,Uh=1029,lr=1030,Oh=1031;var Bh=1033,Tl=33776,Al=33777,Rl=33778,Cl=33779,kh=35840,zh=35841,Gh=35842,Hh=35843,Vh=36196,Wh=37492,Xh=37496,qh=37488,$h=37489,Pl=37490,Yh=37491,Kh=37808,Zh=37809,jh=37810,Jh=37811,Qh=37812,tu=37813,eu=37814,iu=37815,nu=37816,su=37817,ru=37818,au=37819,ou=37820,lu=37821,cu=36492,hu=36494,uu=36495,du=36283,fu=36284,Il=36285,pu=36286;var Go=2300,ih=2301,qc=2302,mf=2303,gf=2400,_f=2401,vf=2402;var Og=3200;var Ll=0,Bg=1,Cs="",Ye="srgb",Ho="srgb-linear",Vo="linear",Ee="srgb";var $c=7680;var kg=519,zg=512,Gg=513,Hg=514,Gf=515,Vg=516,Wg=517,Hf=518,Vf=519,Wf=35044;var Xf="300 es",_n=2e3,Aa=2001;function $y(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xg(){let i=Wo("canvas");return i.style.display="block",i}var R0={},Ra=null;function Xo(...i){let t="THREE."+i.shift();Ra?Ra("log",t,...i):console.log(t,...i)}function qg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=qg(i);let t="THREE."+i.shift();if(Ra)Ra("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=qg(i);let t="THREE."+i.shift();if(Ra)Ra("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pr(...i){let t=i.join(" ");t in R0||(R0[t]=!0,Yt(...i))}function $g(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yg={[Yc]:Yc,[Zc]:Qc,[jc]:jc,[wa]:Jc,[Kc]:Kc,[Qc]:Zc,[th]:th,[Jc]:wa},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],C0=1234567,Oo=Math.PI/180,Ca=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fi[i&255]+Fi[i>>8&255]+Fi[i>>16&255]+Fi[i>>24&255]+"-"+Fi[t&255]+Fi[t>>8&255]+"-"+Fi[t>>16&15|64]+Fi[t>>24&255]+"-"+Fi[e&63|128]+Fi[e>>8&255]+"-"+Fi[e>>16&255]+Fi[e>>24&255]+Fi[n&255]+Fi[n>>8&255]+Fi[n>>16&255]+Fi[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function qf(i,t){return(i%t+t)%t}function Ky(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zy(i,t,e){return i!==t?(e-i)/(t-i):0}function Bo(i,t,e){return(1-e)*i+e*t}function jy(i,t,e,n){return Bo(i,t,1-Math.exp(-e*n))}function Jy(i,t=1){return t-Math.abs(qf(i,t*2)-t)}function Qy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function t2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function e2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function i2(i,t){return i+Math.random()*(t-i)}function n2(i){return i*(.5-Math.random())}function s2(i){i!==void 0&&(C0=i);let t=C0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r2(i){return i*Oo}function a2(i){return i*Ca}function o2(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function l2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function c2(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yf(i,t){if(t.constructor===Float32Array)return i;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kf(i,t){if(t.constructor===Float32Array)return i;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dl={DEG2RAD:Oo,RAD2DEG:Ca,generateUUID:Ps,clamp:le,euclideanModulo:qf,mapLinear:Ky,inverseLerp:Zy,lerp:Bo,damp:jy,pingpong:Jy,smoothstep:Qy,smootherstep:t2,randInt:e2,randFloat:i2,randFloatSpread:n2,seededRandom:s2,degToRad:r2,radToDeg:a2,isPowerOfTwo:o2,ceilPowerOfTwo:l2,floorPowerOfTwo:$f,setQuaternionFromProperEuler:c2,normalize:Kf,denormalize:Yf},ep=class ep{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ep.prototype.isVector2=!0;var it=ep,Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);g=Math.sin(g*b)/E,o=Math.sin(o*b)/E,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ip=class ip{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(P0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(P0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wd.copy(this).projectOnVector(t),this.sub(Wd)}reflect(t){return this.sub(Wd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ip.prototype.isVector3=!0;var L=ip,Wd=new L,P0=new Yn,np=class np{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],b=s[1],E=s[4],y=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*v+o*b+l*T,r[3]=a*m+o*E+l*w,r[6]=a*g+o*y+l*_,r[1]=c*v+h*b+f*T,r[4]=c*m+h*E+f*w,r[7]=c*g+h*y+f*_,r[2]=u*v+d*b+p*T,r[5]=u*m+d*E+p*w,r[8]=u*g+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xd.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xd.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};np.prototype.isMatrix3=!0;var Qt=np,Xd=new Qt,I0=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h2(){let i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Ea(s.r),s.g=Ea(s.g),s.b=Ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:I0,fromXYZ:L0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:I0,fromXYZ:L0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ue=h2();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var aa,nh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{aa===void 0&&(aa=Wo("canvas")),aa.width=t.width,aa.height=t.height;let s=aa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=aa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u2=0,Pa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qd(s[a].image)):r.push(qd(s[a]))}else r=qd(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var d2=0,$d=new L,Ai=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Ti,a=Un,o=Bn,l=Ki,c=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=Ps(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ta:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case eh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ta:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case eh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Nf;Ai.DEFAULT_ANISOTROPY=1;var sp=class sp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(d+1)/2,T=(g+1)/2,w=(h+u)/4,_=(f+v)/4,M=(p+m)/4;return E>y&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sp.prototype.isVector4=!0;var We=sp,sh=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends sh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends Ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rh=class extends Ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ah=class Ah{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ah().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/oa.setFromMatrixColumn(t,0).length(),r=1/oa.setFromMatrixColumn(t,1).length(),a=1/oa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f2,t,p2)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Ys.crossVectors(n,nn),Ys.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Ys.crossVectors(n,nn)),Ys.normalize(),vc.crossVectors(nn,Ys),s[0]=Ys.x,s[4]=vc.x,s[8]=nn.x,s[1]=Ys.y,s[5]=vc.y,s[9]=nn.y,s[2]=Ys.z,s[6]=vc.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],b=n[3],E=n[7],y=n[11],T=n[15],w=s[0],_=s[4],M=s[8],F=s[12],R=s[1],I=s[5],U=s[9],H=s[13],C=s[2],z=s[6],X=s[10],G=s[14],tt=s[3],V=s[7],j=s[11],et=s[15];return r[0]=a*w+o*R+l*C+c*tt,r[4]=a*_+o*I+l*z+c*V,r[8]=a*M+o*U+l*X+c*j,r[12]=a*F+o*H+l*G+c*et,r[1]=h*w+f*R+u*C+d*tt,r[5]=h*_+f*I+u*z+d*V,r[9]=h*M+f*U+u*X+d*j,r[13]=h*F+f*H+u*G+d*et,r[2]=p*w+v*R+m*C+g*tt,r[6]=p*_+v*I+m*z+g*V,r[10]=p*M+v*U+m*X+g*j,r[14]=p*F+v*H+m*G+g*et,r[3]=b*w+E*R+y*C+T*tt,r[7]=b*_+E*I+y*z+T*V,r[11]=b*M+E*U+y*X+T*j,r[15]=b*F+E*H+y*G+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],b=l*d-c*u,E=o*d-c*f,y=o*u-l*f,T=a*d-c*h,w=a*u-l*h,_=a*f-o*h;return e*(v*b-m*E+g*y)-n*(p*b-m*T+g*w)+s*(p*E-v*T+g*_)-r*(p*y-v*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],b=e*o-n*a,E=e*l-s*a,y=e*c-r*a,T=n*l-s*o,w=n*c-r*o,_=s*c-r*l,M=h*v-f*p,F=h*m-u*p,R=h*g-d*p,I=f*m-u*v,U=f*g-d*v,H=u*g-d*m,C=b*H-E*U+y*I+T*R-w*F+_*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*H-l*U+c*I)*z,t[1]=(s*U-n*H-r*I)*z,t[2]=(v*_-m*w+g*T)*z,t[3]=(u*w-f*_-d*T)*z,t[4]=(l*R-a*H-c*F)*z,t[5]=(e*H-s*R+r*F)*z,t[6]=(m*y-p*_-g*E)*z,t[7]=(h*_-u*y+d*E)*z,t[8]=(a*U-o*R+c*M)*z,t[9]=(n*R-e*U-r*M)*z,t[10]=(p*w-v*y+g*b)*z,t[11]=(f*y-h*w-d*b)*z,t[12]=(o*F-a*I-l*M)*z,t[13]=(e*I-n*F+s*M)*z,t[14]=(v*E-p*T-m*b)*z,t[15]=(h*T-f*E+u*b)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,b=l*c,E=l*h,y=l*f,T=n.x,w=n.y,_=n.z;return s[0]=(1-(v+g))*T,s[1]=(d+y)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+g))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(p+E)*_,s[9]=(m-b)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),l=oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,f=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_n,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===_n)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Aa)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===_n)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Aa)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ah.prototype.isMatrix4=!0;var Ce=Ah,oa=new L,Pn=new Ce,f2=new L(0,0,0),p2=new L(1,1,1),Ys=new L,vc=new L,nn=new L,D0=new Ce,N0=new Yn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return D0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(D0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return N0.setFromEuler(this),this.setFromQuaternion(N0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m2=0,F0=new L,la=new Yn,gs=new Ce,xc=new L,Ao=new L,g2=new L,_2=new Yn,U0=new L(1,0,0),O0=new L(0,1,0),B0=new L(0,0,1),k0={type:"added"},v2={type:"removed"},ca={type:"childadded",child:null},Yd={type:"childremoved",child:null},ui=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Kn,n=new Yn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Qt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.multiply(la),this}rotateOnWorldAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.premultiply(la),this}rotateX(t){return this.rotateOnAxis(U0,t)}rotateY(t){return this.rotateOnAxis(O0,t)}rotateZ(t){return this.rotateOnAxis(B0,t)}translateOnAxis(t,e){return F0.copy(t).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(U0,t)}translateY(t){return this.translateOnAxis(O0,t)}translateZ(t){return this.translateOnAxis(B0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xc.copy(t):xc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Ao,xc,this.up):gs.lookAt(xc,Ao,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(gs),this.quaternion.premultiply(la.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(k0),ca.child=t,this.dispatchEvent(ca),ca.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v2),Yd.child=t,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(k0),ca.child=t,this.dispatchEvent(ca),ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,g2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,_2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ui.DEFAULT_UP=new L(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},x2={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},yc={h:0,s:0,l:0};function Kd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=qf(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kd(a,r,t+1/3),this.g=Kd(a,r,t),this.b=Kd(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Kg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ue.workingToColorSpace(Ui.copy(this),t),Math.round(le(Ui.r*255,0,255))*65536+Math.round(le(Ui.g*255,0,255))*256+Math.round(le(Ui.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ui.copy(this),e);let n=Ui.r,s=Ui.g,r=Ui.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ui.copy(this),e),t.r=Ui.r,t.g=Ui.g,t.b=Ui.b,t}getStyle(t=Ye){ue.workingToColorSpace(Ui.copy(this),t);let e=Ui.r,n=Ui.g,s=Ui.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ks),this.setHSL(Ks.h+t,Ks.s+e,Ks.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ks),t.getHSL(yc);let n=Bo(Ks.h,yc.h,e),s=Bo(Ks.s,yc.s,e),r=Bo(Ks.l,yc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ui=new Ft;Ft.NAMES=Kg;var Es=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new L,_s=new L,Zd=new L,vs=new L,ha=new L,ua=new L,z0=new L,jd=new L,Jd=new L,Qd=new L,tf=new We,ef=new We,nf=new We,Ss=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),_s.subVectors(n,e),Zd.subVectors(t,e);let a=In.dot(In),o=In.dot(_s),l=In.dot(Zd),c=_s.dot(_s),h=_s.dot(Zd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(a,vs.y),l.addScaledVector(o,vs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tf.setScalar(0),ef.setScalar(0),nf.setScalar(0),tf.fromBufferAttribute(t,e),ef.fromBufferAttribute(t,n),nf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tf,r.x),a.addScaledVector(ef,r.y),a.addScaledVector(nf,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),_s.subVectors(t,e),In.cross(_s).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),In.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ha.subVectors(s,n),ua.subVectors(r,n),jd.subVectors(t,n);let l=ha.dot(jd),c=ua.dot(jd);if(l<=0&&c<=0)return e.copy(n);Jd.subVectors(t,s);let h=ha.dot(Jd),f=ua.dot(Jd);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ha,a);Qd.subVectors(t,r);let d=ha.dot(Qd),p=ua.dot(Qd);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ua,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return z0.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(z0,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(ha,a).addScaledVector(ua,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Mc.subVectors(this.max,Ro),da.subVectors(t.a,Ro),fa.subVectors(t.b,Ro),pa.subVectors(t.c,Ro),Zs.subVectors(fa,da),js.subVectors(pa,fa),wr.subVectors(da,pa);let e=[0,-Zs.z,Zs.y,0,-js.z,js.y,0,-wr.z,wr.y,Zs.z,0,-Zs.x,js.z,0,-js.x,wr.z,0,-wr.x,-Zs.y,Zs.x,0,-js.y,js.x,0,-wr.y,wr.x,0];return!sf(e,da,fa,pa,Mc)||(e=[1,0,0,0,1,0,0,0,1],!sf(e,da,fa,pa,Mc))?!1:(bc.crossVectors(Zs,js),e=[bc.x,bc.y,bc.z],sf(e,da,fa,pa,Mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,Sc=new Zn,da=new L,fa=new L,pa=new L,Zs=new L,js=new L,wr=new L,Ro=new L,Mc=new L,bc=new L,Tr=new L;function sf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Tr.fromArray(i,r);let o=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),l=t.dot(Tr),c=e.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ai=new L,Ec=new it,y2=0,we=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ec.fromBufferAttribute(this,e),Ec.applyMatrix3(t),this.setXY(e,Ec.x,Ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix3(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.array)}};var $o=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},S2=new Zn,Co=new L,rf=new L,vn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(rf)),this.expandByPoint(Co.copy(t.center).sub(rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},M2=0,gn=new Ce,af=new ui,ma=new L,sn=new Zn,Po=new Zn,Si=new L,ti=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($y(t)?Yo:$o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return af.lookAt(t),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Si.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Si),Si.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Si)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Po.setFromBufferAttribute(o),this.morphTargetsRelative?(Si.addVectors(sn.min,Po.min),sn.expandByPoint(Si),Si.addVectors(sn.max,Po.max),sn.expandByPoint(Si)):(sn.expandByPoint(Po.min),sn.expandByPoint(Po.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(t,c),Si.add(ma)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new L,l[F]=new L;let h=new L,f=new L,u=new L,d=new it,p=new it,v=new it,m=new L,g=new L;function b(F,R,I){c[F]=c[R]=c[I]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(U),o[F].add(m),o[R].add(m),o[I].add(m),l[F].add(g),l[R].add(g),l[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,R=E.length;F<R;++F){let I=E[F],U=I.start,H=I.count;for(let C=U,z=U+H;C<z;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new L,T=new L,w=new L,_=new L;function M(F){w.fromBufferAttribute(s,F),_.copy(w);let R=o[F];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(_,R);let U=T.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,U)}for(let F=0,R=n.count;F<R;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new we(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=G0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=G0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function G0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gi=new L,Ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?mu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gi.fromBufferAttribute(this,e),Gi.applyMatrix4(t),this.setXYZ(e,Gi.x,Gi.y,Gi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gi.fromBufferAttribute(this,e),Gi.applyNormalMatrix(t),this.setXYZ(e,Gi.x,Gi.y,Gi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gi.fromBufferAttribute(this,e),Gi.transformDirection(t),this.setXYZ(e,Gi.x,Gi.y,Gi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.data.array)}},of=new L,b2=new L,E2=new Qt,Dn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=of.subVectors(n,e).cross(b2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(of),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E2.getNormalMatrix(t),s=this.coplanarPoint(of).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},w2=0,Nn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=or,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lf,this.blendDst=Df,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$c,this.stencilZFail=$c,this.stencilZPass=$c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jn=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ga,Io=new L,_a=new L,va=new L,xa=new it,Lo=new it,Zg=new Ce,wc=new L,Do=new L,Tc=new L,H0=new it,lf=new it,V0=new it,ws=class extends ui{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",ga===void 0){ga=new ti;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ah(e,5);ga.setIndex([0,1,2,0,2,3]),ga.setAttribute("position",new Ko(n,3,0,!1)),ga.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=ga,this.material=t,this.center=new it(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_a.setFromMatrixScale(this.matrixWorld),Zg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),va.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_a.multiplyScalar(-va.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ac(wc.set(-.5,-.5,0),va,a,_a,s,r),Ac(Do.set(.5,-.5,0),va,a,_a,s,r),Ac(Tc.set(.5,.5,0),va,a,_a,s,r),H0.set(0,0),lf.set(1,0),V0.set(1,1);let o=t.ray.intersectTriangle(wc,Do,Tc,!1,Io);if(o===null&&(Ac(Do.set(-.5,.5,0),va,a,_a,s,r),lf.set(0,1),o=t.ray.intersectTriangle(wc,Tc,Do,!1,Io),o===null))return;let l=t.ray.origin.distanceTo(Io);l<t.near||l>t.far||e.push({distance:l,point:Io.clone(),uv:Ss.getInterpolation(Io,wc,Do,Tc,H0,lf,V0,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ac(i,t,e,n,s,r){xa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lo.x=r*xa.x-s*xa.y,Lo.y=s*xa.x+r*xa.y):Lo.copy(xa),i.copy(t),i.x+=Lo.x,i.y+=Lo.y,i.applyMatrix4(Zg)}var ys=new L,cf=new L,Rc=new L,Cc=new L,Da=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cf.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),Cc.copy(this.origin).sub(cf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rc),o=Cc.dot(this.direction),l=-Cc.dot(Rc),c=Cc.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cf).addScaledVector(Rc,u),d}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let n=ys.dot(this.direction),s=ys.dot(ys)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,b=n.y-a.y,E=n.z-a.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(h),_,M,F,R,I,U,H,C,z,X,G,tt;if(y>=T&&y>=w?(F=l,U=f,z=p,tt=g,l>=0?(_=c,M=h,R=u,I=d,H=v,C=m,X=b,G=E):(_=h,M=c,R=d,I=u,H=m,C=v,X=E,G=b)):T>=w?(F=c,U=u,z=v,tt=b,c>=0?(_=h,M=l,R=d,I=f,H=m,C=p,X=E,G=g):(_=l,M=h,R=f,I=d,H=p,C=m,X=g,G=E)):(F=h,U=d,z=m,tt=E,h>=0?(_=l,M=c,R=f,I=u,H=p,C=v,X=g,G=b):(_=c,M=l,R=u,I=f,H=v,C=p,X=b,G=g)),F===0)return null;let V=_/F,j=M/F,et=1/F,wt=R-V*U,zt=I-j*U,$=H-V*z,xt=C-j*z,At=X-V*tt,Gt=G-j*tt,yt=At*xt-Gt*$,Ht=wt*Gt-zt*At,Ne=$*zt-xt*wt;if(s){if(yt<0||Ht<0||Ne<0)return null}else if((yt<0||Ht<0||Ne<0)&&(yt>0||Ht>0||Ne>0))return null;let Xt=yt+Ht+Ne;if(Xt===0)return null;let se=et*(yt*U+Ht*z+Ne*tt);return(Xt>0?se<0:se>0)?null:this.at(se/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},W0=new Ce,Ar=new Da,Pc=new vn,X0=new L,Ic=new L,Lc=new L,Dc=new L,hf=new L,Nc=new L,q0=new L,Fc=new L,Jt=class extends ui{constructor(t=new ti,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Nc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(hf.fromBufferAttribute(f,t),a?Nc.addScaledVector(hf,h):Nc.addScaledVector(hf.sub(e),h))}e.add(Nc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(Pc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Pc,X0)===null||Ar.origin.distanceToSquared(X0)>(t.far-t.near)**2))&&(W0.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(W0),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,T=E;y<T;y+=3){let w=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=Uc(this,g,t,n,c,h,f,w,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Uc(this,a,t,n,c,h,f,b,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,T=E;y<T;y+=3){let w=y,_=y+1,M=y+2;s=Uc(this,g,t,n,c,h,f,w,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=m,E=m+1,y=m+2;s=Uc(this,a,t,n,c,h,f,b,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function T2(i,t,e,n,s,r,a,o){let l;if(t.side===Ci?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ar,o),l===null)return null;Fc.copy(o),Fc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fc);return c<e.near||c>e.far?null:{distance:c,point:Fc.clone(),object:i}}function Uc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ic),i.getVertexPosition(l,Lc),i.getVertexPosition(c,Dc);let h=T2(i,t,e,n,Ic,Lc,Dc,q0);if(h){let f=new L;Ss.getBarycoord(q0,Ic,Lc,Dc,f),s&&(h.uv=Ss.getInterpolatedAttribute(s,o,l,c,f,new it)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,o,l,c,f,new it)),a&&(h.normal=Ss.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Ss.getNormal(Ic,Lc,Dc,u.normal),h.face=u,h.barycoord=f}return h}var Zo=class extends Ai{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Mi,h=Mi,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ya=new Ce,$0=new Ce,Oc=[],Y0=new Zn,A2=new Ce,No=new Jt,Fo=new vn,Jo=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,A2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ya),Y0.copy(t.boundingBox).applyMatrix4(ya),this.boundingBox.union(Y0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ya),Fo.copy(t.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),$0.multiplyMatrices(n,ya),No.matrixWorld=$0,No.raycast(t,Oc);for(let a=0,o=Oc.length;a<o;a++){let l=Oc[a];l.instanceId=r,l.object=this,e.push(l)}Oc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zo(new Float32Array(s*this.count),s,this.count,Fh,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rr=new vn,R2=new it(.5,.5),Bc=new L,Qs=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],b=r[12],E=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-b).normalize(),s[1].setComponents(c+a,d+h,g+p,T+b).normalize(),s[2].setComponents(c+o,d+f,g+v,T+E).normalize(),s[3].setComponents(c-o,d-f,g-v,T-E).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,T-y).normalize(),e===_n)s[5].setComponents(c+l,d+u,g+m,T+y).normalize();else if(e===Aa)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=R2.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bc.x=s.normal.x>0?t.max.x:t.min.x,Bc.y=s.normal.y>0?t.max.y:t.min.y,Bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},K0=new Ce,oh=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];K0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(K0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Na=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Z0=new Ce,xf=new Da,kc=new vn,zc=new L,tr=class extends ui{constructor(t=new ti,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,t.ray.intersectsSphere(kc)===!1)return;Z0.copy(s).invert(),xf.copy(t.ray).applyMatrix4(Z0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);zc.fromBufferAttribute(f,m),j0(zc,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)zc.fromBufferAttribute(f,p),j0(zc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function j0(i,t,e,n,s,r,a){let o=xf.distanceSqToPoint(i);if(o<e){let l=new L;xf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qo=class extends Ai{constructor(t=[],e=Or,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends Ai{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends Ai{constructor(t,e,n=On,s,r,a,o=Mi,l=Mi,c,h=bs,f=1){if(h!==bs&&h!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tl=class extends Ts{constructor(t,e=On,n=Or,s,r,a=Mi,o=Mi,l,c=bs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},el=class extends Ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jn=class i extends ti{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2));function p(v,m,g,b,E,y,T,w,_,M,F){let R=y/_,I=T/M,U=y/2,H=T/2,C=w/2,z=_+1,X=M+1,G=0,tt=0,V=new L;for(let j=0;j<X;j++){let et=j*I-H;for(let wt=0;wt<z;wt++){let zt=wt*R-U;V[v]=zt*b,V[m]=et*E,V[g]=C,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=w>0?1:-1,h.push(V.x,V.y,V.z),f.push(wt/_),f.push(1-j/M),G+=1}}for(let j=0;j<M;j++)for(let et=0;et<_;et++){let wt=u+et+z*j,zt=u+et+z*(j+1),$=u+(et+1)+z*(j+1),xt=u+(et+1)+z*j;l.push(wt,zt,xt),l.push(zt,$,xt),tt+=6}o.addGroup(d,tt,F),d+=tt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var er=class i extends ti{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},il=class i extends ti{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2));function b(){let y=new L,T=new L,w=0,_=(e-t)/n;for(let M=0;M<=r;M++){let F=[],R=M/r,I=R*(e-t)+t;for(let U=0;U<=s;U++){let H=U/s,C=H*l+o,z=Math.sin(C),X=Math.cos(C);T.x=I*z,T.y=-R*n+m,T.z=I*X,f.push(T.x,T.y,T.z),y.set(z,_,X).normalize(),u.push(y.x,y.y,y.z),d.push(H,1-R),F.push(p++)}v.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let R=v[F][M],I=v[F+1][M],U=v[F+1][M+1],H=v[F][M+1];(t>0||F!==0)&&(h.push(R,I,H),w+=3),(e>0||F!==r-1)&&(h.push(I,U,H),w+=3)}c.addGroup(g,w,0),g+=w}function E(y){let T=p,w=new it,_=new L,M=0,F=y===!0?t:e,R=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let C=U/s*l+o,z=Math.cos(C),X=Math.sin(C);_.x=F*X,_.y=m*R,_.z=F*z,f.push(_.x,_.y,_.z),u.push(0,R,0),w.x=z*.5+.5,w.y=X*.5*R+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){let H=T+U,C=I+U;y===!0?h.push(C,C+1,H):h.push(C+1,C,H),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fa=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lh=class extends Fa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var J0=new L,Q0=new L,uf=new Zf,df=new Zf,ff=new Zf,ch=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Q0.subVectors(s[0],s[1]).add(s[0]),c=Q0);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(J0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=J0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),uf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),df.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),ff.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(uf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),df.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ff.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(uf.calc(l),df.calc(l),ff.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function C2(i,t){let e=1-i;return e*e*t}function P2(i,t){return 2*(1-i)*i*t}function I2(i,t){return i*i*t}function ko(i,t,e,n){return C2(i,t)+P2(i,e)+I2(i,n)}function L2(i,t){let e=1-i;return e*e*e*t}function D2(i,t){let e=1-i;return 3*e*e*i*t}function N2(i,t){return 3*(1-i)*i*i*t}function F2(i,t){return i*i*i*t}function zo(i,t,e,n,s){return L2(i,t)+D2(i,e)+N2(i,n)+F2(i,s)}var nl=class extends rn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zo(t,s.x,r.x,a.x,o.x),zo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hh=class extends rn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zo(t,s.x,r.x,a.x,o.x),zo(t,s.y,r.y,a.y,o.y),zo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends rn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends rn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends rn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(t,s.x,r.x,a.x),ko(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends rn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(t,s.x,r.x,a.x),ko(t,s.y,r.y,a.y),ko(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(tg(o,l.x,c.x,h.x,f.x),tg(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},yf=Object.freeze({__proto__:null,ArcCurve:lh,CatmullRomCurve3:ch,CubicBezierCurve:nl,CubicBezierCurve3:hh,EllipseCurve:Fa,LineCurve:sl,LineCurve3:uh,QuadraticBezierCurve:rl,QuadraticBezierCurve3:dh,SplineCurve:al}),fh=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ir=class extends fh{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sl(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new rl(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new nl(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new al(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Fa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ir=class extends ir{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ir().fromJSON(s))}return this}};function U2(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=G2(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ol(r,a,e,o,l,c,0),a}function jg(i,t,e,n,s){let r;if(s===J2(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=eg(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=eg(a/n|0,i[a],i[a+1],r);return r&&Ua(r,r.next)&&(cl(r),r=r.next),r}function Lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ua(e,e.next)||Ke(e.prev,e,e.next)===0)){if(cl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ol(i,t,e,n,s,r,a){if(!i)return;!a&&r&&q2(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?B2(i,n,s,r):O2(i)){t.push(l.i,i.i,c.i),cl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=k2(Lr(i),t),ol(i,t,e,n,s,r,2)):a===2&&z2(i,t,e,n,s,r):ol(Lr(i),t,e,n,s,r,1);break}}}function O2(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Uo(s,o,r,l,a,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function B2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),g=Sf(d,p,t,e,n),b=Sf(v,m,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=g&&y&&y.z<=b;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&Uo(o,h,l,f,c,u,E.x,E.y)&&Ke(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Uo(o,h,l,f,c,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&Uo(o,h,l,f,c,u,E.x,E.y)&&Ke(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Uo(o,h,l,f,c,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function k2(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ua(n,s)&&Qg(n,e,e.next,s)&&ll(n,s)&&ll(s,n)&&(t.push(n.i,e.i,s.i),cl(e),cl(e.next),e=i=s),e=e.next}while(e!==i);return Lr(e)}function z2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K2(a,o)){let l=t_(a,o);a=Lr(a,a.next),l=Lr(l,l.next),ol(a,t,e,n,s,r,0),ol(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function G2(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=jg(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Y2(c))}s.sort(H2);for(let r=0;r<s.length;r++)e=V2(s[r],e);return e}function H2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function V2(i,t){let e=W2(i,t);if(!e)return t;let n=t_(e,i);return Lr(n,n.next),Lr(e,e.next)}function W2(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ua(i,e))return e;do{if(Ua(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jg(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ll(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&X2(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function X2(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function q2(i,t,e,n){let s=i;do s.z===0&&(s.z=Sf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$2(s)}function $2(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Sf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Y2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jg(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Uo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Jg(i,t,e,n,s,r,a,o)}function K2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Z2(i,t)&&(ll(i,t)&&ll(t,i)&&j2(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Ua(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ua(i,t){return i.x===t.x&&i.y===t.y}function Qg(i,t,e,n){let s=Hc(Ke(i,t,e)),r=Hc(Ke(i,t,n)),a=Hc(Ke(e,n,i)),o=Hc(Ke(e,n,t));return!!(s!==r&&a!==o||s===0&&Gc(i,e,t)||r===0&&Gc(i,n,t)||a===0&&Gc(e,i,n)||o===0&&Gc(e,t,n))}function Gc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hc(i){return i>0?1:i<0?-1:0}function Z2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ll(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function j2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function t_(i,t){let e=Mf(i.i,i.x,i.y),n=Mf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eg(i,t,e,n){let s=Mf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J2(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bf=class{static triangulate(t,e,n=2){return U2(t,e,n)}},Cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ig(t),ng(n,t);let a=t.length;e.forEach(ig);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ng(n,e[l]);let o=bf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ig(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ng(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Oa=class i extends ti{constructor(t=new Ir([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Q2,E,y=!1,T,w,_,M;if(g){E=g.getSpacedPoints(h),y=!0,u=!1;let J=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,J),w=new L,_=new L,M=new L}u||(m=0,d=0,p=0,v=0);let F=o.extractPoints(c),R=F.shape,I=F.holes;if(!Cr.isClockWise(R)){R=R.reverse();for(let J=0,ot=I.length;J<ot;J++){let lt=I[J];Cr.isClockWise(lt)&&(I[J]=lt.reverse())}}function H(J){let lt=10000000000000001e-36,Tt=J[0];for(let mt=1;mt<=J.length;mt++){let te=mt%J.length,Ut=J[te],de=Ut.x-Tt.x,fe=Ut.y-Tt.y,be=de*de+fe*fe,N=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Tt.x),Math.abs(Tt.y)),si=lt*N*N;if(be<=si){J.splice(te,1),mt--;continue}Tt=Ut}}H(R),I.forEach(H);let C=I.length,z=R;for(let J=0;J<C;J++){let ot=I[J];R=R.concat(ot)}function X(J,ot,lt){return ot||Zt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ot,lt)}let G=R.length;function tt(J,ot,lt){let Tt,mt,te,Ut=J.x-ot.x,de=J.y-ot.y,fe=lt.x-J.x,be=lt.y-J.y,N=Ut*Ut+de*de,si=Ut*be-de*fe;if(Math.abs(si)>Number.EPSILON){let he=Math.sqrt(N),Fe=Math.sqrt(fe*fe+be*be),gt=ot.x-de/he,Qe=ot.y+Ut/he,$t=lt.x-be/Fe,jt=lt.y+fe/Fe,A=(($t-gt)*be-(jt-Qe)*fe)/(Ut*be-de*fe);Tt=gt+Ut*A-J.x,mt=Qe+de*A-J.y;let x=Tt*Tt+mt*mt;if(x<=2)return new it(Tt,mt);te=Math.sqrt(x/2)}else{let he=!1;Ut>Number.EPSILON?fe>Number.EPSILON&&(he=!0):Ut<-Number.EPSILON?fe<-Number.EPSILON&&(he=!0):Math.sign(de)===Math.sign(be)&&(he=!0),he?(Tt=-de,mt=Ut,te=Math.sqrt(N)):(Tt=Ut,mt=de,te=Math.sqrt(N/2))}return new it(Tt/te,mt/te)}let V=[];for(let J=0,ot=z.length,lt=ot-1,Tt=J+1;J<ot;J++,lt++,Tt++)lt===ot&&(lt=0),Tt===ot&&(Tt=0),V[J]=tt(z[J],z[lt],z[Tt]);let j=[],et,wt=V.concat();for(let J=0,ot=C;J<ot;J++){let lt=I[J];et=[];for(let Tt=0,mt=lt.length,te=mt-1,Ut=Tt+1;Tt<mt;Tt++,te++,Ut++)te===mt&&(te=0),Ut===mt&&(Ut=0),et[Tt]=tt(lt[Tt],lt[te],lt[Ut]);j.push(et),wt=wt.concat(et)}let zt;if(m===0)zt=Cr.triangulateShape(z,I);else{let J=[],ot=[];for(let lt=0;lt<m;lt++){let Tt=lt/m,mt=d*Math.cos(Tt*Math.PI/2),te=p*Math.sin(Tt*Math.PI/2)+v;for(let Ut=0,de=z.length;Ut<de;Ut++){let fe=X(z[Ut],V[Ut],te);Ht(fe.x,fe.y,-mt),Tt===0&&J.push(fe)}for(let Ut=0,de=C;Ut<de;Ut++){let fe=I[Ut];et=j[Ut];let be=[];for(let N=0,si=fe.length;N<si;N++){let he=X(fe[N],et[N],te);Ht(he.x,he.y,-mt),Tt===0&&be.push(he)}Tt===0&&ot.push(be)}}zt=Cr.triangulateShape(J,ot)}let $=zt.length,xt=p+v;for(let J=0;J<G;J++){let ot=u?X(R[J],wt[J],xt):R[J];y?(_.copy(T.normals[0]).multiplyScalar(ot.x),w.copy(T.binormals[0]).multiplyScalar(ot.y),M.copy(E[0]).add(_).add(w),Ht(M.x,M.y,M.z)):Ht(ot.x,ot.y,0)}for(let J=1;J<=h;J++)for(let ot=0;ot<G;ot++){let lt=u?X(R[ot],wt[ot],xt):R[ot];y?(_.copy(T.normals[J]).multiplyScalar(lt.x),w.copy(T.binormals[J]).multiplyScalar(lt.y),M.copy(E[J]).add(_).add(w),Ht(M.x,M.y,M.z)):Ht(lt.x,lt.y,f/h*J)}for(let J=m-1;J>=0;J--){let ot=J/m,lt=d*Math.cos(ot*Math.PI/2),Tt=p*Math.sin(ot*Math.PI/2)+v;for(let mt=0,te=z.length;mt<te;mt++){let Ut=X(z[mt],V[mt],Tt);Ht(Ut.x,Ut.y,f+lt)}for(let mt=0,te=I.length;mt<te;mt++){let Ut=I[mt];et=j[mt];for(let de=0,fe=Ut.length;de<fe;de++){let be=X(Ut[de],et[de],Tt);y?Ht(be.x,be.y+E[h-1].y,E[h-1].x+lt):Ht(be.x,be.y,f+lt)}}}At(),Gt();function At(){let J=s.length/3;if(u){let ot=0,lt=G*ot;for(let Tt=0;Tt<$;Tt++){let mt=zt[Tt];Ne(mt[2]+lt,mt[1]+lt,mt[0]+lt)}ot=h+m*2,lt=G*ot;for(let Tt=0;Tt<$;Tt++){let mt=zt[Tt];Ne(mt[0]+lt,mt[1]+lt,mt[2]+lt)}}else{for(let ot=0;ot<$;ot++){let lt=zt[ot];Ne(lt[2],lt[1],lt[0])}for(let ot=0;ot<$;ot++){let lt=zt[ot];Ne(lt[0]+G*h,lt[1]+G*h,lt[2]+G*h)}}n.addGroup(J,s.length/3-J,0)}function Gt(){let J=s.length/3,ot=0;yt(z,ot),ot+=z.length;for(let lt=0,Tt=I.length;lt<Tt;lt++){let mt=I[lt];yt(mt,ot),ot+=mt.length}n.addGroup(J,s.length/3-J,1)}function yt(J,ot){let lt=J.length;for(;--lt>=0;){let Tt=lt,mt=lt-1;mt<0&&(mt=J.length-1);for(let te=0,Ut=h+m*2;te<Ut;te++){let de=G*te,fe=G*(te+1),be=ot+Tt+de,N=ot+mt+de,si=ot+mt+fe,he=ot+Tt+fe;Xt(be,N,si,he)}}}function Ht(J,ot,lt){l.push(J),l.push(ot),l.push(lt)}function Ne(J,ot,lt){se(J),se(ot),se(lt);let Tt=s.length/3,mt=b.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Vt(mt[0]),Vt(mt[1]),Vt(mt[2])}function Xt(J,ot,lt,Tt){se(J),se(ot),se(Tt),se(ot),se(lt),se(Tt);let mt=s.length/3,te=b.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);Vt(te[0]),Vt(te[1]),Vt(te[3]),Vt(te[1]),Vt(te[2]),Vt(te[3])}function se(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Vt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yf[s.type]().fromJSON(s)),new i(n,t.options)}},Q2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-f),new it(u,1-p),new it(v,1-g)]:[new it(o,1-l),new it(h,1-f),new it(d,1-p),new it(m,1-g)]}};function tS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yi=class i extends ti{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let E=0;E<c;E++){let y=E*f-r;p.push(y,-b,0),v.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let E=b+c*g,y=b+c*(g+1),T=b+1+c*(g+1),w=b+1+c*g;d.push(E,y,w),d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hl=class i extends ti{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new L,p=new it;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let b=g+m,E=b,y=b+n+1,T=b+n+2,w=b+1;o.push(E,y,w),o.push(y,T,w)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sg(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bi(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let s in n)t[s]=n[s]}return t}function sg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function eS(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Is={clone:kr,merge:Bi},iS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iS,this.fragmentShader=nS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=eS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends Ri{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ul=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Rh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ph=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mh=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;i:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break i}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gh=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _f:r=t,o=2*e-n;break;case vf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _f:a=t,l=2*n-e;break;case vf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+b*a[c+T]+E*a[l+T]+y*a[f+T];return r}},_h=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},vh=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xh=class extends nr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*u+p*2,b=f[g],E=f[g+1],y=t*u+p*2,T=h[y],w=h[y+1],_=rS(n,e,b,T,s);r[p]=e_(_,v,E,w,m)}return r}};function e_(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sS(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rS(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=e_(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=sS(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vc(t.settings)&&(n.settings={inTangents:Sa(t.settings.inTangents,Array),outTangents:Sa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case ih:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break;case mf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return mf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vc(this.settings)&&(rg(this.settings.inTangents,t),rg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vc(this.settings)&&(ag(this.settings.inTangents,t),ag(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ag(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ih;var sr=class extends an{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Go;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};yh.prototype.ValueTypeName="color";var Sh=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Sh.prototype.ValueTypeName="number";var Mh=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},dl=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends an{constructor(t,e,n){super(t,e,n)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Go;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};bh.prototype.ValueTypeName="vector";var Eh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},i_=new Eh,wh=class{constructor(t){this.manager=t!==void 0?t:i_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wh.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends ui{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var pf=new Ce,og=new L,lg=new L,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Ki,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;og.setFromMatrixPosition(t.matrixWorld),e.position.copy(og),lg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Aa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wc=new L,Xc=new Yn,Xn=new L,pl=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wc,Xc,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wc,Xc,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Js=new L,cg=new it,hg=new it,Oi=class extends pl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,cg,hg),e.subVectors(hg,cg)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ef=class extends fl{constructor(){super(new Oi(90,1,.5,500)),this.isPointLightShadow=!0}},on=class extends za{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Dr=class extends pl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wf=class extends fl{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ml=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Nr=class extends za{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ma=-90,ba=1,Ga=class extends ui{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(Ma,ba,t,e);s.layers=this.layers,this.add(s);let r=new Oi(Ma,ba,t,e);r.layers=this.layers,this.add(r);let a=new Oi(Ma,ba,t,e);a.layers=this.layers,this.add(a);let o=new Oi(Ma,ba,t,e);o.layers=this.layers,this.add(o);let l=new Oi(Ma,ba,t,e);l.layers=this.layers,this.add(l);let c=new Oi(Ma,ba,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Th=class extends Oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},gl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=aS.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function aS(){this._document.hidden===!1&&this.reset()}var Jf="\\[\\]\\.:\\/",oS=new RegExp("["+Jf+"]","g"),Qf="[^"+Jf+"]",lS="[^"+Jf.replace("\\.","")+"]",cS=/((?:WC+[\/:])*)/.source.replace("WC",Qf),hS=/(WCOD+)?/.source.replace("WCOD",lS),uS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),dS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),fS=new RegExp("^"+cS+hS+uS+dS+"$"),pS=["material","materials","bones","map"],Tf=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oS,"")}static parseTrackName(t){let e=fS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Tf;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IA=new Float32Array(1);var ug=new Ce,_l=class{constructor(t,e,n=0,s=1/0){this.ray=new Da(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ug.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ug),this}intersectObject(t,e=!0,n=[]){return Af(t,this,n,e),n.sort(dg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Af(t[s],this,n,e);return n.sort(dg),n}};function dg(i,t){return i.distance-t.distance}function Af(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Af(r[a],t,e,!0)}}var rp=class rp{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};rp.prototype.isMatrix2=!0;var Rf=rp;function tp(i,t,e,n){let s=mS(n);switch(e){case kf:return i*t;case Fh:return i*t/s.components*s.byteLength;case Uh:return i*t/s.components*s.byteLength;case lr:return i*t*2/s.components*s.byteLength;case Oh:return i*t*2/s.components*s.byteLength;case zf:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Bh:return i*t*4/s.components*s.byteLength;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zh:case Hh:return Math.max(i,16)*Math.max(t,8)/4;case kh:case Gh:return Math.max(i,8)*Math.max(t,8)/2;case Vh:case Wh:case qh:case $h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xh:case Pl:case Yh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cu:case hu:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case du:case fu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Il:case pu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mS(i){switch(i){case Ki:case Ff:return{byteLength:1,components:1};case Wa:case Uf:case Pi:return{byteLength:2,components:1};case Dh:case Nh:return{byteLength:2,components:4};case On:case Lh:case yn:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function E_(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _S(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var vS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xS=`#ifdef USE_ALPHAHASH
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
#endif`,yS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ES=`#ifdef USE_AOMAP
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
#endif`,wS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TS=`#ifdef USE_BATCHING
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
#endif`,AS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IS=`#ifdef USE_IRIDESCENCE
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
#endif`,LS=`#ifdef USE_BUMPMAP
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
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,US=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GS=`#define PI 3.141592653589793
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
} // validated`,HS=`vec3 transformedNormal = objectNormal;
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
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$S="gl_FragColor = linearToOutputTexel( gl_FragColor );",YS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KS=`#ifdef USE_ENVMAP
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
#endif`,ZS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jS=`#ifdef USE_ENVMAP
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
#endif`,JS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QS=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sM=`#ifdef USE_GRADIENTMAP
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
}`,rM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cM=`#ifdef USE_ENVMAP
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
#endif`,hM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pM=`PhysicalMaterial material;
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
#endif`,mM=`uniform sampler2D dfgLUT;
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
}`,gM=`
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
#endif`,_M=`#if defined( RE_IndirectDiffuse )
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
#endif`,vM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AM=`#if defined( USE_POINTS_UV )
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
#endif`,RM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IM=`#if defined( USE_MORPHCOLORS )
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
#endif`,LM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DM=`#ifdef USE_MORPHTARGETS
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
#endif`,NM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zM=`#ifdef USE_NORMALMAP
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
#endif`,GM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$M=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ib=`float getShadowMask() {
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
}`,nb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sb=`#ifdef USE_SKINNING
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
#endif`,rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_b=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vb=`uniform sampler2D t2D;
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform float backgroundBlurriness;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`#include <common>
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
}`,Eb=`#if DEPTH_PACKING == 3200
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
}`,wb=`#define DISTANCE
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
}`,Tb=`#define DISTANCE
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`uniform float scale;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#define LAMBERT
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
}`,Nb=`#define LAMBERT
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
}`,Fb=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Ob=`#define NORMAL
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
}`,Bb=`#define NORMAL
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
}`,kb=`#define PHONG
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
}`,zb=`#define PHONG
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
}`,Gb=`#define STANDARD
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
}`,Hb=`#define STANDARD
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
}`,Vb=`#define TOON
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
}`,Wb=`#define TOON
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
}`,Xb=`uniform float size;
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
}`,qb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,Yb=`uniform vec3 color;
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
}`,Kb=`uniform float rotation;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:vS,alphahash_pars_fragment:xS,alphamap_fragment:yS,alphamap_pars_fragment:SS,alphatest_fragment:MS,alphatest_pars_fragment:bS,aomap_fragment:ES,aomap_pars_fragment:wS,batching_pars_vertex:TS,batching_vertex:AS,begin_vertex:RS,beginnormal_vertex:CS,bsdfs:PS,iridescence_fragment:IS,bumpmap_pars_fragment:LS,clipping_planes_fragment:DS,clipping_planes_pars_fragment:NS,clipping_planes_pars_vertex:FS,clipping_planes_vertex:US,color_fragment:OS,color_pars_fragment:BS,color_pars_vertex:kS,color_vertex:zS,common:GS,defaultnormal_vertex:HS,displacementmap_pars_vertex:VS,displacementmap_vertex:WS,emissivemap_fragment:XS,emissivemap_pars_fragment:qS,colorspace_fragment:$S,colorspace_pars_fragment:YS,envmap_fragment:KS,envmap_common_pars_fragment:ZS,envmap_pars_fragment:jS,envmap_pars_vertex:JS,envmap_physical_pars_fragment:cM,envmap_vertex:QS,fog_vertex:tM,fog_pars_vertex:eM,fog_fragment:iM,fog_pars_fragment:nM,gradientmap_pars_fragment:sM,lightmap_pars_fragment:rM,lights_lambert_fragment:aM,lights_lambert_pars_fragment:oM,lights_pars_begin:lM,lights_toon_fragment:hM,lights_toon_pars_fragment:uM,lights_phong_fragment:dM,lights_phong_pars_fragment:fM,lights_physical_fragment:pM,lights_physical_pars_fragment:mM,lights_fragment_begin:gM,lights_fragment_maps:_M,lights_fragment_end:vM,lightprobes_pars_fragment:xM,logdepthbuf_fragment:yM,logdepthbuf_pars_fragment:SM,logdepthbuf_pars_vertex:MM,logdepthbuf_vertex:bM,map_fragment:EM,map_pars_fragment:wM,map_particle_fragment:TM,map_particle_pars_fragment:AM,metalnessmap_fragment:RM,metalnessmap_pars_fragment:CM,morphinstance_vertex:PM,morphcolor_vertex:IM,morphnormal_vertex:LM,morphtarget_pars_vertex:DM,morphtarget_vertex:NM,normal_fragment_begin:FM,normal_fragment_maps:UM,normal_pars_fragment:OM,normal_pars_vertex:BM,normal_vertex:kM,normalmap_pars_fragment:zM,clearcoat_normal_fragment_begin:GM,clearcoat_normal_fragment_maps:HM,clearcoat_pars_fragment:VM,iridescence_pars_fragment:WM,opaque_fragment:XM,packing:qM,premultiplied_alpha_fragment:$M,project_vertex:YM,dithering_fragment:KM,dithering_pars_fragment:ZM,roughnessmap_fragment:jM,roughnessmap_pars_fragment:JM,shadowmap_pars_fragment:QM,shadowmap_pars_vertex:tb,shadowmap_vertex:eb,shadowmask_pars_fragment:ib,skinbase_vertex:nb,skinning_pars_vertex:sb,skinning_vertex:rb,skinnormal_vertex:ab,specularmap_fragment:ob,specularmap_pars_fragment:lb,tonemapping_fragment:cb,tonemapping_pars_fragment:hb,transmission_fragment:ub,transmission_pars_fragment:db,uv_pars_fragment:fb,uv_pars_vertex:pb,uv_vertex:mb,worldpos_vertex:gb,background_vert:_b,background_frag:vb,backgroundCube_vert:xb,backgroundCube_frag:yb,cube_vert:Sb,cube_frag:Mb,depth_vert:bb,depth_frag:Eb,distance_vert:wb,distance_frag:Tb,equirect_vert:Ab,equirect_frag:Rb,linedashed_vert:Cb,linedashed_frag:Pb,meshbasic_vert:Ib,meshbasic_frag:Lb,meshlambert_vert:Db,meshlambert_frag:Nb,meshmatcap_vert:Fb,meshmatcap_frag:Ub,meshnormal_vert:Ob,meshnormal_frag:Bb,meshphong_vert:kb,meshphong_frag:zb,meshphysical_vert:Gb,meshphysical_frag:Hb,meshtoon_vert:Vb,meshtoon_frag:Wb,points_vert:Xb,points_frag:qb,shadow_vert:$b,shadow_frag:Yb,sprite_vert:Kb,sprite_frag:Zb},Mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},es={basic:{uniforms:Bi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Bi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Bi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Bi([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Bi([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Bi([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Bi([Mt.points,Mt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Bi([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Bi([Mt.common,Mt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Bi([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Bi([Mt.sprite,Mt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Bi([Mt.common,Mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Bi([Mt.lights,Mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};es.physical={uniforms:Bi([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var gu={r:0,b:0,g:0},jb=new Ce,w_=new Qt;w_.set(-1,0,0,0,1,0,0,0,1);function Jb(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let y=b.backgroundBlurriness>0;E=t.get(E,y)}return E}function p(b){let E=!1,y=d(b);y===null?m(a,o):y&&y.isColor&&(m(y,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,E){let y=d(E);y&&y.isCubeTexture?(c===void 0&&(c=new Jt(new Jn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:kr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jb.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(w_),c.material.toneMapped=ue.getTransfer(y.colorSpace)!==Ee,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Jt(new Yi(2,2),new Ze({name:"BackgroundMaterial",uniforms:kr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ue.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,E){b.getRGB(gu,jf(i)),e.buffers.color.setClear(gu.r,gu.g,gu.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Qb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,U,H,C,z){let X=!1,G=f(I,C,H,U);r!==G&&(r=G,c(r.object)),X=d(I,C,H,z),X&&p(I,C,H,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,U,H,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,U,H,C){let z=C.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let G=I.isInstancedMesh===!0?I.id:0,tt=X[G];tt===void 0&&(tt={},X[G]=tt);let V=tt[H.id];V===void 0&&(V={},tt[H.id]=V);let j=V[z];return j===void 0&&(j=u(l()),V[z]=j),j}function u(I){let U=[],H=[],C=[];for(let z=0;z<e;z++)U[z]=0,H[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:C,object:I,attributes:{},index:null}}function d(I,U,H,C){let z=r.attributes,X=U.attributes,G=0,tt=H.getAttributes();for(let V in tt)if(tt[V].location>=0){let et=z[V],wt=X[V];if(wt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(wt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(wt=I.instanceColor)),et===void 0||et.attribute!==wt||wt&&et.data!==wt.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function p(I,U,H,C){let z={},X=U.attributes,G=0,tt=H.getAttributes();for(let V in tt)if(tt[V].location>=0){let et=X[V];et===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let wt={};wt.attribute=et,et&&et.data&&(wt.data=et.data),z[V]=wt,G++}r.attributes=z,r.attributesNum=G,r.index=C}function v(){let I=r.newAttributes;for(let U=0,H=I.length;U<H;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let H=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;H[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),z[I]!==U&&(i.vertexAttribDivisor(I,U),z[I]=U)}function b(){let I=r.newAttributes,U=r.enabledAttributes;for(let H=0,C=U.length;H<C;H++)U[H]!==I[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function E(I,U,H,C,z,X,G){G===!0?i.vertexAttribIPointer(I,U,H,z,X):i.vertexAttribPointer(I,U,H,C,z,X)}function y(I,U,H,C){v();let z=C.attributes,X=H.getAttributes(),G=U.defaultAttributeValues;for(let tt in X){let V=X[tt];if(V.location>=0){let j=z[tt];if(j===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let et=j.normalized,wt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let $=zt.buffer,xt=zt.type,At=zt.bytesPerElement,Gt=xt===i.INT||xt===i.UNSIGNED_INT||j.gpuType===Lh;if(j.isInterleavedBufferAttribute){let yt=j.data,Ht=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ne=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Xt=0;Xt<V.locationSize;Xt++)g(V.location+Xt,yt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Xt=0;Xt<V.locationSize;Xt++)m(V.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Xt=0;Xt<V.locationSize;Xt++)E(V.location+Xt,wt/V.locationSize,xt,et,Ht*At,(Ne+wt/V.locationSize*Xt)*At,Gt)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<V.locationSize;yt++)g(V.location+yt,j.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<V.locationSize;yt++)m(V.location+yt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let yt=0;yt<V.locationSize;yt++)E(V.location+yt,wt/V.locationSize,xt,et,wt*At,wt/V.locationSize*yt*At,Gt)}}else if(G!==void 0){let et=G[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}b()}function T(){F();for(let I in n){let U=n[I];for(let H in U){let C=U[H];for(let z in C){let X=C[z];for(let G in X)h(X[G].object),delete X[G];delete C[z]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let H in U){let C=U[H];for(let z in C){let X=C[z];for(let G in X)h(X[G].object),delete X[G];delete C[z]}}delete n[I.id]}function _(I){for(let U in n){let H=n[U];for(let C in H){let z=H[C];if(z[I.id]===void 0)continue;let X=z[I.id];for(let G in X)h(X[G].object),delete X[G];delete z[I.id]}}}function M(I){for(let U in n){let H=n[U],C=I.isInstancedMesh===!0?I.id:0,z=H[C];if(z!==void 0){for(let X in z){let G=z[X];for(let tt in G)h(G[tt].object),delete G[tt];delete z[X]}delete H[C],Object.keys(H).length===0&&delete n[U]}}}function F(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function t3(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ki&&_!==yn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:w}}function i3(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,E=b*4,y=g.clippingState||null;l.value=y,y=h(p,u,E,d);for(let T=0;T!==E;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=d;E!==v;++E,y+=4)a.copy(f[E]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ul=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ci,blending:As});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ti),new Ga(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},n_=256,n3=3,s3=20,T_=256,A_=16,r3=3,a3=new L,o3=new Ft,qa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new Jt(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=a3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(o3));let m=new Ga(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(n_,$f(t))}_fromTexture(t,e){t.mapping===Or||t.mapping===Va?this._setSize(t.image.length===0?n_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=s_(t,!1,!1),n=Math.log2(t)-n3;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s_(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Or||t.mapping===Va?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r_()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l3(),this._integrationMaterial=c3());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/A_);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-r3)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(T_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function s_(i,t,e){return new Ul(i,{minFilter:Un,generateMipmaps:t,type:Pi,colorSpace:Ho,depthBuffer:e})}function Ol(i,t,e){return new Ze({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Ci,blending:As,depthTest:!1,depthWrite:!1})}function l3(){return Ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T_}u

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
	`)}function c3(){return Ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A_}},`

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
	`)}function h3(){return Ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s3}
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
	`)}function r_(){return Ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a_(){return Ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ch||d===Ph)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Ul(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ch||d===Ph,v=d===Or||d===Va;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new qa(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new qa(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Ch?u.mapping=Or:d===Ph&&(u.mapping=Va),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function d3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("WebGLRenderer: "+n+" extension not supported."),s}}}function f3(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.array.length:m.array.length/3-1,E=m.count>=65535?Yo:$o,y=new E(Math.ceil(b/3)*6,1),T=y.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,F=0;M<b;M+=3){let R=_[M+0],I=_[M+1],U=_[M+2];T[F++]=R,T[F++]=I,T[F++]=I,T[F++]=U,T[F++]=U,T[F++]=R}}else{g=m.version;for(let _=0,M=0;_<b;_+=3){let F=_+0,R=_+1,I=_+2;T[M++]=F,T[M++]=R,T[M++]=R,T[M++]=I,T[M++]=I,T[M++]=F}}y.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function p3(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g3(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let y=o.attributes.position.count*E,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*f),_=new qo(w,y,T,f);_.type=yn,_.needsUpdate=!0;let M=E*4;for(let R=0;R<f;R++){let I=m[R],U=g[R],H=b[R],C=y*T*4*R;for(let z=0;z<I.count;z++){let X=z*M;d===!0&&(s.fromBufferAttribute(I,z),w[C+X+0]=s.x,w[C+X+1]=s.y,w[C+X+2]=s.z,w[C+X+3]=0),p===!0&&(s.fromBufferAttribute(U,z),w[C+X+4]=s.x,w[C+X+5]=s.y,w[C+X+6]=s.z,w[C+X+7]=0),v===!0&&(s.fromBufferAttribute(H,z),w[C+X+8]=s.x,w[C+X+9]=s.y,w[C+X+10]=s.z,w[C+X+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new it(y,T)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _3(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var v3={[xl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[Ml]:"CUSTOM_TONE_MAPPING"};function x3(i,t,e,n,s,r){let a=new hi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ti;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let f=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,f),d=new Dr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,b=null,E=[],y=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let _=0;_<E.length;_++){let M=E[_];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){E=T,y=E.length>0&&E[0].isRenderPass===!0;let w=a.width,_=a.height;E.length>0&&o===null&&(o=new hi(w,_,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new hi(w,_,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(F=>F.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ts(w,_),r===!0&&(c.format=Rs,c.type=Br)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let F=0;F<E.length;F++){let R=E[F];R.setSize&&R.setSize(w,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Qn&&E.length===0)return!1;if(b=w,w!==null){let _=w.width,M=w.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=g,m=!0;let _=a,M=o;for(let F=0;F<E.length;F++){let R=E[F];R.enabled!==!1&&(R.render(T,M,_,w),R.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,f.defines={},ue.getTransfer(p)===Ee&&(f.defines.SRGB_TRANSFER="");let F=v3[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(b),T.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var R_=new Ai,C_=new Ts(1,1),P_=new tl(1),I_=new qo,L_=new rh,D_=new Qo,o_=[],l_=[],c_=new Float32Array(16),h_=new Float32Array(9),u_=new Float32Array(4);function $a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=o_[s];if(r===void 0&&(r=new Float32Array(s),o_[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xu(i,t){let e=l_[t];e===void 0&&(e=new Int32Array(t),l_[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2fv(this.addr,t),pi(e,t)}}function M3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;i.uniform3fv(this.addr,t),pi(e,t)}}function b3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4fv(this.addr,t),pi(e,t)}}function E3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pi(e,t)}else{if(fi(e,n))return;u_.set(n),i.uniformMatrix2fv(this.addr,!1,u_),pi(e,n)}}function w3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pi(e,t)}else{if(fi(e,n))return;h_.set(n),i.uniformMatrix3fv(this.addr,!1,h_),pi(e,n)}}function T3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pi(e,t)}else{if(fi(e,n))return;c_.set(n),i.uniformMatrix4fv(this.addr,!1,c_),pi(e,n)}}function A3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2iv(this.addr,t),pi(e,t)}}function C3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3iv(this.addr,t),pi(e,t)}}function P3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4iv(this.addr,t),pi(e,t)}}function I3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2uiv(this.addr,t),pi(e,t)}}function D3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3uiv(this.addr,t),pi(e,t)}}function N3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4uiv(this.addr,t),pi(e,t)}}function yu(i){return i.version===0&&(i.compareFunction=Vf,i.needsUpdate=!0),i}function F3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yu(C_):r=R_,e.setTexture2D(t||r,s)}function U3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||L_,s)}function O3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yu(P_):r=D_,e.setTextureCube(t||r,s)}function B3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||I_,s)}function k3(i){switch(i){case 5126:return y3;case 35664:return S3;case 35665:return M3;case 35666:return b3;case 35674:return E3;case 35675:return w3;case 35676:return T3;case 5124:case 35670:return A3;case 35667:case 35671:return R3;case 35668:case 35672:return C3;case 35669:case 35673:return P3;case 5125:return I3;case 36294:return L3;case 36295:return D3;case 36296:return N3;case 35678:case 36198:case 36298:case 36306:case 35682:return F3;case 35679:case 36299:case 36307:return U3;case 35680:case 36300:case 36308:case 36293:return O3;case 36289:case 36303:case 36311:case 36292:return B3}}function z3(i,t){i.uniform1fv(this.addr,t)}function G3(i,t){let e=$a(t,this.size,2);i.uniform2fv(this.addr,e)}function H3(i,t){let e=$a(t,this.size,3);i.uniform3fv(this.addr,e)}function V3(i,t){let e=$a(t,this.size,4);i.uniform4fv(this.addr,e)}function W3(i,t){let e=$a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X3(i,t){let e=$a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q3(i,t){let e=$a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $3(i,t){i.uniform1iv(this.addr,t)}function Y3(i,t){i.uniform2iv(this.addr,t)}function K3(i,t){i.uniform3iv(this.addr,t)}function Z3(i,t){i.uniform4iv(this.addr,t)}function j3(i,t){i.uniform1uiv(this.addr,t)}function J3(i,t){i.uniform2uiv(this.addr,t)}function Q3(i,t){i.uniform3uiv(this.addr,t)}function tE(i,t){i.uniform4uiv(this.addr,t)}function eE(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yu(C_):a=R_;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function iE(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||L_,r[a])}function nE(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yu(P_):a=D_;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sE(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||I_,r[a])}function rE(i){switch(i){case 5126:return z3;case 35664:return G3;case 35665:return H3;case 35666:return V3;case 35674:return W3;case 35675:return X3;case 35676:return q3;case 5124:case 35670:return $3;case 35667:case 35671:return Y3;case 35668:case 35672:return K3;case 35669:case 35673:return Z3;case 5125:return j3;case 36294:return J3;case 36295:return Q3;case 36296:return tE;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return iE;case 35680:case 36300:case 36308:case 36293:return nE;case 36289:case 36303:case 36311:case 36292:return sE}}var lp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k3(e.type)}},cp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rE(e.type)}},hp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ap=/(\w+)(\])?(\[|\.)?/g;function d_(i,t){i.seq.push(t),i.map[t.id]=t}function aE(i,t,e){let n=i.name,s=n.length;for(ap.lastIndex=0;;){let r=ap.exec(n),a=ap.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){d_(e,c===void 0?new lp(o,i,t):new cp(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new hp(o),d_(e,f)),e=f}}}var Xa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);aE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function f_(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var oE=37297,lE=0;function cE(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var p_=new Qt;function hE(i){ue._getMatrix(p_,ue.workingColorSpace,i);let t=`mat3( ${p_.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function m_(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cE(i.getShaderSource(t),o)}else return r}function uE(i,t){let e=hE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dE={[xl]:"Linear",[yl]:"Reinhard",[Sl]:"Cineon",[Ur]:"ACESFilmic",[bl]:"AgX",[El]:"Neutral",[Ml]:"Custom"};function fE(i,t){let e=dE[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _u=new L;function pE(){ue.getLuminanceCoefficients(_u);let i=_u.x.toFixed(4),t=_u.y.toFixed(4),e=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function gE(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _E(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fl(i){return i!==""}function g_(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function __(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vE=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(i){return i.replace(vE,xE)}function xE(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return up(e)}var yE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v_(i){return i.replace(yE,SE)}function SE(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function x_(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ME={[vl]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function bE(i){return ME[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EE={[Va]:"ENVMAP_MODE_REFRACTION"};function wE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":EE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TE={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[Ng]:"ENVMAP_BLENDING_MIX",[Fg]:"ENVMAP_BLENDING_ADD"};function AE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":TE[i.combine]||"ENVMAP_BLENDING_NONE"}function RE(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wE(e),f=AE(e),u=mE(e),d=gE(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fl).join(`
`),m.length>0&&(m+=`
`)):(v=[x_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),m=[x_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Qn?fE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,uE("linearToOutputTexel",e.outputColorSpace),pE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fl).join(`
`)),a=up(a),a=g_(a,e),a=__(a,e),o=up(o),o=g_(o,e),o=__(o,e),a=v_(a),o=v_(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+a,E=g+m+o,y=f_(s,s.VERTEX_SHADER,b),T=f_(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(T)||"",C=I.trim(),z=U.trim(),X=H.trim(),G=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let V=m_(s,y,"vertex"),j=m_(s,T,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+V+`
`+j)}else C!==""?Yt("WebGLProgram: Program Info Log:",C):(z===""||X==="")&&(tt=!1);tt&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:z,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(T),_=new Xa(s,p),M=_E(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,oE)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lE++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var CE=0,dp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fp(t),e.set(t,n)),n}},fp=class{constructor(t){this.id=CE++,this.code=t,this.usedTimes=0}};function PE(i){return i===lr||i===Pl||i===Il}function IE(i,t,e,n,s,r){let a=new Ia,o=new dp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,F,R,I,U){let H=R.fog,C=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||z,X),tt=u[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Yt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let j=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=j!==void 0?j.length:0,wt=0;C.morphAttributes.position!==void 0&&(wt=1),C.morphAttributes.normal!==void 0&&(wt=2),C.morphAttributes.color!==void 0&&(wt=3);let zt,$,xt,At;if(tt){let St=es[tt];zt=St.vertexShader,$=St.fragmentShader}else{zt=_.vertexShader,$=_.fragmentShader;let St=o.getVertexShaderStage(_),Ie=o.getFragmentShaderStage(_);o.update(_,St,Ie),xt=St.id,At=Ie.id}let Gt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,Xt=!!_.map,se=!!_.matcap,Vt=!!G,J=Vt&&G.isPMREMTexture===!0,ot=!!_.aoMap,lt=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,mt=!!_.normalMap,te=!!_.displacementMap,Ut=!!_.emissiveMap,de=!!_.metalnessMap,fe=!!_.roughnessMap,be=_.anisotropy>0,N=_.clearcoat>0,si=_.diffuseRoughness>0,he=_.dispersion>0,Fe=_.retroreflectivity>0,gt=_.iridescence>0,Qe=_.sheen>0,$t=_.transmission>0,jt=be&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,B=N&&!!_.clearcoatRoughnessMap,nt=si&&!!_.diffuseRoughnessMap,Q=gt&&!!_.iridescenceMap,ht=gt&&!!_.iridescenceThicknessMap,_t=Qe&&!!_.sheenColorMap,Y=Qe&&!!_.sheenRoughnessMap,K=!!_.specularMap,dt=!!_.specularColorMap,P=!!_.specularIntensityMap,Z=$t&&!!_.transmissionMap,q=$t&&!!_.thicknessMap,ft=!!_.gradientMap,at=!!_.alphaMap,ut=_.alphaTest>0,Ot=!!_.alphaHash,ae=!!_.extensions,st=Qn;_.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(st=i.toneMapping);let qt=J?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,re={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:zt,fragmentShader:$,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:se,envMap:Vt,envMapMode:Vt&&G.mapping,envMapPMREM:J,envMapMaxLod:J?qt.length-1:null,envMapSize:J?qt[0].width:null,aoMap:ot,lightMap:lt,bumpMap:Tt,normalMap:mt,displacementMap:te,emissiveMap:Ut,normalMapObjectSpace:mt&&_.normalMapType===Bg,normalMapTangentSpace:mt&&_.normalMapType===Ll,packedNormalMap:mt&&_.normalMapType===Ll&&PE(_.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:be,anisotropyMap:jt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:si,diffuseRoughnessMap:nt,dispersion:he,retroreflection:Fe,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ht,sheen:Qe,sheenColorMap:_t,sheenRoughnessMap:Y,specularMap:K,specularColorMap:dt,specularIntensityMap:P,transmission:$t,transmissionMap:Z,thicknessMap:q,gradientMap:ft,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:Ot,combine:_.combine,mapUv:Xt&&d(_.map.channel),aoMapUv:ot&&d(_.aoMap.channel),lightMapUv:lt&&d(_.lightMap.channel),bumpMapUv:Tt&&d(_.bumpMap.channel),normalMapUv:mt&&d(_.normalMap.channel),displacementMapUv:te&&d(_.displacementMap.channel),emissiveMapUv:Ut&&d(_.emissiveMap.channel),metalnessMapUv:de&&d(_.metalnessMap.channel),roughnessMapUv:fe&&d(_.roughnessMap.channel),anisotropyMapUv:jt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:dt&&d(_.specularColorMap.channel),specularIntensityMapUv:P&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:at&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(mt||be),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Xt||at),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===Ci,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)M.push(F),M.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=u[_.type],F;if(M){let R=es[M];F=Is.clone(R.uniforms)}else F=_.uniforms;return F}function E(_,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new RE(i,M,_,s),c.push(F),h.set(M,F)),F}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function LE(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function DE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function S_(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,d,p,v,m,g,b){b.reversedDepth===!0&&(m=-m);let E=o(u,d,p,v,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,d,p,v,m,g){let b=o(u,d,p,v,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||DE),n.length>1&&n.sort(d||y_),s.length>1&&s.sort(d||y_)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function NE(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new S_,i.set(n,[a])):s>=r.length?(a=new S_,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function FE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function UE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var OE=0;function BE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kE(i){let t=new FE,e=UE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ce,a=new Ce;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,b=0,E=0,y=0,T=0,w=0,_=0,M=0,F=0,R=0;c.sort(BE);for(let U=0,H=c.length;U<H;U++){let C=c[U],z=C.color,X=C.intensity,G=C.distance,tt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===lr?tt=C.shadow.map.texture:tt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*X,f+=z.g*X,u+=z.b*X;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],X);R++}else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=tt;let wt=j.getViewportCount();for(let zt=0;zt<wt;zt++)n.sunShadowMatrix[v+zt]=j.getMatrix(zt),n.sunShadowCascade[v+zt]=j._cascadeData[zt];v+=wt,p++}n.sun[d]=V,d++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=V,m++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(z).multiplyScalar(X),V.distance=G,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[b]=V;let j=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,j.updateMatrices(C),C.castShadow&&F++),n.spotLightMatrix[b]=j.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[b]=et,n.spotShadowMap[b]=tt,_++}b++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(z).multiplyScalar(X),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=V,E++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let j=C.shadow,et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=V,g++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(X),V.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[y]=V,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==E||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=b,I.rectAreaLength=E,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=R,n.version=OE++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let y=c[b];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function M_(i){let t=new kE(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zE(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new M_(i),t.set(s,[o])):r>=a.length?(o=new M_(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var GE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HE=`uniform sampler2D shadow_pass;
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
}`,VE=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],WE=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],b_=new Ce,Nl=new L,op=new L;function XE(i,t,e){let n=new Qs,s=new it,r=new it,a=new We,o=new ph,l=new mh,c={},h=e.maxTextureSize,f={[ar]:Ci,[Ci]:ar,[xn]:xn},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:GE,fragmentShader:HE}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ti;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vl;let g=this.type;this.render=function(w,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===mg&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vl);let F=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(As),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=g!==this.type;H&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let X=w[C],G=X.shadow;if(G===void 0){Yt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ha){if(X.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hi(s.x,s.y,{format:lr,type:Pi,minFilter:Ti,magFilter:Ti,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Ts(s.x,s.y,yn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=bs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mi,G.map.depthTexture.magFilter=Mi}else X.isPointLight?(G.map=new Ul(s.x),G.map.depthTexture=new tl(s.x,On)):(G.map=new hi(s.x,s.y),G.map.depthTexture=new Ts(s.x,s.y,On)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=bs,this.type===vl?(G.map.depthTexture.compareFunction=V?Hf:Gf,G.map.depthTexture.minFilter=Ti,G.map.depthTexture.magFilter=Ti):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mi,G.map.depthTexture.magFilter=Mi);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,M);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let wt=0;wt<j;wt++){let zt=G.getCamera(wt);if(X.isPointLight){let $=G.camera,xt=G.matrix,At=X.distance||$.far;At!==$.far&&($.far=At,$.updateProjectionMatrix()),Nl.setFromMatrixPosition(X.matrixWorld),$.position.copy(Nl),op.copy($.position),op.add(VE[wt]),$.up.copy(WE[wt]),$.lookAt(op),$.updateMatrixWorld(),xt.makeTranslation(-Nl.x,-Nl.y,-Nl.z),b_.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(b_,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(G.map),i.clear());let $=G.getViewport(wt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=G.getFrustum(wt),y(_,M,zt,X,et,this.type)}G.isPointLightShadow!==!0&&this.type===Ha&&b(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,R,I)};function b(w,_){let M=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new hi(s.x,s.y,{format:lr,type:Pi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,M,d,v,null)}function E(w,_,M,F){let R=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,H=_.uuid,C=c[U];C===void 0&&(C={},c[U]=C);let z=C[H];z===void 0&&(z=R.clone(),C[H]=z,_.addEventListener("dispose",T)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,F===Ha?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=M}return R}function y(w,_,M,F,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ha)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let X=C.groups;for(let G=0,tt=X.length;G<tt;G++){let V=X[G],j=z[V.materialIndex];if(j&&j.visible){let et=E(w,j,F,I);w.onBeforeShadow(i,w,_,M,C,et,V),i.renderBufferDirect(M,null,C,et,w,V),w.onAfterShadow(i,w,_,M,C,et,V)}}}else if(z.visible){let X=E(w,z,F,I);w.onBeforeShadow(i,w,_,M,C,X,null),i.renderBufferDirect(M,null,C,X,w,null),w.onAfterShadow(i,w,_,M,C,X,null)}}let H=w.children;for(let C=0,z=H.length;C<z;C++)y(H[C],_,M,F,R,I)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let F=c[M],R=w.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function qE(i,t){function e(){let P=!1,Z=new We,q=null,ft=new We(0,0,0,0);return{setMask:function(at){q!==at&&!P&&(i.colorMask(at,at,at,at),q=at)},setLocked:function(at){P=at},setClear:function(at,ut,Ot,ae,st){st===!0&&(at*=ae,ut*=ae,Ot*=ae),Z.set(at,ut,Ot,ae),ft.equals(Z)===!1&&(i.clearColor(at,ut,Ot,ae),ft.copy(Z))},reset:function(){P=!1,q=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,q=null,ft=null,at=null;return{setReversed:function(ut){if(Z!==ut){let Ot=t.get("EXT_clip_control");ut?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Z=ut;let ae=at;at=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(ut){ut?yt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(ut){q!==ut&&!P&&(i.depthMask(ut),q=ut)},setFunc:function(ut){if(Z&&(ut=Yg[ut]),ft!==ut){switch(ut){case Yc:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case Qc:i.depthFunc(i.GREATER);break;case th:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=ut}},setLocked:function(ut){P=ut},setClear:function(ut){at!==ut&&(at=ut,Z&&(ut=1-ut),i.clearDepth(ut))},reset:function(){P=!1,q=null,ft=null,at=null,Z=!1}}}function s(){let P=!1,Z=null,q=null,ft=null,at=null,ut=null,Ot=null,ae=null,st=null;return{setTest:function(qt){P||(qt?yt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(qt){Z!==qt&&!P&&(i.stencilMask(qt),Z=qt)},setFunc:function(qt,re,St){(q!==qt||ft!==re||at!==St)&&(i.stencilFunc(qt,re,St),q=qt,ft=re,at=St)},setOp:function(qt,re,St){(ut!==qt||Ot!==re||ae!==St)&&(i.stencilOp(qt,re,St),ut=qt,Ot=re,ae=St)},setLocked:function(qt){P=qt},setClear:function(qt){st!==qt&&(i.clearStencil(qt),st=qt)},reset:function(){P=!1,Z=null,q=null,ft=null,at=null,ut=null,Ot=null,ae=null,st=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,E=null,y=null,T=null,w=null,_=null,M=new Ft(0,0,0),F=0,R=!1,I=null,U=null,H=null,C=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=tt>=1):V.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=tt>=2);let j=null,et={},wt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),$=new We().fromArray(wt),xt=new We().fromArray(zt);function At(P,Z,q,ft){let at=new Uint8Array(4),ut=i.createTexture();i.bindTexture(P,ut),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<q;Ot++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(Z+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ut}let Gt={};Gt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(wa),Tt(!1),mt(Cf),yt(i.CULL_FACE),ot(As);function yt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ht(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ne(P,Z){return u[P]!==Z?(i.bindFramebuffer(P,Z),u[P]=Z,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Z),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Xt(P,Z){let q=p,ft=!1;if(P){q=d.get(Z),q===void 0&&(q=[],d.set(Z,q));let at=P.textures;if(q.length!==at.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ot=at.length;ut<Ot;ut++)q[ut]=i.COLOR_ATTACHMENT0+ut;q.length=at.length,ft=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ft=!0);ft&&i.drawBuffers(q)}function se(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Vt={[Fr]:i.FUNC_ADD,[_g]:i.FUNC_SUBTRACT,[vg]:i.FUNC_REVERSE_SUBTRACT};Vt[xg]=i.MIN,Vt[yg]=i.MAX;let J={[Sg]:i.ZERO,[Mg]:i.ONE,[bg]:i.SRC_COLOR,[Lf]:i.SRC_ALPHA,[Cg]:i.SRC_ALPHA_SATURATE,[Ag]:i.DST_COLOR,[wg]:i.DST_ALPHA,[Eg]:i.ONE_MINUS_SRC_COLOR,[Df]:i.ONE_MINUS_SRC_ALPHA,[Rg]:i.ONE_MINUS_DST_COLOR,[Tg]:i.ONE_MINUS_DST_ALPHA,[Pg]:i.CONSTANT_COLOR,[Ig]:i.ONE_MINUS_CONSTANT_COLOR,[Lg]:i.CONSTANT_ALPHA,[Dg]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(P,Z,q,ft,at,ut,Ot,ae,st,qt){if(P===As){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),P!==gg){if(P!==g||qt!==R){if((b!==Fr||T!==Fr)&&(i.blendEquation(i.FUNC_ADD),b=Fr,T=Fr),qt)switch(P){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case Pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case If:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",P);break}else switch(P){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pf:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case If:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",P);break}E=null,y=null,w=null,_=null,M.set(0,0,0),F=0,g=P,R=qt}return}at=at||Z,ut=ut||q,Ot=Ot||ft,(Z!==b||at!==T)&&(i.blendEquationSeparate(Vt[Z],Vt[at]),b=Z,T=at),(q!==E||ft!==y||ut!==w||Ot!==_)&&(i.blendFuncSeparate(J[q],J[ft],J[ut],J[Ot]),E=q,y=ft,w=ut,_=Ot),(ae.equals(M)===!1||st!==F)&&(i.blendColor(ae.r,ae.g,ae.b,st),M.copy(ae),F=st),g=P,R=!1}function lt(P,Z){P.side===xn?Ht(i.CULL_FACE):yt(i.CULL_FACE);let q=P.side===Ci;Z&&(q=!q),Tt(q),P.blending===or&&P.transparent===!1?ot(As):ot(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ut(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function mt(P){P!==fg?(yt(i.CULL_FACE),P!==U&&(P===Cf?i.cullFace(i.BACK):P===pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),U=P}function te(P){P!==H&&(G&&i.lineWidth(P),H=P)}function Ut(P,Z,q){P?(yt(i.POLYGON_OFFSET_FILL),(C!==Z||z!==q)&&(C=Z,z=q,a.getReversed()&&(Z=-Z,q=-q),i.polygonOffset(Z,q))):Ht(i.POLYGON_OFFSET_FILL)}function de(P){P?yt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function fe(P){P===void 0&&(P=i.TEXTURE0+X-1),j!==P&&(i.activeTexture(P),j=P)}function be(P,Z,q){q===void 0&&(j===null?q=i.TEXTURE0+X-1:q=j);let ft=et[q];ft===void 0&&(ft={type:void 0,texture:void 0},et[q]=ft),(ft.type!==P||ft.texture!==Z)&&(j!==q&&(i.activeTexture(q),j=q),i.bindTexture(P,Z||Gt[P]),ft.type=P,ft.texture=Z)}function N(){let P=et[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function si(){try{i.compressedTexImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function gt(){try{i.texSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function jt(){try{i.texStorage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function B(){try{i.texImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function nt(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function Q(P,Z){f[P]!==Z&&(i.pixelStorei(P,Z),f[P]=Z)}function ht(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function _t(P){xt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),xt.copy(P))}function Y(P,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let ft=q.get(P);ft===void 0&&(ft=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ft,ft),q.set(P,ft))}function K(P,Z,q){let at=c.get(Z).get(P);l[at]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,q),l[at]=q)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,et={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,E=null,y=null,T=null,w=null,_=null,M=new Ft(0,0,0),F=0,R=!1,I=null,U=null,H=null,C=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ht,bindFramebuffer:Ne,drawBuffers:Xt,useProgram:se,setBlending:ot,setMaterial:lt,setFlipSided:Tt,setCullFace:mt,setLineWidth:te,setPolygonOffset:Ut,setScissorTest:de,activeTexture:fe,bindTexture:be,unbindTexture:N,compressedTexImage2D:si,compressedTexImage3D:he,texImage2D:x,texImage3D:B,pixelStorei:Q,getParameter:nt,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:jt,texStorage3D:A,texSubImage2D:Fe,texSubImage3D:gt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:$t,scissor:ht,viewport:_t,reset:dt}}function $E(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return m?new OffscreenCanvas(A,x):Wo("canvas")}function b(A,x,B){let nt=1,Q=jt(A);if((Q.width>B||Q.height>B)&&(nt=B/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ht=Math.floor(nt*Q.width),_t=Math.floor(nt*Q.height);u===void 0&&(u=g(ht,_t));let Y=x?g(ht,_t):u;return Y.width=ht,Y.height=_t,Y.getContext("2d").drawImage(A,0,0,ht,_t),Yt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+_t+")."),Y}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,x,B,nt,Q,ht=!1){if(A!==null){if(i[A]!==void 0)return i[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let _t;nt&&(_t=t.get("EXT_texture_norm16"),_t||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&_t&&(Y=_t.R16_EXT),B===i.SHORT&&_t&&(Y=_t.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&_t&&(Y=_t.RG16_EXT),B===i.SHORT&&_t&&(Y=_t.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&_t&&(Y=_t.RGB16_EXT),B===i.SHORT&&_t&&(Y=_t.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let K=ht?Vo:ue.getTransfer(Q);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=K===Ee?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&_t&&(Y=_t.RGBA16_EXT),B===i.SHORT&&_t&&(Y=_t.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(A,x){let B;return A?x===null||x===On||x===Br?B=i.DEPTH24_STENCIL8:x===yn?B=i.DEPTH32F_STENCIL8:x===Wa&&(B=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===On||x===Br?B=i.DEPTH_COMPONENT24:x===yn?B=i.DEPTH_COMPONENT32F:x===Wa&&(B=i.DEPTH_COMPONENT16),B}function M(A,x){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mi&&A.minFilter!==Ti?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function F(A){let x=new WeakRef(A);n.get(A).__ref=x,p.add(x),v.register(A,x,x)}function R(A){let x=n.get(A).__ref;x!==void 0&&(p.delete(x),v.unregister(x))}function I(A){H(A.target)}function U(A){C(A.target)}function H(A){A.removeEventListener("dispose",I),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function C(A){A.removeEventListener("dispose",U),R(A),tt(A)}function z(){for(let A of p){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):H(x))}p.clear(),f.clear()}function X(A){let x=n.get(A);if(x.__webglInit===void 0)return;let B=A.source,nt=d.get(B);if(nt){let Q=nt[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(A),Object.keys(nt).length===0&&d.delete(B)}n.remove(A)}function G(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let B=A.source,nt=d.get(B);delete nt[x.__cacheKey],a.memory.textures--}function tt(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&H(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ht=0;ht<x.__webglFramebuffer[Q].length;ht++)i.deleteFramebuffer(x.__webglFramebuffer[Q][ht]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=A.textures;for(let Q=0,ht=nt.length;Q<ht;Q++){let _t=n.get(nt[Q]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(A)}let V=0;function j(){V=0}function et(){return V}function wt(A){V=A}function zt(){let A=V;return A>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function xt(A,x){let B=n.get(A);if(A.isVideoTexture&&Qe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let nt=A.image;if(nt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(B,A,x);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function At(A,x){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){lt(B,A,x);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Gt(A,x){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){lt(B,A,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function yt(A,x){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Tt(B,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Ht={[Ta]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[eh]:i.MIRRORED_REPEAT},Ne={[Mi]:i.NEAREST,[Ug]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[Ti]:i.LINEAR,[Ih]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},Xt={[zg]:i.NEVER,[Vf]:i.ALWAYS,[Gg]:i.LESS,[Gf]:i.LEQUAL,[Hg]:i.EQUAL,[Hf]:i.GEQUAL,[Vg]:i.GREATER,[Wg]:i.NOTEQUAL};function se(A,x){if(x.type===yn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ti||x.magFilter===Ih||x.magFilter===wl||x.magFilter===Un||x.minFilter===Ti||x.minFilter===Ih||x.minFilter===wl||x.minFilter===Un)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ht[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ht[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ht[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ne[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ne[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Mi||x.minFilter!==wl&&x.minFilter!==Un||x.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Vt(A,x){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",I),F(x));let nt=x.source,Q=d.get(nt);Q===void 0&&(Q={},d.set(nt,Q));let ht=$(x);if(ht!==A.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ht].usedTimes++;let _t=Q[A.__cacheKey];_t!==void 0&&(Q[A.__cacheKey].usedTimes--,_t.usedTimes===0&&G(x)),A.__cacheKey=ht,A.__webglTexture=Q[ht].texture}return B}function J(A,x,B){return Math.floor(Math.floor(A/B)/x)}function ot(A,x,B,nt){let ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,nt,x.data);else{ht.sort((P,Z)=>P.start-Z.start);let _t=0;for(let P=1;P<ht.length;P++){let Z=ht[_t],q=ht[P],ft=Z.start+Z.count,at=J(q.start,x.width,4),ut=J(Z.start,x.width,4);q.start<=ft+1&&at===ut&&J(q.start+q.count-1,x.width,4)===at?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++_t,ht[_t]=q)}ht.length=_t+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,Z=ht.length;P<Z;P++){let q=ht[P],ft=Math.floor(q.start/4),at=Math.ceil(q.count/4),ut=ft%x.width,Ot=Math.floor(ft/x.width),ae=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(i.TEXTURE_2D,0,ut,Ot,ae,st,B,nt,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(A,x,B){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=Vt(A,x),ht=x.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+B);let _t=n.get(ht);if(ht.version!==_t.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=ue.getPrimaries(ue.workingColorSpace),qt=x.colorSpace===Cs?null:ue.getPrimaries(x.colorSpace),re=x.colorSpace===Cs||st===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=b(x.image,!1,s.maxTextureSize);K=$t(x,K);let dt=r.convert(x.format,x.colorSpace),P=r.convert(x.type),Z=w(x.internalFormat,dt,P,x.normalized,x.colorSpace,x.isVideoTexture);se(nt,x);let q,ft=x.mipmaps,at=x.isVideoTexture!==!0,ut=_t.__version===void 0||Q===!0,Ot=ht.dataReady,ae=M(x,K);if(x.isDepthTexture)Z=_(x.format===Rs,x.type),ut&&(at?e.texStorage2D(i.TEXTURE_2D,1,Z,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Z,K.width,K.height,0,dt,P,null));else if(x.isDataTexture)if(ft.length>0){at&&ut&&e.texStorage2D(i.TEXTURE_2D,ae,Z,ft[0].width,ft[0].height);for(let st=0,qt=ft.length;st<qt;st++)q=ft[st],at?Ot&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,dt,P,q.data):e.texImage2D(i.TEXTURE_2D,st,Z,q.width,q.height,0,dt,P,q.data);x.generateMipmaps=!1}else at?(ut&&e.texStorage2D(i.TEXTURE_2D,ae,Z,K.width,K.height),Ot&&ot(x,K,dt,P)):e.texImage2D(i.TEXTURE_2D,0,Z,K.width,K.height,0,dt,P,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){at&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Z,ft[0].width,ft[0].height,K.depth);for(let st=0,qt=ft.length;st<qt;st++)if(q=ft[st],x.format!==Bn)if(dt!==null)if(at){if(Ot)if(x.layerUpdates.size>0){let re=tp(q.width,q.height,x.format,x.type);for(let St of x.layerUpdates){let Ie=q.data.subarray(St*re/q.data.BYTES_PER_ELEMENT,(St+1)*re/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,St,q.width,q.height,1,dt,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,dt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Z,q.width,q.height,K.depth,0,q.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,dt,P,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Z,q.width,q.height,K.depth,0,dt,P,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(i.TEXTURE_2D,ae,Z,ft[0].width,ft[0].height);for(let st=0,qt=ft.length;st<qt;st++)q=ft[st],x.format!==Bn?dt!==null?at?Ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,dt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Z,q.width,q.height,0,q.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ot&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,dt,P,q.data):e.texImage2D(i.TEXTURE_2D,st,Z,q.width,q.height,0,dt,P,q.data)}else if(x.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Z,K.width,K.height,K.depth),Ot)if(x.layerUpdates.size>0){let st=tp(K.width,K.height,x.format,x.type);for(let qt of x.layerUpdates){let re=K.data.subarray(qt*st/K.data.BYTES_PER_ELEMENT,(qt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,K.width,K.height,1,dt,P,re)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,P,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,dt,P,K.data);else if(x.isData3DTexture)at?(ut&&e.texStorage3D(i.TEXTURE_3D,ae,Z,K.width,K.height,K.depth),Ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,P,K.data)):e.texImage3D(i.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,dt,P,K.data);else if(x.isFramebufferTexture){if(ut)if(at)e.texStorage2D(i.TEXTURE_2D,ae,Z,K.width,K.height);else{let st=K.width,qt=K.height;for(let re=0;re<ae;re++)e.texImage2D(i.TEXTURE_2D,re,Z,st,qt,0,dt,P,null),st>>=1,qt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),f.add(x),st.onpaint=qt=>{let re=qt.changedElements;for(let St of f)re.includes(St.image)&&(St.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let re=i.RGBA,St=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,St,Ie,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(at&&ut){let st=jt(ft[0]);e.texStorage2D(i.TEXTURE_2D,ae,Z,st.width,st.height)}for(let st=0,qt=ft.length;st<qt;st++)q=ft[st],at?Ot&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,dt,P,q):e.texImage2D(i.TEXTURE_2D,st,Z,dt,P,q);x.generateMipmaps=!1}else if(at){if(ut){let st=jt(K);e.texStorage2D(i.TEXTURE_2D,ae,Z,st.width,st.height)}Ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,P,K)}else e.texImage2D(i.TEXTURE_2D,0,Z,dt,P,K);E(x)&&x.mipmapsAutoUpdate===!0&&y(nt),_t.__version=ht.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Tt(A,x,B){if(x.image.length!==6)return;let nt=Vt(A,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let ht=n.get(Q);if(Q.version!==ht.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let _t=ue.getPrimaries(ue.workingColorSpace),Y=x.colorSpace===Cs?null:ue.getPrimaries(x.colorSpace),K=x.colorSpace===Cs||_t===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,Z=[];for(let St=0;St<6;St++)!dt&&!P?Z[St]=b(x.image[St],!0,s.maxCubemapSize):Z[St]=P?x.image[St].image:x.image[St],Z[St]=$t(x,Z[St]);let q=Z[0],ft=r.convert(x.format,x.colorSpace),at=r.convert(x.type),ut=w(x.internalFormat,ft,at,x.normalized,x.colorSpace),Ot=x.isVideoTexture!==!0,ae=ht.__version===void 0||nt===!0,st=Q.dataReady,qt=M(x,q);se(i.TEXTURE_CUBE_MAP,x);let re;if(x.isDepthTexture){if(ut=_(x.format===Rs,x.type),ae)if(Ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,q.width,q.height,0,ft,at,null)}else if(dt){Ot&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ut,q.width,q.height);for(let St=0;St<6;St++){re=Z[St].mipmaps;for(let Ie=0;Ie<re.length;Ie++){let xi=re[Ie];x.format!==Bn?ft!==null?Ot?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie,0,0,xi.width,xi.height,ft,xi.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie,ut,xi.width,xi.height,0,xi.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie,0,0,xi.width,xi.height,ft,at,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie,ut,xi.width,xi.height,0,ft,at,xi.data)}}}else{if(re=x.mipmaps,Ot&&ae){re.length>0&&qt++;let St=jt(Z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ut,St.width,St.height)}for(let St=0;St<6;St++)if(P){Ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Z[St].width,Z[St].height,ft,at,Z[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,Z[St].width,Z[St].height,0,ft,at,Z[St].data);for(let Ie=0;Ie<re.length;Ie++){let qs=re[Ie].image[St].image;Ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie+1,0,0,qs.width,qs.height,ft,at,qs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie+1,ut,qs.width,qs.height,0,ft,at,qs.data)}}else{Ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ft,at,Z[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,ft,at,Z[St]);for(let Ie=0;Ie<re.length;Ie++){let xi=re[Ie];Ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie+1,0,0,ft,at,xi.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ie+1,ut,ft,at,xi.image[St])}}}E(x)&&x.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ht.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function mt(A,x,B,nt,Q,ht){let _t=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),K=w(B.internalFormat,_t,Y,B.normalized,B.colorSpace),dt=n.get(x),P=n.get(B);if(P.__renderTarget=x,!dt.__hasExternalTextures){let Z=Math.max(1,x.width>>ht),q=Math.max(1,x.height>>ht);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,K,Z,q,x.depth,0,_t,Y,null):e.texImage2D(Q,ht,K,Z,q,0,_t,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),gt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,P.__webglTexture,0,Fe(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,P.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(A,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let nt=x.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ht=_(x.stencilBuffer,Q),_t=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(x),ht,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(x),ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,A)}else{let nt=x.textures;for(let Q=0;Q<nt.length;Q++){let ht=nt[Q],_t=r.convert(ht.format,ht.colorSpace),Y=r.convert(ht.type),K=w(ht.internalFormat,_t,Y,ht.normalized,ht.colorSpace);gt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(x),K,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(A,x,B){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let ht=nt?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ht.width!==x.width||ht.height!==x.height)&&(ht.width=x.width,ht.height=x.height,x.depthTexture.needsUpdate=!0),nt?yt(x.depthTexture,0):xt(x.depthTexture,0);let _t=Q.__webglTexture,Y=Fe(x),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,dt=x.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===bs)gt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,_t,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,_t,0);else if(x.depthTexture.format===Rs)gt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,_t,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(A){let x=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=nt}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)Ut(x.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ut(x.__webglFramebuffer[0],A,0):Ut(x.__webglFramebuffer,A,0);else if(B){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),te(x.__webglDepthbuffer[nt],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),te(x.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,x,B){let nt=n.get(A);x!==void 0&&mt(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&de(A)}function be(A){let x=A.texture,B=n.get(A),nt=n.get(x);A.addEventListener("dispose",U),F(A);let Q=A.textures,ht=A.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),ht){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let K=0;K<x.mipmaps.length;K++)B.__webglFramebuffer[Y][K]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Y=0,K=Q.length;Y<K;Y++){let dt=n.get(Q[Y]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&gt(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let K=Q[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let dt=r.convert(K.format,K.colorSpace),P=r.convert(K.type),Z=w(K.internalFormat,dt,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=Fe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),te(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),se(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)mt(B.__webglFramebuffer[Y][K],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else mt(B.__webglFramebuffer[Y],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(x)?y(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Y=0,K=Q.length;Y<K;Y++){let dt=Q[Y],P=n.get(dt),Z=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,P.__webglTexture),se(Z,dt),mt(B.__webglFramebuffer,A,dt,i.COLOR_ATTACHMENT0+Y,Z,0),E(dt)&&y(Z)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,nt.__webglTexture),se(Y,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)mt(B.__webglFramebuffer[K],A,x,i.COLOR_ATTACHMENT0,Y,K);else mt(B.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,Y,0);E(x)?y(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&de(A)}function N(A){let x=A.textures;for(let B=0,nt=x.length;B<nt;B++){let Q=x[B];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ht=T(A),_t=n.get(Q).__webglTexture;e.bindTexture(ht,_t),y(ht),e.unbindTexture()}}}let si=[];function he(A){if(A.samples>0){if(gt(A)===!1){let x=A.textures,B=A.width,nt=A.height,Q=i.COLOR_BUFFER_BIT,ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(A),Y=x.length>1;if(Y)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let P=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,Q,i.NEAREST),l===!0&&(si.length=0,si.push(i.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&si.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,si))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let P=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Fe(A){return Math.min(s.maxSamples,A.samples)}function gt(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Qe(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function $t(A,x){let B=A.colorSpace,nt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ho&&B!==Cs&&(ue.getTransfer(B)===Ee?(nt!==Bn||Q!==Ki)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",B)),x}function jt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=wt,this.setTexture2D=xt,this.setTexture2DArray=At,this.setTexture3D=Gt,this.setTextureCube=yt,this.rebindTextures=fe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=gt,this.dispose=z}function YE(i,t){function e(n,s=Cs){let r,a=ue.getTransfer(s);if(n===Ki)return i.UNSIGNED_BYTE;if(n===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ff)return i.BYTE;if(n===Uf)return i.SHORT;if(n===Wa)return i.UNSIGNED_SHORT;if(n===Lh)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===zf)return i.RGB;if(n===Bn)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===lr)return i.RG;if(n===Oh)return i.RG_INTEGER;if(n===Bh)return i.RGBA_INTEGER;if(n===Tl||n===Al||n===Rl||n===Cl)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kh||n===zh||n===Gh||n===Hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vh||n===Wh||n===Xh||n===qh||n===$h||n===Pl||n===Yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vh||n===Wh)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qh)return r.COMPRESSED_R11_EAC;if(n===$h)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pl)return r.COMPRESSED_RG11_EAC;if(n===Yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kh||n===Zh||n===jh||n===Jh||n===Qh||n===tu||n===eu||n===iu||n===nu||n===su||n===ru||n===au||n===ou||n===lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tu)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===su)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ru)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lu)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cu||n===hu||n===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cu)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===fu||n===Il||n===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===du)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var KE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZE=`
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

}`,pp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new el(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:KE,fragmentShader:ZE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mp=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new pp,g={},b=e.getContextAttributes(),E=null,y=null,T=[],w=[],_=new it,M=null,F=null,R=new Oi;R.viewport=new We;let I=new Oi;I.viewport=new We;let U=[R,I],H=new Th,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xt=T[$];return xt===void 0&&(xt=new La,T[$]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function($){let xt=T[$];return xt===void 0&&(xt=new La,T[$]=xt),xt.getGripSpace()},this.getHand=function($){let xt=T[$];return xt===void 0&&(xt=new La,T[$]=xt),xt.getHandSpace()};function X($){let xt=w.indexOf($.inputSource);if(xt===-1)return;let At=T[xt];At!==void 0&&(At.update($.inputSource,$.frame,c||a),At.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let $=0;$<T.length;$++){let xt=w[$];xt!==null&&(w[$]=null,T[$].disconnect(xt))}C=null,z=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Gt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?Rs:bs,Gt=b.stencil?Br:On);let Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hi(u.textureWidth,u.textureHeight,{format:Bn,type:Ki,depthTexture:new Ts(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hi(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt($){for(let xt=0;xt<$.removed.length;xt++){let At=$.removed[xt],Gt=w.indexOf(At);Gt>=0&&(w[Gt]=null,T[Gt].disconnect(At))}for(let xt=0;xt<$.added.length;xt++){let At=$.added[xt],Gt=w.indexOf(At);if(Gt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=w.length){w.push(At),Gt=Ht;break}else if(w[Ht]===null){w[Ht]=At,Gt=Ht;break}if(Gt===-1)break}let yt=T[Gt];yt&&yt.connect(At)}}function V($,xt){xt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xt=$.near,At=$.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),H.near=I.near=R.near=xt,H.far=I.far=R.far=At,(C!==H.near||z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,z=H.far),H.layers.mask=$.layers.mask|6,R.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let Gt=$.parent,yt=H.cameras;V(H,Gt);for(let Ht=0;Ht<yt.length;Ht++)V(yt[Ht],Gt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),j($,H,Gt)};function j($,xt,At){At===null?$.matrix.copy(xt.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(xt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xt.projectionMatrix),$.projectionMatrixInverse.copy(xt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ca*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function($){return g[$]};let et=null;function wt($,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Gt=!1;At.length!==H.cameras.length&&(H.cameras.length=0,Gt=!0);for(let Xt=0;Xt<At.length;Xt++){let se=At[Xt],Vt=null;if(d!==null)Vt=d.getViewport(se);else{let ot=f.getViewSubImage(u,se);Vt=ot.viewport,Xt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let J=U[Xt];J===void 0&&(J=new Oi,J.layers.enable(Xt),J.viewport=new We,U[Xt]=J),J.matrix.fromArray(se.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(se.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Xt===0&&(H.matrix.copy(J.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Gt===!0&&H.cameras.push(J)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Xt=f.getDepthInformation(At[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Xt=0;Xt<At.length;Xt++){let se=At[Xt].camera;if(se){let Vt=g[se];Vt||(Vt=new el,g[se]=Vt);let J=f.getCameraImage(se);Vt.sourceTexture=J}}}}for(let At=0;At<T.length;At++){let Gt=w[At],yt=T[At];Gt!==null&&yt!==void 0&&yt.update(Gt,xt,c||a)}et&&et($,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let zt=new E_;zt.setAnimationLoop(wt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},jE=new Ce,N_=new Qt;N_.set(-1,0,0,0,1,0,0,0,1);function JE(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ci&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ci&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),E=b.envMap,y=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(jE.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(N_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ci&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function QE(i,t,e,n){let s={},r={};function a(b,E){let y=E.program;n.uniformBlockBinding(b,y,s[b.id])}function o(b,E){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(b,T);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let E=i.createBuffer(),y=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],y=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=y.length;w<_;w++){let M=y[w];if(Array.isArray(M))for(let F=0,R=M.length;F<R;F++)h(M[F],w,F,T);else h(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,y,T){if(u(b,E,y,T)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let F=0;F<_.length;F++){let R=_[F],I=v(R,!0);f(R,b.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function f(b,E,y){typeof b=="number"||typeof b=="boolean"?E[y]=b:b.isMatrix3?(E[y]=b.elements[0],E[y+1]=b.elements[1],E[y+2]=b.elements[2],E[y+3]=0,E[y+4]=b.elements[3],E[y+5]=b.elements[4],E[y+6]=b.elements[5],E[y+7]=0,E[y+8]=b.elements[6],E[y+9]=b.elements[7],E[y+10]=b.elements[8],E[y+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-y),y):b.toArray(E,y)}function u(b,E,y,T){let w=b.value,_=E+"_"+y;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let M=T[_],F=!1;for(let R=0;R<w.length;R++)d(w[R],M,R)===!0&&(F=!0);return F}return d(w,T,_)}function d(b,E,y){if(E[y]===void 0)return typeof b=="number"||typeof b=="boolean"?E[y]=b:ArrayBuffer.isView(b)?E[y]=b.slice():E[y]=b.clone(),!0;{let T=E[y];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let E=b.uniforms,y=0,T=16;for(let _=0,M=E.length;_<M;_++){let F=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,I=F.length;R<I;R++){let U=F[R],H=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(E[_])||Array.isArray(U.value),z=y;for(let G=0,tt=H.length;G<tt;G++){let V=H[G],j=v(V,C),et=y%T,wt=et%j.boundary,zt=et+wt;y+=wt,zt!==0&&T-zt<j.storage&&(y+=T-zt),G===0&&(z=y),y+=j.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((y-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let w=y%T;return w>0&&(y+=T-w),b.__size=y,b.__cache={},this}function v(b,E){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let E=b.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var tw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function ew(){return ts===null&&(ts=new Zo(tw,16,16,lr,Pi),ts.name="DFG_LUT",ts.minFilter=Ti,ts.magFilter=Ti,ts.wrapS=qn,ts.wrapT=qn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var vu=class{constructor(t={}){let{canvas:e=Xg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ki}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Bh,Oh,Uh]),g=new Set([Ki,On,Wa,Br,Dh,Nh]),b=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],M=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,H=null,C=null,z=null;this._outputColorSpace=Ye;let X=0,G=0,tt=null,V=-1,j=null,et=new We,wt=new We,zt=null,$=new Ft(0),xt=0,At=e.width,Gt=e.height,yt=1,Ht=null,Ne=null,Xt=new We(0,0,At,Gt),se=new We(0,0,At,Gt),Vt=!1,J=new Qs,ot=new oh,lt=!1,Tt=!1,mt=new Ce,te=new L,Ut=new We,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function be(){return tt===null?yt:1}let N=n;function si(S,D){return e.getContext(S,D)}let he,Fe,gt,Qe,$t,jt,A,x,B,nt,Q,ht,_t,Y,K,dt,P,Z,q,ft,at,ut,Ot;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let D="webgl2";if(N=si(D,S),N===null)throw si(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(S){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+S.message),S}function ae(){he=new d3(N),he.init(),at=new YE(N,he),Fe=new e3(N,he,t,at),gt=new qE(N,he),Fe.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),H=N.createFramebuffer(),C=N.createFramebuffer(),z=N.createFramebuffer(),Qe=new m3(N),$t=new LE,jt=new $E(N,he,gt,$t,Fe,at,Qe),A=new u3(R),x=new _S(N),ut=new Qb(N,x),B=new f3(N,x,Qe,ut),nt=new _3(N,B,x,ut,Qe),Z=new g3(N,Fe,jt),K=new i3($t),Q=new IE(R,A,he,Fe,ut,K),ht=new JE(R,$t),_t=new NE,Y=new zE(he),P=new Jb(R,A,gt,nt,p,l),dt=new XE(R,nt,Fe),Ot=new QE(N,Qe,Fe,gt),q=new t3(N,he,Qe),ft=new p3(N,he,Qe),Qe.programs=Q.programs,R.capabilities=Fe,R.extensions=he,R.properties=$t,R.renderLists=_t,R.shadowMap=dt,R.state=gt,R.info=Qe}v!==Ki&&(F=new x3(v,e.width,e.height,o,s,r));let st=new mp(R,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){S!==void 0&&(yt=S,this.setSize(At,Gt,!1))},this.getSize=function(S){return S.set(At,Gt)},this.setSize=function(S,D,W=!0){if(st.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=S,Gt=D,e.width=Math.floor(S*yt),e.height=Math.floor(D*yt),W===!0&&(e.style.width=S+"px",e.style.height=D+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(At*yt,Gt*yt).floor()},this.setDrawingBufferSize=function(S,D,W){At=S,Gt=D,yt=W,e.width=Math.floor(S*W),e.height=Math.floor(D*W),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(v===Ki){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(Xt)},this.setViewport=function(S,D,W,O){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,D,W,O),gt.viewport(et.copy(Xt).multiplyScalar(be()).round())},this.getScissor=function(S){return S.copy(se)},this.setScissor=function(S,D,W,O){S.isVector4?se.set(S.x,S.y,S.z,S.w):se.set(S,D,W,O),gt.scissor(wt.copy(se).multiplyScalar(be()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(S){gt.setScissorTest(Vt=S)},this.setOpaqueSort=function(S){Ht=S},this.setTransparentSort=function(S){Ne=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,W=!0){let O=0;if(S){let k=!1;if(tt!==null){let vt=tt.texture.format;k=m.has(vt)}if(k){let vt=tt.texture.type,Rt=g.has(vt),pt=P.getClearColor(),Et=P.getClearAlpha(),Nt=pt.r,ee=pt.g,pe=pt.b;Rt?(b[0]=Nt,b[1]=ee,b[2]=pe,b[3]=Et,N.clearBufferuiv(N.COLOR,0,b)):(E[0]=Nt,E[1]=ee,E[2]=pe,E[3]=Et,N.clearBufferiv(N.COLOR,0,E))}else O|=N.COLOR_BUFFER_BIT}D&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P.dispose(),_t.dispose(),Y.dispose(),jt.dispose(),$t.dispose(),A.dispose(),nt.dispose(),B.dispose(),ut.dispose(),Ot.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",v0),st.removeEventListener("sessionend",x0),Mr.stop()};function qt(S){S.preventDefault(),Xo("WebGLRenderer: Context Lost."),I=!0}function re(){Xo("WebGLRenderer: Context Restored."),I=!1;let S=Qe.autoReset,D=dt.enabled,W=dt.autoUpdate,O=dt.needsUpdate,k=dt.type;ae(),Qe.autoReset=S,dt.enabled=D,dt.autoUpdate=W,dt.needsUpdate=O,dt.type=k}function St(S){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ie(S){let D=S.target;D.removeEventListener("dispose",Ie),xi(D)}function xi(S){qs(S),$t.remove(S)}function qs(S){let D=$t.get(S).programs;D!==void 0&&(D.forEach(function(W){Q.releaseProgram(W)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,W,O,k,vt){D===null&&(D=de);let Rt=k.isMesh&&k.matrixWorld.determinantAffine()<0,pt=Wy(S,D,W,O,k);gt.setMaterial(O,Rt);let Et=W.index,Nt=1;if(O.wireframe===!0){if(Et=B.getWireframeAttribute(W),Et===void 0)return;Nt=2}let ee=W.drawRange,pe=W.attributes.position,Pt=ee.start*Nt,me=(ee.start+ee.count)*Nt;vt!==null&&(Pt=Math.max(Pt,vt.start*Nt),me=Math.min(me,(vt.start+vt.count)*Nt)),Et!==null?(Pt=Math.max(Pt,0),me=Math.min(me,Et.count)):pe!=null&&(Pt=Math.max(Pt,0),me=Math.min(me,pe.count));let ri=me-Pt;if(ri<0||ri===1/0)return;ut.setup(k,O,pt,W,Et);let Be,Ue=q;if(Et!==null&&(Be=x.get(Et),Ue=ft,Ue.setIndex(Be)),k.isMesh)O.wireframe===!0?(gt.setLineWidth(O.wireframeLinewidth*be()),Ue.setMode(N.LINES)):Ue.setMode(N.TRIANGLES);else if(k.isLine){let Di=O.linewidth;Di===void 0&&(Di=1),gt.setLineWidth(Di*be()),k.isLineSegments?Ue.setMode(N.LINES):k.isLineLoop?Ue.setMode(N.LINE_LOOP):Ue.setMode(N.LINE_STRIP)}else k.isPoints?Ue.setMode(N.POINTS):k.isSprite&&Ue.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Di=k._multiDrawStarts,It=k._multiDrawCounts,zi=k._multiDrawCount,Re=Et?x.get(Et).bytesPerElement:1,br=$t.get(O).currentProgram.getUniforms();for(let Ni=0;Ni<zi;Ni++)br.setValue(N,"_gl_DrawID",Ni),Ue.render(Di[Ni]/Re,It[Ni])}else if(k.isInstancedMesh)Ue.renderInstances(Pt,ri,k.count);else if(W.isInstancedBufferGeometry){let Di=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,Di);Ue.renderInstances(Pt,ri,It)}else Ue.render(Pt,ri)};function _0(S,D,W,O){U!==null&&S.isNodeMaterial&&U.setObject(O,S),lt===!0&&K.setState(S,W,!1),S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=Ci,S.needsUpdate=!0,To(S,D,O),S.side=ar,S.needsUpdate=!0,To(S,D,O),S.side=xn):To(S,D,O)}this.compile=function(S,D,W=null){W===null&&(W=S),U!==null&&U.renderStart(S,D,W),w=Y.get(W),w.init(D),M.push(w),W.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),S!==W&&S.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Tt=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Tt),lt===!0&&K.setGlobalState(this.clippingPlanes,D),U!==null&&dt.render(w.state.shadowsArray,W,D);let O=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vt=k.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let pt=vt[Rt];_0(pt,W,D,k),O.add(pt)}else _0(vt,W,D,k),O.add(vt)}),w=M.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(S,D,W=null){let O=this.compile(S,D,W);return new Promise(k=>{function vt(){if(O.forEach(function(Rt){let Et=$t.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&O.delete(Rt)}),O.size===0){k(S);return}setTimeout(vt,10)}he.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Hd=null;function Hy(S){Hd&&Hd(S)}function v0(){Mr.stop()}function x0(){Mr.start()}let Mr=new E_;Mr.setAnimationLoop(Hy),typeof self<"u"&&Mr.setContext(self),this.setAnimationLoop=function(S){Hd=S,st.setAnimationLoop(S),S===null?Mr.stop():Mr.start()},st.addEventListener("sessionstart",v0),st.addEventListener("sessionend",x0),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(S,D);let W=st.enabled===!0&&st.isPresenting===!0,O=F!==null&&(tt===null||W)&&F.begin(R,tt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,tt),w=Y.get(S,M.length),w.init(D),w.state.textureUnits=jt.getTextureUnits(),M.push(w),mt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ot.setFromArrayCamera(D):J.setFromProjectionMatrix(mt,_n,D.reversedDepth),Tt=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Tt),T=_t.get(S,_.length),T.init(),_.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&Vd(Rt,D,-1/0,R.sortObjects)}Vd(S,D,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ht,Ne),fe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,fe&&P.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),lt===!0&&K.beginShadows();let k=w.state.shadowsArray;if(dt.render(k,S,D),lt===!0&&K.endShadows(),(O&&F.hasRenderPass())===!1){let Rt=T.opaque,pt=T.transmissive;if(w.setupLights(),D.isArrayCamera){let Et=D.cameras;if(pt.length>0)for(let Nt=0,ee=Et.length;Nt<ee;Nt++){let pe=Et[Nt];S0(Rt,pt,S,pe)}fe&&P.render(S);for(let Nt=0,ee=Et.length;Nt<ee;Nt++){let pe=Et[Nt];y0(T,S,pe,pe.viewport)}}else pt.length>0&&S0(Rt,pt,S,D),fe&&P.render(S),y0(T,S,D)}tt!==null&&G===0&&(jt.updateMultisampleRenderTarget(tt),jt.updateRenderTargetMipmap(tt)),O&&F.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),ut.resetDefaultState(),V=-1,j=null,M.pop(),M.length>0?(w=M[M.length-1],jt.setTextureUnits(w.state.textureUnits),lt===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function Vd(S,D,W,O){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Rt=D.isArrayCamera?ot:J;if(!S.frustumCulled||S.intersectsFrustum(Rt)){O&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(mt);let pt=nt.update(S),Et=S.material;Et.visible&&T.push(S,pt,Et,W,Ut.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Rt=D.isArrayCamera?ot:J;if(!S.frustumCulled||S.intersectsFrustum(Rt)){let pt=nt.update(S),Et=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ut.copy(pt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(mt)),Array.isArray(Et)){let Nt=pt.groups;for(let ee=0,pe=Nt.length;ee<pe;ee++){let Pt=Nt[ee],me=Et[Pt.materialIndex];me&&me.visible&&T.push(S,pt,me,W,Ut.z,Pt,D)}}else Et.visible&&T.push(S,pt,Et,W,Ut.z,null,D)}}}let vt=S.children;for(let Rt=0,pt=vt.length;Rt<pt;Rt++)Vd(vt[Rt],D,W,O)}function y0(S,D,W,O){let{opaque:k,transmissive:vt,transparent:Rt}=S;w.setupLightsView(W),lt===!0&&K.setGlobalState(R.clippingPlanes,W),O&&gt.viewport(et.copy(O)),k.length>0&&gc(k,D,W),vt.length>0&&gc(vt,D,W),Rt.length>0&&gc(Rt,D,W),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function S0(S,D,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let Pt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new hi(1,1,{generateMipmaps:!0,type:Pt?Pi:Ki,minFilter:Un,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let vt=w.state.transmissionRenderTarget[O.id],Rt=O.viewport||et;vt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor($),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),fe&&P.render(W);let ee=R.toneMapping;R.toneMapping=Qn;let pe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),lt===!0&&K.setGlobalState(R.clippingPlanes,O),gc(S,W,O),jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let me=0,ri=D.length;me<ri;me++){let Be=D[me],{object:Ue,geometry:Di,material:It,group:zi}=Be;if(It.side===xn&&Ue.layers.test(O.layers)){let Re=It.side;It.side=Ci,It.needsUpdate=!0,M0(Ue,W,O,Di,It,zi),It.side=Re,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt))}R.setRenderTarget(pt,Et,Nt),R.setClearColor($,xt),pe!==void 0&&(O.viewport=pe),R.toneMapping=ee}function gc(S,D,W){let O=D.isScene===!0?D.overrideMaterial:null;for(let k=0,vt=S.length;k<vt;k++){let Rt=S[k],{object:pt,geometry:Et,group:Nt}=Rt,ee=Rt.material;ee.allowOverride===!0&&O!==null&&(ee=O),pt.layers.test(W.layers)&&M0(pt,D,W,Et,ee,Nt)}}function M0(S,D,W,O,k,vt){U!==null&&k.isNodeMaterial&&U.setObject(S,k),S.onBeforeRender(R,D,W,O,k,vt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(R,D,W,O,S,vt),k.transparent===!0&&k.side===xn&&k.forceSinglePass===!1?(k.side=Ci,k.needsUpdate=!0,R.renderBufferDirect(W,D,O,k,S,vt),k.side=ar,k.needsUpdate=!0,R.renderBufferDirect(W,D,O,k,S,vt),k.side=xn):R.renderBufferDirect(W,D,O,k,S,vt),S.onAfterRender(R,D,W,O,k,vt)}function b0(S){let D=0;for(let W of S)W.texture!==null&&D++;return D}function To(S,D,W){D.isScene!==!0&&(D=de);let O=$t.get(S),k=w.state.lights,vt=w.state.shadowsArray,Rt=k.state.version,pt=Q.getParameters(S,k.state,vt,D,W,w.state.lightProbeGridArray),Et=Q.getProgramCacheKey(pt),Nt=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;let ee=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=A.get(S.envMap||O.environment,ee),O.envMapRotation=O.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Ie),Nt=new Map,O.programs=Nt,O.programVariants=new Map);let pe=Nt.get(Et);if(pe!==void 0){if(O.currentProgram===pe&&O.lightsStateVersion===Rt)return w0(S,pt),pe}else pt.uniforms=Q.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,W,pt),S.onBeforeCompile(pt,R),pe=Q.acquireProgram(pt,Et),Nt.set(Et,pe),O.uniforms=pt.uniforms;let Pt=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=K.uniform),w0(S,pt),O.needsLights=qy(S),O.lightsStateVersion=Rt,O.needsLights&&(Pt.ambientLightColor.value=k.state.ambient,Pt.lightProbe.value=k.state.probe,Pt.sunLights.value=k.state.sun,Pt.sunLightShadows.value=k.state.sunShadow,Pt.directionalLights.value=k.state.directional,Pt.directionalLightShadows.value=k.state.directionalShadow,Pt.spotLights.value=k.state.spot,Pt.spotLightShadows.value=k.state.spotShadow,Pt.rectAreaLights.value=k.state.rectArea,Pt.ltc_1.value=k.state.rectAreaLTC1,Pt.ltc_2.value=k.state.rectAreaLTC2,Pt.pointLights.value=k.state.point,Pt.pointLightShadows.value=k.state.pointShadow,Pt.hemisphereLights.value=k.state.hemi,Pt.sunShadowMatrix.value=k.state.sunShadowMatrix,Pt.sunShadowCascade.value=k.state.sunShadowCascade,Pt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pt.spotLightMatrix.value=k.state.spotLightMatrix,Pt.spotLightMap.value=k.state.spotLightMap,Pt.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=b0(w.state.lightProbeGridArray),O.currentProgram=pe,O.uniformsList=null,pe}function Vy(S,D,W,O,k){let vt=$t.get(S),Rt=vt.currentProgram.id+","+O+","+k,pt=vt.programVariants.get(Rt);return pt===void 0?(pt=To(S,D,W),vt.programVariants.set(Rt,pt)):(vt.currentProgram=pt,vt.uniformsList=null,vt.outputColorSpace=O,vt.toneMapping=k),pt}function E0(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Xa.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function w0(S,D){let W=$t.get(S);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Wy(S,D,W,O,k){D.isScene!==!0&&(D=de),jt.resetTextureUnits();let vt=D.fog,Rt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,pt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ue.workingColorSpace,Et=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Nt=A.get(O.envMap||Rt,Et),ee=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pe=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Pt=!!W.morphAttributes.position,me=!!W.morphAttributes.normal,ri=!!W.morphAttributes.color,Be=Qn;O.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Di=Ue!==void 0?Ue.length:0,It=$t.get(O),zi=w.state.lights;if(lt===!0&&(Tt===!0||S!==j)){let $e=S===j&&O.id===V;K.setState(O,S,$e)}let Re=!1,br=!1;O.version===It.__version?It.needsLights&&It.lightsStateVersion!==zi.state.version||k.isBatchedMesh&&It.batching===!1||!k.isBatchedMesh&&It.batching===!0||k.isBatchedMesh&&It.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&It.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&It.instancing===!1||!k.isInstancedMesh&&It.instancing===!0||k.isSkinnedMesh&&It.skinning===!1||!k.isSkinnedMesh&&It.skinning===!0||k.isInstancedMesh&&It.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&It.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&It.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&It.instancingMorph===!1&&k.morphTexture!==null||It.envMap!==Nt||O.fog===!0&&It.fog!==vt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==K.numPlanes||It.numIntersection!==K.numIntersection)||It.vertexAlphas!==ee||It.vertexTangents!==pe||It.morphTargets!==Pt||It.morphNormals!==me||It.morphColors!==ri||It.morphTargetsCount!==Di||It.numLightProbeGrids!==b0(w.state.lightProbeGridArray)?Re=!0:(It.outputColorSpace!==pt||It.toneMapping!==Be)&&(br=!0):(Re=!0,It.__version=O.version);let Ni=It.currentProgram;(Re===!0||br===!0)&&(Ni=br===!0?Vy(O,D,k,pt,Be):To(O,D,k),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Ni,It));let _c=!1,$s=!1,Er=!1,ye=Ni.getUniforms(),wi=It.uniforms;if(gt.useProgram(Ni.program)&&(_c=!0,$s=!0,Er=!0),O.id!==V&&(V=O.id,$s=!0),_c||j!==S){gt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ye.setValue(N,"projectionMatrix",S.projectionMatrix),ye.setValue(N,"viewMatrix",S.matrixWorldInverse);let yi=ye.map.cameraPosition;yi!==void 0&&yi.setValue(N,te.setFromMatrixPosition(S.matrixWorld)),Fe.logarithmicDepthBuffer&&ye.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ye.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,$s=!0,Er=!0)}if(It.needsLights&&(zi.state.sunShadowMap.length>0&&ye.setValue(N,"sunShadowMap",zi.state.sunShadowMap,jt),zi.state.directionalShadowMap.length>0&&ye.setValue(N,"directionalShadowMap",zi.state.directionalShadowMap,jt),zi.state.spotShadowMap.length>0&&ye.setValue(N,"spotShadowMap",zi.state.spotShadowMap,jt),zi.state.pointShadowMap.length>0&&ye.setValue(N,"pointShadowMap",zi.state.pointShadowMap,jt)),k.isSkinnedMesh){ye.setOptional(N,k,"bindMatrix"),ye.setOptional(N,k,"bindMatrixInverse");let $e=k.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ye.setValue(N,"boneTexture",$e.boneTexture,jt))}k.isBatchedMesh&&(ye.setOptional(N,k,"batchingTexture"),ye.setValue(N,"batchingTexture",k._matricesTexture,jt),ye.setOptional(N,k,"batchingIdTexture"),ye.setValue(N,"batchingIdTexture",k._indirectTexture,jt),ye.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&ye.setValue(N,"batchingColorTexture",k._colorsTexture,jt));let Rn=W.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Z.update(k,W,Ni),($s||It.receiveShadow!==k.receiveShadow)&&(It.receiveShadow=k.receiveShadow,ye.setValue(N,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(wi.envMapIntensity.value=D.environmentIntensity),wi.dfgLUT!==void 0&&(wi.dfgLUT.value=ew()),$s){if(ye.setValue(N,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Xy(wi,Er),vt&&O.fog===!0&&ht.refreshFogUniforms(wi,vt),ht.refreshMaterialUniforms(wi,O,yt,Gt,w.state.transmissionRenderTarget[S.id]),It.needsLights&&It.numLightProbeGrids>0){let $e=y,yi=0;for(let ms of w.state.lightProbeGridArray)ms.texture!==null&&($e.textures[yi]=ms.texture,$e.min[yi]=ms.boundingBox.min,$e.max[yi]=ms.boundingBox.max,$e.resolution[yi]=ms.resolution,yi++);for(let ms in $e)$e[ms].length=yi;wi.probesSH.value=$e.textures,wi.probesMin.value=$e.min,wi.probesMax.value=$e.max,wi.probesResolution.value=$e.resolution}Xa.upload(N,E0(It),wi,jt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Xa.upload(N,E0(It),wi,jt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ye.setValue(N,"center",k.center),ye.setValue(N,"modelViewMatrix",k.modelViewMatrix),ye.setValue(N,"normalMatrix",k.normalMatrix),ye.setValue(N,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){let $e=O.uniformsGroups;for(let yi=0,ms=$e.length;yi<ms;yi++){let A0=$e[yi];Ot.update(A0,Ni),Ot.bind(A0,Ni)}}return Ni}function Xy(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function qy(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(S,D,W){let O=$t.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),$t.get(S.texture).__webglTexture=D,$t.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let W=$t.get(S);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,W=0){tt=S,X=D,G=W;let O=null,k=!1,vt=!1;if(S){let pt=$t.get(S);if(pt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(N.FRAMEBUFFER,pt.__webglFramebuffer),et.copy(S.viewport),wt.copy(S.scissor),zt=S.scissorTest,gt.viewport(et),gt.scissor(wt),gt.setScissorTest(zt),V=-1;return}else if(pt.__webglFramebuffer===void 0)jt.setupRenderTarget(S);else if(pt.__hasExternalTextures)jt.rebindTextures(S,$t.get(S.texture).__webglTexture,$t.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ee=S.depthTexture;if(pt.__boundDepthTexture!==ee){if(ee!==null&&$t.has(ee)&&(S.width!==ee.image.width||S.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(S)}}let Et=S.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Nt=$t.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Nt[D])?O=Nt[D][W]:O=Nt[D],k=!0):S.samples>0&&jt.useMultisampledRTT(S)===!1?O=$t.get(S).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[W]:O=Nt,et.copy(S.viewport),wt.copy(S.scissor),zt=S.scissorTest}else et.copy(Xt).multiplyScalar(yt).floor(),wt.copy(se).multiplyScalar(yt).floor(),zt=Vt;if(W!==0&&(O=H),gt.bindFramebuffer(N.FRAMEBUFFER,O)&&gt.drawBuffers(S,O),gt.viewport(et),gt.scissor(wt),gt.setScissorTest(zt),k){let pt=$t.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,W)}else if(vt){let pt=D;for(let Et=0;Et<S.textures.length;Et++){let Nt=$t.get(S.textures[Et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,W,pt)}}else if(S!==null&&W!==0){let pt=$t.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,W)}V=-1};function T0(S){let D=$t.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Fe.textureFormatReadable(S.format),D.__typeReadable=Fe.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,W,O,k,vt,Rt,pt=0){if(!(S&&S.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=$t.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et){gt.bindFramebuffer(N.FRAMEBUFFER,Et);try{let Nt=S.textures[pt],ee=Nt.format,pe=Nt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Pt=T0(Nt);if(Pt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-O&&W>=0&&W<=S.height-k&&N.readPixels(D,W,O,k,at.convert(ee),at.convert(pe),vt)}finally{let Nt=tt!==null?$t.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(S,D,W,O,k,vt,Rt,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=$t.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et)if(D>=0&&D<=S.width-O&&W>=0&&W<=S.height-k){gt.bindFramebuffer(N.FRAMEBUFFER,Et);let Nt=S.textures[pt],ee=Nt.format,pe=Nt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Pt=T0(Nt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(D,W,O,k,at.convert(ee),at.convert(pe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let ri=tt!==null?$t.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,ri);let Be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $g(N,Be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(me),N.deleteSync(Be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,W=0){let O=Math.pow(2,-W),k=Math.floor(S.image.width*O),vt=Math.floor(S.image.height*O),Rt=D!==null?D.x:0,pt=D!==null?D.y:0;jt.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Rt,pt,k,vt),gt.unbindTexture()},this.copyTextureToTexture=function(S,D,W=null,O=null,k=0,vt=0){let Rt,pt,Et,Nt,ee,pe,Pt,me,ri,Be=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(W!==null)Rt=W.max.x-W.min.x,pt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,ee=W.min.y,pe=W.isBox3?W.min.z:0;else{let ye=Math.pow(2,-k);Rt=Math.floor(Be.width*ye),pt=Math.floor(Be.height*ye),S.isDataArrayTexture?Et=Be.depth:S.isData3DTexture?Et=Math.floor(Be.depth*ye):Et=1,Nt=0,ee=0,pe=0}O!==null?(Pt=O.x,me=O.y,ri=O.z):(Pt=0,me=0,ri=0);let Ue=at.convert(D.format),Di=at.convert(D.type),It;D.isData3DTexture?(jt.setTexture3D(D,0),It=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(jt.setTexture2DArray(D,0),It=N.TEXTURE_2D_ARRAY):(jt.setTexture2D(D,0),It=N.TEXTURE_2D),gt.activeTexture(N.TEXTURE0),gt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),gt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),gt.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let zi=gt.getParameter(N.UNPACK_ROW_LENGTH),Re=gt.getParameter(N.UNPACK_IMAGE_HEIGHT),br=gt.getParameter(N.UNPACK_SKIP_PIXELS),Ni=gt.getParameter(N.UNPACK_SKIP_ROWS),_c=gt.getParameter(N.UNPACK_SKIP_IMAGES);gt.pixelStorei(N.UNPACK_ROW_LENGTH,Be.width),gt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Be.height),gt.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),gt.pixelStorei(N.UNPACK_SKIP_ROWS,ee),gt.pixelStorei(N.UNPACK_SKIP_IMAGES,pe);let $s=S.isDataArrayTexture||S.isData3DTexture,Er=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let ye=$t.get(S),wi=$t.get(D),Rn=$t.get(ye.__renderTarget),$e=$t.get(wi.__renderTarget);gt.bindFramebuffer(N.READ_FRAMEBUFFER,Rn.__webglFramebuffer),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let yi=0;yi<Et;yi++)$s&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.get(S).__webglTexture,k,pe+yi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.get(D).__webglTexture,vt,ri+yi)),N.blitFramebuffer(Nt,ee,Nt+Rt,ee+pt,Pt,me,Pt+Rt,me+pt,N.DEPTH_BUFFER_BIT,N.NEAREST);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||$t.has(S)){let ye=$t.get(S),wi=$t.get(D);gt.bindFramebuffer(N.READ_FRAMEBUFFER,C),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let Rn=0;Rn<Et;Rn++)$s?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.__webglTexture,k,pe+Rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ye.__webglTexture,k),Er?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wi.__webglTexture,vt,ri+Rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wi.__webglTexture,vt),k!==0?N.blitFramebuffer(Nt,ee,Nt+Rt,ee+pt,Pt,me,Pt+Rt,me+pt,N.COLOR_BUFFER_BIT,N.NEAREST):Er?N.copyTexSubImage3D(It,vt,Pt,me,ri+Rn,Nt,ee,Rt,pt):N.copyTexSubImage2D(It,vt,Pt,me,Nt,ee,Rt,pt);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Er?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(It,vt,Pt,me,ri,Rt,pt,Et,Ue,Di,Be.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(It,vt,Pt,me,ri,Rt,pt,Et,Ue,Be.data):N.texSubImage3D(It,vt,Pt,me,ri,Rt,pt,Et,Ue,Di,Be):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,Pt,me,Rt,pt,Ue,Di,Be.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,Pt,me,Be.width,Be.height,Ue,Be.data):N.texSubImage2D(N.TEXTURE_2D,vt,Pt,me,Rt,pt,Ue,Di,Be);gt.pixelStorei(N.UNPACK_ROW_LENGTH,zi),gt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re),gt.pixelStorei(N.UNPACK_SKIP_PIXELS,br),gt.pixelStorei(N.UNPACK_SKIP_ROWS,Ni),gt.pixelStorei(N.UNPACK_SKIP_IMAGES,_c),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(It),gt.unbindTexture()},this.initRenderTarget=function(S){$t.get(S).__webglFramebuffer===void 0&&jt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?jt.setTextureCube(S,0):S.isData3DTexture?jt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?jt.setTexture2DArray(S,0):jt.setTexture2D(S,0),gt.unbindTexture()},this.resetState=function(){X=0,G=0,tt=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iw=new Dr(-1,1,1,-1,0,1),gp=class extends ti{constructor(){super(),this.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Le([0,2,0,0,2,0],2))}},nw=new gp,cr=class{constructor(t){this._mesh=new Jt(nw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Su=class extends ln{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Is.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kl=class extends ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Mu=class extends ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var bu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Su(Ya),this.copyPass.material.blending=As,this.timer=new gl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}kl!==void 0&&(a instanceof kl?n=!0:a instanceof Mu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Eu=class extends ln{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ft}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var F_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ka=class i extends ln{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(r,a,{type:Pi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new hi(r,a,{type:Pi,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new hi(r,a,{type:Pi,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=F_;this.highPassUniforms=Is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(Ya.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,premultipliedAlpha:!0,blending:di,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new bi,this._fsQuad=new cr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ka.BlurDirectionX=new it(1,0);Ka.BlurDirectionY=new it(0,1);var zl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var wu=class extends ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=Is.clone(zl.uniforms),this.material=new Ba({name:zl.name,uniforms:this.uniforms,vertexShader:zl.vertexShader,fragmentShader:zl.fragmentShader}),this._fsQuad=new cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===El?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ml&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var U_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,O_=`
precision highp float;

uniform vec2  uResolution;
uniform float uTime;
uniform vec2  uPointer;
uniform float uMood;    // 0 极光 / 1 雪夜 / 2 暖星
uniform float uGalaxy;  // 0..1 爆散程度
varying vec2  vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

vec3 auroraA() {
  if (uMood < 0.5) return vec3(0.13, 0.98, 0.82);
  if (uMood < 1.5) return vec3(0.62, 0.46, 1.00);
  return vec3(1.00, 0.80, 0.42);
}
vec3 auroraB() {
  if (uMood < 0.5) return vec3(0.14, 0.42, 1.00);
  if (uMood < 1.5) return vec3(1.00, 0.30, 0.58);
  return vec3(1.00, 0.54, 0.22);
}

// 一条极光飘带
float auroraBand(float x, float y, float seed, float speed, float freq, out float curtain) {
  float center = 0.585
    + 0.105 * sin(x * freq * 3.0 + seed + uTime * speed * 0.55)
    + 0.058 * sin(x * freq * 7.3 - uTime * speed * 0.85 + seed * 2.3)
    + 0.024 * sin(x * freq * 17.0 + uTime * speed * 1.25 + seed * 4.1);
  float d = y - center;
  float body = exp(-d * d * 110.0);
  float core = exp(-d * d * 900.0);
  curtain = fbm(vec2(x * 7.0 + seed * 3.0 - uTime * 0.10, y * 2.6 - uTime * 0.04));
  float streak = smoothstep(0.22, 0.78, curtain);
  // 大尺度明暗：让飘带时断时续，而不是一整条均匀亮带
  float region = smoothstep(0.05, 0.74, fbm(vec2(x * 2.1 + seed * 5.0, seed * 3.7 + uTime * 0.03)));
  float vertical = 0.62 + 0.52 * vnoise(vec2(x * 130.0 + seed, y * 6.0 + uTime * 0.15));
  float mask = smoothstep(0.30, 0.50, y) * smoothstep(1.02, 0.72, y);
  return (body * 0.52 + core * 1.05) * (0.26 + 1.15 * streak) * vertical * region * mask;
}

// 雪山山脊（尖峰）
float ridge(float x, float seed) {
  float h = 0.0;
  h += 0.10 * pow(abs(sin(x * 2.35 + seed * 1.7)), 1.5);
  h += 0.062 * pow(abs(sin(x * 4.95 + seed * 3.1)), 1.7);
  h += 0.030 * pow(abs(sin(x * 10.3 + seed * 5.7)), 1.9);
  h += 0.040 * (vnoise(vec2(x * 4.2 + seed * 2.0, seed * 3.0)) - 0.5);
  h += 0.022 * (vnoise(vec2(x * 13.0 + seed, seed * 7.0)) - 0.5);
  return h - 0.09;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 col = vec3(0.0);

  // 视差
  float px = uPointer.x * 0.012;
  float py = uPointer.y * 0.008;
  vec2 p = vec2(uv.x + px, uv.y + py);

  // ── 夜空底色 ────────────────────────────────
  vec3 skyTop = uMood < 0.5 ? vec3(0.004, 0.010, 0.030)
             : uMood < 1.5 ? vec3(0.012, 0.006, 0.034)
             : vec3(0.016, 0.010, 0.022);
  vec3 skyHor = uMood < 0.5 ? vec3(0.028, 0.072, 0.145)
             : uMood < 1.5 ? vec3(0.105, 0.055, 0.175)
             : vec3(0.155, 0.090, 0.048);
  col = mix(skyHor, skyTop, smoothstep(0.10, 0.92, uv.y));

  // 地平线余光
  float haze = exp(-pow((uv.y - 0.30) * 4.6, 2.0));
  col += mix(auroraA(), auroraB(), 0.42) * haze * 0.03;
  col += vec3(0.06, 0.14, 0.24) * haze * 0.07;

  // ── 极光 ──────────────────────────────────
  float curtainA, curtainB, curtainC;
  float a1 = auroraBand(p.x, p.y - 0.105, 1.0, 0.55, 1.0, curtainA);
  float a2 = auroraBand(p.x * 0.92 + 0.22, p.y - 0.015, 4.7, 0.34, 1.45, curtainB);
  float a3 = auroraBand(p.x * 1.15 - 0.10, p.y - 0.175, 9.3, 0.22, 0.72, curtainC);

  vec3 cA = mix(auroraA(), auroraB(), smoothstep(0.15, 0.95, curtainA));
  vec3 cB = mix(auroraB(), auroraA(), smoothstep(0.10, 0.90, curtainB));
  vec3 cC = mix(auroraA(), auroraB(), smoothstep(0.30, 0.85, curtainC));

  col += cA * a1 * (0.95 + 0.14 * uGalaxy);
  col += cB * a2 * 0.62;
  col += cC * a3 * 0.34;
  // 柔和极光雾气
  col += mix(cA, cB, 0.5) * exp(-pow((uv.y - 0.60) * 3.2, 2.0)) * 0.03;

  // ── 星空 ──────────────────────────────────
  vec2 starUv = uv * vec2(uResolution.x / uResolution.y, 1.0) * 190.0;
  vec2 cell = floor(starUv);
  vec2 f = fract(starUv) - 0.5;
  float rnd = hash21(cell);
  float star = smoothstep(0.075, 0.0, length(f)) * step(0.982, rnd);
  float twinkle = 0.30 + 0.70 * pow(0.5 + 0.5 * sin(uTime * 1.6 + rnd * 62.0), 3.0);
  star *= twinkle * smoothstep(0.26, 0.42, uv.y);
  col += vec3(0.70, 0.84, 1.00) * star * 1.5;

  // 亮星（带光晕）
  vec2 bigUv = uv * vec2(uResolution.x / uResolution.y, 1.0) * 26.0;
  vec2 bigCell = floor(bigUv);
  vec2 bigF = fract(bigUv) - 0.5;
  float bigRnd = hash21(bigCell + 17.0);
  float big = smoothstep(0.16, 0.0, length(bigF)) * step(0.90, bigRnd);
  big *= (0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * 1.1 + bigRnd * 40.0), 2.0)) * smoothstep(0.30, 0.55, uv.y);
  col += vec3(0.82, 0.90, 1.00) * big * 1.1;

  // ── 雪山（远景 → 近景） ─────────────────────
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float parallax = px * (0.5 + fi * 0.55);
    float base = 0.315 - fi * 0.055;
    float h = ridge(uv.x * 1.05 + fi * 11.0 + parallax, 3.0 + fi * 7.0) * 1.35;
    float mh = base + h - (0.055 * (1.0 - fi * 0.25));
    float mask = smoothstep(mh + 0.0025, mh - 0.0025, uv.y);

    vec3 mcol = mix(vec3(0.050, 0.088, 0.160), vec3(0.020, 0.038, 0.078), fi * 0.5);
    mcol = mix(mcol, vec3(0.085, 0.070, 0.100), uMood * 0.22);
    col = mix(col, mcol, mask);

    // 山脊积雪
    float rim = smoothstep(mh - 0.014, mh, uv.y) * mask;
    col += vec3(0.40, 0.60, 0.86) * rim * (0.46 - fi * 0.09);

    // 山体雪面噪声
    float snowPatch = smoothstep(0.55, 0.78, vnoise(vec2(uv.x * 26.0 + fi * 7.0, uv.y * 40.0))) * mask * 0.06;
    col += vec3(0.35, 0.55, 0.75) * snowPatch;
  }

  // ── 雪地与光池 ──────────────────────────────
  float gy = smoothstep(0.175, 0.085, uv.y);
  vec3 gcol = mix(vec3(0.020, 0.040, 0.072), vec3(0.095, 0.150, 0.235), smoothstep(0.0, 0.17, uv.y));
  float pool = exp(-pow((uv.x - 0.5) * 4.2, 2.0)) * exp(-pow((uv.y - 0.035) * 10.0, 2.0));
  gcol += auroraA() * pool * 0.34;
  gcol += vec3(0.10, 0.22, 0.32) * smoothstep(0.02, 0.16, uv.y) * 0.2;
  col = mix(col, gcol, gy * 0.94);

  // 雪地碎光
  vec2 glintUv = uv * vec2(uResolution.x / uResolution.y, 1.0) * 130.0;
  vec2 gc = floor(glintUv);
  vec2 gf = fract(glintUv) - 0.5;
  float grnd = hash21(gc + 5.0);
  float glint = smoothstep(0.09, 0.0, length(gf)) * step(0.975, grnd) * gy;
  glint *= 0.4 + 0.6 * pow(0.5 + 0.5 * sin(uTime * 2.0 + grnd * 70.0), 2.0);
  col += vec3(0.55, 0.78, 0.95) * glint * 1.1;

  // ── 星河状态：背景整体微微发亮 ────────────────
  col += vec3(0.06, 0.12, 0.24) * uGalaxy * 0.045 * smoothstep(0.78, 0.10, abs(uv.y - 0.52));

  // ── 暗角 / 颗粒 ────────────────────────────
  vec2 q = (uv - 0.5) * vec2(1.18, 1.02);
  col *= mix(0.46, 1.0, smoothstep(0.85, 0.28, length(q)));
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) * 0.016;

  gl_FragColor = vec4(col, 1.0);
}
`,B_=`
precision highp float;

uniform float uTime;
uniform float uProgress;
uniform float uPixelRatio;
uniform float uViewportScale;
uniform float uGalaxyRotation;
uniform float uBurst;
uniform float uSizeScale;
uniform vec3  uHand;
uniform float uHandStrength;
uniform float uHandRadius;

attribute vec3  aPosA;
attribute vec3  aPosB;
attribute vec3  aColorA;
attribute vec3  aColorB;
attribute float aSize;
attribute float aPhase;
attribute float aSeed;

varying vec3  vColor;
varying float vAlpha;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  float p = clamp(uProgress, -0.15, 1.18);
  float ease = smoothstep(0.0, 1.0, clamp(p, 0.0, 1.0));

  // ── 树的静止呼吸 ──────────────────────────────
  vec3 treePos = aPosA;
  treePos.xz = rot2(sin(uTime * 0.16 + aPhase * 0.22) * 0.018) * treePos.xz;
  treePos += vec3(
    sin(uTime * 0.70 + aPhase * 1.0) * 0.012,
    sin(uTime * 0.55 + aPhase * 1.7) * 0.016,
    cos(uTime * 0.80 + aPhase * 1.1) * 0.012
  );

  // ── 星河中的位置 ──────────────────────────────
  vec3 galPos = aPosB;
  float radius = length(galPos.xz);
  float swirl = uGalaxyRotation * (0.50 + radius * 0.11);
  galPos.xz = rot2(swirl) * galPos.xz;
  galPos.y += sin(uTime * 0.45 + aPhase * 2.0) * 0.14;

  vec3 pos = mix(treePos, galPos, ease);

  // ── 手部推开 & 绕流 ───────────────────────────
  vec3 d = pos - uHand;
  float dist = length(d);
  float infl = exp(-dist * dist / (2.0 * uHandRadius * uHandRadius)) * uHandStrength * (0.22 + 0.78 * ease);
  vec3 dir = normalize(d + vec3(0.0001));
  pos += dir * infl * 1.55;
  vec3 tangent = normalize(cross(dir, vec3(0.0, 1.0, 0.0)) + vec3(0.0001));
  pos += tangent * infl * 1.15 * (0.35 + 0.65 * sin(uTime * 2.2 + aPhase * 6.283));

  // ── 爆散脉冲 ─────────────────────────────────
  vec3 center = vec3(0.0, 1.9, 0.0);
  pos += normalize(pos - center + vec3(0.0001)) * uBurst * (0.30 + aSeed * 1.0);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float size = aSize * uSizeScale * (1.0 + ease * 0.28 + infl * 0.45);
  gl_PointSize = size * uPixelRatio * (uViewportScale / max(1.0, -mv.z));
  gl_PointSize = clamp(gl_PointSize, 1.0, 64.0);

  float twinkle = 0.70 + 0.30 * sin(uTime * (1.1 + aSeed * 2.3) + aPhase * 6.283);
  vec3 col = mix(aColorA, aColorB, ease) * mix(1.0, 0.82, ease);
  col *= 0.78 + 0.62 * twinkle + infl * 0.9;

  vColor = col;
  vAlpha = (0.50 + 0.50 * twinkle) * (0.85 + 0.15 * ease);
}
`,k_=`
precision highp float;
varying vec3  vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float halo = smoothstep(0.5, 0.0, r);
  float core = smoothstep(0.16, 0.0, r);
  float a = pow(halo, 1.7);
  vec3 col = vColor * (0.55 + 1.45 * core);
  gl_FragColor = vec4(col * vAlpha, a * vAlpha);
}
`,z_=`
precision highp float;

uniform float uTime;
uniform float uProgress;
uniform float uPixelRatio;
uniform float uViewportScale;
uniform float uGalaxyRotation;
uniform float uBurst;
uniform vec3  uHand;
uniform float uHandStrength;
uniform float uHandRadius;

attribute vec3  aPosA;
attribute vec3  aPosB;
attribute vec3  aColorA;
attribute vec3  aColorB;
attribute float aSize;
attribute float aPhase;
attribute float aSeed;

varying vec3  vColor;
varying float vAlpha;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  float p = clamp(uProgress, -0.15, 1.18);
  float ease = smoothstep(0.0, 1.0, clamp(p, 0.0, 1.0));

  vec3 treePos = aPosA;
  treePos.y += sin(uTime * 0.6 + aPhase * 6.283) * 0.02;

  vec3 galPos = aPosB;
  float radius = length(galPos.xz);
  galPos.xz = rot2(uGalaxyRotation * (0.50 + radius * 0.11)) * galPos.xz;
  galPos.y += sin(uTime * 0.4 + aPhase * 3.0) * 0.16;

  vec3 pos = mix(treePos, galPos, ease);

  vec3 d = pos - uHand;
  float dist = length(d);
  float infl = exp(-dist * dist / (2.0 * uHandRadius * uHandRadius)) * uHandStrength * (0.22 + 0.78 * ease);
  pos += normalize(d + vec3(0.0001)) * infl * 1.7;
  pos += normalize(pos - vec3(0.0, 1.9, 0.0) + vec3(0.0001)) * uBurst * (0.35 + aSeed * 1.1);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float pulse = 0.85 + 0.15 * sin(uTime * 1.4 + aPhase * 6.283);
  float size = aSize * (1.0 + ease * 0.22) * pulse * uPixelRatio;
  gl_PointSize = size * (1.0 + 0.4 * infl) * (uViewportScale / max(1.0, -mv.z));
  gl_PointSize = clamp(gl_PointSize, 1.0, 96.0);

  vColor = mix(aColorA, aColorB, ease) * (0.95 + infl * 1.0);
  vAlpha = 0.95;
}
`,G_=`
precision highp float;
varying vec3  vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  float core = smoothstep(0.34, 0.0, r);
  float halo = smoothstep(1.0, 0.0, r);
  vec3 col = vColor * (core * 1.7 + halo * 0.30);
  gl_FragColor = vec4(col, (core + halo * 0.42) * vAlpha);
}
`;var ie=(i,t=0,e=1)=>i<t?t:i>e?e:i,cn=(i,t,e)=>i+(t-i)*e,Ls=(i,t,e)=>{let n=ie((e-i)/(t-i));return n*n*(3-2*n)},ke=(i,t,e,n)=>cn(i,t,1-Math.exp(-e*n));function _p(i,t){return i+Math.random()*(t-i)}function Ds(){let i=0,t=0;for(;i===0;)i=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*t)}function Tu(i){return String(Math.max(0,Math.floor(i))).padStart(2,"0")}function H_(i=128){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,255,255,0.92)"),n.addColorStop(.55,"rgba(255,255,255,0.24)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i);let s=new Fn(t);return s.colorSpace=Ye,s}function V_(i=512){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,252,235,0.95)"),s.addColorStop(.1,"rgba(255,236,176,0.55)"),s.addColorStop(.3,"rgba(255,205,120,0.16)"),s.addColorStop(1,"rgba(255,190,90,0)"),e.fillStyle=s,e.fillRect(0,0,i,i),e.save(),e.translate(n,n),e.globalCompositeOperation="lighter";for(let h=0;h<4;h++){e.save(),e.rotate(h*Math.PI/2);let f=e.createLinearGradient(0,0,n*1.05,0);f.addColorStop(0,"rgba(255,248,215,0.85)"),f.addColorStop(.35,"rgba(255,225,150,0.26)"),f.addColorStop(1,"rgba(255,210,120,0)"),e.fillStyle=f,e.beginPath(),e.moveTo(0,0),e.lineTo(n*1.05,-n*.028),e.lineTo(n*1.05,n*.028),e.closePath(),e.fill(),e.restore()}e.restore();let r=e.createRadialGradient(n,n*.94,2,n,n,n*.42);r.addColorStop(0,"rgba(255,255,248,1)"),r.addColorStop(.45,"rgba(255,238,180,0.98)"),r.addColorStop(1,"rgba(255,196,92,0.86)"),e.fillStyle=r,e.beginPath();let a=i*.21,o=a*.44;for(let h=0;h<10;h++){let f=h%2===0?a:o,u=-Math.PI/2+h*Math.PI/5,d=n+Math.cos(u)*f,p=n+Math.sin(u)*f;h===0?e.moveTo(d,p):e.lineTo(d,p)}e.closePath(),e.fill();let l=e.createRadialGradient(n,n,0,n,n,a*.55);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.5,"rgba(255,248,220,0.65)"),l.addColorStop(1,"rgba(255,235,180,0)"),e.fillStyle=l,e.beginPath(),e.arc(n,n,a*.55,0,Math.PI*2),e.fill();let c=new Fn(t);return c.colorSpace=Ye,c}function hr(i=256,t="rgba(120,235,225,"){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,t+"0.55)"),r.addColorStop(.32,t+"0.22)"),r.addColorStop(.68,t+"0.06)"),r.addColorStop(1,t+"0)"),n.fillStyle=r,n.fillRect(0,0,i,i);let a=new Fn(e);return a.colorSpace=Ye,a}function Ei(i,t,e){let n=new Ft().setHSL(i,t,e,Ye);return n.convertSRGBToLinear(),[n.r,n.g,n.b]}function vp(i){let t=new Ft(i).convertSRGBToLinear();return[t.r,t.g,t.b]}function W_(i){return new Promise((t,e)=>{let n=new Image;n.decoding="async",n.onload=()=>t(n),n.onerror=e,n.src=i})}function X_(i){let t=performance.now(),e=0,n=s=>{e=requestAnimationFrame(n);let r=Math.min(.05,(s-t)/1e3);t=s,i(r,s/1e3)};return e=requestAnimationFrame(n),()=>cancelAnimationFrame(e)}var Au=40,q_=new URLSearchParams(location.search).has("lite"),Ru=class{constructor(t){this.canvas=t,this.width=window.innerWidth,this.height=window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,q_?1:1.45),this.renderer=new vu({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.width,this.height,!1),this.renderer.toneMapping=Ur,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Ye,t.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.onContextLost?.()},!1),this.scene=new Es,this.scene.background=new Ft(132106);let e=_e.camera;this.camera=new Oi(e.fov,this.width/this.height,e.near,e.far),this.camera.position.set(...e.position),this.baseZ=e.position[2],this.lookTarget=new L(...e.target),this.camera.lookAt(this.lookTarget),this.scene.add(this.camera),this.pointer=new it(0,0),this.pointerSmooth=new it(0,0),this.mood=0,this.moodSmooth=0,this.galaxy=0,this.galaxySmooth=0,this.burst=0,this.time=0,this.orbit={az:0,pol:0,azT:0,polT:0,vAz:0,vPol:0,dragging:!1},this.zoom=1,this.zoomT=1,this.autoRotate=!1,this.camHeight=_e.camera.position[1]-_e.camera.target[1],this.composer=new bu(this.renderer),this.renderPass=new Eu(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new Ka(new it(this.width,this.height),.34,.45,.86),this.composer.addPass(this.bloomPass),this.outputPass=new wu,this.composer.addPass(this.outputPass),this._auroraA=Cn[0].aurora.map(n=>vp(n)),this._auroraB=[this._auroraA[1],this._auroraA[0]],this.bgMaterial=new Ze({vertexShader:U_,fragmentShader:O_,uniforms:{uResolution:{value:new it(this.width*this.dpr,this.height*this.dpr)},uTime:{value:0},uPointer:{value:new it(0,0)},uMood:{value:0},uGalaxy:{value:0}},depthTest:!1,depthWrite:!1}),this.bgMesh=new Jt(new Yi(1,1),this.bgMaterial),this.bgMesh.position.z=-Au,this.bgMesh.renderOrder=-1e3,this.bgMesh.frustumCulled=!1,this.camera.add(this.bgMesh),this._layoutBackground(),this._buildMoon(),this._buildLights(),this._buildGround(),this._buildSnow(),this.update(0,0)}_buildMoon(){let t=new Jt(new er(.3,48),new bi({color:15986394,transparent:!0,opacity:.68,depthWrite:!1,depthTest:!1}));t.position.set(9.6,7,-Au+1.4),t.renderOrder=-999,this.camera.add(t);let e=new ws(new jn({map:hr(128,"rgba(206,226,255,"),transparent:!0,opacity:.11,depthWrite:!1,depthTest:!1,blending:di}));e.scale.set(1.5,1.5,1),t.add(e);let n=new Jt(new er(.29,48),new bi({color:14275517,transparent:!0,opacity:.2,depthWrite:!1,depthTest:!1}));n.position.z=.002,t.add(n),this.moon=t}_layoutBackground(){let e=2*Au*Math.tan(_e.camera.fov*Math.PI/360),n=e*(this.width/this.height);this.bgMesh.scale.set(n,e,1)}_buildLights(){let t=new Nr(2769760,1.5);this.scene.add(t);let e=new ml(10475775,1.35);e.position.set(-4,7,6),this.scene.add(e);let n=new on(16761466,26,12,2);n.position.set(.4,1.4,2.2),this.scene.add(n),this.warmLight=n;let s=new on(16767144,14,9,2);s.position.set(0,3.1,1.6),this.scene.add(s),this.warmLight2=s;let r=new on(16773312,26,10,2);r.position.set(0,_e.tree.starY,.2),this.scene.add(r),this.starLight=r}_buildGround(){let t=new Jt(new Yi(11,11),new bi({map:hr(256,"rgba(110,240,225,"),transparent:!0,opacity:.55,depthWrite:!1,blending:di}));t.rotation.x=-Math.PI/2,t.position.set(0,.015,.4),this.scene.add(t),this.groundGlow=t;let e=new Jt(new er(9,72),new bi({map:hr(256,"rgba(30,56,88,"),transparent:!0,opacity:.9,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(0,-.01,.2),this.scene.add(e),this.snowPatch=e;let n=new Jt(new er(2.55,64),new Ri({color:10339038,roughness:.6,metalness:.04,transparent:!0,opacity:.42}));n.rotation.x=-Math.PI/2,n.position.set(0,.02,0),this.scene.add(n),this.disc=n;let s=new Jt(new hl(2.45,2.72,72),new bi({color:8188128,transparent:!0,opacity:.22,side:xn,blending:di,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(0,.035,0),this.scene.add(s),this.rim=s,this.gifts=new Hi;let r=[14168636,3112284,15184970,15986918,11880239,4159428,14122928],a=new Jn(1,1,1),o=new Ri({color:16179109,roughness:.35,metalness:.4}),l=[],c=14;for(let u=0;u<c;u++){let d=u/c*Math.PI*2+.22;l.push({a:d,r:1.12+Math.random()*1.16,s:.19+Math.random()*.2,onDisc:!0})}let h=3;for(let u=0;u<h;u++){let d=u/h*Math.PI*2+.9;l.push({a:d,r:2.42+Math.random()*.18,s:.13+Math.random()*.05,onDisc:!0})}l.forEach((u,d)=>{let{a:p,r:v,s:m}=u,g=new Hi,b=new Ri({color:r[d%r.length],roughness:.42,metalness:.18,emissive:new Ft(r[d%r.length]).multiplyScalar(.2)}),E=new Jt(a,b);E.scale.set(m,m*(.6+Math.random()*.42),m),g.add(E);let y=new Jt(a,o);y.scale.set(m*1.02,m*.92,m*.16),g.add(y);let T=new Jt(a,o);T.scale.set(m*.16,m*.92,m*1.02),g.add(T),g.position.set(Math.cos(p)*v,m*.52+(u.onDisc?.03:0),Math.sin(p)*v),g.rotation.y=Math.random()*Math.PI,g.userData.base=g.position.clone(),g.userData.phase=Math.random()*Math.PI*2,g.userData.rot=g.rotation.y,this.gifts.add(g)}),this.scene.add(this.gifts),[{x:2.95,z:4.2,s:.4,c:2},{x:-3.95,z:4.9,s:.42,c:1},{x:1.05,z:4.9,s:.28,c:3}].forEach(u=>{let d=new Hi,p=new Ri({color:r[u.c],roughness:.42,metalness:.18,emissive:new Ft(r[u.c]).multiplyScalar(.22)}),v=new Jt(a,p);v.scale.set(u.s,u.s*.78,u.s),d.add(v);let m=new Jt(a,o);m.scale.set(u.s*1.02,u.s*.8,u.s*.14),d.add(m);let g=new Jt(a,o);g.scale.set(u.s*.14,u.s*.8,u.s*1.02),d.add(g),d.position.set(u.x,u.s*.39,u.z),d.rotation.y=Math.random()*Math.PI,d.userData.base=d.position.clone(),d.userData.phase=Math.random()*Math.PI*2,d.userData.rot=d.rotation.y,d.userData.fg=!0,this.gifts.add(d)})}_makeSnowLayer(t,e){let{size:n,opacity:s,spreadX:r,topY:a,zNear:o,zFar:l,additive:c,textureSize:h}=e,f=new ti,u=new Float32Array(t*3),d=new Float32Array(t);for(let m=0;m<t;m++)u[m*3]=(Math.random()-.5)*r,u[m*3+1]=Math.random()*a,u[m*3+2]=o+Math.random()*(l-o),d[m]=Math.random();f.setAttribute("position",new we(u,3)),f.setAttribute("aSeed",new we(d,1));let p=new Na({size:n,map:H_(h),transparent:!0,opacity:s,depthWrite:!1,blending:c?di:or,color:c?14413567:15923455,sizeAttenuation:!0}),v=new tr(f,p);return v.frustumCulled=!1,this.scene.add(v),{points:v,seeds:d,baseOpacity:s,speed:e.speed,sway:e.sway,topY:a,spreadX:r,zNear:o,zFar:l}}_buildSnow(){this.snowLayerFar=this._makeSnowLayer(q_?520:1100,{size:.04,opacity:.52,spreadX:24,topY:13,zNear:-6,zFar:8,additive:!0,textureSize:64,speed:.85,sway:.16}),this.snowLayerNear=this._makeSnowLayer(300,{size:.125,opacity:.5,spreadX:17,topY:11,zNear:1.6,zFar:7.6,additive:!1,textureSize:128,speed:1.35,sway:.36}),this.snow=this.snowLayerFar.points,this.snowSeeds=this.snowLayerFar.seeds,this.snowNear=this.snowLayerNear.points}setMood(t,e=!1){this.mood=ie(t,0,Cn.length-1);let n=Cn[Math.round(this.mood)];this._auroraA=n.aurora.map(s=>vp(s)),this._auroraB=[this._auroraA[1],this._auroraA[0]],e&&(this.moodSmooth=this.mood,this.bgMaterial.uniforms.uMood.value=this.mood)}setPointer(t,e){this.pointer.set(ie(t,-1,1),ie(e,-1,1))}setGalaxy(t){this.galaxy=ie(t)}setMusicLevel(t){this.musicLevel=ie(t||0,0,1)}triggerBurst(t=.45){this.burst=Math.max(this.burst,t)}setOrbitDelta(t,e){this.orbit.azT=ie(this.orbit.azT+t,-.55,.55),this.orbit.polT=ie(this.orbit.polT+e,-.24,.3),this.orbit.vAz=t*4.5,this.orbit.vPol=e*3.5}beginOrbit(){this.orbit.dragging=!0,this.orbit.vAz=0,this.orbit.vPol=0}endOrbit(){this.orbit.dragging=!1,this.orbit.vAz*=6,this.orbit.vPol*=4}addZoom(t){this.zoomT=ie(this.zoomT+t,.78,1.35)}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.orbit.azT=0,this.orbit.polT=0,this.orbit.vAz=0,this.orbit.vPol=0,this.zoomT=1}setSnowDensity(t){let e=ie(t,0,1);for(let n of[this.snowLayerFar,this.snowLayerNear]){if(!n)continue;let s=n.points.geometry.attributes.position.count;n.points.geometry.setDrawRange(0,Math.round(s*e)),n.points.visible=e>.02}}project(t){let e=this._pv||(this._pv=new L);return e.copy(t).project(this.camera),{x:(e.x*.5+.5)*this.width,y:(-e.y*.5+.5)*this.height,z:e.z,visible:e.z>-1&&e.z<1}}update(t,e){this.time=e,this.pointerSmooth.x=ke(this.pointerSmooth.x,this.pointer.x,2.2,t),this.pointerSmooth.y=ke(this.pointerSmooth.y,this.pointer.y,2.2,t),this.moodSmooth=ke(this.moodSmooth,this.mood,3.2,t),this.galaxySmooth=ke(this.galaxySmooth,this.galaxy,14,t);let n=this.musicLevel||0;this.bloomPass&&(this.bloomPass.strength=.38+n*.14),this.starLight&&(this.starLight.intensity=26+n*12),this.burst=Math.max(0,this.burst-t*1.9);let s=this.bgMaterial.uniforms;s.uTime.value=e,s.uPointer.value.set(this.pointerSmooth.x,this.pointerSmooth.y),s.uMood.value=this.moodSmooth,s.uGalaxy.value=this.galaxySmooth;let r=e,a=this.orbit;a.dragging||(a.azT=ie(a.azT+a.vAz*t,-.55,.55),a.polT=ie(a.polT+a.vPol*t,-.24,.3),a.vAz=ke(a.vAz,0,3.2,t),a.vPol=ke(a.vPol,0,3.4,t)),this.autoRotate&&(a.azT+=t*.05),a.az=ke(a.az,a.azT,5.5,t),a.pol=ke(a.pol,a.polT,5.5,t),this.zoom=ke(this.zoom,this.zoomT,5,t);let o=this.baseZ*this.zoom-this.galaxySmooth*.55,l=a.az+this.pointerSmooth.x*.055+Math.sin(r*.18)*.008,c=a.pol+this.pointerSmooth.y*.03+Math.sin(r*.24+1.3)*.006,h=Math.cos(c),f=this.lookTarget;if(this.camera.position.set(f.x+Math.sin(l)*o*h,f.y+this.camHeight+Math.sin(c)*o,f.z+Math.cos(l)*o*h),this.camera.lookAt(f),this.snow&&(this.snow.position.x=this.pointerSmooth.x*.22),this.snowNear&&(this.snowNear.position.x=this.pointerSmooth.x*.5,this.snowNear.position.y=-this.pointerSmooth.y*.16),this.warmLight&&(this.warmLight.intensity=24+Math.sin(r*1.7)*4+this.galaxySmooth*6),this.warmLight2&&(this.warmLight2.intensity=12+Math.sin(r*2.1+1.1)*3),this.starLight&&(this.starLight.intensity=24+Math.sin(r*1.1+2)*6),this.groundGlow&&(this.groundGlow.material.opacity=(.42+Math.sin(r*.9)*.08)*Math.max(0,1-this.galaxySmooth*1.5),this.groundGlow.visible=this.galaxySmooth<.66),this.snowPatch&&(this.snowPatch.material.opacity=.9*(1-this.galaxySmooth*.92)),this.disc&&(this.disc.material.opacity=.42*(1-this.galaxySmooth*.95)),this.rim&&(this.rim.material.opacity=.22*(1-this.galaxySmooth)),this.gifts){let d=this.galaxySmooth;for(let p of this.gifts.children){let v=p.userData;if(v.fg){p.visible=d<.32;continue}p.position.set(v.base.x*(1+d*.22),v.base.y+d*(1.25+.5*Math.sin(r*.62+v.phase)),v.base.z*(1+d*.22)),p.rotation.y=v.rot+d*(r*.35+v.phase),p.rotation.x=d*Math.sin(r*.4+v.phase)*.4}}let u=(d,p)=>{if(!d)return;let v=d.points,m=v.geometry.attributes.position.array,g=d.seeds,b=m.length/3;for(let E=0;E<b;E++){let y=g[E];m[E*3+1]-=(.16+y*.5)*d.speed*t,m[E*3]+=Math.sin(r*.55+y*9)*t*d.sway,m[E*3+1]<-.2&&(m[E*3+1]=d.topY,m[E*3]=(Math.random()-.5)*d.spreadX,m[E*3+2]=d.zNear+Math.random()*(d.zFar-d.zNear))}v.geometry.attributes.position.needsUpdate=!0,v.material.opacity=d.baseOpacity*(1-this.galaxySmooth*p)};u(this.snowLayerFar,.2),u(this.snowLayerNear,.35)}render(){this.composer.render()}resize(t=window.innerWidth,e=window.innerHeight){this.width=t,this.height=e,this.dpr=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,e);let n=t/e;this.camera.aspect=n,this.camera.updateProjectionMatrix();let s=n<1?1+(1-n)*.64:1,r=n>1.95?1-Math.min(.16,(n-1.95)*.28):1;this.baseZ=_e.camera.position[2]*s*r,this.moon&&this.moon.position.set(n<1?3.4:9.6,n<1?6.6:7,-Au+1.4),this.bgMaterial.uniforms.uResolution.value.set(t*this.dpr,e*this.dpr),this._layoutBackground()}dispose(){this.composer.dispose?.(),this.renderer.dispose()}};var Za={baseY:.3,topY:4.72,radius:_e.tree.radius,height:4.42},is=Math.PI*2,Cu=class{constructor(t){this.rig=t,this.group=new Hi,this.rig.scene.add(this.group),this.burstValue=0,this.galaxyRotation=0,this.handStrength=0,this.handPos=new L(0,1.9,0),this.musicLevel=0,this._buildBody(),this._buildFoliage(),this._buildTrunk(),this._buildInnerGlow(),this._buildOrnaments(),this._buildStar()}_buildBody(){let{baseY:t,radius:e,height:n}=Za,s=80,r=72,a=8,o=[],l=[],c=[],h=(v,m)=>{let g=v/s,b=g*a%1,E=1+.115*Math.pow(1-b,2.4),y=Math.pow(1-g,1.04),T=e*y*E;g<.045&&(T*=.86+.14*(g/.045));let w=m/r*is,_=1+.022*Math.sin(w*5+g*18),M=t+g*n;return[Math.cos(w)*T*_,M,Math.sin(w)*T*_,g,b]},f=(v,m)=>{let[g,b,E,y,T]=h(v,m);o.push(g,b,E);let w=Math.pow(1-T,26)*.85+Math.pow(1-T,5)*.06,_=.085+y*.055,M=Ei(.335+Math.random()*.045,.55+Math.random()*.12,_),F=[.72,.83,.8],R=Math.random()*.25;l.push(M[0]*(1-w)+F[0]*w*(.35+R),M[1]*(1-w)+F[1]*w*(.35+R),M[2]*(1-w)+F[2]*w*(.35+R))};for(let v=0;v<=s;v++)for(let m=0;m<r;m++)f(v,m);for(let v=0;v<s;v++)for(let m=0;m<r;m++){let g=v*r+m,b=v*r+(m+1)%r,E=(v+1)*r+(m+1)%r,y=(v+1)*r+m;c.push(g,b,E,g,E,y)}let u=new ti;u.setAttribute("position",new Le(o,3)),u.setAttribute("color",new Le(l,3)),u.setIndex(c),u.computeVertexNormals();let d=new Ri({vertexColors:!0,roughness:.88,metalness:.02,emissive:new Ft(135691),transparent:!0,opacity:1}),p=new Jt(u,d);p.position.set(0,0,0),p.renderOrder=0,this.group.add(p),this.body=p}_buildTrunk(){let t=new Ri({color:2759186,roughness:.92,metalness:0,emissive:new Ft(1444870),transparent:!0}),e=new Jt(new il(.11,.17,.55,10),t);e.position.set(0,Za.baseY+.12,0),this.group.add(e),this.trunk=e}_buildInnerGlow(){let t=hr(256,"rgba(255,206,120,"),e=new ws(new jn({map:t,color:16763514,transparent:!0,opacity:.14,depthWrite:!1,blending:di}));e.position.set(0,Za.baseY+Za.height*.44,.2),e.scale.set(3.4,3.1,1),this.group.add(e),this.innerGlow=e}_buildFoliage(){let{baseY:t,topY:e,radius:n,height:s}=Za,r=_e.tree.particles,a=_e.tree.garland,o=r+a,l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Float32Array(o*3),f=new Float32Array(o*3),u=new Float32Array(o),d=new Float32Array(o),p=new Float32Array(o),v=()=>{let y=Math.random();if(y<.1)return Ei(.1+Math.random()*.04,.85,.7).map(M=>M*(1.1+Math.random()*.9));if(y<.16)return Ei(.9+Math.random()*.05,.7,.66).map(M=>M*(1+Math.random()*.6));let T=.5+Math.random()*.13,w=.42+Math.random()*.58,_=.45+Math.random()*.4;return Ei(T,w,_).map(M=>M*(.75+Math.random()*.85))},m=(y,T)=>{if(Math.random()<.18){let I=Math.random()*is,U=Math.acos(_p(-1,1)),H=_p(2.6,7.6),C=Math.sin(U)*Math.cos(I)*H,z=Math.cos(U)*H*.55+_e.galaxy.centerY,X=Math.sin(U)*Math.sin(I)*H*.5;y[T*3]=C,y[T*3+1]=z,y[T*3+2]=X;return}let _=Math.random()*3|0,M=.7+Math.pow(Math.random(),.62)*6.6,F=Math.random()*is+_*(is/3)+M*.52,R=1+Ds()*.12;y[T*3]=Math.cos(F)*M*1.18*R,y[T*3+1]=_e.galaxy.centerY+Math.sin(F)*M*.5*R+Ds()*.34,y[T*3+2]=Math.sin(F)*M*.22+Ds()*.9},g=15,b=7;for(let y=0;y<r;y++){let T=Math.random()<.62,w,_,M;if(T){let I=(Math.floor(Math.pow(Math.random(),1.5)*b)+Math.random())/b,U=t+I*s,H=n*(1-I)*1.02,C=.12+Math.pow(Math.random(),.62)*H,X=Math.round(Math.random()*g)/g*is+Ds()*.075,G=Math.pow(C/Math.max(.001,H),2)*.16;w=Math.cos(X)*C,M=Math.sin(X)*C,_=U-G+Ds()*.03;let tt=Math.random(),V,j=C>H*.78;if(tt<.045)V=Ei(.11,.92,.74);else if(tt<.2)V=Ei(.53,.16,.93);else if(tt<.235)V=Ei(.03,.84,.6);else{let zt=.315+Math.random()*.1,$=j?.3+Math.random()*.22:.17+Math.random()*.18;V=Ei(zt,.68+Math.random()*.3,$)}let et=1-.5*Math.pow(I,2.6),wt=(.85+Math.random()*.8)*et;h[y*3]=V[0]*wt,h[y*3+1]=V[1]*wt,h[y*3+2]=V[2]*wt,u[y]=.018+Math.pow(Math.random(),1.8)*.034}else{let R=Math.random(),I=1-Math.sqrt(1-R);_=t+I*s;let U=1+.07*Math.sin(I*Math.PI*9+1.2),H=.42+Math.pow(Math.random(),.7)*.6,C=n*(1-I)*U*H,z=Math.random()*is;w=Math.cos(z)*C,M=Math.sin(z)*C,_=_-Math.pow(H,2)*.1+Ds()*.03;let X=.31+Math.random()*.1,G=Ei(X,.72+Math.random()*.24,.13+Math.random()*.2),tt=.7+Math.random()*.7;h[y*3]=G[0]*tt,h[y*3+1]=G[1]*tt,h[y*3+2]=G[2]*tt,u[y]=.012+Math.pow(Math.random(),2.2)*.022}l[y*3]=w,l[y*3+1]=_,l[y*3+2]=M,d[y]=Math.random(),p[y]=Math.random(),m(c,y);let F=v();f[y*3]=F[0],f[y*3+1]=F[1],f[y*3+2]=F[2]}for(let y=0;y<a;y++){let T=r+y,w=y/a,_=t+w*s*.985+Math.sin(w*is*22)*.02,M=1+.085*Math.sin(w*Math.PI*8+1.2),F=n*(1-w)*M*1.035,R=w*is*7.5+Math.sin(w*9)*.16;l[T*3]=Math.cos(R)*F,l[T*3+1]=_,l[T*3+2]=Math.sin(R)*F;let I=Ei(.105+Math.random()*.02,.92,.62+Math.random()*.2),U=.85+Math.random()*.75;h[T*3]=I[0]*U,h[T*3+1]=I[1]*U,h[T*3+2]=I[2]*U,u[T]=.016+Math.random()*.03,d[T]=Math.random(),p[T]=Math.random(),m(c,T);let H=Math.random()<.55?Ei(.11,.9,.7):v();f[T*3]=H[0]*1.2,f[T*3+1]=H[1]*1.2,f[T*3+2]=H[2]*1.2}this.foliageCount=o;let E=new ti;E.setAttribute("position",new we(l.slice(),3)),E.setAttribute("aPosA",new we(l,3)),E.setAttribute("aPosB",new we(c,3)),E.setAttribute("aColorA",new we(h,3)),E.setAttribute("aColorB",new we(f,3)),E.setAttribute("aSize",new we(u,1)),E.setAttribute("aPhase",new we(d,1)),E.setAttribute("aSeed",new we(p,1)),E.boundingSphere=new vn(new L(0,2,0),9),this.foliageUniforms={uTime:{value:0},uProgress:{value:0},uPixelRatio:{value:this.rig.dpr||1},uViewportScale:{value:800},uGalaxyRotation:{value:0},uBurst:{value:0},uSizeScale:{value:1},uHand:{value:new L(0,1.9,0)},uHandStrength:{value:0},uHandRadius:{value:1.35}},this.foliage=new tr(E,new Ze({vertexShader:B_,fragmentShader:k_,uniforms:this.foliageUniforms,transparent:!0,depthWrite:!1,blending:di})),this.foliage.frustumCulled=!1,this.foliage.renderOrder=2,this.group.add(this.foliage)}_buildOrnaments(){let{baseY:t,radius:e,height:n}=Za,s=_e.tree.ornaments,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s),h=new Float32Array(s),f=new Float32Array(s),u=[Ei(.995,.85,.55),Ei(.12,.9,.62),Ei(.5,.55,.9),Ei(.78,.7,.62),Ei(.35,.6,.62)];for(let p=0;p<s;p++){let v=Math.pow(Math.random(),.8),m=t+.25+v*(n-.45),g=1+.085*Math.sin(v*Math.PI*8+1.2),b=e*(1-v)*g*(.95+Math.random()*.12),E=Math.random()*is;r[p*3]=Math.cos(E)*b,r[p*3+1]=m,r[p*3+2]=Math.sin(E)*b;let y=u[p%u.length],T=1.1+Math.random()*.9;o[p*3]=y[0]*T,o[p*3+1]=y[1]*T,o[p*3+2]=y[2]*T,c[p]=.055+Math.random()*.075,h[p]=Math.random(),f[p]=Math.random();let w=Math.random()*is,_=1+Math.random()*6.2;a[p*3]=Math.cos(w)*_*1.12,a[p*3+1]=_e.galaxy.centerY+Math.sin(w)*_*.5+Ds()*.4,a[p*3+2]=Math.sin(w)*_*.3+Ds()*.8;let M=Math.random()<.5?u[(p+2)%u.length]:Ei(.55,.5,.85);l[p*3]=M[0]*1.8,l[p*3+1]=M[1]*1.8,l[p*3+2]=M[2]*1.8}let d=new ti;d.setAttribute("position",new we(r.slice(),3)),d.setAttribute("aPosA",new we(r,3)),d.setAttribute("aPosB",new we(a,3)),d.setAttribute("aColorA",new we(o,3)),d.setAttribute("aColorB",new we(l,3)),d.setAttribute("aSize",new we(c,1)),d.setAttribute("aPhase",new we(h,1)),d.setAttribute("aSeed",new we(f,1)),d.boundingSphere=new vn(new L(0,2,0),9),this.ornamentUniforms={uTime:{value:0},uProgress:{value:0},uPixelRatio:{value:this.rig.dpr||1},uViewportScale:{value:800},uGalaxyRotation:{value:0},uBurst:{value:0},uHand:{value:new L(0,1.9,0)},uHandStrength:{value:0},uHandRadius:{value:1.25}},this.ornaments=new tr(d,new Ze({vertexShader:z_,fragmentShader:G_,uniforms:this.ornamentUniforms,transparent:!0,depthWrite:!1,blending:di})),this.ornaments.frustumCulled=!1,this.ornaments.renderOrder=3,this.group.add(this.ornaments)}_buildStar(){let t=V_(512);this.starMaterial=new jn({map:t,color:16773320,transparent:!0,depthWrite:!1,blending:di,opacity:.95}),this.star=new ws(this.starMaterial),this.star.position.set(0,_e.tree.starY,.05),this.star.scale.setScalar(.95),this.star.renderOrder=4,this.group.add(this.star),this.starHalo=new ws(new jn({map:t,color:16765562,transparent:!0,depthWrite:!1,blending:di,opacity:.22})),this.starHalo.position.copy(this.star.position),this.starHalo.scale.setScalar(1.45),this.starHalo.renderOrder=1,this.group.add(this.starHalo)}setHand(t,e){t&&this.handPos.copy(t),this.handStrength=ie(e)}burst(t=.5){this.burstValue=Math.max(this.burstValue,t)}setMusicLevel(t){this.musicLevel=ie(t||0,0,1)}update(t,e){let n=this.rig,s=n.galaxySmooth;this.burstValue=Math.max(0,this.burstValue-t*1.6),this.galaxyRotation+=t*(.1+.22*s);let r=this.musicLevel||0,a=n.height/2/Math.tan(n.camera.fov*Math.PI/360),o=h=>{h.uTime.value=e,h.uProgress.value=s,h.uPixelRatio.value=n.dpr,h.uViewportScale.value=a,h.uGalaxyRotation.value=this.galaxyRotation,h.uBurst.value=this.burstValue,h.uHand.value.copy(this.handPos),h.uHandStrength.value=this.handStrength};o(this.foliageUniforms),o(this.ornamentUniforms),this.foliageUniforms.uSizeScale.value=1+s*.18+this.burstValue*.35+r*.22;let l=1+Math.sin(e*1.6)*.055+Math.sin(e*4.3)*.02+r*.07,c=(.95+s*.3)*l;this.star.scale.setScalar(c),this.starHalo.scale.setScalar(c*1.8),this.starMaterial.opacity=.85+Math.sin(e*2.1)*.1+r*.15,this.star.position.y=_e.tree.starY+Math.sin(e*.8)*.02,this.innerGlow&&(this.innerGlow.material.opacity=(.1+Math.sin(e*1.25)*.03+r*.05)*Math.max(0,1-s*1.6),this.innerGlow.visible=s<.62),this.trunk&&(this.trunk.material.opacity=1-s),this.body&&(this.body.material.opacity=Math.max(0,1-s*1.35),this.body.visible=s<.985),this.starMaterial.opacity*=1-s*.55,this.starHalo.material.opacity=.22*(1-s*.6)}};var sw=Math.PI*2,RP=Math.PI*(3-Math.sqrt(5));function Pu(i){let t=i.src||"";return!i.v||!t||t.startsWith("data:")?t:t+(t.includes("?")?"&":"?")+"v="+encodeURIComponent(i.v)}function xp(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var $_=[[-1.95,1.3,1.35],[-2.12,2.32,1.15],[-1.78,3.24,1.2],[-1.02,1.74,1.95],[1.04,1.44,1.95],[2.06,1.94,1.35],[2.3,3.04,1],[.96,3.68,1.15]];function rw(i){let t=[],e=xp(20221225),n=[{rad:2.05,y:.95,n:5},{rad:3.5,y:.62,n:6},{rad:4.9,y:.48,n:7}],s=0;for(let r=0;r<n.length;r++){let a=n[r];for(let o=0;o<a.n&&s<i;o++,s++){let l=o/a.n*Math.PI*2+(e()-.5)*.5+r*.42,c=a.rad*(.9+e()*.18);t.push(new L(Math.cos(l)*c,_e.galaxy.centerY+Math.sin(l)*c*a.y,(e()-.5)*1.8))}}for(;t.length<i;){let r=e()*Math.PI*2,a=5.2+e()*1.4;t.push(new L(Math.cos(r)*a,_e.galaxy.centerY+Math.sin(r)*a*.3,(e()-.5)*1.8))}return t}function aw(i){let t=[],e=xp(20221226),n=3,s=Math.ceil(i/n);for(let r=0;r<i;r++){let a=r%n,o=Math.floor(r/n);t.push(new L((a-(n-1)/2)*1.46+(e()-.5)*.16,3.15-o*1.02+(e()-.5)*.1,(e()-.5)*.8))}return t}var ow="aurora-noel-public-photos",ur="uploads";function yp(){return new Promise((i,t)=>{if(!("indexedDB"in window))return t(new Error("no indexedDB"));let e=indexedDB.open(ow,1);e.onupgradeneeded=()=>{let n=e.result;n.objectStoreNames.contains(ur)||n.createObjectStore(ur,{keyPath:"id"})},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function lw(i){let t=await yp();return new Promise((e,n)=>{let s=t.transaction(ur,"readwrite");s.objectStore(ur).put(i),s.oncomplete=()=>e(!0),s.onerror=()=>n(s.error)})}async function cw(){let i=await yp();return new Promise((t,e)=>{let s=i.transaction(ur,"readonly").objectStore(ur).getAll();s.onsuccess=()=>t(s.result||[]),s.onerror=()=>e(s.error)})}async function hw(i){let t=await yp();return new Promise((e,n)=>{let s=t.transaction(ur,"readwrite");s.objectStore(ur).delete(i),s.oncomplete=()=>e(!0),s.onerror=()=>n(s.error)})}var Iu=class{constructor({rig:t,container:e,onGrab:n,onRelease:s,onTap:r}){this.rig=t,this.container=e,this.onGrab=n||(()=>{}),this.onRelease=s||(()=>{}),this.onTap=r||(()=>{}),this.cards=[],this.photos=[],this.galaxyAnchors=[],this.pointer={x:0,y:0,down:!1,active:!1,source:"mouse"},this.source="mouse",this.grabbed=null,this.hovered=null,this.focusCard=null,this._pointerId=null,this._downInfo=null,this._v=new L,this.reveal=0,this.revealTarget=0,this._bindDomEvents()}async load(t="assets/photos/manifest.json"){let e;if(location.protocol==="file:"&&window.__AURORA_FILE_MANIFEST__)e=window.__AURORA_FILE_MANIFEST__;else if(location.protocol==="file:"&&window.__AURORA_MANIFEST__)e=window.__AURORA_MANIFEST__;else try{let n=await fetch(t,{cache:"no-cache"});if(!n.ok)throw new Error("HTTP "+n.status);e=await n.json()}catch(n){window.__AURORA_MANIFEST__?e=window.__AURORA_MANIFEST__:(console.error("[photos] manifest 加载失败",n),e={photos:[]})}return this.photos=(e.photos||[]).slice().sort((n,s)=>n.order-s.order),this.galaxyAnchors=rw(Math.max(18,this.photos.length+6)),this.galaxyAnchorsNarrow=aw(Math.max(18,this.photos.length+6)),this._buildCards(this.photos),await this._decodeAll(),await this._restoreUploads().catch(()=>{}),this.photos.length+this.uploadCount}async _restoreUploads(){let t=[];try{t=await cw()}catch{return 0}t.sort((n,s)=>(n.ts||0)-(s.ts||0));let e=0;for(let n of t){if(!n||!n.blob)continue;let s=URL.createObjectURL(n.blob),r=await this._probeImage(s).catch(()=>null);if(!r){URL.revokeObjectURL(s);continue}if(n.slotId){let l=this.cards.find(c=>c.slot&&c.photo.id===n.slotId);if(l){this._fillSlot(l,{url:s,w:r.w,h:r.h,aspect:r.w/r.h,caption:n.caption||"",blob:n.blob,name:n.name||"photo"}),l.record=n,e++;continue}}if(this.cards.length>=40){URL.revokeObjectURL(s);break}let a={id:n.id,file:n.name||"photo",src:s,w:r.w,h:r.h,aspect:r.w/r.h,place:"自选",caption:n.caption||"",dominant:[120,120,130],blur:"",featured:!1,order:200+this.cards.length},o=this._addUploadCard(a,{blob:n.blob,record:n});o.record=n,e++}return this.uploadCount=this.uploadedCards().length,e}_addUploadCard(t,e={}){let n=this.cards.length,s=this._makeCard(t,n);return s.featured=!1,s.photo.featured=!1,s.uploaded=!0,s.blob=e.blob||null,s.record=e.record||null,this.container.appendChild(s.el),this.cards.push(s),s.img.onload=()=>{s.el.classList.add("ready"),requestAnimationFrame(()=>s.img.classList.add("loaded"))},s.img.src=Pu(t),s}_buildCards(t){let e=document.createDocumentFragment();t.forEach((n,s)=>{let r=this._makeCard(n,s);e.appendChild(r.el),this.cards.push(r)}),this.container.appendChild(e)}_makeCard(t,e){let n=document.createElement("div");n.className="photo-card settling",n.dataset.id=t.id;let s=document.createElement("div");s.className="photo-inner",s.style.setProperty("--ar",String(t.aspect||.75)),t.blur&&(s.style.backgroundImage=`url("${t.blur}")`);let r=document.createElement("img");r.alt=t.caption||t.place||"",r.draggable=!1,r.decoding="async",s.appendChild(r);let a=document.createElement("div");a.className="photo-caption",a.textContent=t.caption||t.place||"",n.appendChild(s),n.appendChild(a);let o=!!t.featured,l=o?this.cards.filter(u=>u.featured).length:-1,c=o&&$_[l]?new L(...$_[l]):new L(0,1.9,1.2),h=xp(1e3+e*7919),f={el:n,img:r,inner:s,photo:t,index:e,featured:o,treeAnchor:c,galaxyAnchor:this.galaxyAnchors[e%this.galaxyAnchors.length].clone(),galaxyAnchorNarrow:this.galaxyAnchorsNarrow[e%this.galaxyAnchorsNarrow.length].clone(),worldW:(.55+h()*.12)*(o?1.03:1),rot:(h()-.5)*7,phase:h()*sw,off:{x:0,y:0},vel:{x:0,y:0},sx:0,sy:0,scale:1,opacity:0,hover:!1,grabbed:!1,rect:{w:0,h:0},z:0,revealDelay:e%6*.055,slot:!!t.slot,filled:!1,uploaded:!1,blob:null,record:null,slotSrc:t.slot?t.src:null,slotAspect:t.slot?t.aspect:0};return n.addEventListener("pointerenter",()=>{this.source==="mouse"&&!f.grabbed&&(f.hover=!0,n.classList.add("hover"))}),n.addEventListener("pointerleave",()=>{f.hover=!1,n.classList.remove("hover")}),f}_decodeAll(){return Promise.all(this.cards.map(t=>new Promise(e=>{let n=t.img;n.onload=()=>{t.el.classList.add("ready"),requestAnimationFrame(()=>n.classList.add("loaded")),e()},n.onerror=()=>e(),n.src=Pu(t.photo)})))}setSource(t){this.source=t,t!=="mouse"&&(this.releaseAll(),this._clearHover())}_bindDomEvents(){let t=e=>({x:e.clientX,y:e.clientY});window.addEventListener("pointermove",e=>{if(this.source!=="mouse")return;let n=t(e);this.pointer.x=n.x,this.pointer.y=n.y,this.pointer.active=!0,this.pointer.down?(!this.grabbed&&this._downInfo?.card&&Math.hypot(n.x-this._downInfo.x,n.y-this._downInfo.y)>6&&(this._grab(this._downInfo.card,this._downInfo.x,this._downInfo.y),this._downInfo=null),this.grabbed&&this._drag(n.x,n.y)):this._hover(n.x,n.y)}),window.addEventListener("pointerdown",e=>{if(this.source!=="mouse")return;let n=t(e);this.pointer.x=n.x,this.pointer.y=n.y,this.pointer.down=!0,this.pointer.active=!0,this._pointerId=e.pointerId,this._downInfo={x:n.x,y:n.y,t:performance.now(),card:this._pick(n.x,n.y)},this._downInfo.card&&e.preventDefault()}),window.addEventListener("pointerup",e=>{if(this.source!=="mouse")return;let n=t(e),s=this.grabbed;this.pointer.down=!1,this.pointer.x=n.x,this.pointer.y=n.y;let r=this._downInfo;if(this._downInfo=null,this._pointerId=null,s){this._release(s,n.x,n.y);return}r&&r.card&&Math.hypot(n.x-r.x,n.y-r.y)<8&&performance.now()-r.t<420&&this.onTap(r.card.photo,r.card.el)}),window.addEventListener("pointercancel",()=>{this.pointer.down=!1,this.releaseAll()}),window.addEventListener("blur",()=>{this.pointer.down=!1,this.releaseAll()})}setPointer(t,e,n,s=!0){if(this.pointer.x=t,this.pointer.y=e,this.pointer.active=s,this.pointer.down=n&&s,!s){this.releaseAll(),this._clearHover();return}if(this.pointer.down&&!this.grabbed){let r=this._pick(t,e);r&&this._grab(r,t,e)}else this.pointer.down&&this.grabbed?this._drag(t,e):!this.pointer.down&&this.grabbed?this._release(this.grabbed,t,e):this._hover(t,e)}_pick(t,e){let n=null,s=1/0;for(let r of this.cards){if(r.opacity<.25||r.el.classList.contains("grabbed"))continue;let a=r.sync,o=a?a.sx:r.sx,l=a?a.sy:r.sy,c=a?a.w:r.rect.w,h=c/2+8,f=c/((r.photo.aspect||.75)*2)+8,u=Math.abs(t-o),d=Math.abs(e-l);if(u<h&&d<f){let p=u/h+d/f;p<s&&(s=p,n=r)}}return n}_hover(t,e){let n=this._pick(t,e);n!==this.hovered&&(this._clearHover(),n?(this.hovered=n,n.hover=!0,n.el.classList.add("hover"),this.container.style.cursor="grab"):this.container.style.cursor="")}_clearHover(){this.hovered&&(this.hovered.hover=!1,this.hovered.el.classList.remove("hover"),this.hovered=null),this.container.style.cursor=""}_grab(t,e,n){this._clearHover(),this.grabbed=t,t.grabbed=!0,t.grabDX=e-(t.sx+t.off.x),t.grabDY=n-(t.sy+t.off.y),t.grabStartX=e,t.grabStartY=n,t.grabOffX=t.off.x,t.grabOffY=t.off.y,t.lastX=e,t.lastY=n,t.vel.x=0,t.vel.y=0,t.el.classList.add("grabbed"),t.el.classList.remove("settling"),this.onGrab(t,{x:e,y:n})}_drag(t,e){let n=this.grabbed;if(!n)return;let s=1/60,r=(n.grabOffX||0)+(t-n.grabStartX),a=(n.grabOffY||0)+(e-n.grabStartY);n.vel.x=ie((r-n.off.x)/s,-2600,2600),n.vel.y=ie((a-n.off.y)/s,-2600,2600),n.off.x=r,n.off.y=a,n.lastX=t,n.lastY=e}_release(t,e,n){t.grabbed=!1,t.el.classList.remove("grabbed"),t.el.classList.add("settling"),t.vel.x=ie(t.vel.x,-1800,1800),t.vel.y=ie(t.vel.y,-1800,1800),this.grabbed=null,this.onRelease(t,{x:e,y:n,vx:t.vel.x,vy:t.vel.y})}releaseAll(){for(let t of this.cards)t.grabbed&&(t.grabbed=!1,t.el.classList.remove("grabbed"),t.el.classList.add("settling"));this.grabbed=null,this.pointer.down=!1}resetPositions(){for(let t of this.cards)t.off.x=t.off.y=0,t.vel.x=t.vel.y=0}setPhotoScale(t){this.sizeScale=ie(t,.6,1.6)}setFocus(t){this.focusCard=t||null}setReveal(t){let e=ie(t,0,1);this.revealTarget=e,e<.02&&this.grabbed&&this.releaseAll()}pickAt(t,e){return this.reveal<.35?null:this._pick(t,e)}update(t,e){let n=this.rig,s=n.galaxySmooth;this.reveal=ke(this.reveal,this.revealTarget,9,t);let r=n.height/2/Math.tan(n.camera.fov*Math.PI/360),a=n.width,o=n.height;for(let l of this.cards){let c=l.grabbed,h=l.treeAnchor,f=a<760?l.galaxyAnchorNarrow:l.galaxyAnchor,u=a<760?.72:1,d=a<760?1.18:1,p=this._v.set(cn(h.x*u,f.x,s),cn((h.y-1.95)*d+1.95,f.y,s),cn(h.z,f.z,s)),v=.055;p.x+=Math.sin(e*.53+l.phase)*v,p.y+=Math.sin(e*.71+l.phase*1.7)*v,p.z+=Math.sin(e*.41+l.phase*2.3)*.04;let m=n.project(p),g=Math.max(2.2,n.camera.position.distanceTo(p)),E=l.worldW*(this.sizeScale||1)*(.82+s*.55)*(a<760?cn(.78,.55,s):1)*r/g,y=E/(l.photo.aspect||.75),T=E<58;l.rect.w=E,l.rect.h=y,l.sx=m.x,l.sy=m.y;let w=l.featured?1:Ls(.18,.62,s),_=l.featured?0:.95,M=ie(l.featured?w:Ls(.15,.55,s)*_),F=Ls(0,.5,this.reveal-l.revealDelay),R=M*F,I=c?1:R;if(!c){let mt=-26*l.off.x-8.6*l.vel.x,te=-26*l.off.y-8.6*l.vel.y;l.vel.x+=mt*t,l.vel.y+=te*t,l.off.x+=l.vel.x*t,l.off.y+=l.vel.y*t,Math.abs(l.off.x)<.02&&Math.abs(l.off.y)<.02&&(l.off.x=l.off.y=0,l.vel.x=l.vel.y=0)}let U=m.x+l.off.x,H=m.y+l.off.y,C=ke(l.hoverK||0,l.hover&&!c?1:0,9,t);l.hoverK=C;let z=C*.22,X=cn(U,a*.5,z),G=cn(H,o*.46,z),tt=this.focusCard===l&&!c?Ls(.34,.92,s):0,V=cn(X,a*.5,tt),j=cn(G,o*.53,tt),et=(c?1.4:1)*(.94+s*.1)*cn(1,1.3,C)*cn(1,2.6,tt);l.scale=ke(l.scale,et,12,t);let wt=tt>.02?1:I;l.opacity=ke(l.opacity,wt,c?20:7.5,t);let zt=ie(l.vel.x*.0075,-13,13),$=l.rot+Math.sin(e*.42+l.phase)*.9+zt,xt=(l.hover||c?.22:1)*(1-tt),At=a*.5,Gt=o*.5,yt=(m.x-At)/Math.max(1,a*.5),Ht=(m.y-Gt)/Math.max(1,o*.5),Ne=ie(yt*13,-13,13)*xt,Xt=ie(-Ht*9,-9,9)*xt,se=l.hover||c||tt>.4?ie(1-tt,0,1)*.6:ie((g-11.4)/3.4,0,1)*.9;l.sync={sx:V,sy:j,w:Math.max(24,E)*l.scale,op:l.opacity,rot:$,hot:c?1:l.hover?.55:0,dist:tt>.01?cn(g,5.4,tt):g,tiltX:Xt,tiltY:Ne};let Vt=l.el;Vt.style.setProperty("--x",`${V.toFixed(2)}px`),Vt.style.setProperty("--y",`${j.toFixed(2)}px`),Vt.style.setProperty("--w",`${Math.max(24,E).toFixed(2)}px`),Vt.style.setProperty("--s",l.scale.toFixed(4)),Vt.style.setProperty("--r",`${$.toFixed(2)}deg`),Vt.style.setProperty("--ry",`${Ne.toFixed(2)}deg`),Vt.style.setProperty("--rx",`${Xt.toFixed(2)}deg`),Vt.style.setProperty("--blur",`${se.toFixed(2)}px`),Vt.style.setProperty("--o",l.opacity.toFixed(3)),Vt.style.setProperty("--ar",String(l.photo.aspect||.75)),Vt.classList.toggle("tiny",T);let J=c||tt>.5?9e3:Math.round(3e3-m.z*1e3);l.z!==J&&(l.z=J,Vt.style.zIndex=String(J));let ot=l.opacity<.14&&!c;Vt.style.pointerEvents=ot?"none":"auto",ot&&Vt.classList.contains("ready")?Vt.classList.remove("ready"):!ot&&!Vt.classList.contains("ready")&&l.img.classList.contains("loaded")&&Vt.classList.add("ready")}}async appendPhotos(t){let e=Array.from(t||[]).filter(s=>s.type.startsWith("image/"));if(!e.length)return 0;let n=0;for(let s of e){let r=URL.createObjectURL(s),a=await this._probeImage(r).catch(()=>null);if(!a){URL.revokeObjectURL(r);continue}let o=s.name.replace(/\.[^.]+$/,"").slice(0,18),l=this.cards.find(f=>f.slot&&!f.filled);if(l){this._fillSlot(l,{url:r,w:a.w,h:a.h,aspect:a.w/a.h,caption:o,blob:s,name:s.name}),this._persistCard(l),n++;continue}if(this.cards.length>=40){URL.revokeObjectURL(r);break}let h={id:`u${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`,file:s.name,src:r,w:a.w,h:a.h,aspect:a.w/a.h,place:"自选",caption:o,dominant:[120,120,130],blur:"",featured:!1,order:200+this.cards.length};this._addUploadCard(h,{blob:s}),n++}return this.uploadCount=this.uploadedCards().length,n}_fillSlot(t,{url:e,w:n,h:s,aspect:r,caption:a,blob:o,name:l}){t.photo.src&&t.photo.src.startsWith("blob:")&&URL.revokeObjectURL(t.photo.src),Object.assign(t.photo,{file:l||"photo",src:e,w:n,h:s,aspect:r,place:"自选",caption:a||"",featured:!1,v:null,blur:"",dominant:[120,120,130],slot:!1}),t.filled=!0,t.blob=o||null,t.el.style.setProperty("--ar",String(r||.75)),t.img.src=Pu(t.photo),t.img.onload=()=>{t.el.classList.add("ready"),requestAnimationFrame(()=>t.img.classList.add("loaded"))}}_revertSlot(t){t.photo.src&&t.photo.src.startsWith("blob:")&&URL.revokeObjectURL(t.photo.src),Object.assign(t.photo,{file:"slot.jpg",src:t.slotSrc,w:900,h:1200,aspect:t.slotAspect||.75,place:"",caption:"",featured:!1,v:null,blur:"",dominant:[120,120,130],slot:!0}),t.filled=!1,t.blob=null,t.record=null,t.el.style.setProperty("--ar",String(t.slotAspect||.75)),t.img.src=Pu(t.photo)}_persistCard(t){if(!t.blob)return;let e={id:t.photo.id,name:t.photo.file||"photo",caption:t.photo.caption||"",blob:t.blob,ts:Date.now()};t.slot&&(e.slotId=t.photo.id),t.record=e,lw(e).catch(()=>{})}uploadedCards(){return this.cards.filter(t=>t.uploaded||t.slot&&t.filled)}listPhotos(){return this.uploadedCards().map(t=>({id:t.photo.id,src:t.photo.src,caption:t.photo.caption||"",name:t.photo.file||"photo"}))}async removePhoto(t){let e=this.cards.findIndex(s=>s.photo.id===t);if(e<0)return!1;let n=this.cards[e];return hw(n.photo.id).catch(()=>{}),n.slot?this._revertSlot(n):(n.photo.src&&n.photo.src.startsWith("blob:")&&URL.revokeObjectURL(n.photo.src),n.el.remove(),this.cards.splice(e,1)),this.uploadCount=this.uploadedCards().length,!0}async replacePhoto(t,e){let n=this.cards.find(o=>o.photo.id===t);if(!n||!e||!e.type.startsWith("image/"))return!1;let s=URL.createObjectURL(e),r=await this._probeImage(s).catch(()=>null);if(!r)return URL.revokeObjectURL(s),!1;let a=n.photo.caption||e.name.replace(/\.[^.]+$/,"").slice(0,18);return this._fillSlot(n,{url:s,w:r.w,h:r.h,aspect:r.w/r.h,caption:a,blob:e,name:e.name}),n.slot||(n.uploaded=!0),this._persistCard(n),this.uploadCount=this.uploadedCards().length,!0}setCaption(t,e){let n=this.cards.find(s=>s.photo.id===t);return n?(n.photo.caption=String(e||"").slice(0,28),n.blob&&this._persistCard(n),!0):!1}_probeImage(t){return new Promise((e,n)=>{let s=new Image;s.onload=()=>e({w:s.naturalWidth,h:s.naturalHeight}),s.onerror=n,s.src=t})}};var Lu=class extends Es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Jn;t.deleteAttribute("uv");let e=new Ri({side:Ci}),n=new Ri,s=new on(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Jo(t,n,6),o=new ui;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Jt(t,ja(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Jt(t,ja(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Jt(t,ja(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Jt(t,ja(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new Jt(t,ja(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new Jt(t,ja(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ja(i){return new ul({color:0,emissive:16777215,emissiveIntensity:i})}var Sp=.086,Mp=.08,Y_=.55;function Du(i,t,e,n,s,r){let a=Math.min(r,n/2,s/2),o=i;return o.moveTo(t+a,e),o.lineTo(t+n-a,e),o.quadraticCurveTo(t+n,e,t+n,e+a),o.lineTo(t+n,e+s-a),o.quadraticCurveTo(t+n,e+s,t+n-a,e+s),o.lineTo(t+a,e+s),o.quadraticCurveTo(t,e+s,t,e+s-a),o.lineTo(t,e+a),o.quadraticCurveTo(t,e,t+a,e),o}var Nu=class{constructor(t){this.rig=t,this.frameScene=new Es,this.camera=t.camera,this.items=new Map,this._geo=new Map,this._lipGeo=new Map,this._ray=new _l,this._ndc=new it,this._pos=new L,this._t=0;let e=new qa(t.renderer);this.envMap=e.fromScene(new Lu,.04).texture,e.dispose(),this.maxAniso=t.renderer.capabilities.getMaxAnisotropy(),this.glowTexture=hr(128,"rgba(255,214,150,"),this.brushedTexture=this._makeBrushedTexture(),this.sheenTexture=this._makeSheenTexture(),this.keyLight=new on(16771526,22,24,2),this.rimLight=new on(10476799,8,24,2),this.fillLight=new on(16758903,6,20,2),this.frameScene.add(this.keyLight,this.rimLight,this.fillLight),this.frameScene.add(new Nr(3358810,.5))}_makeBrushedTexture(){let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d");n.fillStyle="#b6b6b6",n.fillRect(0,0,256,256);for(let r=0;r<1500;r++){let a=Math.random()*256,o=30+Math.random()*240,l=Math.random()*256,c=110+Math.floor(Math.random()*130);n.strokeStyle=`rgba(${c},${c},${c},${.08+Math.random()*.16})`,n.lineWidth=Math.random()<.78?.6:1.4,n.beginPath(),n.moveTo(l,a),n.lineTo(l+o,a),n.stroke()}let s=new Fn(e);return s.wrapS=s.wrapT=Ta,s.repeat.set(2.4,2.4),s.anisotropy=this.maxAniso,s}_makeSheenTexture(){let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,256,256,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.36,"rgba(255,255,255,0)"),s.addColorStop(.46,"rgba(255,250,235,0.42)"),s.addColorStop(.52,"rgba(255,255,255,0.78)"),s.addColorStop(.58,"rgba(255,248,230,0.36)"),s.addColorStop(.7,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,256,256);let r=new Fn(e);return r.colorSpace=Ye,r}_geometry(t){let e=Math.round(t*1e3);if(this._geo.has(e))return this._geo.get(e);let n=1e3/e,s=Sp,r=new Ir;Du(r,-.5,-n/2,1,n,.03);let a=new ir;Du(a,-.5+s,-n/2+s,1-s*2,n-s*2,.014),a.clockwise=!0,r.holes.push(a);let o=new Oa(r,{depth:Mp,bevelEnabled:!0,bevelThickness:.02,bevelSize:.014,bevelSegments:3,curveSegments:6});return o.translate(0,0,-Mp/2),o.computeVertexNormals(),this._geo.set(e,o),o}_lipGeometry(t){let e=Math.round(t*1e3);if(this._lipGeo.has(e))return this._lipGeo.get(e);let n=1e3/e,s=Sp,r=.05,a=.004,o=.5-s+r,l=n/2-s+r,c=.5-s-a,h=n/2-s-a,f=new Ir;Du(f,-o,-l,o*2,l*2,.02);let u=new ir;Du(u,-c,-h,c*2,h*2,.012),u.clockwise=!0,f.holes.push(u);let d=new Oa(f,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.004,bevelSegments:2,curveSegments:6});return d.translate(0,0,Mp/2-.012),d.computeVertexNormals(),this._lipGeo.set(e,d),d}_create(t){if(!t)return null;let e=t.aspect||.75,n=1/e,s=this._geometry(e),r=this._lipGeometry(e),a=Sp,o=new Hi;o.matrixAutoUpdate=!0;let l=new Ri({color:11565610,metalness:1,roughness:.22,roughnessMap:this.brushedTexture,envMap:this.envMap,envMapIntensity:2.2,emissive:1839106,emissiveIntensity:.06,fog:!1}),c=new ka({color:16773586,metalness:1,roughness:.1,envMap:this.envMap,envMapIntensity:1.9,clearcoat:1,clearcoatRoughness:.08,emissive:2759174,emissiveIntensity:.05,fog:!1}),h=new Jt(s,[l,c]);o.add(h);let f=new ka({color:16774104,metalness:1,roughness:.06,envMap:this.envMap,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:.06,emissive:3350538,emissiveIntensity:.08,fog:!1}),u=new Jt(r,f);o.add(u);let d=new bi({color:16777215,toneMapped:!1,fog:!1,transparent:!1}),p=new bi({color:724759,fog:!1}),v=new Jt(new Yi(1-a*2+.006,n-a*2+.006),p);v.position.z=.004,o.add(v);let m=new Yi(1-a*2-.026,n-a*2-.026),g=new Jt(m,d);g.position.z=.012,o.add(g);let b=new bi({map:this.sheenTexture,transparent:!0,opacity:0,depthWrite:!1,blending:di,toneMapped:!1,fog:!1}),E=new Jt(new Yi(1-a*2-.018,n-a*2-.018),b);E.position.z=.016,o.add(E);let y=new bi({color:658966,fog:!1}),T=new Jt(new Yi(1-a*1.4,n-a*1.4),y);T.position.z=-.02,o.add(T);let w=new bi({map:this.glowTexture,color:16767392,transparent:!0,opacity:.3,depthWrite:!1,blending:di,fog:!1}),_=new Jt(new Yi(1+Y_,n+Y_),w);_.position.z=-.045,o.add(_);let M={group:o,materials:[l,c,f,p,y],metal:l,polish:c,photoMat:d,glowMat:w,sheenMat:b,sheen:E,opacity:1,hot:0,photoMesh:g,ready:!1};this.frameScene.add(o);let F=t.src;return M.sig=F,F&&W_(F).then(R=>{let I;if(location.protocol==="file:"){let U=document.createElement("canvas");U.width=R.naturalWidth||R.width,U.height=R.naturalHeight||R.height,U.getContext("2d").drawImage(R,0,0),I=new Fn(U)}else I=new Ai(R);I.colorSpace=Ye,I.anisotropy=this.maxAniso,I.minFilter=Un,I.magFilter=Ti,I.generateMipmaps=!0,I.needsUpdate=!0,d.map=I,d.needsUpdate=!0,M.ready=!0}).catch(()=>{}),M}_setOpacity(t,e){if(Math.abs(t.opacity-e)<.004)return;t.opacity=e;let n=Math.max(0,Math.min(1,e));for(let s of t.materials)s.transparent=n<.995,s.opacity=n,s.needsUpdate=!0;t.photoMat.transparent=n<.995,t.photoMat.opacity=n}_setHot(t,e,n){t.hot=ke(t.hot,e,9,n);let s=t.hot,r=t.opacity;t.metal.emissiveIntensity=.05+s*.22,t.polish.emissiveIntensity=.05+s*.42,t.glowMat.opacity=(.3+s*.55)*r,t.sheenMat.opacity=(.1+s*.3)*r}sync(t,e=1/60){if(!t||!t.length)return;let n=this.rig,s=this.camera,r=n.width,a=n.height,o=a/2/Math.tan(s.fov*Math.PI/360),l=s.matrixWorld;this.keyLight.position.set(.85,1.05,-3.4).applyMatrix4(l),this.rimLight.position.set(-1.5,-.7,-3).applyMatrix4(l),this.fillLight.position.set(.1,-1.3,-2.6).applyMatrix4(l);let c=performance.now(),h=new Set;for(let f of t){let u=f.sync;if(!u)continue;let d=f.photo.id,p=this.items.get(d);if(p&&p.sig!==f.photo.src&&(this._disposeItem(p),this.items.delete(d),p=null),!p){if(p=this._create(f.photo),!p)continue;this.items.set(d,p)}h.add(d);let v=u.op>.02;if(p.group.visible=v,!v)continue;this._ndc.set(u.sx/r*2-1,-(u.sy/a*2-1)),this._ray.setFromCamera(this._ndc,s),this._ray.ray.at(u.dist,p.group.position);let m=u.w*u.dist/o;p.group.scale.set(m,m,m),p.group.quaternion.copy(s.quaternion),p.group.rotateY(Dl.degToRad(u.tiltY||0)),p.group.rotateX(Dl.degToRad(u.tiltX||0)),p.group.rotateZ(Dl.degToRad(u.rot||0)),this._setOpacity(p,u.op),this._setHot(p,u.hot||0,e),p.sheen.position.x=Math.sin(c*6e-4+(u.rot||0)*.12)*.018}for(let[f,u]of this.items)h.has(f)||(u.group.visible=!1)}render(){let t=this.rig.renderer,e=t.autoClear;t.autoClear=!1,t.clearDepth(),t.render(this.frameScene,this.camera),t.autoClear=e}_disposeItem(t){this.frameScene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(s=>{s.map&&s.map!==this.glowTexture&&s.map.dispose?.(),s.dispose?.()})})}dispose(){for(let t of this.items.values())this.frameScene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(s=>s.dispose?.())});this.items.clear();for(let t of this._geo.values())t.dispose();this._geo.clear();for(let t of this._lipGeo.values())t.dispose();this._lipGeo.clear(),this.envMap.dispose(),this.glowTexture.dispose(),this.brushedTexture.dispose(),this.sheenTexture.dispose()}};var so=typeof self<"u"?self:{};function Ve(i,t){i=i.split(".");for(var e,n=so;i.length&&(e=i.shift());)i.length||t===void 0?n=n[e]&&n[e]!==Object.prototype[e]?n[e]:n[e]={}:n[e]=t}function zr(){throw Error("Invalid UTF8")}function K_(i,t){return t=String.fromCharCode.apply(null,t),i==null?t:i+t}var bp,Z_,Np,Ku,Fu=void 0,uw=typeof TextDecoder<"u",dw=typeof TextEncoder<"u";function yv(i){if(dw)i=(Z_||(Z_=new TextEncoder)).encode(i);else{let e=0,n=new Uint8Array(3*i.length);for(let s=0;s<i.length;s++){var t=i.charCodeAt(s);if(t<128)n[e++]=t;else{if(t<2048)n[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<i.length){let r=i.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,n[e++]=t>>18|240,n[e++]=t>>12&63|128,n[e++]=t>>6&63|128,n[e++]=63&t|128;continue}s--}t=65533}n[e++]=t>>12|224,n[e++]=t>>6&63|128}n[e++]=63&t|128}}i=e===n.length?n:n.subarray(0,e)}return i}t:{for(Ep=["CLOSURE_FLAGS"],Uu=so,Ou=0;Ou<Ep.length;Ou++)if((Uu=Uu[Ep[Ou]])==null){Ku=null;break t}Ku=Uu}var Ep,Uu,Ou,j_=Ku&&Ku[748402147];function J_(){var i=so.navigator;return i&&(i=i.userAgent)?i:""}function md(i){return md[" "](i),i}Np=j_==null||j_,md[" "]=function(){};var Sv={},Xl=null;function fw(i){var t=i.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(i[t-1])!=-1&&(e="=.".indexOf(i[t-2])!=-1?e-2:e-1);var n=new Uint8Array(e),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),f=Xl[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Mv();for(var l=0;;){let c=o(-1),h=o(0),f=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),f!=64&&(a(h<<4&240|f>>2),u!=64&&a(f<<6&192|u))}})(i,function(r){n[s++]=r}),s!==e?n.subarray(0,s):n}function Mv(){if(!Xl){Xl={};var i="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let n=i.concat(t[e].split(""));Sv[e]=n;for(let s=0;s<n.length;s++){let r=n[s];Xl[r]===void 0&&(Xl[r]=s)}}}}var pw=typeof Uint8Array<"u",bv=!(J_().indexOf("Trident")!=-1||J_().indexOf("MSIE")!=-1)&&typeof btoa=="function",Q_=/[-_.]/g,mw={"-":"+",_:"/",".":"="};function gw(i){return mw[i]||""}function Ev(i){if(!bv)return fw(i);i=Q_.test(i)?i.replace(Q_,gw):i,i=atob(i);var t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);return t}function um(i){return pw&&i!=null&&i instanceof Uint8Array}var ro={};function Zr(){return t1||(t1=new as(null,ro))}function dm(i){wv(ro);var t=i.h;return(t=t==null||um(t)?t:typeof t=="string"?Ev(t):null)==null?t:i.h=t}var t1,as=class{i(){return new Uint8Array(dm(this)||0)}constructor(i,t){if(wv(t),this.h=i,i!=null&&i.length===0)throw Error("ByteString should be constructed with non-empty values")}};function wv(i){if(i!==ro)throw Error("illegal external caller")}function Tv(i,t){i.__closure__error__context__984382||(i.__closure__error__context__984382={}),i.__closure__error__context__984382.severity=t}var e1=void 0;function Kl(i){return Tv(i=Error(i),"warning"),i}function ao(i,t){if(i!=null){var e=e1??(e1={}),n=e[i]||0;n>=t||(e[i]=n+1,Tv(i=Error(),"incident"),(function(s){so.setTimeout(()=>{throw s},0)})(i))}}function Jr(){return typeof BigInt=="function"}var _o=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Vs(i,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&i?Symbol.for(i):i!=null?Symbol(i):Symbol():t}var _r,_w=Vs("jas",void 0,!0),i1=Vs(void 0,"0di"),Gl=Vs(void 0,"1oa"),os=Vs(void 0,Symbol()),vw=Vs(void 0,"0ub"),xw=Vs(void 0,"0ubs"),Fp=Vs(void 0,"0ubsb"),yw=Vs(void 0,"0actk"),Av=Vs("m_m","jb",!0),Rv={Va:{value:0,configurable:!0,writable:!0,enumerable:!1}},Cv=Object.defineProperties,Dt=_o?_w:"Va",n1=[];function ec(i,t){_o||Dt in i||Cv(i,Rv),i[Dt]|=t}function ci(i,t){_o||Dt in i||Cv(i,Rv),i[Dt]=t}function vo(i){return ec(i,34),i}function Zl(i){return ec(i,8192),i}function fm(i,t){return 2&t&&(i|=2),1|i}ci(n1,7),_r=Object.freeze(n1);var Pv={};function oo(i){return i!=null&&i[Av]===Pv}function Wi(i,t){return t===void 0?i.i!==jr&&!!(2&i.B[Dt]):!!(2&t)&&i.i!==jr}var jr={};function gd(i,t){if(i!=null){if(typeof i=="string")i=i?new as(i,ro):Zr();else if(!(i instanceof as))if(um(i))i=i.length?new as(new Uint8Array(i),ro):Zr();else{if(!t)throw Error();i=void 0}}return i}var Zu=class{constructor(t,e,n){this.h=t,this.i=e,this.l=n}next(){var t=this.h.next();return t.done||(t.value=this.i.call(this.l,t.value)),t}[Symbol.iterator](){return this}};function Iv(i,t,e){var n,s=128&t?0:-1,r=i.length;(n=!!r)&&(n=(n=i[r-1])!=null&&typeof n=="object"&&n.constructor===Object);var a=r+(n?-1:0);for(t=128&t?1:0;t<a;t++)e(t-s,i[t]);if(n){i=i[r-1];for(let o in i)!isNaN(o)&&e(+o,i[o])}}Object.freeze({});var Lv={};function xo(i){return 128&i?Lv:void 0}function _d(i){return i.hb=!0,i}var Sw=_d(i=>typeof i=="number"),s1=_d(i=>typeof i=="string"),Mw=_d(i=>typeof i=="boolean"),vd=typeof so.BigInt=="function"&&typeof so.BigInt(0)=="bigint";function gi(i){var t=i;if(s1(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Sw(t)&&!Number.isSafeInteger(t))throw Error(String(t));return vd?BigInt(i):i=Mw(i)?i?"1":"0":s1(i)?i.trim()||"0":String(i)}var Up=_d(i=>vd?i>=Ew&&i<=Tw:i[0]==="-"?r1(i,bw):r1(i,ww)),bw=Number.MIN_SAFE_INTEGER.toString(),Ew=vd?BigInt(Number.MIN_SAFE_INTEGER):void 0,ww=Number.MAX_SAFE_INTEGER.toString(),Tw=vd?BigInt(Number.MAX_SAFE_INTEGER):void 0;function r1(i,t){if(i.length>t.length)return!1;if(i.length<t.length||i===t)return!0;for(let e=0;e<i.length;e++){let n=i[e],s=t[e];if(n>s)return!1;if(n<s)return!0}}var ju,Aw=typeof Uint8Array.prototype.slice=="function",Se=0,De=0;function Op(i){var t=i>>>0;Se=t,De=(i-t)/4294967296>>>0}function Qr(i){if(i<0){Op(-i);let[t,e]=gm(Se,De);Se=t>>>0,De=e>>>0}else Op(i)}function pm(i){var t=ju||(ju=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+i,!0),De=0,Se=t.getUint32(0,!0)}function Dv(i,t){var e=4294967296*t+(i>>>0);return Number.isSafeInteger(e)?e:lo(i,t)}function Rw(i,t){return gi(Jr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(i>>>0)):lo(i,t))}function Nv(i,t){return Jr()?gi(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(i)))):gi(mm(i,t))}function lo(i,t){if(i>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+i);else Jr()?e=""+(BigInt(t)<<BigInt(32)|BigInt(i)):(i=(16777215&i)+6777216*(e=16777215&(i>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,i>=1e7&&(e+=i/1e7>>>0,i%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+a1(e)+a1(i));return e}function a1(i){return i=String(i),"0000000".slice(i.length)+i}function mm(i,t){if(2147483648&t)if(Jr())i=""+(BigInt(0|t)<<BigInt(32)|BigInt(i>>>0));else{let[e,n]=gm(i,t);i="-"+lo(e,n)}else i=lo(i,t);return i}function ic(i){if(i.length<16)Qr(Number(i));else if(Jr())i=BigInt(i),Se=Number(i&BigInt(4294967295))>>>0,De=Number(i>>BigInt(32)&BigInt(4294967295));else{let t=+(i[0]==="-");De=Se=0;let e=i.length;for(let n=t,s=(e-t)%6+t;s<=e;n=s,s+=6){let r=Number(i.slice(n,s));De*=1e6,(Se=1e6*Se+r)>=4294967296&&(De+=Math.trunc(Se/4294967296),De>>>=0,Se>>>=0)}if(t){let[n,s]=gm(Se,De);Se=n,De=s}}}function gm(i,t){return t=~t,i?i=1+~i:t+=1,[i,t]}function zn(i){return Array.prototype.slice.call(i)}var qr=typeof BigInt=="function"?BigInt.asIntN:void 0,Bp=typeof BigInt=="function"?BigInt.asUintN:void 0,Gn=Number.isSafeInteger,nc=Number.isFinite,mr=Math.trunc,Cw=gi(0);function Fv(i){if(typeof i!="number")throw Error(`Value of float/double field must be a number, found ${typeof i}: ${i}`);return i}function un(i){return i==null||typeof i=="number"?i:i==="NaN"||i==="Infinity"||i==="-Infinity"?Number(i):void 0}function Ju(i){if(typeof i!="boolean"){var t=typeof i;throw Error(`Expected boolean but got ${t!="object"?t:i?Array.isArray(i)?"array":t:"null"}: ${i}`)}return i}var Pw=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function yo(i){switch(typeof i){case"bigint":return!0;case"number":return nc(i);case"string":return Pw.test(i);default:return!1}}function ks(i){if(i!=null){if(!nc(i))throw Kl("enum");i|=0}return i}function ta(i){if(i==null)return i;if(typeof i=="string"&&i)i=+i;else if(typeof i!="number")return;return nc(i)?0|i:void 0}function Uv(i){if(i==null)return i;if(typeof i=="string"&&i)i=+i;else if(typeof i!="number")return;return nc(i)?i>>>0:void 0}function Ov(i,t){if(t??(t=1024),!yo(i))throw Kl("int64");var e=typeof i;switch(t){case 512:switch(e){case"string":return Qu(i);case"bigint":return String(qr(64,i));default:return kp(i)}case 1024:switch(e){case"string":return zv(i);case"bigint":return gi(qr(64,i));default:return gi(Gn(i)?i:kp(i))}case 0:switch(e){case"string":return Qu(i);case"bigint":return gi(qr(64,i));default:return _m(i)}default:return(function(n,s=`unexpected value ${n}!`){throw Error(s)})(t,"Unknown format requested type for int64")}}function Bv(i){var t=i.length;return(i[0]==="-"?t<20||t===20&&i<="-9223372036854775808":t<19||t===19&&i<="9223372036854775807")?i:(ic(i),mm(Se,De))}function kv(i){if(i[0]==="-")var t=!1;else t=(t=i.length)<20||t===20&&i<="18446744073709551615";return t?i:(ic(i),lo(Se,De))}function _m(i){if(i=mr(i),!Gn(i)){Qr(i);var t=Se,e=De;(i=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),i=typeof(t=Dv(t,e))=="number"?i?-t:t:i?"-"+t:t}return i}function kp(i){return i=mr(i),Gn(i)?i=String(i):(Qr(i),i=mm(Se,De)),i}function Qu(i){var t=mr(Number(i));return Gn(t)?String(t):((t=i.indexOf("."))!==-1&&(i=i.substring(0,t)),Bv(i))}function zv(i){var t=mr(Number(i));return Gn(t)?gi(t):((t=i.indexOf("."))!==-1&&(i=i.substring(0,t)),Jr()?gi(qr(64,BigInt(i))):gi(Bv(i)))}function td(i){var t=typeof i;return i==null?i:t==="bigint"?gi(qr(64,i)):yo(i)?t==="string"?zv(i):gi(Gn(i)?i:kp(i)):void 0}function vm(i){if(i==null)return i;var t=typeof i;if(t==="bigint")return String(qr(64,i));if(yo(i)){if(t==="string")return Qu(i);if(t==="number")return _m(i)}}function Iw(i){if(i==null)return i;var t=typeof i;if(t==="bigint")return String(Bp(64,i));if(yo(i)){if(t==="string")return t=mr(Number(i)),Gn(t)&&t>=0?i=String(t):((t=i.indexOf("."))!==-1&&(i=i.substring(0,t)),i=kv(i)),i;if(t==="number")return(function(e){return(e=mr(e))>=0&&Gn(e)||(Qr(e),e=Dv(Se,De)),e})(i)}}function Gv(i){if(i==null||typeof i=="string"||i instanceof as)return i}function Hv(i){if(typeof i!="string")throw Error();return i}function Os(i){if(i!=null&&typeof i!="string")throw Error();return i}function Li(i){return i==null||typeof i=="string"?i:void 0}function xm(i,t,e,n){return oo(i)?i:Array.isArray(i)?((n=(e=0|i[Dt])|32&n|2&n)!==e&&ci(i,n),new t(i)):(e?2&n?((i=t[i1])||(vo((i=new t).B),i=t[i1]=i),t=i):t=new t:t=void 0,t)}function Lw(i,t,e){return t?Ov(i,1024):td(i)??(e?Cw:void 0)}function Dw(i){return i}var Nw={},Fw=(function(){try{return md(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),$l=class{constructor(){this.h=new Map}get(t){return this.h.get(t)}set(t,e){return this.h.set(t,e),this.size=this.h.size,this}delete(t){return t=this.h.delete(t),this.size=this.h.size,t}clear(){this.h.clear(),this.size=this.h.size}has(t){return this.h.has(t)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(t,e){return this.h.forEach(t,e)}[Symbol.iterator](){return this.entries()}},Uw=Fw?(Object.setPrototypeOf($l.prototype,Map.prototype),Object.defineProperties($l.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),$l):class extends Map{constructor(){super()}};function o1(i){return i}function wp(i){if(2&i.N)throw Error("Cannot mutate an immutable Map")}var l1,Gs=class extends Uw{constructor(i,t,e=o1,n=o1){super(),this.N=0|i[Dt],this.O=t,this.ca=e,this.na=this.O?Ow:n;for(let s=0;s<i.length;s++){let r=i[s],a=e(r[0],!1,!0),o=r[1];t?o===void 0&&(o=null):o=n(r[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}fa(i){return Zl(Array.from(super.entries(),i))}clear(){wp(this),super.clear()}delete(i){return wp(this),super.delete(this.ca(i,!0,!1))}entries(){if(this.O){var i=super.keys();i=new Zu(i,Bw,this)}else i=super.entries();return i}values(){if(this.O){var i=super.keys();i=new Zu(i,Gs.prototype.get,this)}else i=super.values();return i}forEach(i,t){this.O?super.forEach((e,n,s)=>{i.call(t,s.get(n),n,s)}):super.forEach(i,t)}set(i,t){return wp(this),(i=this.ca(i,!0,!1))==null?this:t==null?(super.delete(i),this):super.set(i,this.na(t,!0,!0,this.O,!1,this.N))}fb(i){var t=this.ca(i[0],!1,!0);i=i[1],i=this.O?i===void 0?null:i:this.na(i,!1,!0,void 0,!1,this.N),super.set(t,i)}has(i){return super.has(this.ca(i,!1,!1))}get(i){i=this.ca(i,!1,!1);var t=super.get(i);if(t!==void 0){var e=this.O;return e?((e=this.na(t,!1,!0,e,this.Fa,this.N))!==t&&super.set(i,e),e):t}}[Symbol.iterator](){return this.entries()}};function Ow(i,t,e,n,s,r){return i=xm(i,n,e,r),s&&(i=Sm(i)),i}function Bw(i){return[i,this.get(i)]}function c1(){return l1||(l1=new Gs(vo([]),void 0,void 0,void 0,Nw))}function xd(i){return os?i[os]:void 0}function ed(i,t){for(let e in i)!isNaN(e)&&t(i,+e,i[e])}Gs.prototype.toJSON=void 0;var kw,h1,u1,zp=class{};function zw(i,t){t<100||ao(xw,1)}function yd(i,t,e,n){var s=n!==void 0;n=!!n;var r,a=os;!s&&_o&&a&&(r=i[a])&&ed(r,zw),a=[];var o=i.length;r=4294967295;var l=!1,c=!!(64&t),h=c?128&t?0:-1:void 0;if(!(1&t)){var f=o&&i[o-1];f!=null&&typeof f=="object"&&f.constructor===Object?r=--o:f=void 0,!c||128&t||s||(l=!0,r=(kw??Dw)(r-h,h,i,f,void 0)+h)}t=void 0;for(var u=0;u<o;u++){let d=i[u];if(d!=null&&(d=e(d,n))!=null)if(c&&u>=r){let p=u-h;(t??(t={}))[p]=d}else a[u]=d}if(f)for(let d in f){if((o=f[d])==null||(o=e(o,n))==null)continue;let p;u=+d,c&&!Number.isNaN(u)&&(p=u+h)<r?a[p]=o:(t??(t={}))[d]=o}return t&&(l?a.push(t):a[r]=t),s&&(e=os)&&(i=xd(i))&&i instanceof zp&&(a[e]=(function(d){var p=new zp;return ed(d,(v,m,g)=>{p[m]=zn(g)}),p.h=d.h,p})(i)),a}function Gw(i){return i[0]=jl(i[0]),i[1]=jl(i[1]),i}function jl(i){switch(typeof i){case"number":return Number.isFinite(i)?i:""+i;case"bigint":return Up(i)?Number(i):""+i;case"boolean":return i?1:0;case"object":if(Array.isArray(i)){var t=0|i[Dt];return i.length===0&&1&t?void 0:yd(i,t,jl)}if(oo(i))return Vv(i);if(i instanceof as){if((t=i.h)==null)i="";else if(typeof t=="string")i=t;else{if(bv){for(var e="",n=0,s=t.length-10240;n<s;)e+=String.fromCharCode.apply(null,t.subarray(n,n+=10240));e+=String.fromCharCode.apply(null,n?t.subarray(n):t),t=btoa(e)}else{e===void 0&&(e=0),Mv(),e=Sv[e],n=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],a=t[c+1],o=t[c+2],l=e[r>>2];r=e[(3&r)<<4|a>>4],a=e[(15&a)<<2|o>>6],o=e[63&o],n[h++]=l+r+a+o}switch(l=0,o=s,t.length-c){case 2:o=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],n[h]=e[t>>2]+e[(3&t)<<4|l>>4]+o+s}t=n.join("")}i=i.h=t}return i}return i instanceof Gs?i=i.size!==0?i.fa(Gw):void 0:void 0}return i}function Vv(i){return yd(i=i.B,0|i[Dt],jl)}function $r(i,t){return Wv(i,t[0],t[1])}function Wv(i,t,e,n=0){if(i==null){var s=32;e?(i=[e],s|=128):i=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(i))throw Error("narr");if(s=0|i[Dt],Np&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Np)throw Error("carr");ao(yw,5)})(),256&s)throw Error("farr");if(64&s)return(s|n)!==s&&ci(i,s|n),i;if(e&&(s|=128,e!==i[0]))throw Error("mid");t:{s|=64;var r=(e=i).length;if(r){var a=r-1;let l=e[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(e[r+t]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break t}}if(t){if((o=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return ci(i,64|s|n),i}function Hw(i,t){if(typeof i!="object")return i;if(Array.isArray(i)){var e=0|i[Dt];return i.length===0&&1&e?void 0:d1(i,e,t)}if(oo(i))return f1(i);if(i instanceof Gs){if(2&(t=i.N))return i;if(!i.size)return;if(e=vo(i.fa()),i.O)for(i=0;i<e.length;i++){let n=e[i],s=n[1];s=s==null||typeof s!="object"?void 0:oo(s)?f1(s):Array.isArray(s)?d1(s,0|s[Dt],!!(32&t)):void 0,n[1]=s}return e}return i instanceof as?i:void 0}function d1(i,t,e){return 2&t||(!e||4096&t||16&t?i=So(i,t,!1,e&&!(16&t)):(ec(i,34),4&t&&Object.freeze(i))),i}function ym(i,t,e){return i=new i.constructor(t),e&&(i.i=jr),i.o=jr,i}function f1(i){var t=i.B,e=0|t[Dt];return Wi(i,e)?i:Mm(i,t,e)?ym(i,t):So(t,e)}function So(i,t,e,n){return n??(n=!!(34&t)),i=yd(i,t,Hw,n),n=32,e&&(n|=2),ci(i,t=16769217&t|n),i}function Sm(i){var t=i.B,e=0|t[Dt];return Wi(i,e)?Mm(i,t,e)?ym(i,t,!0):new i.constructor(So(t,e,!1)):i}function Mo(i){if(i.i!==jr)return!1;var t=i.B;return ec(t=So(t,0|t[Dt]),2048),i.B=t,i.i=void 0,i.o=void 0,!0}function ea(i){if(!Mo(i)&&Wi(i,0|i.B[Dt]))throw Error()}function vr(i,t){t===void 0&&(t=0|i[Dt]),32&t&&!(4096&t)&&ci(i,4096|t)}function Mm(i,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(ci(t,2|e),i.i=jr,!0)}var Xv=gi(0),dr={};function Xe(i,t,e,n){if((t=ls(i.B,t,void 0,n))!==null||e&&i.o!==jr)return t}function ls(i,t,e,n){if(t===-1)return null;var s=t+(e?0:-1),r=i.length-1;if(!(r<1+(e?0:-1))){if(s>=r){var a=i[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){e=a[t];var o=!0}else{if(s!==r)return;e=a}}else e=i[s];if(n&&e!=null){if((n=n(e))==null)return n;if(!Object.is(n,e))return o?a[t]=n:i[s]=n,n}return e}}function ne(i,t,e,n){ea(i);var s=i.B;return li(s,0|s[Dt],t,e,n),i}function li(i,t,e,n,s){var r=e+(s?0:-1),a=i.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=i[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[e]=n,t}return r<=a?(i[r]=n,t):(n!==void 0&&(e>=(a=(t??(t=0|i[Dt]))>>14&1023||536870912)?n!=null&&(i[a+(s?0:-1)]={[e]:n}):i[r]=n),t)}function qv(i,t){return oo(i=ls(i.B,t))||Array.isArray(i)}function $v(i,t,e){return qv(i,t=jv(i,e)===t?t:-1)}function Wr(i,t,e,n,s){var r=i.B,a=0|r[Dt];n=n&&n!==4?n!==1&&(i?Wi(i,a):2&a)?1:n:4,s=!!s||n===3,n===2&&Mo(i)&&(a=0|(r=i.B)[Dt]);var o=(i=bm(r,t))===_r?7:0|i[Dt],l=fm(o,a),c=!(4&l);if(c){let h=0,f=0;for(;h<i.length;h++){let u=e(i[h]);u!=null&&(i[f++]=u)}f<h&&(i.length=f),e=-513&l|4,l=e&=-1025,l&=-4097}return l!==o&&(ci(i,l),2&l&&Object.freeze(i)),Yv(i,l,r,a,t,n,c,s)}function Yv(i,t,e,n,s,r,a,o){var l=t,c=co(t);return c&&r===2&&(i=zn(i),l=0,t=Yr(t,n),n=li(e,n,s,i),c=!1),c||(r===1||r===4&&(2&t||!(16&t)&&32&n)?((t|=!i.length||a&&!(4096&t)||32&n&&!(4096&t||16&t)?2:256)!==l&&ci(i,t),Object.freeze(i)):(o||(t|=16),t!==l&&ci(i,t))),2&t||!(4096&t||16&t)||vr(e,n),i}function bm(i,t,e){return i=ls(i,t,e),Array.isArray(i)?i:_r}function co(i){return!!(2&i)&&!!(4&i)||!!(256&i)}function Kv(i){return gd(i,!0)}function Zv(i){i=zn(i);for(let t=0;t<i.length;t++){let e=i[t]=zn(i[t]);Array.isArray(e[1])&&(e[1]=vo(e[1]))}return Zl(i)}function sc(i,t,e,n){ea(i),li(i=i.B,0|i[Dt],t,(n==="0"?Number(e)===0:e===n)?void 0:e)}function xr(i,t,e){if(2&t)throw Error();var n=xo(t),s=bm(i,e,n),r=s===_r?7:0|s[Dt],a=fm(r,t);return(2&a||co(a)||16&a)&&(a===r||co(a)||ci(s,a),s=zn(s),r=0,a=Yr(a,t),li(i,t,e,s,n)),(a&=-13)!==r&&ci(s,a),s}function jv(i,t){return wm(Em(i=i.B),i,void 0,t)}function Em(i){if(_o)return i[Gl]??(i[Gl]=new Map);if(Gl in i)return i[Gl];var t=new Map;return Object.defineProperty(i,Gl,{value:t}),t}function Jv(i,t,e,n,s){var r=Em(i),a=wm(r,i,t,e,s);return a!==n&&(a&&(t=li(i,t,a,void 0,s)),r.set(e,n)),t}function wm(i,t,e,n,s){var r=i.get(n);if(r!=null)return r;r=0;for(let a=0;a<n.length;a++){let o=n[a];ls(t,o,s)!=null&&(r!==0&&(e=li(t,e,r,void 0,s)),r=o)}return i.set(n,r),r}function Tm(i,t,e){var n=0|i[Dt],s=xo(n),r=ls(i,e,s);if(oo(r)){if(!Wi(r))return Mo(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&n&&vo(a));if(a){let o=0|a[Dt];2&o&&(a=So(a,o))}return(a=$r(a,t))!==r&&li(i,n,e,a,s),a}function Vw(i,t,e,n,s){var r=!1;if(n=(function(a,o,l,c){return ls(a,o,l,c)})(i,n,s,a=>{var o=xm(a,e,!1,t);return r=o!==a&&o!=null,o}),n!=null)return r&&!Wi(n)&&vr(i,t),n}function Ae(i,t,e,n){var s=i.B,r=0|s[Dt];if((t=Vw(s,r,t,e,n))==null)return t;if(!Wi(i,r=0|s[Dt])){let a=Sm(t);a!==t&&(Mo(i)&&(r=0|(s=i.B)[Dt]),vr(s,r=li(s,r,e,t=a,n)))}return t}function Qv(i,t,e,n,s,r,a,o){r=r&&r!==4?r!==1&&(i?Wi(i,e):2&e)?1:r:4,a=!!a||r===3;var l=!!o&&!(i?Wi(i,e):2&e);(r===2||l)&&i&&Mo(i)&&(e=0|(t=i.B)[Dt]);var c=(i=bm(t,s))===_r?7:0|i[Dt],h=fm(c,e);if(o=!(4&h)){var f=i,u=e;let d=!!(2&h);d&&(u|=2);let p=!d,v=!0,m=0,g=0;for(;m<f.length;m++){let b=xm(f[m],n,!1,u);if(b instanceof n){if(!d){let E=Wi(b);p&&(p=!E),v&&(v=E)}f[g++]=b}}g<m&&(f.length=g),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(ci(i,h),2&h&&Object.freeze(i)),l&&!(8&h||!i.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(co(h)&&(i=zn(i),h=Yr(h,e),e=li(t,e,s,i)),n=i,l=h,c=0;c<n.length;c++)(f=n[c])!==(h=Sm(f))&&(n[c]=h);l|=8,ci(i,h=l=n.length?4096|l:-4097&l)}return Yv(i,h,t,e,s,r,o,a)}function ia(i,t,e){var n=i.B;return Qv(i,n,0|n[Dt],t,e,void 0,!1,!0)}function tx(i){return i==null&&(i=void 0),i}function kt(i,t,e,n,s){return ne(i,e,n=tx(n),s),n&&!Wi(n)&&vr(i.B),i}function kn(i,t,e,n){t:{var s=n=tx(n);ea(i);let r=i.B,a=0|r[Dt];if(s==null){let o=Em(r);if(wm(o,r,a,e)!==t)break t;o.set(e,0)}else a=Jv(r,a,e,t);li(r,a,t,s)}return n&&!Wi(n)&&vr(i.B),i}function Gp(i,t,e){ea(i);var n=i.B,s=0|n[Dt];if(e==null)li(n,s,t);else{var r=e===_r?7:0|e[Dt],a=r,o=co(r),l=o||Object.isFrozen(e),c=!0,h=!0;for(let u=0;u<e.length;u++){var f=e[u];o||(f=Wi(f),c&&(c=!f),h&&(h=f))}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(e=zn(e),a=0,r=Yr(r,s)),r!==a&&ci(e,r),s=li(n,s,t,e),2&r||!(4096&r||16&r)||vr(n,s)}return i}function Yr(i,t){return-273&(2&t?2|i:-3&i)}function Jl(i,t,e,n){ea(i);var s=i.B;i=Qv(i,s,0|s[Dt],e,t,2,!0),n=n??new e,i.push(n),t=e=i===_r?7:0|i[Dt],(n=Wi(n))?(e&=-9,i.length===1&&(e&=-4097)):e|=4096,e!==t&&ci(i,e),n||vr(s)}function En(i,t,e){return ta(Xe(i,t,e))}function Vi(i,t){return Xe(i,t,void 0,un)??0}function Hp(i,t,e,n){return Ae(i,t,e=jv(i,n)===e?e:-1,void 0)}function Vp(i,t){sc(i,3,t==null?t:Ju(t),!1)}function cs(i,t,e){if(e!=null){if(typeof e!="number"||!nc(e))throw Kl("int32");e|=0}ne(i,t,e)}function Tp(i,t,e){return ne(i,t,e==null?e:Ov(e))}function Gu(i,t,e){return ne(i,t,e==null?e:(function(n){if(!yo(n))throw Kl("uint64");switch(typeof n){case"string":var s=mr(Number(n));return Gn(s)&&s>=0?n=gi(s):((s=n.indexOf("."))!==-1&&(n=n.substring(0,s)),n=Jr()?gi(Bp(64,BigInt(n))):gi(kv(n))),n;case"bigint":return gi(Bp(64,n));default:return n>=0&&Gn(n)||((n=mr(n))>=0&&Gn(n)?n=String(n):(Qr(n),n=lo(Se,De))),gi(n)}})(e))}function Wt(i,t,e){ne(i,t,e==null?e:Fv(e))}function to(i,t,e){sc(i,t,e==null?e:Fv(e),0)}function dn(i,t,e){sc(i,t,Os(e),"")}function id(i,t,e){{ea(i);let a=i.B,o=0|a[Dt];if(e==null)li(a,o,t);else{var n=i=e===_r?7:0|e[Dt],s=co(i),r=s||Object.isFrozen(e);for(s||(i=0),r||(e=zn(e),n=0,i=Yr(i,o),r=!1),i|=5,i|=(4&i?512&i?512:1024&i?1024:0:void 0)??1024,s=0;s<e.length;s++){let l=e[s],c=Hv(l);Object.is(l,c)||(r&&(e=zn(e),n=0,i=Yr(i,o),r=!1),e[s]=c)}i!==n&&(r&&(e=zn(e),i=Yr(i,o)),ci(e,i)),li(a,o,t,e)}}}function Sd(i,t,e){ea(i),Wr(i,t,Li,2,!0).push(Hv(e))}var Ja=class{constructor(i,t,e){if(this.buffer=i,e&&!t)throw Error();this.h=t}};function Md(i,t){if(typeof i=="string")return new Ja(Ev(i),t);if(Array.isArray(i))return new Ja(new Uint8Array(i),t);if(i.constructor===Uint8Array)return new Ja(i,!1);if(i.constructor===ArrayBuffer)return i=new Uint8Array(i),new Ja(i,!1);if(i.constructor===as)return t=dm(i)||new Uint8Array(0),new Ja(t,!0,i);if(i instanceof Uint8Array)return i=i.constructor===Uint8Array?i:new Uint8Array(i.buffer,i.byteOffset,i.byteLength),new Ja(i,!1);throw Error()}function Am(i,t){var e=0,n=0,s=0,r=i.i,a=i.h;do{var o=r[a++];e|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(n|=(127&o)>>4,s=3;s<32&&128&o;s+=7)n|=(127&(o=r[a++]))<<s;if(Kr(i,a),!(128&o))return t(e>>>0,n>>>0);throw Error()}function Rm(i){for(var t=0,e=i.h,n=e+10,s=i.i;e<n;){let r=s[e++];if(t|=r,!(128&r))return Kr(i,e),!!(127&t)}throw Error()}function Hs(i){var t=i.i,e=i.h,n=t[e++],s=127&n;if(128&n&&(s|=(127&(n=t[e++]))<<7,128&n&&(s|=(127&(n=t[e++]))<<14,128&n&&(s|=(127&(n=t[e++]))<<21,128&n&&(s|=(n=t[e++])<<28,128&n&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Kr(i,e),s}function hs(i){return Hs(i)>>>0}function nd(i){return Am(i,Nv)}function Wp(i){var t=i.i,e=i.h,n=t[e],s=t[e+1],r=t[e+2];return t=t[e+3],Kr(i,i.h+4),(n|s<<8|r<<16|t<<24)>>>0}function sd(i){var t=Wp(i);i=2*(t>>31)+1;var e=t>>>23&255;return t&=8388607,e==255?t?NaN:i*(1/0):e==0?1401298464324817e-60*i*t:i*Math.pow(2,e-150)*(t+8388608)}function Ww(i){return Hs(i)}function Kr(i,t){if(i.h=t,t>i.l)throw Error()}function ex(i,t){if(t<0)throw Error();var e=i.h;if((t=e+t)>i.l)throw Error();return i.h=t,e}function ix(i,t){if(t==0)return Zr();var e=ex(i,t);return i.ga&&i.u?e=i.i.subarray(e,e+t):(i=i.i,e=e===(t=e+t)?new Uint8Array(0):Aw?i.slice(e,t):new Uint8Array(i.subarray(e,t))),e.length==0?Zr():new as(e,ro)}var Xw=class{constructor(i,t,e,n){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.init(i,t,e,n)}init(i,t,e,{ga:n=!1,ma:s=!1}={}){this.ga=n,this.ma=s,i&&(i=Md(i,this.ma),this.i=i.buffer,this.u=i.h,this.o=t||0,this.l=e!==void 0?this.o+e:this.i.length,this.h=this.o)}clear(){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.ga=!1}},p1=[],ho=0;function nx(i,t,e,n){if(rd.length){let s=rd.pop();return s.A(n),s.h.init(i,t,e,n),s}return new qw(i,t,e,n)}function sx(i){i.h.clear(),i.l=-1,i.i=-1,rd.length<100&&rd.push(i)}function rx(i){var t=i.h;if(t.h==t.l)return!1;i.o=i.h.h;var e=hs(i.h);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return i.l=t,i.i=e,!0}function Hu(i){try{switch(i.i){case 0:i.i!=0?Hu(i):Rm(i.h);break;case 1:var t=i.h;Kr(t,t.h+8);break;case 2:if(i.i!=2)Hu(i);else{var e=hs(i.h),n=i.h;Kr(n,n.h+e)}break;case 5:var s=i.h;Kr(s,s.h+4);break;case 3:ax();let r=i.l;try{for(;;){if(!rx(i))throw Error();if(i.i==4){if(i.l!=r)throw Error();break}Hu(i)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{ho>0&&ho--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function ax(){if(ho>=100)throw new SyntaxError;ho++}function rc(i,t,e){var n=i.h.l,s=hs(i.h),r=(s=i.h.h+s)-n;if(r<=0&&(i.h.l=s,e(t,i,void 0,void 0,void 0),r=s-i.h.h),r)throw Error();return i.h.h=s,i.h.l=n,t}function Cm(i){var t=hs(i.h),e=ex(i=i.h,t);if(i=i.i,uw){var n,s=i;(n=bp)||(n=bp=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=n.decode(s)}catch(o){if(Fu===void 0){try{n.decode(new Uint8Array([128]))}catch{}try{n.decode(new Uint8Array([97])),Fu=!0}catch{Fu=!1}}throw!Fu&&(bp=void 0),o}}else{t=(r=e)+t,e=[];let o,l=null;for(;r<t;){var a=i[r++];a<128?e.push(a):a<224?r>=t?zr():(o=i[r++],a<194||(192&o)!=128?(r--,zr()):e.push((31&a)<<6|63&o)):a<240?r>=t-1?zr():(o=i[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(n=i[r++]))!=128?(r--,zr()):e.push((15&a)<<12|(63&o)<<6|63&n)):a<=244?r>=t-2?zr():(o=i[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(n=i[r++]))!=128||(192&(s=i[r++]))!=128?(r--,zr()):(a=(7&a)<<18|(63&o)<<12|(63&n)<<6|63&s,a-=65536,e.push(55296+(a>>10&1023),56320+(1023&a)))):zr(),e.length>=8192&&(l=K_(l,e),e.length=0)}r=K_(l,e)}return r}function Pm(i){var t=hs(i.h);return ix(i.h,t)}function ac(i,t,e){var n=hs(i.h);for(n=i.h.h+n;i.h.h<n;)e.push(t(i.h))}var qw=class{constructor(i,t,e,n){if(p1.length){let s=p1.pop();s.init(i,t,e,n),i=s}else i=new Xw(i,t,e,n);this.h=i,this.o=this.h.h,this.i=this.l=-1,this.A(n)}A({ra:i=!1}={}){this.ra=i}},rd=[];function $w(i){return new ad(4294967295&i,Math.floor(i/4294967296))}function m1(i){return i?/^\d+$/.test(i)?(ic(i),new ad(Se,De)):null:g1||(g1=new ad(0,0))}var g1,ad=class{constructor(i,t){this.i=i>>>0,this.h=t>>>0}};function Yw(i){return new od(4294967295&i,Math.floor(i/4294967296))}function ox(i){return i?/^-?\d+$/.test(i)?(ic(i),new od(Se,De)):null:_1||(_1=new od(0,0))}var _1,v1,x1,y1,Ap,S1,Hl,Bu,od=class{constructor(i,t){this.i=i>>>0,this.h=t>>>0}};function lx(i,t,e){return typeof BigInt64Array<"u"?(Hl||(Hl=new BigInt64Array(1),Bu=new Uint32Array(Hl.buffer),Hl[0]=BigInt(1),S1=Bu[0]===1),Hl[0]=i,new t(Bu[i=S1?0:1],Bu[1-i])):(Ap||(v1=BigInt(Number.MIN_SAFE_INTEGER),x1=BigInt(Number.MAX_SAFE_INTEGER),y1=BigInt(4294967295),Ap=BigInt(32)),i>=v1&&i<=x1?e(Number(i)):(i=BigInt.asUintN(64,i),new t(Number(i&y1),Number(i>>Ap))))}function zs(i,t,e){for(;e>0||t>127;)i.h.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;i.h.push(t)}function bo(i,t){for(;t>127;)i.h.push(127&t|128),t>>>=7;i.h.push(t)}function oc(i,t){if(t>=0)bo(i,t);else{for(let e=0;e<9;e++)i.h.push(127&t|128),t>>=7;i.h.push(1)}}function Kw(i,t){ic(t),(function(e){var n=De>>31;e(Se<<1^n,(De<<1|Se>>>31)^n)})((e,n)=>{zs(i,e>>>0,n>>>0)})}function Ql(i,t){i.h.push(t>>>0&255),i.h.push(t>>>8&255),i.h.push(t>>>16&255),i.h.push(t>>>24&255)}var Zw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var i=this.h;return this.h=[],i}};function uo(i,t){t.length!==0&&(i.l.push(t),i.i+=t.length)}function qi(i,t,e){bo(i.h,8*t+e)}function Im(i,t){return qi(i,t,2),t=i.h.end(),uo(i,t),t.push(i.i),t}function Lm(i,t){var e=t.pop();for(e=i.i+i.h.length()-e;e>127;)t.push(127&e|128),e>>>=7,i.i++;t.push(e),i.i++}function cx(i,t,e){if(e!=null)switch(qi(i,t,0),typeof e){case"number":i=i.h,Qr(e),zs(i,Se,De);break;case"bigint":e=lx(e,od,Yw),zs(i.h,e.i,e.h);break;default:e=ox(e),zs(i.h,e.i,e.h)}}function lc(i,t,e){qi(i,t,2),bo(i.h,e.length),uo(i,i.h.end()),uo(i,e)}function ld(i,t,e,n){e!=null&&(t=Im(i,t),n(e,i),Lm(i,t))}var jw=class{constructor(){this.l=[],this.i=0,this.h=new Zw}};function hx(i){typeof i=="string"&&ox(i)}function wn(){var i=class{constructor(){throw Error()}};return Object.setPrototypeOf(i,i.prototype),i}var Dm=wn(),ux=wn(),Nm=wn(),bd=wn(),Fm=wn(),Ed=wn(),Jw=wn(),Qw=wn(),wd=wn(),tT=wn(),Td=wn(),Um=wn();function us(i,t,e){var n=i.B;os&&os in n&&(n=n[os])&&delete n[t.h],t.i?t.u(i,t.i,t.h,e,t.l):t.u(i,t.h,e,t.l)}var bt=class{constructor(i,t){this.B=Wv(i,t,void 0,2048)}toJSON(){return Vv(this)}u(){var i=WT,t=this.B,e=i.h,n=os;return _o&&n&&t[n]?.[e]!=null&&ao(vw,3),i.i?i.o(this,i.i,i.h,i.l):i.o(this,i.h,i.defaultValue,i.l)}clone(){var i=this.B,t=0|i[Dt];return Mm(this,i,t)?ym(this,i,!0):new this.constructor(So(i,t,!1))}};bt.prototype[Av]=Pv,bt.prototype.toString=function(){return this.B.toString()};var Eo=class{constructor(i,t,e){this.h=i,this.i=t,i=Dm,this.l=!!i&&e===i||!1}};function Ad(i,t){return new Eo(i,t,Dm)}function dx(i,t,e,n,s){ld(i,e,px(t,n),s)}var Xp,qp,eT=Ad(function(i,t,e,n,s){return i.i===2&&(rc(i,Tm(t,n,e),s),!0)},dx),iT=Ad(function(i,t,e,n,s){return i.i===2&&(rc(i,Tm(t,n,e),s),!0)},dx),Rd=Symbol(),Cd=Symbol(),$p=Symbol(),M1=Symbol(),b1=Symbol();function na(i,t,e,n){var s=n[i];if(s)return s;(s={}).Ea=n,s.da=(function(f){switch(typeof f){case"boolean":return h1||(h1=[0,void 0,!0]);case"number":return f>0?void 0:f===0?u1||(u1=[0,void 0]):[-f,void 0];case"string":return[0,f];case"object":return f}})(n[0]);var r=n[1],a=1;r&&r.constructor===Object&&(s.ja=r,typeof(r=n[++a])=="function"&&r.length>0&&(s.wa=!0,Xp??(Xp=r),qp??(qp=n[a+1]),r=n[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=n[++a]}for(l=1;r!==void 0;){let f;typeof r=="number"&&(l+=r,r=n[++a]);var c=void 0;if(r instanceof Eo?f=r:(f=eT,a--),f?.l){r=n[++a],c=n;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=n[++a])=="number"&&r<0&&(h-=r,r=n[++a]);l<h;l++){let u=o[l];c?e(s,l,f,c,u):t(s,l,f,u)}}return n[i]=s}function fx(i){return Array.isArray(i)?i[0]instanceof Eo?i:[iT,i]:[i,void 0]}function px(i,t){return i instanceof bt?i.B:Array.isArray(i)?$r(i,t):void 0}function Om(i,t,e,n){var s=e.h;i[t]=n?(r,a,o)=>s(r,a,o,n):s}function Bm(i,t,e,n,s){var r,a,o=e.h;i[t]=(l,c,h)=>o(l,c,h,a||(a=na(Cd,Om,Bm,n).da),r||(r=km(n)),s)}function km(i){var t=i[$p];if(t!=null)return t;var e=na(Cd,Om,Bm,i);return t=e.wa?(n,s)=>Xp(n,s,e):(n,s)=>{t:{ax();try{for(;rx(s)&&s.i!=4;){let u=s.l,d=e[u];if(d==null){let p=e.ja;if(p){let v=p[u];if(v){let m=sT(v);m!=null&&(d=e[u]=m)}}}if(d==null||!d(s,n,u)){var r=s;let p=r.o;if(Hu(r),r.ra)var a=void 0;else{let v=r.h.h-p;r.h.h=p,a=ix(r.h,v)}r=void 0;var o=n,l=u,c=a;c&&((r=o[os]??(o[os]=new zp))[l]??(r[l]=[])).push(c)}}let f=xd(n);f&&(f.h=e.Ea[b1]);var h=!0;break t}catch(f){throw f instanceof RangeError?new SyntaxError:f}finally{ho>0&&ho--}h=void 0}return h},i[$p]=t,i[b1]=nT.bind(i),t}function nT(i,t,e,n){var s=this[Cd],r=this[$p],a=$r(void 0,s.da),o=xd(i);if(o){var l=!1,c=s.ja;if(c){if(s=(h,f,u)=>{if(u.length!==0)if(c[f])for(let d of u){h=nx(d);try{l=!0,r(a,h)}finally{sx(h)}}else n?.(i,f,u)},t==null)ed(o,s);else if(o!=null){let h=o[t];h&&s(o,t,h)}if(l){let h=0|i[Dt];if(2&h&&2048&h&&!e?.lb)throw Error();let f=xo(h),u=(d,p)=>{if(ls(i,d,f)!=null){if(e?.kb===1)return;throw Error()}p!=null&&(h=li(i,h,d,p,f)),delete o[d]};t==null?Iv(a,0|a[Dt],(d,p)=>{u(d,p)}):u(t,ls(a,t,f))}}}}function sT(i){var t=(i=fx(i))[0].h;if(i=i[1]){let e=km(i),n=na(Cd,Om,Bm,i).da;return(s,r,a)=>t(s,r,a,n,e)}return t}function Pd(i,t,e){i[t]=e.i}function Id(i,t,e,n){var s,r,a=e.i;i[t]=(o,l,c)=>a(o,l,c,r||(r=na(Rd,Pd,Id,n).da),s||(s=mx(n)))}function mx(i){var t=i[M1];if(!t){let e=na(Rd,Pd,Id,i);t=(n,s)=>gx(n,s,e),i[M1]=t}return t}function gx(i,t,e){Iv(i,0|i[Dt],(n,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ja)&&(l=l[o])){var c=(l=fx(l))[0].i;if(l=l[1]){let h=mx(l),f=na(Rd,Pd,Id,l).da;l=a.wa?qp(f,h):(u,d,p)=>c(u,d,p,f,h)}else l=c;return a[o]=l}})(e,n);r?r(t,s,n):n<500||ao(Fp,3)}}),(i=xd(i))&&ed(i,(n,s,r)=>{for(uo(t,t.h.end()),n=0;n<r.length;n++)uo(t,dm(r[n])||new Uint8Array(0))})}var rT=gi(0);function Ws(i,t,e){if(Array.isArray(t)){var n=0|t[Dt];if(4&n)return t;for(var s=0,r=0;s<t.length;s++){let a=i(t[s]);a!=null&&(t[r++]=a)}return r<s&&(t.length=r),i=1|n,e&&(i=-1537&i|4),i!==n&&ci(t,i),e&&2&i&&Object.freeze(t),t}}var _x=(i,t)=>{var e=new jw;gx(i.B,e,na(Rd,Pd,Id,t)),uo(e,e.h.end()),i=new Uint8Array(e.i);var n=(t=e.l).length,s=0;for(let r=0;r<n;r++){let a=t[r];i.set(a,s),s+=a.length}return e.l=[i],i};function ni(i,t,e){return new Eo(i,t,e)}function Xs(i,t,e){return new Eo(i,t,e)}function vi(i,t,e){li(i,0|i[Dt],t,e,xo(0|i[Dt]))}var aT=Ad(function(i,t,e,n,s){if(i.i!==2)return!1;if(i=zn(i=rc(i,$r([void 0,void 0],n),s)),s=xo(n=0|t[Dt]),2&n)throw Error();var r=ls(t,e,s);if(r instanceof Gs)2&r.N?((r=r.fa()).push(i),li(t,n,e,r,s)):r.fb(i);else if(Array.isArray(r)){var a=0|r[Dt];8192&a||ci(r,a|=8192),2&a&&li(t,n,e,r=Zv(r),s),r.push(i)}else li(t,n,e,Zl([i]),s);return!0},function(i,t,e,n,s){if(t instanceof Gs)t.forEach((r,a)=>{ld(i,e,$r([a,r],n),s)});else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let a=t[r];Array.isArray(a)&&ld(i,e,$r(a,n),s)}Zl(t)}});function vx(i,t,e){(t=un(t))!=null&&(qi(i,e,5),i=i.h,pm(t),Ql(i,Se))}function zm(i,t,e){(t=vm(t))!=null&&(hx(t),cx(i,e,t))}function xx(i,t,e){(t=ta(t))!=null&&t!=null&&(qi(i,e,0),oc(i.h,t))}function yx(i,t,e){(t=t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0)!=null&&(qi(i,e,0),i.h.h.push(t?1:0))}function Sx(i,t,e){(t=Li(t))!=null&&lc(i,e,yv(t))}function Mx(i,t,e,n,s){ld(i,e,px(t,n),s)}function Gm(i,t,e){(t=Gv(t))!=null&&lc(i,e,Md(t,!0).buffer)}function bx(i,t,e){(t=Uv(t))!=null&&t!=null&&(qi(i,e,0),bo(i.h,t))}function Ex(i,t,e){(t=ta(t))!=null&&(t=parseInt(t,10),qi(i,e,0),oc(i.h,t))}function wx(i,t,e){return(i.i===5||i.i===2)&&(t=xr(t,0|t[Dt],e),i.i==2?ac(i,sd,t):t.push(sd(i.h)),!0)}function Tx(i,t,e){return i.i===0&&(vi(t,e,nd(i.h)),!0)}function Ax(i,t,e){return(i.i===0||i.i===2)&&(t=xr(t,0|t[Dt],e),i.i==2?ac(i,Hs,t):t.push(Hs(i.h)),!0)}function Rx(i,t,e){return i.i===2&&(vi(t,e,(i=Pm(i))===Zr()?void 0:i),!0)}var E1=ni(function(i,t,e){if(i.i!==1)return!1;var n=i.h;i=Wp(n);var s=Wp(n);n=2*(s>>31)+1;var r=s>>>20&2047;return i=4294967296*(1048575&s)+i,vi(t,e,r==2047?i?NaN:n*(1/0):r==0?5e-324*n*i:n*Math.pow(2,r-1075)*(i+4503599627370496)),!0},function(i,t,e){(t=un(t))!=null&&(qi(i,e,1),i=i.h,(e=ju||(ju=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),Se=e.getUint32(0,!0),De=e.getUint32(4,!0),Ql(i,Se),Ql(i,De))},tT),ei=ni(function(i,t,e){return i.i===5&&(vi(t,e,sd(i.h)),!0)},vx,wd),oT=Xs(wx,function(i,t,e){if((t=Ws(un,t,!0))!=null)for(let a=0;a<t.length;a++){var n=i,s=e,r=t[a];r!=null&&(qi(n,s,5),n=n.h,pm(r),Ql(n,Se))}},wd),Hm=Xs(wx,function(i,t,e){if((t=Ws(un,t,!0))!=null&&t.length){qi(i,e,2),bo(i.h,4*t.length);for(let n=0;n<t.length;n++)e=i.h,pm(t[n]),Ql(e,Se)}},wd),Cx=ni(function(i,t,e){return i.i===5&&(vi(t,e,(i=sd(i.h))===0?void 0:i),!0)},vx,wd),Vl=ni(function(i,t,e){return Tx(i,t,e)},zm,Ed),He=ni(function(i,t,e){return Tx(i,t,e)},zm,Ed),lT=Xs(function(i,t,e){return i.i!==0&&i.i!==2?i=!1:(t=xr(t,0|t[Dt],e),i.i==2?ac(i,nd,t):t.push(nd(i.h)),i=!0),i},function(i,t,e){if((t=Ws(vm,t,!1))!=null)for(let n=0;n<t.length;n++)cx(i,e,t[n])},Ed),Vu=ni(function(i,t,e){return i.i!==0?t=!1:(vi(t,e,(i=nd(i.h))===rT?void 0:i),t=!0),t},zm,Ed),cd=ni(function(i,t,e){return i.i!==0?i=!1:(vi(t,e,Am(i.h,Rw)),i=!0),i},function(i,t,e){if((t=Iw(t))!=null&&(typeof t=="string"&&m1(t),t!=null))switch(qi(i,e,0),typeof t){case"number":i=i.h,Qr(t),zs(i,Se,De);break;case"bigint":e=lx(t,ad,$w),zs(i.h,e.i,e.h);break;default:e=m1(t),zs(i.h,e.i,e.h)}},Jw),ce=ni(function(i,t,e){return i.i===0&&(vi(t,e,Hs(i.h)),!0)},xx,bd),w1=Xs(Ax,function(i,t,e){if((t=Ws(ta,t,!0))!=null)for(let a=0;a<t.length;a++){var n=i,s=e,r=t[a];r!=null&&(qi(n,s,0),oc(n.h,r))}},bd),wo=Xs(Ax,function(i,t,e){if((t=Ws(ta,t,!0))!=null&&t.length){e=Im(i,e);for(let n=0;n<t.length;n++)oc(i.h,t[n]);Lm(i,e)}},bd),Xr=ni(function(i,t,e){return i.i===0&&(vi(t,e,(i=Hs(i.h))===0?void 0:i),!0)},xx,bd),Kt=ni(function(i,t,e){return i.i===0&&(vi(t,e,Rm(i.h)),!0)},yx,ux),pr=ni(function(i,t,e){return i.i===0&&(vi(t,e,(i=Rm(i.h))===!1?void 0:i),!0)},yx,ux),mi=Xs(function(i,t,e){return i.i===2&&(i=Cm(i),xr(t,0|t[Dt],e).push(i),!0)},function(i,t,e){if((t=Ws(Li,t,!0))!=null)for(let a=0;a<t.length;a++){var n=i,s=e,r=t[a];r!=null&&lc(n,s,yv(r))}},Nm),Fs=ni(function(i,t,e){return i.i===2&&(vi(t,e,(i=Cm(i))===""?void 0:i),!0)},Sx,Nm),ct=ni(function(i,t,e){return i.i===2&&(vi(t,e,Cm(i)),!0)},Sx,Nm),ze=(function(i,t,e=Dm){return new Eo(i,t,e)})(function(i,t,e,n,s){return i.i===2&&(n=$r(void 0,n),xr(t,0|t[Dt],e).push(n),rc(i,n,s),!0)},function(i,t,e,n,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Mx(i,t[r],e,n,s);1&(i=0|t[Dt])||ci(t,1|i)}}),ve=Ad(function(i,t,e,n,s,r){if(i.i!==2)return!1;var a=0|t[Dt];return Jv(t,a,r,e,xo(a)),rc(i,t=Tm(t,n,e),s),!0},Mx),eo=ni(function(i,t,e){return i.i===2&&(vi(t,e,Pm(i)),!0)},Gm,Td),Px=Xs(function(i,t,e){return i.i===2&&(i=Pm(i),xr(t,0|t[Dt],e).push(i),!0)},function(i,t,e){if((t=Ws(Gv,t,!1))!=null)for(let a=0;a<t.length;a++){var n=i,s=e,r=t[a];r!=null&&lc(n,s,Md(r,!0).buffer)}},Td),Ix=ni(function(i,t,e){return i.i===0&&(vi(t,e,hs(i.h)),!0)},bx,Fm),cT=Xs(function(i,t,e){return(i.i===0||i.i===2)&&(t=xr(t,0|t[Dt],e),i.i==2?ac(i,hs,t):t.push(hs(i.h)),!0)},function(i,t,e){if((t=Ws(Uv,t,!0))!=null)for(let a=0;a<t.length;a++){var n=i,s=e,r=t[a];r!=null&&(qi(n,s,0),bo(n.h,r))}},Fm),hT=ni(function(i,t,e){return i.i===0&&(vi(t,e,(i=hs(i.h))===0?void 0:i),!0)},bx,Fm),Lt=ni(function(i,t,e){return i.i===0&&(vi(t,e,Hs(i.h)),!0)},Ex,Um),Wu=ni(function(i,t,e){return i.i===0&&(vi(t,e,(i=Hs(i.h))===0?void 0:i),!0)},Ex,Um),uT=ni(function(i,t,e){return i.i!==0?i=!1:(vi(t,e,(function(n){return Am(n,(s,r)=>{var a=-(1&s);return Nv(s=(s>>>1|r<<31)^a,r>>>1^a)})})(i.h)),i=!0),i},function(i,t,e){if((t=vm(t))!=null&&(hx(t),t!=null))switch(qi(i,e,0),typeof t){case"number":i=i.h,t=(e=t)<0,Op(e=2*Math.abs(e)),e=Se;let n=De;t&&(e==0?n==0?n=e=4294967295:(n--,e=4294967295):e--),zs(i,Se=e,De=n);break;case"bigint":i=i.h,t=t<<BigInt(1)^t>>BigInt(63),Se=Number(BigInt.asUintN(32,t)),De=Number(BigInt.asUintN(32,t>>BigInt(32))),zs(i,Se,De);break;default:Kw(i.h,t)}},Qw),Yp=class{constructor(t,e){var n=pn;this.h=t,this.i=e,this.o=Ae,this.u=kt,this.defaultValue=void 0,this.l=n.ib!=null?Lv:void 0}register(){md(this)}};function ds(i,t){return new Yp(i,t)}function yr(i,t){return(e,n)=>{t:{let r={ma:!0};n&&Object.assign(r,n),e=nx(e,void 0,void 0,r);try{let a=new i,o=a.B;km(t)(o,e);var s=a;break t}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{sx(e)}s=void 0}return s}}function Vm(i){return t=>_x(t,i)}function cc(i){return function(){return _x(this,i)}}var dT=[0,eo,Px,Kt,ct],fT=[0,Fs,[0,Wu,[0,Vu,Xr],Wu,-1,[0,Lt],Wu,-1],ni(Rx,Gm,Td)],Rp,T1=class extends bt{constructor(i){super(i)}},A1=[0,Fs,ni(Rx,function(i,t,e){if(t!=null){if(t instanceof bt){let n=t.mb;return void(n?(t=n(t),t!=null&&lc(i,e,Md(t,!0).buffer)):ao(Fp,3))}if(Array.isArray(t))return void ao(Fp,3)}Gm(i,t,e)},Td)],pT=[0,1,[0,12,ce,10,Kt],[0,7,[0,ce,-1]]],R1=globalThis.trustedTypes,mT=class{constructor(i){this.h=i}toString(){return this.h+""}};function C1(i){var t;return Rp===void 0&&(Rp=(function(){var e=null;if(!R1)return e;try{let n=s=>s;e=R1.createPolicy("goog#html",{createHTML:n,createScript:n,createScriptURL:n})}catch{}return e})()),i=(t=Rp)?t.createScriptURL(i):i,new mT(i)}function Gr(i,...t){if(t.length===0)return C1(i[0]);var e=i[0];for(let n=0;n<t.length;n++)e+=encodeURIComponent(t[n])+i[n+1];return C1(e)}var Lx=[0,ce,Lt,Kt,-1,wo,Lt,-1,Kt,-1],Dx=[0,Lt,-1,Kt],Nx=class extends bt{constructor(i){super(i)}},Fx=[0,Kt,ct,Kt,Lt,-1,Xs(function(i,t,e){return(i.i===0||i.i===2)&&(t=xr(t,0|t[Dt],e),i.i==2?ac(i,Ww,t):t.push(Hs(i.h)),!0)},function(i,t,e){if((t=Ws(ta,t,!0))!=null&&t.length){e=Im(i,e);for(let n=0;n<t.length;n++)oc(i.h,t[n]);Lm(i,e)}},Um),ct,-1,[0,Kt,-1],Lt,Kt,-1,Dx],gT=class extends bt{constructor(i){super(i)}},_T=class extends bt{constructor(i){super(i)}},Ux=class extends bt{constructor(i){super(i)}h(){return qv(this,9)}},Ox=[0,3,Kt,-1,2,[0,[2],ce,ve,[0,Ix]],[0,Lt,Kt,Lt,Kt,Lt,4,[0,Kt,ct,-1,Kt,ce,-1,Kt],Lt,Kt,-4,Lt,mi,Kt,mi,Kt,-1,ce,Kt,-3,[0,Kt,ce],[0,ct,ce,-1],[0,Kt],[0,Kt,-1],[0,Kt,ce,-1]],[0,[3,4],ct,-1,ve,[0,ce],ve,[0,Lt,-2]],[0],ct,Kt],Bx=[0,ct,-2],P1=class extends bt{constructor(i){super(i)}},kx=[0],vT=class extends bt{constructor(i){super(i)}},zx=[0,ce,Kt,1,Kt,-4],pn=class extends bt{constructor(i){super(i,2)}},_i={};_i[336783863]=[0,ct,Kt,-1,ce,[0,[1,2,3,4,5,6,7,8,9],ve,kx,ve,Fx,ve,Bx,ve,zx,ve,Lx,ve,[0,ct,-2],ve,[0,ct,Lt],ve,Ox,ve,Dx],[0,ct],Kt,[0,[1,3],[2,4],ve,[0,wo],-1,ve,[0,mi],-1,ze,[0,ct,-1]],ct];var I1=[0,Vu,-1,pr,-3,Vu,wo,Fs,Xr,Vu,-1,pr,Xr,pr,-2,Fs];function qe(i,t){Sd(i,3,t)}function xe(i,t){Sd(i,4,t)}var en=class extends bt{constructor(i){super(i,500)}A(i){return kt(this,0,7,i)}},Yl=[-1,{}],L1=[0,ct,1,Yl],D1=[0,ct,mi,Yl];function Tn(i,t){Jl(i,1,en,t)}function je(i,t){Sd(i,10,t)}function Pe(i,t){Sd(i,15,t)}var mn=class extends bt{constructor(i){super(i,500)}A(i){return kt(this,0,1001,i)}},Gx=[-500,ze,[-500,Fs,-1,mi,-3,[-2,_i,Kt],ze,A1,Xr,-1,L1,D1,ze,[0,Fs,pr],Fs,I1,Xr,mi,987,mi],4,ze,[-500,ct,-1,[-1,{}],998,ct],ze,[-500,ct,mi,-1,[-2,{},Kt],997,mi,-1],Xr,ze,[-500,ct,mi,Yl,998,mi],mi,Xr,L1,D1,ze,[0,Fs,-1,Yl],mi,-2,I1,Fs,-1,pr,[0,pr,hT],978,Yl,ze,A1];mn.prototype.h=cc(Gx);var xT=yr(mn,Gx),yT=class extends bt{constructor(i){super(i)}},Hx=class extends bt{constructor(i){super(i)}h(){return ia(this,yT,1)}},Vx=[0,ze,[0,ce,ei,ct,-1]],Ld=yr(Hx,Vx),ST=class extends bt{constructor(i){super(i)}},MT=class extends bt{constructor(i){super(i)}},Cp=class extends bt{constructor(i){super(i)}l(){return Ae(this,ST,2)}h(){return ia(this,MT,5)}},Wx=yr(class extends bt{constructor(i){super(i)}},[0,mi,wo,Hm,[0,Lt,[0,ce,-3],[0,ei,-3],[0,ce,-1,[0,ze,[0,ce,-2]]],ze,[0,ei,-1,ct,ei]],ct,-1,He,ze,[0,ce,ei],mi,He]),bT=class extends bt{constructor(i){super(i)}},io=yr(class extends bt{constructor(i){super(i)}},[0,ze,[0,ei,-4]]),ET=class extends bt{constructor(i){super(i)}},hc=yr(class extends bt{constructor(i){super(i)}},[0,ze,[0,ei,-4]]),wT=class extends bt{constructor(i){super(i)}},TT=[0,ce,-1,Hm,Lt],Xx=class extends bt{constructor(i){super(i)}};Xx.prototype.h=cc([0,ei,-4,He]);var AT=class extends bt{constructor(i){super(i)}},RT=yr(class extends bt{constructor(i){super(i)}},[0,ze,[0,1,ce,ct,Vx],He]),CT=class extends bt{constructor(i){super(i)}},PT=class extends bt{constructor(i){super(i)}h(){var i=Xe(this,1,void 0,Kv);return i??Zr()}},IT=class extends bt{constructor(i){super(i)}},Xu=[1,2],LT=yr(class extends bt{constructor(i){super(i)}},[0,ze,[0,Xu,ve,[0,Hm],ve,[0,eo],ce,ct],He]),Wm=class extends bt{constructor(i){super(i)}},qx=[0,ct,ce,ei,mi,-1],N1=class extends bt{constructor(i){super(i)}},DT=[0,Kt,-1],hd=class extends bt{constructor(i){super(i)}h(){return $v(this,2,Bs)}l(){return Hp(this,Ux,6,Bs)}},Bs=[1,2,3,4,5,6],ud=class extends bt{constructor(i){super(i)}h(){return Xe(this,1,void 0,Kv)!=null}l(){return Li(Xe(this,2))!=null}},Je=class extends bt{constructor(i){super(i)}},$x=[0,eo,ct,[0,ce,He,-1],[0,cd,He]],ii=[0,$x,Kt,[0,Bs,ve,zx,ve,Fx,ve,Lx,ve,kx,ve,Bx,ve,Ox],Lt],NT=Vm(ii),Dd=class extends bt{constructor(i){super(i)}},Xm=[0,ii,ei,-1,ce],FT=ds(502141897,Dd);_i[502141897]=Xm;var UT=yr(class extends bt{constructor(i){super(i)}},[0,[0,Lt,-1,oT,cT],TT]),Yx=class extends bt{constructor(i){super(i)}},Kx=class extends bt{constructor(i){super(i)}},Kp=[0,ii,ei,[0,ii],Kt],OT=ds(508968150,Kx);_i[508968150]=[0,ii,Xm,Kp,ei,[0,[0,$x]]],_i[508968149]=Kp;var Qa=class extends bt{constructor(i){super(i)}l(){return Ae(this,Wm,2)}h(){ne(this,2)}},Zx=[0,ii,qx];_i[478825465]=Zx;var BT=class extends bt{constructor(i){super(i)}},jx=class extends bt{constructor(i){super(i)}},qm=class extends bt{constructor(i){super(i)}},$m=class extends bt{constructor(i){super(i)}},Jx=class extends bt{constructor(i){super(i)}},F1=[0,ii,[0,ii],Zx,-1],Qx=[0,ii,ei,ce],Ym=[0,ii,ei],ty=[0,ii,Qx,Ym,ei],kT=ds(479097054,Jx);_i[479097054]=[0,ii,ty,F1],_i[463370452]=F1,_i[464864288]=Qx;var zT=ds(462713202,$m);_i[462713202]=ty,_i[474472470]=Ym;var GT=class extends bt{constructor(i){super(i)}},ey=class extends bt{constructor(i){super(i)}},iy=class extends bt{constructor(i){super(i)}},ny=class extends bt{constructor(i){super(i)}},Km=[0,ii,ei,-1,ce],Zp=[0,ii,ei,Kt];ny.prototype.h=cc([0,ii,Ym,[0,ii],Xm,Kp,Km,Zp]);var sy=class extends bt{constructor(i){super(i)}},HT=ds(456383383,sy);_i[456383383]=[0,ii,qx];var ry=class extends bt{constructor(i){super(i)}},VT=ds(476348187,ry);_i[476348187]=[0,ii,DT];var ay=class extends bt{constructor(i){super(i)}},U1=class extends bt{constructor(i){super(i)}},oy=[0,Lt,-1],WT=ds(458105876,class extends bt{constructor(i){super(i)}h(){var i=this.B,t=0|i[Dt],e=Wi(this,t);return i=(function(n,s,r,a){var o=U1;!a&&Mo(n)&&(r=0|(s=n.B)[Dt]);var l=ls(s,2);if(n=!1,l==null){if(a)return c1();l=[]}else if(l.constructor===Gs){if(!(2&l.N)||a)return l;l=l.fa()}else Array.isArray(l)?n=!!(2&l[Dt]):l=[];if(a){if(!l.length)return c1();n||(n=!0,vo(l))}else n&&(n=!1,Zl(l),l=Zv(l));return!n&&32&r&&ec(l,32),r=li(s,r,2,a=new Gs(l,o,Lw,void 0)),n||vr(s,r),a})(this,i,t,e),!e&&U1&&(i.Fa=!0),i}});_i[458105876]=[0,oy,aT,[!0,He,[0,ct,-1,mi]],[0,wo,Kt,Lt],Kt];var Zm=class extends bt{constructor(i){super(i)}},ly=ds(458105758,Zm);_i[458105758]=[0,ii,ct,oy];var XT=class extends bt{constructor(i){super(i)}},qT=class extends bt{constructor(i){super(i)}},$T=class extends bt{constructor(i){super(i)}},YT=Vm([0,ze,[0,Wu,ze,[0,Cx,-1],pr]]),Pp=class extends bt{constructor(i){super(i)}},O1=[0,Cx,-1,pr],KT=class extends bt{constructor(i){super(i)}},cy=class extends bt{constructor(i){super(i)}},jp=[1,2];cy.prototype.h=cc([0,jp,ve,O1,ve,[0,ze,O1]]);var hy=class extends bt{constructor(i){super(i)}},ZT=ds(443442058,hy);_i[443442058]=[0,ii,ct,ce,ei,mi,-1,Kt,ei],_i[514774813]=Km;var uy=class extends bt{constructor(i){super(i)}},jT=ds(516587230,uy);function Jp(i,t){return t=t?t.clone():new Wm,i.displayNamesLocale!==void 0?ne(t,1,Os(i.displayNamesLocale)):i.displayNamesLocale===void 0&&ne(t,1),i.maxResults!==void 0?cs(t,2,i.maxResults):"maxResults"in i&&ne(t,2),i.scoreThreshold!==void 0?Wt(t,3,i.scoreThreshold):"scoreThreshold"in i&&ne(t,3),i.categoryAllowlist!==void 0?id(t,4,i.categoryAllowlist):"categoryAllowlist"in i&&ne(t,4),i.categoryDenylist!==void 0?id(t,5,i.categoryDenylist):"categoryDenylist"in i&&ne(t,5),t}function dy(i){var t=Number(i);return Number.isSafeInteger(t)?t:String(i)}function jm(i,t=-1,e=""){return{categories:i.map(n=>({index:En(n,1)??0??-1,score:Vi(n,2)??0,categoryName:Li(Xe(n,3))??""??"",displayName:Li(Xe(n,4))??""??""})),headIndex:t,headName:e}}function JT(i){var t={classifications:ia(i,AT,1).map(e=>jm(Ae(e,Hx,4)?.h()??[],En(e,2)??0,Li(Xe(e,3))??""))};return(function(e){return e==null?e:typeof e=="bigint"?(Up(e)?e=Number(e):(e=qr(64,e),e=Up(e)?Number(e):String(e)),e):yo(e)?typeof e=="number"?_m(e):Qu(e):void 0})(Xe(i,2,void 0,td))!=null&&(t.timestampMs=dy(Xe(i,2,void 0,td)??Xv)),t}function fy(i){var t=Wr(i,3,un),e=Wr(i,2,ta),n=Wr(i,1,Li),s=Wr(i,9,Li),r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:e[a]??-1,categoryName:n[a]??"",displayName:s[a]??""});if((t=Ae(i,Cp,4)?.l())&&(r.boundingBox={originX:En(t,1,dr)??0,originY:En(t,2,dr)??0,width:En(t,3,dr)??0,height:En(t,4,dr)??0,angle:0}),Ae(i,Cp,4)?.h().length)for(let a of Ae(i,Cp,4).h())r.keypoints.push({x:Xe(a,1,dr,un)??0,y:Xe(a,2,dr,un)??0,score:Xe(a,4,dr,un)??0,label:Li(Xe(a,3,dr))??""});return r}function uc(i){var t=[];for(let e of ia(i,ET,1))i={x:Vi(e,1)??0,y:Vi(e,2)??0,z:Vi(e,3)??0,visibility:Vi(e,4)??0},Xe(e,5,void 0,un)!=null&&(i.presence=Vi(e,5)??0),t.push(i);return t}function no(i){var t=[];for(let e of ia(i,bT,1))i={x:Vi(e,1)??0,y:Vi(e,2)??0,z:Vi(e,3)??0,visibility:Vi(e,4)??0},Xe(e,5,void 0,un)!=null&&(i.presence=Vi(e,5)??0),t.push(i);return t}function B1(i){return Array.from(i,t=>t>127?t-256:t)}function k1(i,t){if(i.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${i.length} vs. ${t.length}).`);var e=0,n=0,s=0;for(let r=0;r<i.length;r++)e+=i[r]*t[r],n+=i[r]*i[r],s+=t[r]*t[r];if(n<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(n*s)}function Hr(i,t,e){return e=`wasm${e?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${t}/${i}_${e}.js`,wasmBinaryPath:`${t}/${i}_${e}.wasm`})}_i[516587230]=[0,ii,Km,Zp,ei],_i[518928384]=Zp;var Vr=class{};function z1(i){return ne(new Qp,1,ks(i))}Vr.forVisionTasks=function(i,t=!1){return Hr("vision",i??Gr``,t)},Vr.forLiteRtLmTextTasks=function(i,t=!1){return Hr("litertlm_text",i??Gr``,t)},Vr.forTextTasks=function(i,t=!1){return Hr("text",i??Gr``,t)},Vr.forRetrievalTasks=function(i,t=!1){return Hr("retrieval",i??Gr``,t)},Vr.forGenAiTasks=function(i,t=!1){return Hr("genai",i??Gr``,t)},Vr.forDecisionTasks=function(i,t=!1){return Hr("decision",i??Gr``,t)},Vr.forAudioTasks=function(i,t=!1){return Hr("audio",i??Gr``,t)};var Qp=class extends bt{constructor(i){super(i)}},QT=class extends bt{constructor(i){super(i)}},G1=[0,Lt,2,cd,-2,He,ze,[0,Lt,He]],tA=class extends bt{constructor(i){super(i)}},eA=class extends bt{constructor(i){super(i)}};function tm(i,t){return ne(i,1,ks(t))}function em(i,t){return ne(i,2,ks(t))}var im=class extends bt{constructor(i){super(i)}},dd=[3,4,5,6,7],iA=class extends bt{constructor(i){super(i)}},py=class extends bt{constructor(i){super(i)}};py.prototype.h=cc([0,[0,Lt,ct,-3,Lt],[0,dd,Lt,-1,ve,[0,Lt,ct,cd],ve,G1,ve,[0,1,G1],ve,[0,Lt],ve,[0,Lt,ct,cd]]]);var nA=class{constructor(){this.h=typeof AbortController<"u"}async send(i,t,e){var n=this.h?new AbortController:void 0,s=n&&i.la>0?setTimeout(()=>{n.abort()},i.la):void 0;try{let r=await fetch(i.url,{method:i.bb,headers:{...i.ab},...i.body&&{body:i.body},...i.withCredentials&&{credentials:"include"},signal:i.la&&n?n.signal:null});r.ok?t?.(await r.text()):e?.(r.status)}catch(r){r?.name==="AbortError"?e?.(408):e?.(0)}finally{clearTimeout(s)}}},sA=class extends bt{constructor(i){super(i,37)}},H1=[-4,{},pT,Lt,fT],V1=[0,ct,Lt,1,ct,-1,Lt,1,Lt,1,He],W1=[0,Lt,ct,-2],X1=[0,ct,Lt],q1=[0,ct,Lt],$1=[0,Kt,-3],Y1=[0,Lt,ct,-1,He,ce,-1,ct,-5,ze,[0,ct,-4],-1,Kt,[0,Kt,-3],Lt],rA=class extends bt{constructor(i){super(i,19)}},aA=Vm([-19,{},[0,Lt,1,[0,ct,-6,He,ce,ct,-1,He],1,[0,ct,1,ct,-5],ct,-1,[0,Lt,ct,-8],[0,ct,-3],[0,ct,Lt,ct,-2],[0,ct,-1,Lt,ct,-1,Lt,ct,-1,[0,ze,[0,ct,-1],Kt,ct,-5],[0,Lt,Kt,ce,-2]],He,[0,ct,-3,He,ce,ct,-1],[0,Lt,ct,-1],[0,ct,-9],[0,ct,-6,Lt,ct,1,ct,Kt,Lt,-1,Kt,ct,-2,Lt,ct,Lt,ct,ce,-1],1,[0,Lt],1,[0,ct,-4],1,V1,[0,[1,2,3,4,5,6],ve,V1,ve,X1,ve,q1,ve,[0,Lt],ve,Y1,ve,W1],X1,q1,Y1,[0,[0,Lt,ct,-1,He,ce,-1,ct,-4,ze,[0,ct,-4],-1,1,$1],[0,Lt,ct,-1,He,ce,-1,ct,-4,$1]],W1,[0,ct,[0,ce,-3,Lt],Lt,-2,[0,ce,-1],Kt],4,[0,ct,Lt,ct,-1,He,Lt,ct,-1,Lt,ce,-1]],Lt,ze,[-37,{},Vl,ct,ze,[0,ct,-1],eo,1,eo,[0,mi,-1,w1,lT,-1],ct,[0,ce,ct,-1],Kt,ce,He,ct,-1,uT,dT,Vl,eo,Lt,w1,He,-1,[0,Lt,-1],ct,Kt,ct,wo,ct,-1,E1,1,E1,H1,Kt,[0,Lt,[0,ei,ce,-2],[0,ei]],[0,Lt,He]],Vl,Px,ct,-1,Vl,Lt,-1,[0,Kt,-1,Lt,Kt],[0,He,-1,ct],[0,Vl,Kt,He],He,1,Ix,1,H1]),oA=class{constructor(i){this.i=[],this.o=new nA,this.l=i??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(i,t){if(this.error)t?.("net-send-failed");else if(this.i.length===0)i?.();else{var e=this.i;this.i=[],e=(function(n){var s=new rA;return Gp(s=ne(s,2,ks(1786)),3,n)})(e),e=aA(e),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",bb:"POST",la:1e4,body:e,gb:2,ab:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.l},withCredentials:!1},()=>{i?.()},n=>{this.error=Error(`Logging failed with HTTP error: ${n}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),t?.("net-send-failed",n)})}}},fd=class{constructor(){this.ba=this.V=this.Y=this.S=this.W=this.U=this.R=0}};function nm(i,t){var e=new py;e=kt(e,0,1,i.C),e=kt(e,0,2,t),t=ne(t=new sA,6,gd(e=e.h(),!1)),(i=i.m).error||i.i.push(t)}function K1(i,t){var e={R:t.R-i.l.R,U:t.U-i.l.U,W:t.W-i.l.W,S:t.S-i.l.S,Y:t.Y-i.l.Y,V:t.V,ba:t.ba},n=em(tm(new im,i.D),1);e=my(i,e),nm(i,n=kn(n,4,dd,e)),i.l=t}function my(i,t){var e=new QT;return i=Gu(i=Tp(i=ne(e,1,ks(i.F)),7,t.S),5,t.V),i=Gu(i,6,t.ba),t.W>0&&Gu(i,4,t.Y/t.W),t.R!==0&&(e=Tp(e=z1(3),2,t.R),Jl(i,8,Qp,e)),t.U!==0&&(t=Tp(e=z1(4),2,t.U),Jl(i,8,Qp,t)),i}var lA=class{constructor(i,t,e){this.v=performance.now(),this.o=performance.now(),this.i=new Map,this.u=0,this.h=new fd,this.l=new fd,this.m=new oA(e),this.D=(function(n){switch(n){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":case"InteractiveSegmenterLegacy":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;default:return 0}})(i),this.F=(function(n){switch(n){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(t),i=new iA,typeof navigator>"u"?t=0:(t=navigator.userAgent,t=/Android/i.test(t)?1:/iPhone|iPad|iPod/i.test(t)?2:/Windows/i.test(t)?5:/Macintosh/i.test(t)?4:/Linux/i.test(t)?3:0),i=ne(i,1,ks(t)),i=ne(i,2,Os("")),i=ne(i,3,Os("")),i=ne(i,4,Os("1.2.3")),i=ne(i,5,Os("")),this.C=ne(i,6,ks((function(){var n=globalThis.__HOST_ENVIRONMENT__;if(typeof n=="string")switch(n){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ya(){var i=new eA;i=Gu(i=ne(i,1,ks(this.F)),3,performance.now()-this.v),nm(this,i=kn(em(tm(new im,this.D),0),3,dd,i)),this.o=performance.now()}za(i){var t=this.i.get(i);if(t!==void 0&&(this.i.delete(i),i=performance.now()-t,++this.h.W,this.h.Y+=i,this.h.V=Math.max(this.h.V,i),this.u=Math.max(this.u,i),performance.now()>this.o+3e4)){for(let[e,n]of this.i.entries())i=e,n<t&&(this.h.S++,this.i.delete(i));t={...this.h,ba:performance.now()-this.o},this.h.V=0,this.o=performance.now(),K1(this,t)}}xa(){var i={...this.h,S:this.h.S+this.i.size,V:this.u,ba:performance.now()-this.v};K1(this,i);var t=new tA;t=kt(t,0,2,i=my(this,i)),nm(this,t=kn(i=em(tm(new im,this.D),2),5,dd,t))}close(){var i=this.m;typeof i.close=="function"?i.close():i.flush()}};function Jm(){var i=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(i)||!!((i=i.userAgent.match(/Version\/([\d]+).*Safari/))&&i.length>=1&&Number(i[1])>=17))}async function Z1(i){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=i.toString(),t.crossOrigin="anonymous",new Promise((e,n)=>{t.addEventListener("load",()=>{e()},!1),t.addEventListener("error",s=>{n(s)},!1),document.body.appendChild(t)})}try{importScripts(i.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let e=self.import;e?await e(i.toString()):await import(i.toString())}}}function Qm(i){return i.videoWidth!==void 0?[i.videoWidth,i.videoHeight]:i.naturalWidth!==void 0?[i.naturalWidth,i.naturalHeight]:i.displayWidth!==void 0?[i.displayWidth,i.displayHeight]:[i.width,i.height]}function Bt(i,t,e){i.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=i.j.stringToNewUTF8(t)),i.j._free(t)}function gy(i,t,e){if(!i.j.canvas)throw Error("No OpenGL canvas configured.");if(e?i.j._bindTextureToStream(e):i.j._bindTextureToCanvas(),!(e=i.j.canvas.getContext("webgl2")||i.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");i.j.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),i.j.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);var[n,s]=Qm(t);return!i.l||n===i.j.canvas.width&&s===i.j.canvas.height||(i.j.canvas.width=n,i.j.canvas.height=s),[n,s]}function j1(i,t,e){i.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var n=new Uint32Array(t.length);for(let s=0;s<t.length;s++)n[s]=i.j.stringToNewUTF8(t[s]);t=i.j._malloc(4*n.length),i.j.HEAPU32.set(n,t>>2),e(t);for(let s of n)i.j._free(s);i.j._free(t)}function ss(i,t,e){i.j.simpleListeners=i.j.simpleListeners||{},i.j.simpleListeners[t]=e}function fr(i,t,e){var n=[];i.j.simpleListeners=i.j.simpleListeners||{},i.j.simpleListeners[t]=(s,r,a)=>{r?(e(n,a),n=[]):n.push(s)}}var _y=class{constructor(i,t){this.l=!0,this.j=i,this.h=null,this.i=0,this.o=typeof this.j._addIntToInputStream=="function",t!==void 0?this.j.canvas=t:Jm()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(i){var t=await(await fetch(i)).arrayBuffer();i=!(i.endsWith(".pbtxt")||i.endsWith(".textproto")),this.setGraph(new Uint8Array(t),i)}setGraphFromString(i){this.setGraph(new TextEncoder().encode(i),!1)}setGraph(i,t){var e=i.length,n=this.j._malloc(e);this.j.HEAPU8.set(i,n),t?this.j._changeBinaryGraph(e,n):this.j._changeTextGraph(e,n),this.j._free(n)}configureAudio(i,t,e,n,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Bt(this,n||"input_audio",r=>{Bt(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,i,t??0,e)})})}setAutoResizeCanvas(i){this.l=i}setAutoRenderToScreen(i){this.j._setAutoRenderToScreen(i)}setGpuBufferVerticalFlip(i){this.j.gpuOriginForWebTexturesIsBottomLeft=i}ka(i){ss(this,"__graph_config__",t=>{i(t)}),Bt(this,"__graph_config__",t=>{this.j._getGraphConfig(t,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(i){this.j.errorListener=i}attachEmptyPacketListener(i,t){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[i]=t}addAudioToStream(i,t,e){this.addAudioToStreamWithShape(i,0,0,t,e)}addAudioToStreamWithShape(i,t,e,n,s){var r=4*i.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(i,this.h/4),Bt(this,n,a=>{this.j._addAudioToInputStream(this.h,t,e,a,s)})}addGpuBufferToStream(i,t,e){Bt(this,t,n=>{var[s,r]=gy(this,i,n);this.j._addBoundTextureToStream(n,s,r,e)})}addBoolToStream(i,t,e){Bt(this,t,n=>{this.j._addBoolToInputStream(i,n,e)})}addDoubleToStream(i,t,e){Bt(this,t,n=>{this.j._addDoubleToInputStream(i,n,e)})}addFloatToStream(i,t,e){Bt(this,t,n=>{this.j._addFloatToInputStream(i,n,e)})}addIntToStream(i,t,e){Bt(this,t,n=>{this.j._addIntToInputStream(i,n,e)})}addUintToStream(i,t,e){Bt(this,t,n=>{this.j._addUintToInputStream(i,n,e)})}addStringToStream(i,t,e){Bt(this,t,n=>{Bt(this,i,s=>{this.j._addStringToInputStream(s,n,e)})})}addStringRecordToStream(i,t,e){Bt(this,t,n=>{j1(this,Object.keys(i),s=>{j1(this,Object.values(i),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(i).length,n,e)})})})}addProtoToStream(i,t,e,n){Bt(this,e,s=>{Bt(this,t,r=>{var a=this.j._malloc(i.length);this.j.HEAPU8.set(i,a),this.j._addProtoToInputStream(a,i.length,r,s,n),this.j._free(a)})})}addEmptyPacketToStream(i,t){Bt(this,i,e=>{this.j._addEmptyPacketToInputStream(e,t)})}addBoolVectorToStream(i,t,e){Bt(this,t,n=>{var s=this.j._allocateBoolVector(i.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of i)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,n,e)})}addDoubleVectorToStream(i,t,e){Bt(this,t,n=>{var s=this.j._allocateDoubleVector(i.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of i)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,n,e)})}addFloatVectorToStream(i,t,e){Bt(this,t,n=>{var s=this.j._allocateFloatVector(i.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of i)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,n,e)})}addIntVectorToStream(i,t,e){Bt(this,t,n=>{var s=this.j._allocateIntVector(i.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of i)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,n,e)})}addUintVectorToStream(i,t,e){Bt(this,t,n=>{var s=this.j._allocateUintVector(i.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of i)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,n,e)})}addStringVectorToStream(i,t,e){Bt(this,t,n=>{var s=this.j._allocateStringVector(i.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of i)Bt(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,n,e)})}addBoolToInputSidePacket(i,t){Bt(this,t,e=>{this.j._addBoolToInputSidePacket(i,e)})}addDoubleToInputSidePacket(i,t){Bt(this,t,e=>{this.j._addDoubleToInputSidePacket(i,e)})}addFloatToInputSidePacket(i,t){Bt(this,t,e=>{this.j._addFloatToInputSidePacket(i,e)})}addIntToInputSidePacket(i,t){Bt(this,t,e=>{this.j._addIntToInputSidePacket(i,e)})}addUintToInputSidePacket(i,t){Bt(this,t,e=>{this.j._addUintToInputSidePacket(i,e)})}addStringToInputSidePacket(i,t){Bt(this,t,e=>{Bt(this,i,n=>{this.j._addStringToInputSidePacket(n,e)})})}addProtoToInputSidePacket(i,t,e){Bt(this,e,n=>{Bt(this,t,s=>{var r=this.j._malloc(i.length);this.j.HEAPU8.set(i,r),this.j._addProtoToInputSidePacket(r,i.length,s,n),this.j._free(r)})})}addBoolVectorToInputSidePacket(i,t){Bt(this,t,e=>{var n=this.j._allocateBoolVector(i.length);if(!n)throw Error("Unable to allocate new bool vector on heap.");for(let s of i)this.j._addBoolVectorEntry(n,s);this.j._addBoolVectorToInputSidePacket(n,e)})}addDoubleVectorToInputSidePacket(i,t){Bt(this,t,e=>{var n=this.j._allocateDoubleVector(i.length);if(!n)throw Error("Unable to allocate new double vector on heap.");for(let s of i)this.j._addDoubleVectorEntry(n,s);this.j._addDoubleVectorToInputSidePacket(n,e)})}addFloatVectorToInputSidePacket(i,t){Bt(this,t,e=>{var n=this.j._allocateFloatVector(i.length);if(!n)throw Error("Unable to allocate new float vector on heap.");for(let s of i)this.j._addFloatVectorEntry(n,s);this.j._addFloatVectorToInputSidePacket(n,e)})}addIntVectorToInputSidePacket(i,t){Bt(this,t,e=>{var n=this.j._allocateIntVector(i.length);if(!n)throw Error("Unable to allocate new int vector on heap.");for(let s of i)this.j._addIntVectorEntry(n,s);this.j._addIntVectorToInputSidePacket(n,e)})}addUintVectorToInputSidePacket(i,t){Bt(this,t,e=>{var n=this.j._allocateUintVector(i.length);if(!n)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of i)this.j._addUintVectorEntry(n,s);this.j._addUintVectorToInputSidePacket(n,e)})}addStringVectorToInputSidePacket(i,t){Bt(this,t,e=>{var n=this.j._allocateStringVector(i.length);if(!n)throw Error("Unable to allocate new string vector on heap.");for(let s of i)Bt(this,s,r=>{this.j._addStringVectorEntry(n,r)});this.j._addStringVectorToInputSidePacket(n,e)})}attachBoolListener(i,t){ss(this,i,t),Bt(this,i,e=>{this.j._attachBoolListener(e)})}attachBoolVectorListener(i,t){fr(this,i,t),Bt(this,i,e=>{this.j._attachBoolVectorListener(e)})}attachIntListener(i,t){ss(this,i,t),Bt(this,i,e=>{this.j._attachIntListener(e)})}attachIntVectorListener(i,t){fr(this,i,t),Bt(this,i,e=>{this.j._attachIntVectorListener(e)})}attachUintListener(i,t){ss(this,i,t),Bt(this,i,e=>{this.j._attachUintListener(e)})}attachUintVectorListener(i,t){fr(this,i,t),Bt(this,i,e=>{this.j._attachUintVectorListener(e)})}attachDoubleListener(i,t){ss(this,i,t),Bt(this,i,e=>{this.j._attachDoubleListener(e)})}attachDoubleVectorListener(i,t){fr(this,i,t),Bt(this,i,e=>{this.j._attachDoubleVectorListener(e)})}attachFloatListener(i,t){ss(this,i,t),Bt(this,i,e=>{this.j._attachFloatListener(e)})}attachFloatVectorListener(i,t){fr(this,i,t),Bt(this,i,e=>{this.j._attachFloatVectorListener(e)})}attachStringListener(i,t){ss(this,i,t),Bt(this,i,e=>{this.j._attachStringListener(e)})}attachStringVectorListener(i,t){fr(this,i,t),Bt(this,i,e=>{this.j._attachStringVectorListener(e)})}attachProtoListener(i,t,e){ss(this,i,t),Bt(this,i,n=>{this.j._attachProtoListener(n,e||!1)})}attachProtoVectorListener(i,t,e){fr(this,i,t),Bt(this,i,n=>{this.j._attachProtoVectorListener(n,e||!1)})}attachAudioListener(i,t,e){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ss(this,i,(n,s)=>{n=new Float32Array(n.buffer,n.byteOffset,n.length/4),t(n,s)}),Bt(this,i,n=>{this.j._attachAudioListener(n,e||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}};function vy(i){return class extends i{get pa(){return this.j}Sa(){if(typeof this.pa._mediapipeLoggerGetEncodedApiKey=="function"){let t=this.pa._mediapipeLoggerGetEncodedApiKey();return this.pa._decodeBase64(t)}}}}function xy(i){return class extends i{Za(){this.j._registerModelResourcesGraphService()}}}var cA=vy(xy(_y)),hA=class extends cA{};async function uA(i,t,e,n){return i=await(async(s,r,a,o,l)=>{if(r&&await Z1(r),!self.ModuleFactory||a&&(await Z1(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(i,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),(function(s,r){r=r.runningMode??"";var a=s.h.Sa();s.o=new lA(s.D(),r,a)})(i,n),await i.A(n),i}async function qu(i,t,e,n){return uA(i,t,e,n)}function Ip(i,t,e){try{i.h.j.FS_unlink(`/${e}`)}catch{}i.h.j.FS_createDataFile("/",e,t,!0,!1,!0),sm(i,`/${e}`)}function sm(i,t){var e=Ae(i.baseOptions,ud,1)||new ud;typeof t=="string"?(ne(e,2,Os(t)),ne(e,1)):t instanceof Uint8Array&&(ne(e,1,gd(t,!1)),ne(e,2)),kt(i.baseOptions,0,1,e)}function J1(i){try{let t=i.L.length;if(t===1)throw Error(i.L[0].message);if(t>1)throw Error("Encountered multiple errors: "+i.L.map(e=>e.message).join(", "))}finally{i.L=[]}}function Ct(i,t){i.J=Math.max(i.J,t)}function Nd(i,t){i.F=new en,dn(i.F,2,"PassThroughCalculator"),qe(i.F,"free_memory"),xe(i.F,"free_memory_unused_out"),je(t,"free_memory"),Tn(t,i.F)}function fo(i,t){qe(i.F,t),xe(i.F,t+"_unused_out")}function Fd(i){i.h.addBoolToStream(!0,"free_memory",i.J)}var pd=class{constructor(i){this.h=i,this.L=[],this.J=0,this.h.setAutoRenderToScreen(!1)}l(i,t=!0,e=!1,n=!1){if(t){let s=i.baseOptions||{};if(i.baseOptions?.modelAssetBuffer&&i.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Ae(this.baseOptions,ud,1)?.h()||Ae(this.baseOptions,ud,1)?.l()||i.baseOptions?.modelAssetBuffer||i.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Ae(a.baseOptions,hd,3);if(!c){var h=c=new hd,f=new P1;kn(h,4,Bs,f)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new Nx,kn(o,2,Bs,h)):(o=c,h=new P1,kn(o,4,Bs,h))),l&&(l=c.l(),o=c.h()||l?.h()===!0,l=new Ux,o?kt(l,0,9,o=new _T):kt(l,0,8,o=new gT),kn(c,6,Bs,l)),kt(a.baseOptions,0,3,c)})(this,s,n);let r=e?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{Ip(this,new Uint8Array(a),r),this.u(),this.M()});if(s.modelAssetBuffer instanceof Uint8Array)e?Ip(this,s.modelAssetBuffer,r):sm(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{e?Ip(this,a,r):sm(this,a),this.u(),this.M()})}return this.u(),this.M(),Promise.resolve()}M(){}ka(){var i;if(this.h.ka(t=>{i=xT(t)}),!i)throw Error("Failed to retrieve CalculatorGraphConfig");return i}setGraph(i,t){this.h.attachErrorListener((e,n)=>{this.L.push(Error(n))}),this.h.Za(),this.h.setGraph(i,t),this.o?.ya(),this.F=void 0,J1(this)}finishProcessing(i){this.h.finishProcessing(),J1(this),this.o&&i!==void 0&&this.o.za(i)}close(){this.F=void 0,this.o?.xa(),this.o?.close(),this.h.closeGraph()}};function Xi(i,t){if(!i)throw Error(`Unable to obtain required WebGL resource: ${t}`);return i}pd.prototype.close=pd.prototype.close;var rm=class{constructor(t,e,n,s){this.h=t,this.i=e,this.o=n,this.l=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.l)}};function Q1(i,t,e){var n=i.h;if(e=Xi(n.createShader(e),"Failed to create WebGL shader"),n.shaderSource(e,t),n.compileShader(e),!n.getShaderParameter(e,n.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${n.getShaderInfoLog(e)}`);return n.attachShader(i.i,e),e}function tv(i,t){var e=i.h,n=Xi(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(n);var s=Xi(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(i.G),e.vertexAttribPointer(i.G,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);var r=Xi(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(i.L),e.vertexAttribPointer(i.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new rm(e,n,s,r)}function t0(i,t){if(i.h){if(t!==i.h)throw Error("Cannot change GL context once initialized")}else i.h=t}function dc(i,t,e,n){return t0(i,t),i.i||(i.o(),i.J()),e?(i.m||(i.m=tv(i,!0)),e=i.m):(i.F||(i.F=tv(i,!1)),e=i.F),t.useProgram(i.i),e.bind(),i.l(),i=n(),e.h.bindVertexArray(null),i}function gr(i,t,e){return t0(i,t),i=Xi(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),i}function Ud(i,t,e){t0(i,t),i.D||(i.D=Xi(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,i.D),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function e0(i){i.h?.bindFramebuffer(i.h.FRAMEBUFFER,null)}var sa=class{C(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var i=this.h;if(this.i=Xi(i.createProgram(),"Failed to create WebGL program"),this.ea=Q1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,i.VERTEX_SHADER),this.aa=Q1(this,this.C(),i.FRAGMENT_SHADER),i.linkProgram(this.i),!i.getProgramParameter(this.i,i.LINK_STATUS))throw Error(`Error during program linking: ${i.getProgramInfoLog(this.i)}`);this.G=i.getAttribLocation(this.i,"aVertex"),this.L=i.getAttribLocation(this.i,"aTex")}J(){}l(){}close(){if(this.i){let i=this.h;i.deleteProgram(this.i),i.deleteShader(this.ea),i.deleteShader(this.aa)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},dA=class extends sa{C(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}J(){var i=this.h;i.activeTexture(i.TEXTURE1),this.v=gr(this,i,i.LINEAR),i.activeTexture(i.TEXTURE2),this.u=gr(this,i,i.NEAREST)}o(){super.o();var i=this.h;this.P=Xi(i.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.Z=Xi(i.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.M=Xi(i.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var i=this.h;i.uniform1i(this.M,0),i.uniform1i(this.P,1),i.uniform1i(this.Z,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}},fA=class extends sa{C(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}J(){var i=this.h;i.activeTexture(i.TEXTURE1),this.u=gr(this,i),i.activeTexture(i.TEXTURE2),this.v=gr(this,i)}o(){super.o();var i=this.h;this.M=Xi(i.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.P=Xi(i.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=Xi(i.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var i=this.h;i.uniform1i(this.K,0),i.uniform1i(this.M,1),i.uniform1i(this.P,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}};function Us(i,t){switch(t){case 0:return i.h.find(e=>e instanceof Uint8Array);case 1:return i.h.find(e=>e instanceof Float32Array);case 2:return i.h.find(e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function am(i){var t=Us(i,1);if(!t){if(t=Us(i,0))t=new Float32Array(t).map(n=>n/255);else{t=new Float32Array(i.width*i.height);let n=po(i);var e=i0(i);if(Ud(e,n,yy(i)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(i.width*i.height*4),n.readPixels(0,0,i.width,i.height,n.RGBA,n.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else n.readPixels(0,0,i.width,i.height,n.RED,n.FLOAT,t)}i.h.push(t)}return t}function yy(i){var t=Us(i,2);if(!t){let e=po(i);t=My(i);let n=am(i),s=Sy(i);e.texImage2D(e.TEXTURE_2D,0,s,i.width,i.height,0,e.RED,e.FLOAT,n),om(i)}return t}function po(i){if(!i.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return i.i||(i.i=Xi(i.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),i.i}function Sy(i){if(i=po(i),!ku)if(i.getExtension("EXT_color_buffer_float")&&i.getExtension("OES_texture_float_linear")&&i.getExtension("EXT_float_blend"))ku=i.R32F;else{if(!i.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");ku=i.R16F}return ku}function i0(i){return i.l||(i.l=new sa),i.l}function My(i){var t=po(i);t.viewport(0,0,i.width,i.height),t.activeTexture(t.TEXTURE0);var e=Us(i,2);return e||(e=gr(i0(i),t,i.o?t.LINEAR:t.NEAREST),i.h.push(e),i.u=!0),t.bindTexture(t.TEXTURE_2D,e),e}function om(i){i.i.bindTexture(i.i.TEXTURE_2D,null)}var ku,oi=class{constructor(i,t,e,n,s,r,a){this.h=i,this.o=t,this.u=e,this.canvas=n,this.l=s,this.width=r,this.height=a,this.u&&--ev===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ua(){return!!Us(this,0)}ua(){return!!Us(this,1)}X(){return!!Us(this,2)}ta(){return(t=Us(i=this,0))||(t=am(i),t=new Uint8Array(t.map(e=>Math.round(255*e))),i.h.push(t)),t;var i,t}sa(){return am(this)}T(){return yy(this)}clone(){var i=[];for(let t of this.h){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let n=po(this),s=i0(this);n.activeTexture(n.TEXTURE1),e=gr(s,n,this.o?n.LINEAR:n.NEAREST),n.bindTexture(n.TEXTURE_2D,e);let r=Sy(this);n.texImage2D(n.TEXTURE_2D,0,r,this.width,this.height,0,n.RED,n.FLOAT,null),n.bindTexture(n.TEXTURE_2D,null),Ud(s,n,e),dc(s,n,!1,()=>{My(this),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLE_FAN,0,4),om(this)}),e0(s),om(this)}}i.push(e)}return new oi(i,this.o,this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&po(this).deleteTexture(Us(this,2)),ev=-1}};oi.prototype.close=oi.prototype.close,oi.prototype.clone=oi.prototype.clone,oi.prototype.getAsWebGLTexture=oi.prototype.T,oi.prototype.getAsFloat32Array=oi.prototype.sa,oi.prototype.getAsUint8Array=oi.prototype.ta,oi.prototype.hasWebGLTexture=oi.prototype.X,oi.prototype.hasFloat32Array=oi.prototype.ua,oi.prototype.hasUint8Array=oi.prototype.Ua;var ev=250,pA={color:"white",lineWidth:4,radius:6};function Lp(i){return{...pA,fillColor:(i=i||{}).color,...i}}function Ns(i,t){return i instanceof Function?i(t):i}function iv(i,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),i))}function Wl(i){if(!i.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return i.l}function tc(i){if(!i.u)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return i.u}function nv(i,t,e){if(t.X())e(t.T());else{let n=t.ua()?t.sa():t.ta();i.o=i.o??new sa;let s=tc(i);e((i=new oi([n],t.o,!1,s.canvas,i.o,t.width,t.height)).T()),i.close()}}function sv(i,t,e,n){var s=(function(o){return o.h||(o.h=new dA),o.h})(i),r=tc(i),a=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;dc(s,r,!0,()=>{(function(l,c,h,f){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.K&&(function(d,p){if(d!==p)return!1;d=d.entries(),p=p.entries();for(let[v,m]of d){d=v;let g=m,b=p.next();if(b.done)return!1;let[E,y]=b.value;if(d!==E||g[0]!==y[0]||g[1]!==y[1]||g[2]!==y[2]||g[3]!==y[3])return!1}return!!p.next().done})(l.K,f))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u);else{l.K=f;let d=Array(1024).fill(0);f.forEach((p,v)=>{if(p.length!==4)throw Error(`Color at index ${v} is not a four-channel value.`);d[4*v]=p[0],d[4*v+1]=p[1],d[4*v+2]=p[2],d[4*v+3]=p[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(d))}})(s,t,a,n),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function rv(i,t,e,n){var s=tc(i),r=(function(l){return l.i||(l.i=new fA),l.i})(i),a=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;dc(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var Zi=class{constructor(i,t){typeof CanvasRenderingContext2D<"u"&&i instanceof CanvasRenderingContext2D||i instanceof OffscreenCanvasRenderingContext2D?(this.l=i,this.u=t):this.u=i}Ma(i,t){if(i){var e=Wl(this);t=Lp(t),e.save();var n=e.canvas,s=0;for(let r of i)e.fillStyle=Ns(t.fillColor,{index:s,from:r}),e.strokeStyle=Ns(t.color,{index:s,from:r}),e.lineWidth=Ns(t.lineWidth,{index:s,from:r}),(i=new Path2D).arc(r.x*n.width,r.y*n.height,Ns(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(i),e.stroke(i),++s;e.restore()}}La(i,t,e){if(i&&t){var n=Wl(this);e=Lp(e),n.save();var s=n.canvas,r=0;for(let a of t){n.beginPath(),t=i[a.start];let o=i[a.end];t&&o&&(n.strokeStyle=Ns(e.color,{index:r,from:t,to:o}),n.lineWidth=Ns(e.lineWidth,{index:r,from:t,to:o}),n.moveTo(t.x*s.width,t.y*s.height),n.lineTo(o.x*s.width,o.y*s.height)),++r,n.stroke()}n.restore()}}Ia(i,t){var e=Wl(this);t=Lp(t),e.save(),e.beginPath(),e.lineWidth=Ns(t.lineWidth,{}),e.strokeStyle=Ns(t.color,{}),e.fillStyle=Ns(t.fillColor,{}),e.moveTo(i.originX,i.originY),e.lineTo(i.originX+i.width,i.originY),e.lineTo(i.originX+i.width,i.originY+i.height),e.lineTo(i.originX,i.originY+i.height),e.lineTo(i.originX,i.originY),e.stroke(),e.fill(),e.restore()}Ja(i,t,e=[0,0,0,255]){this.l?(function(n,s,r,a){var o=tc(n);nv(n,s,l=>{sv(n,l,r,a),(l=Wl(n)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,i,e,t):sv(this,i.T(),e,t)}Ka(i,t,e){this.l?(function(n,s,r,a){var o=tc(n);nv(n,s,l=>{rv(n,l,r,a),(l=Wl(n)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,i,t,e):rv(this,i.T(),t,e)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.o?.close(),this.o=void 0}};function rs(i,t){switch(t){case 0:return i.h.find(e=>e instanceof ImageData);case 1:return i.h.find(e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap);case 2:return i.h.find(e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function by(i){var t=rs(i,0);if(!t){t=mo(i);let e=Od(i),n=new Uint8Array(i.width*i.height*4);Ud(e,t,$u(i)),t.readPixels(0,0,i.width,i.height,t.RGBA,t.UNSIGNED_BYTE,n),e0(e),t=new ImageData(new Uint8ClampedArray(n.buffer),i.width,i.height),i.h.push(t)}return t}function $u(i){var t=rs(i,2);if(!t){let e=mo(i);t=Yu(i);let n=rs(i,1)||by(i);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),ql(i)}return t}function mo(i){if(!i.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return i.i||(i.i=Xi(i.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),i.i}function Od(i){return i.l||(i.l=new sa),i.l}function Yu(i){var t=mo(i);t.viewport(0,0,i.width,i.height),t.activeTexture(t.TEXTURE0);var e=rs(i,2);return e||(e=gr(Od(i),t),i.h.push(e),i.o=!0),t.bindTexture(t.TEXTURE_2D,e),e}function ql(i){i.i.bindTexture(i.i.TEXTURE_2D,null)}function av(i){var t=mo(i);return dc(Od(i),t,!0,()=>(function(e,n){var s=e.canvas;if(s.width===e.width&&s.height===e.height)return n();var r=s.width,a=s.height;return s.width=e.width,s.height=e.height,e=n(),s.width=r,s.height=a,e})(i,()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(i.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return i.canvas.transferToImageBitmap()}))}Zi.prototype.close=Zi.prototype.close,Zi.prototype.drawConfidenceMask=Zi.prototype.Ka,Zi.prototype.drawCategoryMask=Zi.prototype.Ja,Zi.prototype.drawBoundingBox=Zi.prototype.Ia,Zi.prototype.drawConnectors=Zi.prototype.La,Zi.prototype.drawLandmarks=Zi.prototype.Ma,Zi.lerp=function(i,t,e,n,s){return iv(n*(1-(i-t)/(e-t))+s*(1-(e-i)/(e-t)),n,s)},Zi.clamp=iv;var Ii=class{constructor(i,t,e,n,s,r,a){this.h=i,this.u=t,this.o=e,this.canvas=n,this.l=s,this.width=r,this.height=a,(this.u||this.o)&&--ov===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ta(){return!!rs(this,0)}va(){return!!rs(this,1)}X(){return!!rs(this,2)}Qa(){return by(this)}Pa(){var i=rs(this,1);return i||($u(this),Yu(this),i=av(this),ql(this),this.h.push(i),this.u=!0),i}T(){return $u(this)}clone(){var i=[];for(let t of this.h){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let n=mo(this),s=Od(this);n.activeTexture(n.TEXTURE1),e=gr(s,n),n.bindTexture(n.TEXTURE_2D,e),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,this.width,this.height,0,n.RGBA,n.UNSIGNED_BYTE,null),n.bindTexture(n.TEXTURE_2D,null),Ud(s,n,e),dc(s,n,!1,()=>{Yu(this),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLE_FAN,0,4),ql(this)}),e0(s),ql(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);$u(this),Yu(this),e=av(this),ql(this)}i.push(e)}return new Ii(i,this.va(),this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&rs(this,1).close(),this.o&&mo(this).deleteTexture(rs(this,2)),ov=-1}};Ii.prototype.close=Ii.prototype.close,Ii.prototype.clone=Ii.prototype.clone,Ii.prototype.getAsWebGLTexture=Ii.prototype.T,Ii.prototype.getAsImageBitmap=Ii.prototype.Pa,Ii.prototype.getAsImageData=Ii.prototype.Qa,Ii.prototype.hasWebGLTexture=Ii.prototype.X,Ii.prototype.hasImageBitmap=Ii.prototype.va,Ii.prototype.hasImageData=Ii.prototype.Ta;var ov=250;function Hn(...i){return i.map(([t,e])=>({start:t,end:e}))}var lv,mA=xy((lv=vy(_y),class extends lv{get oa(){return this.j}Da(i,t,e){Bt(this,t,n=>{var[s,r]=gy(this,i,n);this.oa._addBoundTextureAsImageToStream(n,s,r,e)})}ha(i,t){ss(this,i,t),Bt(this,i,e=>{this.oa._attachImageListener(e)})}ia(i,t){fr(this,i,t),Bt(this,i,e=>{this.oa._attachImageVectorListener(e)})}})),Vn=class extends mA{};async function Me(i,t,e){return qu(i,e.canvas??(Jm()?void 0:document.createElement("canvas")),t,e)}function Ey(i,t,e,n){if(i.o&&n!==void 0){var s=Ae(i.baseOptions,hd,3);s?.h()||s?.l()?.h()?(++(s=i.o).h.U,s.i.set(n,performance.now())):(++(s=i.o).h.R,s.i.set(n,performance.now()))}if(i.qa){if(s=new Xx,e?.regionOfInterest){if(!i.Ca)throw Error("This task doesn't support region-of-interest.");let r=e.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Wt(s,1,(r.left+r.right)/2),Wt(s,2,(r.top+r.bottom)/2),Wt(s,4,r.right-r.left),Wt(s,3,r.bottom-r.top)}else Wt(s,1,.5),Wt(s,2,.5),Wt(s,4,1),Wt(s,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Wt(s,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[r,a]=Qm(t);e=Vi(s,4)*r/a,Wt(s,4,Vi(s,3)*a/r),Wt(s,3,e)}}i.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",i.qa,n)}i.h.Da(t,i.Ba,n??performance.now()),i.finishProcessing(n)}function Wn(i,t,e){if(i.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Ey(i,t,e,i.J+1)}function fs(i,t,e,n){if(!i.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Ey(i,t,e,n)}function go(i,t,e,n){var s=t.data,r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return i=new oi([s],e,!1,i.h.j.canvas,i.ea,r,t),n?i.clone():i}var fn=class extends pd{constructor(i,t,e,n){super(i),this.h=i,this.Ba=t,this.qa=e,this.Ca=n,this.ea=new sa,this.K=!1}l(i,t=!0,e=!1,n=!1){if("runningMode"in i){var s=this.K=!!i.runningMode&&i.runningMode!=="IMAGE";ne(this.baseOptions,2,s==null?s:Ju(s))}if(i.canvas!==void 0&&this.h.j.canvas!==i.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(i,t,e,n)}close(){this.ea.close(),super.close()}};fn.prototype.close=fn.prototype.close;var Sn=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect_in",!1),this.m={detections:[]},kt(i=this.i=new Dd,0,1,t=new Je),Wt(this.i,2,.5),Wt(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return"minDetectionConfidence"in i&&Wt(this.i,2,i.minDetectionConfidence??.5),"minSuppressionThreshold"in i&&Wt(this.i,3,i.minSuppressionThreshold??.3),this.l(i)}H(i,t){return this.m={detections:[]},Wn(this,i,t),this.m}I(i,t,e){return this.m={detections:[]},fs(this,i,e,t),this.m}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect_in"),Pe(i,"detections");var t=new pn;us(t,FT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect_in"),xe(e,"DETECTIONS:detections"),e.A(t),Tn(i,e),this.h.attachProtoVectorListener("detections",(n,s)=>{for(let r of n)n=Wx(r),this.m.detections.push(fy(n));Ct(this,s)}),this.h.attachEmptyPacketListener("detections",n=>{Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};Sn.prototype.detectForVideo=Sn.prototype.I,Sn.prototype.detect=Sn.prototype.H,Sn.prototype.setOptions=Sn.prototype.A,Sn.createFromModelPath=async function(i,t){return Me(Sn,i,{baseOptions:{modelAssetPath:t}})},Sn.createFromModelBuffer=function(i,t){return Me(Sn,i,{baseOptions:{modelAssetBuffer:t}})},Sn.createFromOptions=function(i,t){return Me(Sn,i,t)};var n0=Hn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),s0=Hn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),r0=Hn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),wy=Hn([474,475],[475,476],[476,477],[477,474]),a0=Hn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),o0=Hn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Ty=Hn([469,470],[470,471],[471,472],[472,469]),l0=Hn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Ay=[...n0,...s0,...r0,...a0,...o0,...l0],Ry=Hn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function cv(i){i.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Te=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,kt(i=this.i=new Kx,0,1,t=new Je),this.C=new Yx,kt(this.i,0,3,this.C),this.v=new Dd,kt(this.i,0,2,this.v),cs(this.v,4,1),Wt(this.v,2,.5),Wt(this.C,2,.5),Wt(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return"numFaces"in i&&cs(this.v,4,i.numFaces??1),"minFaceDetectionConfidence"in i&&Wt(this.v,2,i.minFaceDetectionConfidence??.5),"minTrackingConfidence"in i&&Wt(this.i,4,i.minTrackingConfidence??.5),"minFacePresenceConfidence"in i&&Wt(this.C,2,i.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in i&&(this.outputFaceBlendshapes=!!i.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in i&&(this.outputFacialTransformationMatrixes=!!i.outputFacialTransformationMatrixes),this.l(i)}H(i,t){return cv(this),Wn(this,i,t),this.m}I(i,t,e){return cv(this),fs(this,i,e,t),this.m}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect"),Pe(i,"face_landmarks");var t=new pn;us(t,OT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect"),xe(e,"NORM_LANDMARKS:face_landmarks"),e.A(t),Tn(i,e),this.h.attachProtoVectorListener("face_landmarks",(n,s)=>{for(let r of n)n=hc(r),this.m.faceLandmarks.push(uc(n));Ct(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",n=>{Ct(this,n)}),this.outputFaceBlendshapes&&(Pe(i,"blendshapes"),xe(e,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(n,s)=>{if(this.outputFaceBlendshapes)for(let r of n)n=Ld(r),this.m.faceBlendshapes.push(jm(n.h()??[]));Ct(this,s)}),this.h.attachEmptyPacketListener("blendshapes",n=>{Ct(this,n)})),this.outputFacialTransformationMatrixes&&(Pe(i,"face_geometry"),xe(e,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(n,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of n)(n=Ae(n=UT(r),wT,2))&&this.m.facialTransformationMatrixes.push({rows:En(n,1)??0??0,columns:En(n,2)??0??0,data:Wr(n,3,un).slice()??[]});Ct(this,s)}),this.h.attachEmptyPacketListener("face_geometry",n=>{Ct(this,n)})),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};Te.prototype.detectForVideo=Te.prototype.I,Te.prototype.detect=Te.prototype.H,Te.prototype.setOptions=Te.prototype.A,Te.createFromModelPath=function(i,t){return Me(Te,i,{baseOptions:{modelAssetPath:t}})},Te.createFromModelBuffer=function(i,t){return Me(Te,i,{baseOptions:{modelAssetBuffer:t}})},Te.createFromOptions=function(i,t){return Me(Te,i,t)},Te.FACE_LANDMARKS_LIPS=n0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Te.FACE_LANDMARKS_LIPS),Te.FACE_LANDMARKS_LEFT_EYE=s0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Te.FACE_LANDMARKS_LEFT_EYE),Te.FACE_LANDMARKS_LEFT_EYEBROW=r0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Te.FACE_LANDMARKS_LEFT_EYEBROW),Te.FACE_LANDMARKS_LEFT_IRIS=wy,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Te.FACE_LANDMARKS_LEFT_IRIS),Te.FACE_LANDMARKS_RIGHT_EYE=a0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Te.FACE_LANDMARKS_RIGHT_EYE),Te.FACE_LANDMARKS_RIGHT_EYEBROW=o0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Te.FACE_LANDMARKS_RIGHT_EYEBROW),Te.FACE_LANDMARKS_RIGHT_IRIS=Ty,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Te.FACE_LANDMARKS_RIGHT_IRIS),Te.FACE_LANDMARKS_FACE_OVAL=l0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Te.FACE_LANDMARKS_FACE_OVAL),Te.FACE_LANDMARKS_CONTOURS=Ay,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Te.FACE_LANDMARKS_CONTOURS),Te.FACE_LANDMARKS_TESSELATION=Ry,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Te.FACE_LANDMARKS_TESSELATION);var c0=Hn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function hv(i){i.gestures=[],i.landmarks=[],i.worldLandmarks=[],i.handedness=[]}function uv(i){return i.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:i.gestures,landmarks:i.landmarks,worldLandmarks:i.worldLandmarks,handedness:i.handedness,handednesses:i.handedness}}function dv(i,t=!0){var e=[];for(let s of i){var n=Ld(s);i=[];for(let r of n.h())n=t&&En(r,1)!=null?En(r,1)??0:-1,i.push({score:Vi(r,2)??0,index:n,categoryName:Li(Xe(r,3))??""??"",displayName:Li(Xe(r,4))??""??""});e.push(i)}return e}var ji=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],kt(i=this.m=new Jx,0,1,t=new Je),this.v=new $m,kt(this.m,0,2,this.v),this.G=new qm,kt(this.v,0,3,this.G),this.C=new jx,kt(this.v,0,2,this.C),this.i=new BT,kt(this.m,0,3,this.i),Wt(this.C,2,.5),Wt(this.v,4,.5),Wt(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Ae(this.m,Je,1)}set baseOptions(i){kt(this.m,0,1,i)}A(i){if(cs(this.C,3,i.numHands??1),"minHandDetectionConfidence"in i&&Wt(this.C,2,i.minHandDetectionConfidence??.5),"minTrackingConfidence"in i&&Wt(this.v,4,i.minTrackingConfidence??.5),"minHandPresenceConfidence"in i&&Wt(this.G,2,i.minHandPresenceConfidence??.5),i.cannedGesturesClassifierOptions){var t=new Qa,e=t,n=Jp(i.cannedGesturesClassifierOptions,Ae(this.i,Qa,3)?.l());kt(e,0,2,n),kt(this.i,0,3,t)}else i.cannedGesturesClassifierOptions===void 0&&Ae(this.i,Qa,3)?.h();return i.customGesturesClassifierOptions?(kt(e=t=new Qa,0,2,n=Jp(i.customGesturesClassifierOptions,Ae(this.i,Qa,4)?.l())),kt(this.i,0,4,t)):i.customGesturesClassifierOptions===void 0&&Ae(this.i,Qa,4)?.h(),this.l(i)}Xa(i,t){return hv(this),Wn(this,i,t),uv(this)}Ya(i,t,e){return hv(this),fs(this,i,e,t),uv(this)}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect"),Pe(i,"hand_gestures"),Pe(i,"hand_landmarks"),Pe(i,"world_hand_landmarks"),Pe(i,"handedness");var t=new pn;us(t,kT,this.m);var e=new en;dn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect"),xe(e,"HAND_GESTURES:hand_gestures"),xe(e,"LANDMARKS:hand_landmarks"),xe(e,"WORLD_LANDMARKS:world_hand_landmarks"),xe(e,"HANDEDNESS:handedness"),e.A(t),Tn(i,e),this.h.attachProtoVectorListener("hand_landmarks",(n,s)=>{for(let r of n)n=hc(r),this.landmarks.push(uc(n));Ct(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",n=>{Ct(this,n)}),this.h.attachProtoVectorListener("world_hand_landmarks",(n,s)=>{for(let r of n)n=io(r),this.worldLandmarks.push(no(n));Ct(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",n=>{Ct(this,n)}),this.h.attachProtoVectorListener("hand_gestures",(n,s)=>{this.gestures.push(...dv(n,!1)),Ct(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",n=>{Ct(this,n)}),this.h.attachProtoVectorListener("handedness",(n,s)=>{this.handedness.push(...dv(n)),Ct(this,s)}),this.h.attachEmptyPacketListener("handedness",n=>{Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};function fv(i){return{landmarks:i.landmarks,worldLandmarks:i.worldLandmarks,handednesses:i.handedness,handedness:i.handedness}}ji.prototype.recognizeForVideo=ji.prototype.Ya,ji.prototype.recognize=ji.prototype.Xa,ji.prototype.setOptions=ji.prototype.A,ji.createFromModelPath=function(i,t){return Me(ji,i,{baseOptions:{modelAssetPath:t}})},ji.createFromModelBuffer=function(i,t){return Me(ji,i,{baseOptions:{modelAssetBuffer:t}})},ji.createFromOptions=function(i,t){return Me(ji,i,t)},ji.HAND_CONNECTIONS=c0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",ji.HAND_CONNECTIONS);var ki=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],kt(i=this.i=new $m,0,1,t=new Je),this.v=new qm,kt(this.i,0,3,this.v),this.m=new jx,kt(this.i,0,2,this.m),cs(this.m,3,1),Wt(this.m,2,.5),Wt(this.v,2,.5),Wt(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return"numHands"in i&&cs(this.m,3,i.numHands??1),"minHandDetectionConfidence"in i&&Wt(this.m,2,i.minHandDetectionConfidence??.5),"minTrackingConfidence"in i&&Wt(this.i,4,i.minTrackingConfidence??.5),"minHandPresenceConfidence"in i&&Wt(this.v,2,i.minHandPresenceConfidence??.5),this.l(i)}H(i,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wn(this,i,t),fv(this)}I(i,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],fs(this,i,e,t),fv(this)}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect"),Pe(i,"hand_landmarks"),Pe(i,"world_hand_landmarks"),Pe(i,"handedness");var t=new pn;us(t,zT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect"),xe(e,"LANDMARKS:hand_landmarks"),xe(e,"WORLD_LANDMARKS:world_hand_landmarks"),xe(e,"HANDEDNESS:handedness"),e.A(t),Tn(i,e),this.h.attachProtoVectorListener("hand_landmarks",(n,s)=>{for(let r of n)n=hc(r),this.landmarks.push(uc(n));Ct(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",n=>{Ct(this,n)}),this.h.attachProtoVectorListener("world_hand_landmarks",(n,s)=>{for(let r of n)n=io(r),this.worldLandmarks.push(no(n));Ct(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",n=>{Ct(this,n)}),this.h.attachProtoVectorListener("handedness",(n,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of n){n=Ld(l);let c=[];for(let h of n.h())c.push({score:Vi(h,2)??0,index:En(h,1)??0??-1,categoryName:Li(Xe(h,3))??""??"",displayName:Li(Xe(h,4))??""??""});o.push(c)}a.call(r,...o),Ct(this,s)}),this.h.attachEmptyPacketListener("handedness",n=>{Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};ki.prototype.detectForVideo=ki.prototype.I,ki.prototype.detect=ki.prototype.H,ki.prototype.setOptions=ki.prototype.A,ki.createFromModelPath=function(i,t){return Me(ki,i,{baseOptions:{modelAssetPath:t}})},ki.createFromModelBuffer=function(i,t){return Me(ki,i,{baseOptions:{modelAssetBuffer:t}})},ki.createFromOptions=function(i,t){return Me(ki,i,t)},ki.HAND_CONNECTIONS=c0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",ki.HAND_CONNECTIONS);var Cy=Hn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function pv(i){i.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function mv(i){try{if(!i.G)return i.i;i.G(i.i)}finally{Fd(i)}}function zu(i,t){i=hc(i),t.push(uc(i))}var ge=class extends fn{constructor(i,t){super(new Vn(i,t),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,kt(i=this.m=new ny,0,1,t=new Je),this.Z=new qm,kt(this.m,0,2,this.Z),this.Aa=new GT,kt(this.m,0,3,this.Aa),this.v=new Dd,kt(this.m,0,4,this.v),this.P=new Yx,kt(this.m,0,5,this.P),this.C=new ey,kt(this.m,0,6,this.C),this.aa=new iy,kt(this.m,0,7,this.aa),Wt(this.v,2,.5),Wt(this.v,3,.3),Wt(this.P,2,.5),Wt(this.C,2,.5),Wt(this.C,3,.3),Wt(this.aa,2,.5),Wt(this.Z,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Ae(this.m,Je,1)}set baseOptions(i){kt(this.m,0,1,i)}A(i){return"minFaceDetectionConfidence"in i&&Wt(this.v,2,i.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in i&&Wt(this.v,3,i.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in i&&Wt(this.P,2,i.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in i&&(this.outputFaceBlendshapes=!!i.outputFaceBlendshapes),"minPoseDetectionConfidence"in i&&Wt(this.C,2,i.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in i&&Wt(this.C,3,i.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in i&&Wt(this.aa,2,i.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in i&&(this.outputPoseSegmentationMasks=!!i.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in i&&Wt(this.Z,2,i.minHandLandmarksConfidence??.5),this.l(i)}H(i,t,e){var n=typeof t!="function"?t:{};return this.G=typeof t=="function"?t:e,pv(this),Wn(this,i,n),mv(this)}I(i,t,e,n){var s=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,pv(this),fs(this,i,s,t),mv(this)}u(){var i=new mn;je(i,"input_frames_image"),Pe(i,"pose_landmarks"),Pe(i,"pose_world_landmarks"),Pe(i,"face_landmarks"),Pe(i,"left_hand_landmarks"),Pe(i,"left_hand_world_landmarks"),Pe(i,"right_hand_landmarks"),Pe(i,"right_hand_world_landmarks");var t=new pn,e=new T1;dn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ne(s,2,yd(r,0,jl));else{if(!(typeof r=="string"||r instanceof as||um(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");sc(s,2,gd(r,!1),Zr())}})(e,this.m.h());var n=new en;dn(n,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Jl(n,8,T1,e),qe(n,"IMAGE:input_frames_image"),xe(n,"POSE_LANDMARKS:pose_landmarks"),xe(n,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),xe(n,"FACE_LANDMARKS:face_landmarks"),xe(n,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),xe(n,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),xe(n,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),xe(n,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),n.A(t),Tn(i,n),Nd(this,i),this.h.attachProtoListener("pose_landmarks",(s,r)=>{zu(s,this.i.poseLandmarks),Ct(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Ct(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=io(s),a.push(no(s)),Ct(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Ct(this,s)}),this.outputPoseSegmentationMasks&&(xe(n,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),fo(this,"pose_segmentation_mask"),this.h.ha("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[go(this,s,!0,!this.G)],Ct(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Ct(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{zu(s,this.i.faceLandmarks),Ct(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Ct(this,s)}),this.outputFaceBlendshapes&&(Pe(i,"extra_blendshapes"),xe(n,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ld(s),a.push(jm(s.h()??[]))),Ct(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Ct(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{zu(s,this.i.leftHandLandmarks),Ct(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Ct(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=io(s),a.push(no(s)),Ct(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Ct(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{zu(s,this.i.rightHandLandmarks),Ct(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Ct(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=io(s),a.push(no(s)),Ct(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Ct(this,s)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};ge.prototype.detectForVideo=ge.prototype.I,ge.prototype.detect=ge.prototype.H,ge.prototype.setOptions=ge.prototype.A,ge.createFromModelPath=function(i,t){return Me(ge,i,{baseOptions:{modelAssetPath:t}})},ge.createFromModelBuffer=function(i,t){return Me(ge,i,{baseOptions:{modelAssetBuffer:t}})},ge.createFromOptions=function(i,t){return Me(ge,i,t)},ge.HAND_CONNECTIONS=c0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",ge.HAND_CONNECTIONS),ge.POSE_CONNECTIONS=Cy,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",ge.POSE_CONNECTIONS),ge.FACE_LANDMARKS_LIPS=n0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",ge.FACE_LANDMARKS_LIPS),ge.FACE_LANDMARKS_LEFT_EYE=s0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",ge.FACE_LANDMARKS_LEFT_EYE),ge.FACE_LANDMARKS_LEFT_EYEBROW=r0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",ge.FACE_LANDMARKS_LEFT_EYEBROW),ge.FACE_LANDMARKS_LEFT_IRIS=wy,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",ge.FACE_LANDMARKS_LEFT_IRIS),ge.FACE_LANDMARKS_RIGHT_EYE=a0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",ge.FACE_LANDMARKS_RIGHT_EYE),ge.FACE_LANDMARKS_RIGHT_EYEBROW=o0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",ge.FACE_LANDMARKS_RIGHT_EYEBROW),ge.FACE_LANDMARKS_RIGHT_IRIS=Ty,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",ge.FACE_LANDMARKS_RIGHT_IRIS),ge.FACE_LANDMARKS_FACE_OVAL=l0,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",ge.FACE_LANDMARKS_FACE_OVAL),ge.FACE_LANDMARKS_CONTOURS=Ay,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",ge.FACE_LANDMARKS_CONTOURS),ge.FACE_LANDMARKS_TESSELATION=Ry,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",ge.FACE_LANDMARKS_TESSELATION);var Mn=class extends fn{constructor(i,t){super(new Vn(i,t),"input_image","norm_rect",!0),this.m={classifications:[]},kt(i=this.i=new sy,0,1,t=new Je)}D(){return"ImageClassifier"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return kt(this.i,0,2,Jp(i,Ae(this.i,Wm,2))),this.l(i)}Ga(i,t){return this.m={classifications:[]},Wn(this,i,t),this.m}Ha(i,t,e){return this.m={classifications:[]},fs(this,i,e,t),this.m}u(){var i=new mn;je(i,"input_image"),je(i,"norm_rect"),Pe(i,"classifications");var t=new pn;us(t,HT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),qe(e,"IMAGE:input_image"),qe(e,"NORM_RECT:norm_rect"),xe(e,"CLASSIFICATIONS:classifications"),e.A(t),Tn(i,e),this.h.attachProtoListener("classifications",(n,s)=>{this.m=JT(RT(n)),Ct(this,s)}),this.h.attachEmptyPacketListener("classifications",n=>{Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};Mn.prototype.classifyForVideo=Mn.prototype.Ha,Mn.prototype.classify=Mn.prototype.Ga,Mn.prototype.setOptions=Mn.prototype.A,Mn.createFromModelPath=function(i,t){return Me(Mn,i,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(i,t){return Me(Mn,i,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(i,t){return Me(Mn,i,t)};var hn=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect",!0),this.i=new ry,this.embeddings={embeddings:[]},kt(i=this.i,0,1,t=new Je)}D(){return"ImageEmbedder"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){var t=this.i,e=Ae(this.i,N1,2);if(e=e?e.clone():new N1,i.l2Normalize!==void 0){var n=i.l2Normalize;ne(e,1,n==null?n:Ju(n))}else"l2Normalize"in i&&ne(e,1);return i.quantize!==void 0?ne(e,2,(n=i.quantize)==null?n:Ju(n)):"quantize"in i&&ne(e,2),kt(t,0,2,e),this.l(i)}Na(i,t){return Wn(this,i,t),this.embeddings}Oa(i,t,e){return fs(this,i,e,t),this.embeddings}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect"),Pe(i,"embeddings_out");var t=new pn;us(t,VT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect"),xe(e,"EMBEDDINGS:embeddings_out"),e.A(t),Tn(i,e),this.h.attachProtoListener("embeddings_out",(n,s)=>{n=LT(n),this.embeddings=(function(r){return{embeddings:ia(r,IT,1).map(a=>{var o={headIndex:En(a,3)??0??-1,headName:Li(Xe(a,4))??""??""};if($v(a,1,Xu))a=Wr(a=Hp(a,CT,1,Xu),1,un),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Hp(a,PT,2,Xu)?.h()?.i()??l}return o}),timestampMs:dy(Xe(r,2,void 0,td)??Xv)}})(n),Ct(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",n=>{Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};hn.cosineSimilarity=function(i,t){if(i.floatEmbedding&&t.floatEmbedding)i=k1(i.floatEmbedding,t.floatEmbedding);else{if(!i.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");i=k1(B1(i.quantizedEmbedding),B1(t.quantizedEmbedding))}return i},hn.prototype.embedForVideo=hn.prototype.Oa,hn.prototype.embed=hn.prototype.Na,hn.prototype.setOptions=hn.prototype.A,hn.createFromModelPath=function(i,t){return Me(hn,i,{baseOptions:{modelAssetPath:t}})},hn.createFromModelBuffer=function(i,t){return Me(hn,i,{baseOptions:{modelAssetBuffer:t}})},hn.createFromOptions=function(i,t){return Me(hn,i,t)};var lm=class{constructor(i,t,e){this.confidenceMasks=i,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach(i=>{i.close()}),this.categoryMask?.close()}};function gA(i){var t=(function(e){return ia(e,en,1)})(i.ka()).filter(e=>(Li(Xe(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(i.v=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Ae(t[0],pn,7)?.u()?.h()??new Map).forEach((e,n)=>{i.v[Number(n)]=Li(Xe(e,1))??""})}function gv(i){i.categoryMask=void 0,i.confidenceMasks=void 0,i.qualityScores=void 0}function _v(i){try{let t=new lm(i.confidenceMasks,i.categoryMask,i.qualityScores);if(!i.m)return t;i.m(t)}finally{Fd(i)}}lm.prototype.close=lm.prototype.close;var Ji=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect",!1),this.v=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Zm,this.C=new ay,kt(this.i,0,3,this.C),kt(i=this.i,0,1,t=new Je)}D(){return"ImageSegmenter"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return i.displayNamesLocale!==void 0?ne(this.i,2,Os(i.displayNamesLocale)):"displayNamesLocale"in i&&ne(this.i,2),"outputCategoryMask"in i&&(this.outputCategoryMask=i.outputCategoryMask??!1),"outputConfidenceMasks"in i&&(this.outputConfidenceMasks=i.outputConfidenceMasks??!0),super.l(i)}M(){gA(this)}segment(i,t,e){var n=typeof t!="function"?t:{};return this.m=typeof t=="function"?t:e,gv(this),Wn(this,i,n),_v(this)}cb(i,t,e,n){var s=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,gv(this),fs(this,i,s,t),_v(this)}Ra(){return this.v}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect");var t=new pn;us(t,ly,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect"),e.A(t),Tn(i,e),Nd(this,i),this.outputConfidenceMasks&&(Pe(i,"confidence_masks"),xe(e,"CONFIDENCE_MASKS:confidence_masks"),fo(this,"confidence_masks"),this.h.ia("confidence_masks",(n,s)=>{this.confidenceMasks=n.map(r=>go(this,r,!0,!this.m)),Ct(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",n=>{this.confidenceMasks=[],Ct(this,n)})),this.outputCategoryMask&&(Pe(i,"category_mask"),xe(e,"CATEGORY_MASK:category_mask"),fo(this,"category_mask"),this.h.ha("category_mask",(n,s)=>{this.categoryMask=go(this,n,!1,!this.m),Ct(this,s)}),this.h.attachEmptyPacketListener("category_mask",n=>{this.categoryMask=void 0,Ct(this,n)})),Pe(i,"quality_scores"),xe(e,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(n,s)=>{this.qualityScores=n,Ct(this,s)}),this.h.attachEmptyPacketListener("quality_scores",n=>{this.categoryMask=void 0,Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};Ji.prototype.getLabels=Ji.prototype.Ra,Ji.prototype.segmentForVideo=Ji.prototype.cb,Ji.prototype.segment=Ji.prototype.segment,Ji.prototype.setOptions=Ji.prototype.A,Ji.createFromModelPath=function(i,t){return Me(Ji,i,{baseOptions:{modelAssetPath:t}})},Ji.createFromModelBuffer=function(i,t){return Me(Ji,i,{baseOptions:{modelAssetBuffer:t}})},Ji.createFromOptions=function(i,t){return Me(Ji,i,t)};var _A={0:0,1:1,2:2,3:3};function Dp(){return Jm()?void 0:document.createElement("canvas")}var Qi=class extends pd{constructor(i,t){super(new hA(i,t)),this.v=new sa,this.delegate="CPU",this.i=0,this.baseOptions=new Je,this.C=this.m=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}A(i){return this.delegate=i.baseOptions?.delegate??"CPU",super.l(i)}eb(i){if(this.i===0)throw Error("Segmenter is not initialized.");var t;if(this.m!==0&&(this.j._free(this.m),this.m=0),!(t=typeof ImageData<"u"&&i instanceof ImageData))if(typeof i!="object"||i===null)t=!1;else{t=i.data;var e=i.width,n=i.height;t=Number.isInteger(e)&&e>0&&Number.isInteger(n)&&n>0&&(t instanceof Uint8ClampedArray||t instanceof Uint8Array)}if(t)t=i.width,e=i.height,i=i.data;else{if([t,e]=Qm(i),typeof OffscreenCanvas<"u")n=new OffscreenCanvas(t,e);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");n=document.createElement("canvas")}if(n.width=t,n.height=e,!(n=n.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");n.drawImage(i,0,0),i=n.getImageData(0,0,t,e).data}if(!i)throw Error("Unsupported image source or failed to extract image pixels.");n=(function({Wa:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Wa:i.length,width:t,height:e});var s=this.j._malloc(i.length);if(this.j.HEAPU8.set(i,s),this.m=s,!this.j._interactive_segmenter_set_image(this.i,s,t,e,n))throw Error("Failed to set image on native engine.")}segment(i){if(this.i===0)throw Error("Segmenter is not initialized.");var t=(function(c){c=c.map(({isCompleted:f,brushMode:u,point:d})=>{u=_A[u]??0,d=d.map(({x:v,y:m})=>{var g=new XT;return to(g,1,v),to(g,2,m),g});var p=new qT;return Vp(p,f),sc(p,1,ks(u),0),Gp(p,2,d),p});var h=new $T;return Gp(h,1,c),YT(h)})(i);i=this.j._malloc(t.length),this.j.HEAPU8.set(t,i);var e=this.j._malloc(12),n=e+4,s=e+8,r=0,a=this.C++;try{if(this.o)if(this.delegate==="GPU"){var o=this.o;++o.h.U,o.i.set(a,performance.now())}else{var l=this.o;++l.h.R,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,i,t.length,e,n,s))===0)throw Error("Segmentation failed.");this.o?.za(a);let c=this.j.HEAPU32[e/4],h=this.j.HEAPU32[n/4],f=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),u=new Float32Array(f);if(o=c*h,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==o)throw Error("Unsupported channel count: "+u.length/o);return new oi([u],!0,!1,this.h.j.canvas??void 0,this.v,c,h)}finally{i!==0&&this.j._free(i),e!==0&&this.j._free(e),r!==0&&this.j._free(r)}}u(){this.i!==0&&(this.o?.xa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0);var i=new hd;if(this.delegate==="GPU"){var t=new Nx;kn(i,2,Bs,t)}else cs(t=new vT,1,4),kn(i,1,Bs,t);if(kt(this.baseOptions,0,3,i),i=NT(this.baseOptions),t=this.j._malloc(i.length),this.j.HEAPU8.set(i,t),this.i=this.j._interactive_segmenter_create(t,i.length),this.j._free(t),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.o?.ya()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0),this.v.close(),super.close()}};Qi.prototype.close=Qi.prototype.close,Qi.prototype.segment=Qi.prototype.segment,Qi.prototype.setImage=Qi.prototype.eb,Qi.prototype.setOptions=Qi.prototype.A,Qi.createFromModelPath=function(i,t){return qu(Qi,Dp(),i,{baseOptions:{modelAssetPath:t}})},Qi.createFromModelBuffer=function(i,t){return qu(Qi,Dp(),i,{baseOptions:{modelAssetBuffer:t}})},Qi.createFromOptions=function(i,t){var e=t.canvas??Dp();return qu(Qi,e,i,t)};var cm=class{constructor(i,t,e){this.confidenceMasks=i,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach(i=>{i.close()}),this.categoryMask?.close()}};cm.prototype.close=cm.prototype.close;var ns=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Zm,this.v=new ay,kt(this.i,0,3,this.v),kt(i=this.i,0,1,t=new Je)}D(){return"InteractiveSegmenterLegacy"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return"outputCategoryMask"in i&&(this.outputCategoryMask=i.outputCategoryMask??!1),"outputConfidenceMasks"in i&&(this.outputConfidenceMasks=i.outputConfidenceMasks??!0),super.l(i)}segment(i,t,e,n){var s=typeof e!="function"?e:{};if(this.m=typeof e=="function"?e:n,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.J+1,n=new cy,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Pp;Vp(r,!0),to(r,1,t.keypoint.x),to(r,2,t.keypoint.y),kn(n,1,jp,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new KT;for(r of t.scribble)Vp(t=new Pp,!0),to(t,1,r.x),to(t,2,r.y),Jl(o,1,Pp,t);kn(n,2,jp,o)}}this.h.addProtoToStream(n.h(),"mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest","roi_in",e),Wn(this,i,s);t:{try{let o=new cm(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.m){var a=o;break t}this.m(o)}finally{Fd(this)}a=void 0}return a}u(){var i=new mn;je(i,"image_in"),je(i,"roi_in"),je(i,"norm_rect_in");var t=new pn;us(t,ly,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"),qe(e,"IMAGE:image_in"),qe(e,"ROI:roi_in"),qe(e,"NORM_RECT:norm_rect_in"),e.A(t),Tn(i,e),Nd(this,i),this.outputConfidenceMasks&&(Pe(i,"confidence_masks"),xe(e,"CONFIDENCE_MASKS:confidence_masks"),fo(this,"confidence_masks"),this.h.ia("confidence_masks",(n,s)=>{this.confidenceMasks=n.map(r=>go(this,r,!0,!this.m)),Ct(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",n=>{this.confidenceMasks=[],Ct(this,n)})),this.outputCategoryMask&&(Pe(i,"category_mask"),xe(e,"CATEGORY_MASK:category_mask"),fo(this,"category_mask"),this.h.ha("category_mask",(n,s)=>{this.categoryMask=go(this,n,!1,!this.m),Ct(this,s)}),this.h.attachEmptyPacketListener("category_mask",n=>{this.categoryMask=void 0,Ct(this,n)})),Pe(i,"quality_scores"),xe(e,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(n,s)=>{this.qualityScores=n,Ct(this,s)}),this.h.attachEmptyPacketListener("quality_scores",n=>{this.categoryMask=void 0,Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};ns.prototype.segment=ns.prototype.segment,ns.prototype.setOptions=ns.prototype.A,ns.createFromModelPath=function(i,t){return Me(ns,i,{baseOptions:{modelAssetPath:t}})},ns.createFromModelBuffer=function(i,t){return Me(ns,i,{baseOptions:{modelAssetBuffer:t}})},ns.createFromOptions=function(i,t){return Me(ns,i,t)};var bn=class extends fn{constructor(i,t){super(new Vn(i,t),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},kt(i=this.i=new hy,0,1,t=new Je)}D(){return"ObjectDetector"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return i.displayNamesLocale!==void 0?ne(this.i,2,Os(i.displayNamesLocale)):"displayNamesLocale"in i&&ne(this.i,2),i.maxResults!==void 0?cs(this.i,3,i.maxResults):"maxResults"in i&&ne(this.i,3),i.scoreThreshold!==void 0?Wt(this.i,4,i.scoreThreshold):"scoreThreshold"in i&&ne(this.i,4),i.categoryAllowlist!==void 0?id(this.i,5,i.categoryAllowlist):"categoryAllowlist"in i&&ne(this.i,5),i.categoryDenylist!==void 0?id(this.i,6,i.categoryDenylist):"categoryDenylist"in i&&ne(this.i,6),this.l(i)}H(i,t){return this.m={detections:[]},Wn(this,i,t),this.m}I(i,t,e){return this.m={detections:[]},fs(this,i,e,t),this.m}u(){var i=new mn;je(i,"input_frame_gpu"),je(i,"norm_rect"),Pe(i,"detections");var t=new pn;us(t,ZT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),qe(e,"IMAGE:input_frame_gpu"),qe(e,"NORM_RECT:norm_rect"),xe(e,"DETECTIONS:detections"),e.A(t),Tn(i,e),this.h.attachProtoVectorListener("detections",(n,s)=>{for(let r of n)n=Wx(r),this.m.detections.push(fy(n));Ct(this,s)}),this.h.attachEmptyPacketListener("detections",n=>{Ct(this,n)}),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};bn.prototype.detectForVideo=bn.prototype.I,bn.prototype.detect=bn.prototype.H,bn.prototype.setOptions=bn.prototype.A,bn.createFromModelPath=async function(i,t){return Me(bn,i,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(i,t){return Me(bn,i,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(i,t){return Me(bn,i,t)};var hm=class{constructor(i,t,e){this.landmarks=i,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach(i=>{i.close()})}};function vv(i){i.landmarks=[],i.worldLandmarks=[],i.segmentationMasks=void 0}function xv(i){try{let t=new hm(i.landmarks,i.worldLandmarks,i.segmentationMasks);if(!i.v)return t;i.v(t)}finally{Fd(i)}}hm.prototype.close=hm.prototype.close;var tn=class extends fn{constructor(i,t){super(new Vn(i,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,kt(i=this.i=new uy,0,1,t=new Je),this.C=new iy,kt(this.i,0,3,this.C),this.m=new ey,kt(this.i,0,2,this.m),cs(this.m,4,1),Wt(this.m,2,.5),Wt(this.C,2,.5),Wt(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Ae(this.i,Je,1)}set baseOptions(i){kt(this.i,0,1,i)}A(i){return"numPoses"in i&&cs(this.m,4,i.numPoses??1),"minPoseDetectionConfidence"in i&&Wt(this.m,2,i.minPoseDetectionConfidence??.5),"minTrackingConfidence"in i&&Wt(this.i,4,i.minTrackingConfidence??.5),"minPosePresenceConfidence"in i&&Wt(this.C,2,i.minPosePresenceConfidence??.5),"outputSegmentationMasks"in i&&(this.outputSegmentationMasks=i.outputSegmentationMasks??!1),this.l(i)}H(i,t,e){var n=typeof t!="function"?t:{};return this.v=typeof t=="function"?t:e,vv(this),Wn(this,i,n),xv(this)}I(i,t,e,n){var s=typeof e!="function"?e:{};return this.v=typeof e=="function"?e:n,vv(this),fs(this,i,s,t),xv(this)}u(){var i=new mn;je(i,"image_in"),je(i,"norm_rect"),Pe(i,"normalized_landmarks"),Pe(i,"world_landmarks"),Pe(i,"segmentation_masks");var t=new pn;us(t,jT,this.i);var e=new en;dn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),qe(e,"IMAGE:image_in"),qe(e,"NORM_RECT:norm_rect"),xe(e,"NORM_LANDMARKS:normalized_landmarks"),xe(e,"WORLD_LANDMARKS:world_landmarks"),e.A(t),Tn(i,e),Nd(this,i),this.h.attachProtoVectorListener("normalized_landmarks",(n,s)=>{this.landmarks=[];for(let r of n)n=hc(r),this.landmarks.push(uc(n));Ct(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",n=>{this.landmarks=[],Ct(this,n)}),this.h.attachProtoVectorListener("world_landmarks",(n,s)=>{this.worldLandmarks=[];for(let r of n)n=io(r),this.worldLandmarks.push(no(n));Ct(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",n=>{this.worldLandmarks=[],Ct(this,n)}),this.outputSegmentationMasks&&(xe(e,"SEGMENTATION_MASK:segmentation_masks"),fo(this,"segmentation_masks"),this.h.ia("segmentation_masks",(n,s)=>{this.segmentationMasks=n.map(r=>go(this,r,!0,!this.v)),Ct(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",n=>{this.segmentationMasks=[],Ct(this,n)})),i=i.h(),this.setGraph(new Uint8Array(i),!0)}};tn.prototype.detectForVideo=tn.prototype.I,tn.prototype.detect=tn.prototype.H,tn.prototype.setOptions=tn.prototype.A,tn.createFromModelPath=function(i,t){return Me(tn,i,{baseOptions:{modelAssetPath:t}})},tn.createFromModelBuffer=function(i,t){return Me(tn,i,{baseOptions:{modelAssetBuffer:t}})},tn.createFromOptions=function(i,t){return Me(tn,i,t)},tn.POSE_CONNECTIONS=Cy,Ve("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",tn.POSE_CONNECTIONS);var Py="1.2.3",fc="leorowan314-ops/aurora-noel-public",pc="f8e2e7b",Iy="assets/mediapipe/wasm",vA="assets/mediapipe/hand_landmarker.task",ra={loader:{mime:"text/javascript",expect:336624,urls:[`https://registry.npmmirror.com/@mediapipe/tasks-vision/${Py}/files/wasm/vision_wasm_internal.js`,`https://cdn.jsdmirror.com/gh/${fc}@${pc}/assets/mediapipe/wasm/vision_wasm_internal.js`,`${Iy}/vision_wasm_internal.js`]},wasm:{mime:"application/wasm",expect:14665716,urls:[`https://registry.npmmirror.com/@mediapipe/tasks-vision/${Py}/files/wasm/vision_wasm_internal.wasm`,`https://cdn.jsdmirror.com/gh/${fc}@${pc}/assets/mediapipe/wasm/vision_wasm_internal.wasm`,`${Iy}/vision_wasm_internal.wasm`]},task:{mime:"application/octet-stream",expect:7819105,urls:[`https://cdn.jsdmirror.com/gh/${fc}@${pc}/assets/mediapipe/hand_landmarker.task`,`https://testingcf.jsdelivr.net/gh/${fc}@${pc}/assets/mediapipe/hand_landmarker.task`,`https://gh-proxy.com/https://raw.githubusercontent.com/${fc}/${pc}/assets/mediapipe/hand_landmarker.task`,vA]}},Ly=Object.values(ra).reduce((i,t)=>i+t.expect,0),Dy="aurora-noel-public-mp-v1",Oe={promise:null,urls:null,progress:{loader:0,wasm:0,task:0},listeners:new Set};function xA(){let i=Oe.progress.loader+Oe.progress.wasm+Oe.progress.task;return Math.max(0,Math.min(100,Math.round(i/Ly*100)))}function An(i={}){let t={percent:xA(),total:Ly,...i};for(let e of Oe.listeners)try{e(t)}catch{}}function Bd(i){return Oe.listeners.add(i),()=>Oe.listeners.delete(i)}function f0(){return!!Oe.urls}function Ny(){return Uy()}async function Fy(){return Uy()}function Uy(){return Oe.urls?Promise.resolve(Oe.urls):(Oe.promise||(An(),Oe.promise=(async()=>{try{let[i,t,e]=await Promise.all([h0("loader"),h0("wasm"),h0("task")]);return Oe.urls={loaderUrl:u0(i,ra.loader.mime),wasmUrl:u0(t,ra.wasm.mime),taskUrl:u0(e,ra.task.mime)},An({done:!0,percent:100}),Oe.urls}catch(i){Oe.promise=null;for(let t of Object.keys(Oe.progress))Oe.progress[t]=0;throw An({error:i}),i}})()),Oe.promise)}async function h0(i){let t=ra[i],e=`mp/${i}`,n=await MA(e);if(n)return Oe.progress[i]=n.byteLength,An(),n;if(i==="task")return yA(i,t,e);let s=null;for(let r of t.urls)try{let a=await Oy(r,i);if(!a||a.byteLength<1024)throw new Error("文件为空");return Oe.progress[i]=a.byteLength,An(),await d0(e,a,t.mime),a}catch(a){s=a,Oe.progress[i]=0,An()}throw s||new Error(`手势资源加载失败：${i}`)}async function yA(i,t,e){let[n,s,...r]=t.urls;try{let a=await SA(i,n,s);return await d0(e,a,t.mime),a}catch(a){let o=a;for(let l of r)try{let c=await Oy(l,i);if(!c||c.byteLength<1024)throw new Error("文件为空");return Oe.progress[i]=c.byteLength,An(),await d0(e,c,t.mime),c}catch(c){o=c,Oe.progress[i]=0,An()}throw o||new Error(`手势资源加载失败：${i}`)}}async function SA(i,t,e){let n=ra[i].expect,s=[0,0],r=[new AbortController,new AbortController],a=r.map(l=>setTimeout(()=>{try{l.abort()}catch{}},3e4)),o=[t,e].map(async(l,c)=>{let h=await fetch(l,{signal:r[c].signal,cache:"force-cache"});if(!h.ok)throw new Error(`HTTP ${h.status} · ${l}`);if(!h.body||!h.body.getReader){let m=new Uint8Array(await h.arrayBuffer());return s[c]=m.byteLength,m}let f=h.body.getReader(),u=[],d=0;for(;;){let{done:m,value:g}=await f.read();if(m)break;u.push(g),d+=g.byteLength,s[c]=d,Oe.progress[i]=Math.min(n,Math.max(s[0],s[1])),An()}let p=new Uint8Array(d),v=0;for(let m of u)p.set(m,v),v+=m.byteLength;return p});try{let l=await Promise.any(o);return r.forEach(c=>{try{c.abort()}catch{}}),l}finally{a.forEach(clearTimeout)}}async function Oy(i,t){let n=/^https?:/i.test(i)?3e4:12e4,s=new AbortController,r=setTimeout(()=>s.abort(),n);try{let a=await fetch(i,{signal:s.signal,cache:"force-cache"});if(!a.ok)throw new Error(`HTTP ${a.status} · ${i}`);let o=Number(a.headers.get("content-length"))||0,c=ra[t].expect||o;if(!a.body||!a.body.getReader){let v=new Uint8Array(await a.arrayBuffer());return Oe.progress[t]=v.byteLength,An(),v}let h=a.body.getReader(),f=[],u=0;for(;;){let{done:v,value:m}=await h.read();if(v)break;f.push(m),u+=m.byteLength,Oe.progress[t]=Math.min(c,u),An()}let d=new Uint8Array(u),p=0;for(let v of f)d.set(v,p),p+=v.byteLength;return Oe.progress[t]=d.byteLength,An(),d}finally{clearTimeout(r)}}function u0(i,t){return URL.createObjectURL(new Blob([i],{type:t}))}async function MA(i){try{if(!("caches"in window))return null;let e=await(await caches.open(Dy)).match(i);return e?new Uint8Array(await e.arrayBuffer()):null}catch{return null}}async function d0(i,t,e){try{if(!("caches"in window))return;await(await caches.open(Dy)).put(i,new Response(t,{headers:{"content-type":e}}))}catch{}}var bA=[[6,8],[10,12],[14,16],[18,20]],kd=class{constructor({video:t,wasmBase:e,model:n,onStatus:s}={}){this.video=t,this.wasmBase=e||"assets/mediapipe/wasm",this.modelUrl=n||"assets/mediapipe/hand_landmarker.task",this.onStatus=s||(()=>{}),this.landmarker=null,this.stream=null,this.running=!1,this.detecting=!1,this.lastVideoTime=-1,this.lastDetectAt=0,this.detectInterval=1e3/32,this.sensitivity=1,this.present=0,this.pinch=!1,this.pinchRatio=1,this.raw={x:.5,y:.5,palm:.1},this.sx=0,this.sy=0,this.velocity=0,this.energy=0,this.twoHands=0,this.fps=0,this._lastX=null,this._lastY=null,this._lastT=0,this._detectFrames=0,this._detectFpsT=0,this._raf=0,this._fpsSmooth=0,this.landmarks=null,this.handedness="",this.handIndex=-1,this.fingers=0,this.openHold=0,this.fist=!1,this.gesture="none",this.pinchTap=null,this.pinchHold=0,this.pinchMoved=0,this._pinchPrev=!1,this._pinchStartAt=0,this._pinchAnchor={x:.5,y:.5},this._tapPending=null}async start(){this.onStatus({state:"loading",text:"正在准备手势模型…"});try{await this._openCamera(),await this._createLandmarker()}catch(t){return console.warn("[hands] 启动失败",t),this.onStatus({state:"error",text:this._friendlyError(t),error:t}),this.stop(),!1}return this.running=!0,this.onStatus({state:"ready",text:"手势已开启 · 手掌靠近试试"}),this._loop(),!0}async _openCamera(){if(!navigator.mediaDevices?.getUserMedia)throw new Error("当前环境不支持摄像头（需 https 或 localhost）");this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:960},height:{ideal:720},frameRate:{ideal:30,max:60}}}),this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0,await this.video.play(),this.video.videoWidth===0&&await new Promise(t=>{let e=()=>t();this.video.addEventListener("loadeddata",e,{once:!0}),setTimeout(e,2500)})}async _createLandmarker(){let t,e=this.modelUrl,n=window.__AURORA_MP_EMBEDDED__;if(n){let r=o=>{if(!o)return"";if(o.startsWith("data:"))return o.slice(o.indexOf(",")+1);let l=document.getElementById(o);return(l?l.textContent:"").replace(/\s+/g,"")},a=(o,l)=>{let c=r(o),h=atob(c),f=new Uint8Array(h.length);for(let u=0;u<h.length;u++)f[u]=h.charCodeAt(u);return URL.createObjectURL(new Blob([f],{type:l}))};t={wasmLoaderPath:a(n.loader,"text/javascript"),wasmBinaryPath:a(n.wasm,"application/wasm")},e=a(n.task,"application/octet-stream")}else{let r=Bd(a=>{!a||a.done||a.error||this.onStatus({state:"loading",text:`正在下载手势模型 ${a.percent}% · 约 22MB（只需一次）`})});try{let a=await Fy();t={wasmLoaderPath:a.loaderUrl,wasmBinaryPath:a.wasmUrl},e=a.taskUrl}finally{r()}}let s=r=>ki.createFromOptions(t,{baseOptions:{modelAssetPath:e,delegate:r},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.4,minTrackingConfidence:.4});try{this.landmarker=await s("GPU")}catch(r){console.warn("[hands] GPU 不可用，回退 CPU",r),this.onStatus({state:"loading",text:"GPU 不可用 · 切换 CPU 模式"}),this.landmarker=await s("CPU")}}_friendlyError(t){let e=t?.name||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"摄像头权限被拒绝 · 可改用鼠标模式":e==="NotFoundError"?"没有找到摄像头 · 可改用鼠标模式":e==="NotReadableError"?"摄像头被其他程序占用 · 可改用鼠标模式":"手势启动失败 · 可改用鼠标模式"}setSensitivity(t){this.sensitivity=ie(t,.6,1.6)}_loop(){let t=()=>{this.running&&(this._raf=requestAnimationFrame(t),this._detect())};this._raf=requestAnimationFrame(t)}_detect(){let t=this.video;if(!this.landmarker||!t||t.readyState<2)return;let e=performance.now();if(e-this.lastDetectAt<this.detectInterval||t.currentTime===this.lastVideoTime)return;this.lastVideoTime=t.currentTime,this.lastDetectAt=e;let n=null;try{n=this.landmarker.detectForVideo(t,e)}catch(M){console.warn("[hands] detect 失败",M);return}let s=n?.landmarks?.length||0;if(this.twoHands=s,!s){this._hasHand=!1,this.landmarks=null,this.handedness="",this.fist=!1,this.openHold=0,this._openSince=0,this._fistSince=0,this._fistFrames=0,this._pinchPrev=!1,this._pinchStartAt=0,this.pinch=!1;return}this._hasHand=!0;let r=null,a=-1,o=0;for(let M=0;M<n.landmarks.length;M++){let F=n.landmarks[M],R=Math.hypot(F[0].x-F[9].x,F[0].y-F[9].y);R>a&&(a=R,r=F,o=M)}if(!r)return;let l=r;this.landmarks=l,this.handIndex=o,this.handedness=n.handedness?.[o]?.[0]?.categoryName||"";let c=(l[0].x+l[5].x+l[9].x+l[13].x+l[17].x)/5,h=(l[0].y+l[5].y+l[9].y+l[13].y+l[17].y)/5,f=Math.hypot(l[0].x-l[9].x,l[0].y-l[9].y)+1e-5,u=l[4],d=l[8],v=Math.hypot(u.x-d.x,u.y-d.y)/f,m=e;this.pinch?v>.6?(this._pinchOffAt||(this._pinchOffAt=m),m-this._pinchOffAt>60&&(this.pinch=!1,this._pinchOffAt=0)):this._pinchOffAt=0:v<.35?(this._pinchOnAt||(this._pinchOnAt=m),m-this._pinchOnAt>60&&(this.pinch=!0,this._pinchOnAt=0)):this._pinchOnAt=0;let g=0;for(let[M,F]of bA){let R=Math.hypot(l[M].x-l[0].x,l[M].y-l[0].y);Math.hypot(l[F].x-l[0].x,l[F].y-l[0].y)>R*1.08&&g++}this.fingers=g;let b=g>=4,E=g<=1;b?this._openSince||(this._openSince=m):this._openSince=0,this.openHold=this._openSince?m-this._openSince:0,E?(this._fistSince||(this._fistSince=m),this._fistFrames=(this._fistFrames||0)+1):(this._fistSince=0,this._fistFrames=0),this.fist=E&&this._fistFrames>=3&&this._fistSince&&m-this._fistSince>120;let y=this.pinch?(u.x+d.x)/2:c,T=this.pinch?(u.y+d.y)/2:h,w=1.28*this.sensitivity;this.raw.x=ie(.5+(1-y-.5)*w,-.15,1.15),this.raw.y=ie(.5+(T-.5)*w,-.15,1.15),this.raw.palm=f,this.pinchRatio=v,this.proximity=Ls(.055,.2,f);let _=this.pinch;_&&!this._pinchPrev?(this._pinchStartAt=m,this._pinchAnchor.x=this.raw.x,this._pinchAnchor.y=this.raw.y,this.pinchMoved=0):_&&this._pinchPrev?this.pinchMoved=Math.max(this.pinchMoved,Math.hypot(this.raw.x-this._pinchAnchor.x,this.raw.y-this._pinchAnchor.y)):!_&&this._pinchPrev&&this._pinchStartAt&&(m-this._pinchStartAt<420&&this.pinchMoved<.055&&(this._tapPending={x:this.raw.x,y:this.raw.y,at:m}),this._pinchStartAt=0),this.pinchHold=_&&this._pinchStartAt?m-this._pinchStartAt:0,this._pinchPrev=_}update(t,e,n){let s=this.running&&this._hasHand;this.present=ke(this.present,s?1:0,s?7:4.5,t);let r=this.raw.x*e,a=this.raw.y*n;this._lastX==null&&(this.sx=r,this.sy=a,this._lastX=r,this._lastY=a),this.sx=ke(this.sx,r,16,t),this.sy=ke(this.sy,a,16,t);let o=performance.now(),l=Math.max(1/120,(o-(this._lastT||o))/1e3),c=Math.hypot(this.sx-this._lastX,this.sy-this._lastY)/l;this.velocity=ke(this.velocity,c,8,t),this._lastX=this.sx,this._lastY=this.sy,this._lastT=o;let h=ie(this.velocity/900),f=s?ie(.35+h*.65+(this.pinch?.15:0)):0;this.energy=ke(this.energy,f,6,t),this.fps=ke(this.fps,this.twoHands?30:0,3,t);let u=null;this._tapPending&&(o-this._tapPending.at<500&&(u={x:this._tapPending.x,y:this._tapPending.y}),this._tapPending=null);let d=s?this.pinch?"pinch":this.fist?"fist":this.openHold>150?"open":"hand":"none";return this.gesture=d,{active:this.present>.12,present:this.present,x:this.sx,y:this.sy,pinch:this.pinch&&this.present>.3,openPalm:s?ie(this.openHold/220):0,fist:!!(this.fist&&s),fingers:this.fingers||0,energy:this.energy,proximity:this.proximity||0,hands:this.twoHands,velocity:this.velocity,landmarks:s?this.landmarks:null,handedness:this.handedness,gesture:d,pinchHold:this.pinchHold,pinchTap:s&&this.present>.3?u:null}}getWorldPosition(t,e={x:0,y:0,z:0}){let n=this.sx/Math.max(1,t.width)*2-1,s=-(this.sy/Math.max(1,t.height)*2-1),r=8.2,a=2*r*Math.tan(t.camera.fov*Math.PI/360),o=a*t.camera.aspect;return e.x=t.camera.position.x+n*o/2,e.y=t.camera.position.y+s*a/2,e.z=t.camera.position.z-r,e}stop(){if(this.running=!1,this._raf&&cancelAnimationFrame(this._raf),this._raf=0,this.stream){for(let t of this.stream.getTracks())t.stop();this.stream=null}if(this.video&&(this.video.srcObject=null),this.landmarker){try{this.landmarker.close()}catch{}this.landmarker=null}this._hasHand=!1,this.present=0,this.landmarks=null,this.handedness="",this.gesture="none",this.pinchTap=null,this.fist=!1}};var rt=i=>document.getElementById(i);function By(i){let t=["零","一","二","三","四","五","六","七","八","九"];return!Number.isFinite(i)||i<0?String(i):i<10?t[i]:i<20?"十"+(i%10?t[i%10]:""):i<100?t[Math.floor(i/10)]+"十"+(i%10?t[i%10]:""):String(i)}var zd=class{constructor(){this.handlers=new Map;let t=location.hostname;this.isFile=location.protocol==="file:",this.isLocalServer=!this.isFile&&(t==="localhost"||t==="127.0.0.1"||t==="[::1]"),this.isPublic=!this.isFile&&!this.isLocalServer,this.app=rt("app"),this.loadingScreen=rt("loadingScreen"),this.loadingBar=rt("loadingBar"),this.loadingTip=rt("loadingTip"),this.toastEl=rt("toast"),this.toastTimer=0,this.settingsEl=rt("settingsPanel"),this.startOverlay=rt("startOverlay"),this.viewerEl=rt("photoViewer"),this.helpEl=rt("helpPanel"),this.myPhotosEl=rt("myPhotosPanel"),this.handCursor=rt("handCursor"),this.rippleLayer=rt("rippleLayer"),this.cd={year:rt("cdYear"),days:rt("cdDays"),hours:rt("cdHours"),mins:rt("cdMins"),secs:rt("cdSecs")},this.statusEl=rt("status"),this.statusText=rt("statusText"),this.playerEl=rt("player"),this.playerSub=rt("playerSub"),this.greetingEl=rt("greeting"),this.greetingSubEl=rt("greetingSub"),this.modeText=rt("modeText"),this.modeIcon=rt("modeIcon"),this._bind(),this.updateCountdown(),this._countdownTimer=setInterval(()=>this.updateCountdown(),1e3)}on(t,e){return this.handlers.set(t,e),this}emit(t,e){let n=this.handlers.get(t);n&&n(e)}_bind(){rt("btnStartGesture")?.addEventListener("click",()=>this.emit("start","gesture")),rt("btnStartPointer")?.addEventListener("click",()=>this.emit("start","pointer")),rt("btnUpload")?.addEventListener("click",()=>this._openUpload()),rt("fileInput")?.addEventListener("change",c=>{let h=Array.from(c.target.files||[]);c.target.value="",h.length&&this.emit("upload",h)}),rt("btnMusic")?.addEventListener("click",()=>this.emit("toggleMusic")),rt("btnPlayer")?.addEventListener("click",()=>this.emit("toggleMusic")),rt("btnScene")?.addEventListener("click",()=>this.emit("cycleMood")),rt("btnFullscreen")?.addEventListener("click",()=>this.toggleFullscreen()),rt("btnSettings")?.addEventListener("click",()=>this.openSettings()),rt("btnCloseSettings")?.addEventListener("click",()=>this.closeSettings()),rt("btnHelp")?.addEventListener("click",()=>this.openHelp()),rt("btnCloseHelp")?.addEventListener("click",()=>this.closeHelp()),rt("btnMyPhotos")?.addEventListener("click",()=>this.emit("openMyPhotos")),rt("btnCloseMyPhotos")?.addEventListener("click",()=>this.closeMyPhotos()),rt("photoViewerBackdrop")?.addEventListener("click",()=>this.closePhoto()),rt("btnCloseViewer")?.addEventListener("click",()=>this.closePhoto()),rt("btnToggleGalaxy")?.addEventListener("click",()=>this.emit("toggleGalaxy"));let t=rt("inputGreeting"),e=rt("inputSub"),n=0,s=()=>{clearTimeout(n),n=setTimeout(()=>{this.emit("settings",{greeting:t.value.trim()||"圣诞快乐！",sub:e.value.trim()})},220)};t?.addEventListener("input",s),e?.addEventListener("input",s),rt("checkMusic")?.addEventListener("change",c=>this.emit("settings",{music:c.target.checked})),rt("rangeVolume")?.addEventListener("input",c=>this.emit("settings",{volume:Number(c.target.value)/100}));let r=rt("rangeSensitivity"),a=rt("outSensitivity");r?.addEventListener("input",c=>{let h=Number(c.target.value)/100;a&&(a.textContent=`${h.toFixed(2)}×`),this.emit("settings",{sensitivity:h})}),rt("checkPreview")?.addEventListener("change",c=>{rt("previewBox")?.classList.toggle("on",c.target.checked),this.emit("settings",{preview:c.target.checked})});let o=rt("rangePhotoSize"),l=rt("outPhotoSize");o?.addEventListener("input",c=>{let h=Number(c.target.value)/100;l&&(l.textContent=`${h.toFixed(2)}×`),this.emit("settings",{photoSize:h})}),rt("rangeSnow")?.addEventListener("input",c=>{let h=Number(c.target.value);rt("outSnow")&&(rt("outSnow").textContent=["无","中","密"][h]||"中"),this.emit("settings",{snow:[.25,1,1.55][h]??1})}),rt("checkAutoRotate")?.addEventListener("change",c=>this.emit("settings",{autoRotate:c.target.checked})),rt("moodRow")?.addEventListener("click",c=>{let h=c.target.closest(".mood");h&&this.emit("setMood",Number(h.dataset.mood))}),rt("btnResetPhotos")?.addEventListener("click",()=>this.emit("resetPhotos")),rt("btnRestartCamera")?.addEventListener("click",()=>this.emit("restartCamera")),document.addEventListener("pointerdown",c=>{this.settingsEl.classList.contains("open")&&(this.settingsEl.contains(c.target)||c.target.closest?.("#btnSettings")||this.closeSettings())}),window.addEventListener("keydown",c=>{let h=(c.target?.tagName||"").toLowerCase();h==="input"||h==="textarea"||(c.code==="Space"?(c.preventDefault(),this.emit("toggleGalaxy")):c.code==="KeyF"?this.toggleFullscreen():c.code==="KeyM"?this.emit("toggleMusic"):c.code==="KeyS"?this.settingsEl.classList.contains("open")?this.closeSettings():this.openSettings():c.code==="KeyU"?this._openUpload():c.code==="Escape"&&(this.isPhotoOpen()?this.closePhoto():this.myPhotosEl?.classList.contains("open")?this.closeMyPhotos():this.helpEl?.classList.contains("open")?this.closeHelp():this.closeSettings()))}),document.addEventListener("fullscreenchange",()=>{rt("btnFullscreen")?.classList.toggle("active",!!document.fullscreenElement)})}setLoading(t,e){this.loadingBar&&(this.loadingBar.style.width=`${Math.round(Math.max(0,Math.min(1,t))*100)}%`),e&&this.loadingTip&&(this.loadingTip.textContent=e)}hideLoading(){this.setLoading(1),setTimeout(()=>this.loadingScreen?.classList.add("hidden"),320)}hideStart(){this.startOverlay?.classList.add("hidden")}showStart(){this.startOverlay?.classList.remove("hidden")}toast(t,e=2400){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.remove("show"),e))}setStatus(t,e){this.statusEl&&(this.statusEl.dataset.state=t),this.statusText&&e&&(this.statusText.textContent=e)}setModelStatus(t){let e=rt("modelStatus");if(e){if(!t){e.hidden=!0;return}if(clearTimeout(this._modelHideTimer),e.hidden=!1,t.error){e.dataset.state="error",e.textContent="手势模型下载失败 · 网络好了再点一次「开启手势魔法」，鼠标照样能玩",this._modelHideTimer=setTimeout(()=>{e.hidden=!0},8e3);return}if(t.done){e.dataset.state="done",e.textContent="手势模型已就绪 ✓ 点「开启手势魔法」就能用了",this._modelHideTimer=setTimeout(()=>{e.hidden=!0},4e3);return}e.dataset.state="loading",e.textContent=`手势模型下载中 ${t.percent}% · 约 22MB，只需一次`}}setHint(t,e){let n=rt("hintText"),s=rt("hintSub");n&&t&&(n.textContent=t),s&&e&&(s.textContent=e)}setGreeting(t,e){this.greetingEl&&(this.greetingEl.textContent=t),this.greetingSubEl&&(this.greetingSubEl.textContent=e||""),this.greetingSubEl&&(this.greetingSubEl.style.display=e?"":"none")}applyEnvironment(t=0,e=0){let n=By(t),s=rt("startPhotoCount");s&&(t>0?s.textContent=`${n}张照片`:e>0&&(s.textContent=`${By(e)}只空相框`));let r=rt("startFooter");r&&!r.textContent.trim()&&(r.textContent="Aurora Noel · 2026 冬");let a=rt("settingsNote");a&&(a.innerHTML="照片只保存在你自己的浏览器里（IndexedDB），不会上传到任何服务器。<br />想换照片：点右上角「添加照片」，或在「我的照片」里替换、删除、改说明。")}_openUpload(){rt("fileInput")?.click()}openMyPhotos(){this.myPhotosEl?.classList.add("open"),this.myPhotosEl?.setAttribute("aria-hidden","false")}closeMyPhotos(){this.myPhotosEl?.classList.remove("open"),this.myPhotosEl?.setAttribute("aria-hidden","true")}renderMyPhotos(t=[]){let e=rt("myPhotosList"),n=rt("myPhotosEmpty"),s=rt("myPhotosCount");if(!e)return;s&&(s.textContent=String(t.length));let r=t.length>0;if(n&&(n.hidden=r),e.hidden=!r,e.innerHTML="",!!r)for(let a of t){let o=document.createElement("div");o.className="ph-item",o.dataset.id=a.id;let l=document.createElement("img");l.src=a.src||a.thumb||"",l.alt=a.caption||"照片",l.loading="lazy";let c=document.createElement("div");c.className="ph-main";let h=document.createElement("span");h.className="ph-name",h.textContent=a.name||"照片";let f=document.createElement("input");f.className="ph-cap",f.type="text",f.maxLength=28,f.placeholder="写一句说明…",f.value=a.caption||"",f.addEventListener("change",()=>this.emit("photoCaption",{id:a.id,caption:f.value.trim()})),f.addEventListener("keydown",v=>{v.key==="Enter"&&f.blur()}),c.append(h,f);let u=document.createElement("div");u.className="ph-actions";let d=document.createElement("button");d.className="ph-btn",d.type="button",d.textContent="替换",d.addEventListener("click",()=>this.emit("photoReplace",{id:a.id}));let p=document.createElement("button");p.className="ph-btn danger",p.type="button",p.textContent="删除",p.addEventListener("click",()=>this.emit("photoDelete",{id:a.id})),u.append(d,p),o.append(l,c,u),e.appendChild(o)}}openPhoto(t,e){let n=this.viewerEl;if(!n||!t)return;let s=rt("photoViewerImg"),r=rt("photoViewerTitle"),a=rt("photoViewerSub"),o=t.src||t.thumb||"";s&&(s.src=o,s.alt=t.caption||"照片"),r&&(r.textContent=t.caption||t.place||"这一刻"),a&&(a.textContent=[t.place,t.date].filter(Boolean).join(" · ")),n.classList.add("open"),n.setAttribute("aria-hidden","false"),this.photoOpen=!0,this._viewerSrc=e}closePhoto(){this.viewerEl&&(this.viewerEl.classList.remove("open"),this.viewerEl.setAttribute("aria-hidden","true"),this.photoOpen=!1)}isPhotoOpen(){return!!this.photoOpen}openHelp(){this.helpEl?.classList.add("open"),this.helpEl?.setAttribute("aria-hidden","false")}closeHelp(){this.helpEl?.classList.remove("open"),this.helpEl?.setAttribute("aria-hidden","true")}setMusicPlaying(t){this.playerEl?.classList.toggle("playing",t),rt("btnMusic")?.classList.toggle("active",t),this.playerSub&&(this.playerSub.textContent=t?"正在播放 · 雪夜八音盒":"轻点开启音乐")}setGalaxy(t){this.modeText&&(this.modeText.textContent=t?"让树回来":"散作星河"),this.modeIcon&&(this.modeIcon.textContent=t?"✧":"✦"),rt("btnToggleGalaxy")?.classList.toggle("active",t),this.hintSub}updateCountdown(){let t=new Date,e=t.getFullYear(),n=new Date(e,11,25,0,0,0);t.getTime()>=n.getTime()&&(e+=1,n=new Date(e,11,25,0,0,0));let s=Math.max(0,n.getTime()-t.getTime()),r=Math.floor(s/1e3),a=Math.floor(r/86400),o=Math.floor(r%86400/3600),l=Math.floor(r%3600/60),c=r%60;this.cd.year&&(this.cd.year.textContent=String(e)),this.cd.days&&(this.cd.days.textContent=String(a)),this.cd.hours&&(this.cd.hours.textContent=Tu(o)),this.cd.mins&&(this.cd.mins.textContent=Tu(l)),this.cd.secs&&(this.cd.secs.textContent=Tu(c))}openSettings(){this.settingsEl?.classList.add("open")}closeSettings(){this.settingsEl?.classList.remove("open")}toggleSettings(){this.settingsEl?.classList.contains("open")?this.closeSettings():this.openSettings()}applySettings(t){let e=rt("inputGreeting"),n=rt("inputSub");e&&document.activeElement!==e&&(e.value=t.greeting||""),n&&document.activeElement!==n&&(n.value=t.sub||"");let s=rt("checkMusic");s&&(s.checked=!!t.music);let r=rt("rangeVolume");r&&(r.value=String(Math.round((t.volume??.7)*100)));let a=rt("rangeSensitivity");a&&(a.value=String(Math.round((t.sensitivity??1)*100)));let o=rt("outSensitivity");o&&(o.textContent=`${(t.sensitivity??1).toFixed(2)}×`);let l=rt("rangePhotoSize");l&&(l.value=String(Math.round((t.photoSize??1)*100)));let c=rt("outPhotoSize");c&&(c.textContent=`${(t.photoSize??1).toFixed(2)}×`);let h=rt("rangeSnow");if(h){let d=(t.snow??1)>1.3?2:(t.snow??1)<.6?0:1;h.value=String(d),rt("outSnow")&&(rt("outSnow").textContent=["无","中","密"][d])}let f=rt("checkAutoRotate");f&&(f.checked=!!t.autoRotate);let u=rt("checkPreview");u&&(u.checked=!!t.preview),rt("previewBox")?.classList.toggle("on",!!t.preview),this.setMood(t.mood??0),this.setGreeting(t.greeting,t.sub),this.setMusicPlaying(!1)}setMood(t){document.querySelectorAll("#moodRow .mood").forEach(n=>{n.classList.toggle("active",Number(n.dataset.mood)===t)});let e=Cn[t];e&&document.documentElement.style.setProperty("--mood-glow",e.aurora[0])}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.toast("这个浏览器不支持全屏，按 F11 也可以")}}updateCursor(t,e,{visible:n=!0,pinch:s=!1,grab:r=!1}={}){let a=this.handCursor;a&&(a.hidden=!1,a.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0)`,a.classList.toggle("show",n),a.classList.toggle("pinching",s&&!r),a.classList.toggle("grab",r))}hideCursor(){this.handCursor?.classList.remove("show","pinching","grab")}ripple(t,e,n="rgba(160,235,255,0.75)"){if(!this.rippleLayer)return;let s=document.createElement("span");s.className="ripple",s.style.left=`${t}px`,s.style.top=`${e}px`,s.style.borderColor=n,this.rippleLayer.appendChild(s),setTimeout(()=>s.remove(),950)}setUIHidden(t){this.app?.classList.toggle("ui-hidden",t)}};var mc=i=>typeof i=="number"&&Number.isFinite(i)?Math.min(1,Math.max(0,i)):0,p0=(i,t,e)=>Math.min(e,Math.max(t,i)),m0=i=>440*Math.pow(2,(i-69)/12),$i=(i,t)=>i+Math.random()*(t-i),ky=i=>i[Math.random()*i.length|0],zy={C:{bass:36,notes:[48,55,64]},G:{bass:31,notes:[43,50,59]},F:{bass:29,notes:[41,48,57]},Am:{bass:33,notes:[45,52,60]}},EA=["C","G","C","Am","C","G","F","F","C","G","C","Am","C","G","F","F","G","C","F","G"];function wA(){let i=[],t=(n,s,r,a=1,o=1)=>{i.push({t:(n-1)*4+s,type:"mel",midi:r,dur:a,vel:o})};EA.forEach((n,s)=>{i.push({t:s*4,type:"pad",chord:n}),i.push({t:s*4,type:"bass",midi:zy[n].bass})});let e=[.95,.3,.6,.28,.85,.3,.55,.28];for(let n=0;n<20;n++){let s=n<2?.65:1;for(let r=0;r<8;r++)i.push({t:n*4+r*.5+$i(-.012,.012),type:"bell",vel:e[r]*s})}return t(1,0,72,1,.42),t(1,1,76,1,.4),t(1,2,79,1,.4),t(1,3,84,1.5,.38),t(2,0,71,1,.36),t(2,1,74,1,.36),t(2,2,79,1,.36),t(2,3,83,1.5,.34),t(3,0,64,1,.9),t(3,1,64,1,.85),t(3,2,64,2,.9),t(4,0,64,1,.85),t(4,1,64,1,.85),t(4,2,64,2,.88),t(5,0,64,1,.92),t(5,1,67,1,.95),t(5,2,72,1,1),t(5,3,74,1,1),t(6,0,76,2.5,.95),t(7,0,65,1,.9),t(7,1,65,.5,.85),t(7,1.5,65,.5,.85),t(7,2,65,1,.9),t(7,3,65,1,.9),t(8,0,64,1,.9),t(8,1,64,1,.85),t(8,2,64,1,.88),t(8,3,64,1,.88),t(9,0,62,1,.9),t(9,1,62,1,.85),t(9,2,64,1,.9),t(9,3,62,1,.9),t(10,0,67,2,.95),t(11,0,64,1,.9),t(11,1,64,1,.85),t(11,2,64,2,.9),t(12,0,64,1,.85),t(12,1,64,1,.85),t(12,2,64,2,.88),t(13,0,64,1,.92),t(13,1,67,1,.95),t(13,2,72,1,1),t(13,3,74,1,1),t(14,0,76,2.5,.95),t(15,0,65,1,.9),t(15,1,65,.5,.85),t(15,1.5,65,.5,.85),t(15,2,65,1,.9),t(15,3,65,1,.9),t(16,0,64,1,.9),t(16,1,64,1,.85),t(16,2,64,1,.88),t(16,3,64,1,.88),t(17,0,67,1,.95),t(17,1,67,1,.9),t(17,2,65,1,.9),t(17,3,62,1,.9),t(18,0,72,2,.9),t(18,2.5,76,.25,.75),t(18,2.75,79,.25,.75),t(18,3,84,.75,.8),t(19,0,72,1,.36),t(19,1,69,1,.34),t(19,2,72,1,.34),t(19,3,77,1.5,.32),t(20,0,71,1,.34),t(20,1,74,1,.34),t(20,2,79,1,.32),t(20,3,74,1.5,.3),i.sort((n,s)=>n.t-s.t),i}var Gd=class{constructor({volume:t=.65}={}){this._volume=mc(t),this._intensity=0,this._ready=!1,this._ctx=null,this._initPromise=null,this._musicWanted=!1,this._musicOn=!1,this._sfxWanted=!0,this._events=wA(),this._loopDur=48,this._schedTimer=null,this._stopTimer=null,this._loopAnchor=0,this._loopCount=0,this._evtIndex=0,this._lastTick=0,this._sparkleAt=0,this._ctx=null,this._analyser=null,this._noiseBuf=null,this._persistentOscs=[],this._master=null,this._limiter=null,this._dryBus=null,this._musicBus=null,this._musicFilter=null,this._musicFade=null,this._musicSend=null,this._sfxBus=null,this._sfxFade=null,this._sfxSend=null,this._reverb=null,this._reverbReturn=null,this._shimmerLevel=null}get ready(){return this._ready}get musicEnabled(){return this._musicWanted}get sfxEnabled(){return this._sfxWanted}get volume(){return this._volume}get context(){return this._ctx}getAnalyser(){return this._analyser}async init(){if(!this._ready){if(this._initPromise)return this._initPromise;this._initPromise=this._createGraph();try{await this._initPromise}finally{this._initPromise=null}}}async _createGraph(){let t=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!t){console.warn("[ChristmasAudio] 当前环境不支持 WebAudio，音频已跳过。");return}try{let e=new t({latencyHint:"interactive"});this._ctx=e,this._buildGraph(e),this._ready=!0;try{e.state==="suspended"&&await e.resume()}catch(n){console.info("[ChristmasAudio] AudioContext 仍处于挂起状态，等待用户手势 unlock()。",n)}this._musicWanted&&this._startMusic()}catch(e){console.warn("[ChristmasAudio] 初始化音频失败：",e),this._teardownGraph();try{this._ctx&&this._ctx.state!=="closed"&&this._ctx.close()}catch{}this._ctx=null}}_buildGraph(t){let e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let c=0;c<e;c++)s[c]=Math.random()*2-1;this._noiseBuf=n,this._master=t.createGain(),this._master.gain.value=this._volumeToGain(this._volume),this._limiter=t.createDynamicsCompressor(),this._limiter.threshold.value=-8,this._limiter.knee.value=6,this._limiter.ratio.value=12,this._limiter.attack.value=.003,this._limiter.release.value=.25,this._analyser=t.createAnalyser(),this._analyser.fftSize=2048,this._analyser.smoothingTimeConstant=.55,this._dryBus=t.createGain(),this._dryBus.gain.value=1,this._dryBus.connect(this._master),this._master.connect(this._limiter),this._limiter.connect(this._analyser),this._analyser.connect(t.destination),this._reverb=t.createConvolver(),this._reverb.buffer=this._makeImpulse(t,2.8),this._reverbReturn=t.createGain(),this._reverbReturn.gain.value=.55,this._reverb.connect(this._reverbReturn),this._reverbReturn.connect(this._dryBus),this._musicBus=t.createGain(),this._musicFilter=t.createBiquadFilter(),this._musicFilter.type="lowpass",this._musicFilter.frequency.value=3200+2200*this._intensity,this._musicFilter.Q.value=.35,this._musicFade=t.createGain(),this._musicFade.gain.value=0,this._musicSend=t.createGain(),this._musicSend.gain.value=.26,this._musicBus.connect(this._musicFilter),this._musicFilter.connect(this._musicFade),this._musicFade.connect(this._dryBus),this._musicFade.connect(this._musicSend),this._musicSend.connect(this._reverb),this._sfxBus=t.createGain(),this._sfxFade=t.createGain(),this._sfxFade.gain.value=this._sfxWanted?.85:0,this._sfxSend=t.createGain(),this._sfxSend.gain.value=.3,this._sfxBus.connect(this._sfxFade),this._sfxFade.connect(this._dryBus),this._sfxFade.connect(this._sfxSend),this._sfxSend.connect(this._reverb),this._shimmerLevel=t.createGain(),this._shimmerLevel.gain.value=.014*this._intensity;let r=t.createGain();r.gain.value=.82;let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=5200,this._shimmerLevel.connect(r),r.connect(a),a.connect(this._musicBus);for(let[c,h]of[[1046.5,"sine"],[1568,"sine"]]){let f=t.createOscillator();f.type=h,f.frequency.value=c;let u=t.createGain();u.gain.value=.42,f.connect(u),u.connect(this._shimmerLevel),f.start(),this._persistentOscs.push(f);let d=t.createOscillator();d.type="sine",d.frequency.value=$i(.12,.2);let p=t.createGain();p.gain.value=2.2,d.connect(p),p.connect(f.detune),d.start(),this._persistentOscs.push(d)}let o=t.createOscillator();o.type="sine",o.frequency.value=.09;let l=t.createGain();l.gain.value=.18,o.connect(l),l.connect(r.gain),o.start(),this._persistentOscs.push(o)}_makeImpulse(t,e){let n=t.sampleRate,s=Math.max(1,Math.floor(n*e)),r=t.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<s;l++){let c=l/s,h=c<.01?c/.01:1;o[l]=(Math.random()*2-1)*Math.pow(1-c,2.6)*h}}return r}async unlock(){if(this._ctx){try{await this._ctx.resume()}catch(t){console.info("[ChristmasAudio] unlock 失败（可能缺少用户手势）：",t);return}this._musicWanted&&!this._musicOn&&this._startMusic()}}dispose(){this._stopScheduler(),clearTimeout(this._stopTimer),this._stopTimer=null,this._ready=!1,this._musicOn=!1;for(let e of this._persistentOscs){try{e.stop()}catch{}try{e.disconnect()}catch{}}this._persistentOscs=[],this._teardownGraph();let t=this._ctx;if(this._ctx=null,t&&t.state!=="closed")try{let e=t.close();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}_teardownGraph(){let t=[this._shimmerLevel,this._sfxSend,this._sfxFade,this._sfxBus,this._musicSend,this._musicFade,this._musicFilter,this._musicBus,this._reverbReturn,this._reverb,this._analyser,this._limiter,this._master,this._dryBus];for(let e of t)if(e)try{e.disconnect()}catch{}this._master=null,this._limiter=null,this._analyser=null,this._dryBus=null,this._musicBus=null,this._musicFilter=null,this._musicFade=null,this._musicSend=null,this._sfxBus=null,this._sfxFade=null,this._sfxSend=null,this._reverb=null,this._reverbReturn=null,this._shimmerLevel=null,this._noiseBuf=null}setMusicEnabled(t){this._musicWanted=!!t,this._ready&&(this._musicWanted?this._startMusic():this._stopMusic())}setSfxEnabled(t){if(this._sfxWanted=!!t,!this._ready||!this._sfxFade)return;let e=this._ctx.currentTime;this._sfxFade.gain.setTargetAtTime(this._sfxWanted?.85:0,e,.12)}setVolume(t){if(this._volume=mc(t),!this._ready||!this._master)return;let e=this._ctx.currentTime;this._master.gain.setTargetAtTime(this._volumeToGain(this._volume),e,.08)}setGestureIntensity(t){let e=mc(t);if(Math.abs(e-this._intensity)<.01||(this._intensity=e,!this._ready))return;let n=this._ctx.currentTime;this._musicFilter.frequency.setTargetAtTime(3200+2200*e,n,.25),this._shimmerLevel.gain.setTargetAtTime(.014*e,n,.3)}_volumeToGain(t){return .85*Math.pow(t,1.35)}_startMusic(){if(!this._ctx||this._musicOn)return;this._stopTimer&&(clearTimeout(this._stopTimer),this._stopTimer=null);let t=this._ctx;this._musicOn=!0,this._stopScheduler(),this._loopAnchor=t.currentTime+.15,this._loopCount=0,this._evtIndex=0,this._lastTick=t.currentTime,this._sparkleAt=t.currentTime+2,this._tick(),this._schedTimer=setInterval(()=>this._tick(),25);let e=t.currentTime,n=this._musicFade.gain;this._holdParam(n,e),n.linearRampToValueAtTime(.9,e+1.4)}_stopMusic(){if(!this._ctx||!this._musicOn)return;this._musicOn=!1;let t=this._ctx.currentTime,e=this._musicFade.gain;this._holdParam(e,t),e.linearRampToValueAtTime(0,t+1.1),this._stopTimer&&clearTimeout(this._stopTimer),this._stopTimer=setTimeout(()=>{this._stopTimer=null,this._stopScheduler()},1200)}_stopScheduler(){this._schedTimer&&(clearInterval(this._schedTimer),this._schedTimer=null)}_holdParam(t,e){if(typeof t.cancelAndHoldAtTime=="function")t.cancelAndHoldAtTime(e);else{let n=t.value;t.cancelScheduledValues(e),t.setValueAtTime(n,e)}}_tick(){if(!this._musicOn||!this._ctx)return;let e=this._ctx.currentTime;e-this._lastTick>.5&&this._resync(e),this._lastTick=e;let n=e+.22,s=this._events,r=0;for(;r++<600;){this._evtIndex>=s.length&&(this._evtIndex=0,this._loopCount++);let a=s[this._evtIndex],o=this._loopAnchor+this._loopCount*this._loopDur+a.t*.6;if(o>n)break;this._evtIndex++,!(o<e-.05)&&this._renderEvent(a,o)}if(this._intensity>.45&&e>=this._sparkleAt){this._sparkleAt=e+$i(1.4,3.4)/(.6+this._intensity);let a=[84,86,88,91,93,96];this._musicBox(e+.05,ky(a),.14+this._intensity*.12,{decayScale:.6})}}_resync(t){let e=t-this._loopAnchor;if(e<0)return;let n=Math.floor(e/this._loopDur),s=e-n*this._loopDur;this._loopCount=n;let r=this._events.findIndex(a=>a.t*.6>s+.01);r<0&&(r=this._events.length),this._evtIndex=r}_renderEvent(t,e){switch(t.type){case"mel":this._musicBox(e,t.midi,t.vel,{decayScale:p0(t.dur*.55+.5,.75,1.25)});break;case"pad":this._pad(e,t.chord);break;case"bass":this._bass(e,t.midi);break;case"bell":this._sleighBell(e,t.vel);break;default:break}}_musicBox(t,e,n=1,s={}){let r=this._ctx;if(!r)return;let{decayScale:a=1,bus:o=this._musicBus,send:l=this._musicSend,pan:c=$i(-.28,.28)}=s,h=m0(e),f=.16*mc(n),u=p0(1.7-(e-60)*.018,.5,1.8)*a,d=r.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(Math.max(2e-4,f),t+.006),d.gain.exponentialRampToValueAtTime(Math.max(1e-4,f*.22),t+u*.45),d.gain.exponentialRampToValueAtTime(1e-4,t+u);let p=r.createBiquadFilter();p.type="lowpass",p.frequency.value=p0(h*9+1500,1500,9e3),p.Q.value=.3;let v=r.createStereoPanner();v.pan.value=c,d.connect(p),p.connect(v),v.connect(o),v.connect(l);let m=r.createOscillator();m.type="triangle",m.frequency.value=h;let g=r.createOscillator();g.type="sine",g.frequency.value=Math.min(h*2.01,14e3);let b=r.createGain();b.gain.value=.16,g.connect(b),b.connect(d),m.connect(d),m.start(t),g.start(t);let E=t+u+.08;m.stop(E),g.stop(E)}_pad(t,e){let n=this._ctx,s=zy[e];if(!n||!s)return;let r=4*.6,a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.06,t+.55),a.gain.setValueAtTime(.06,t+r-.5),a.gain.linearRampToValueAtTime(1e-4,t+r+.9);let o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=1400,o.Q.value=.3,a.connect(o),o.connect(this._musicBus),o.connect(this._musicSend);let l=t+r+1;for(let c of s.notes){let h=m0(c);for(let f of[-5,5]){let u=n.createOscillator();u.type="triangle",u.frequency.value=h,u.detune.value=f;let d=n.createGain();d.gain.value=.5,u.connect(d),d.connect(a),u.start(t),u.stop(l)}}}_bass(t,e){let n=this._ctx;if(!n)return;let s=4*.6,r=m0(e),a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.1,t+.35),a.gain.setValueAtTime(.1,t+s-.5),a.gain.linearRampToValueAtTime(1e-4,t+s+.9);let o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=320,o.Q.value=.5,a.connect(o),o.connect(this._musicBus);let l=n.createOscillator();l.type="sine",l.frequency.value=r;let c=n.createOscillator();c.type="sine",c.frequency.value=r*2;let h=n.createGain();h.gain.value=.14,c.connect(h),h.connect(a),l.connect(a);let f=t+s+1;l.start(t),c.start(t),l.stop(f),c.stop(f)}_sleighBell(t,e){let n=this._ctx;if(!n||!this._noiseBuf)return;let s=n.createBufferSource();s.buffer=this._noiseBuf;let r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=$i(5200,8200),r.Q.value=$i(.7,1.4);let a=n.createBiquadFilter();a.type="highpass",a.frequency.value=2200;let o=n.createGain(),l=.028*mc(e);o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(Math.max(2e-4,l),t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+$i(.07,.13));let c=n.createStereoPanner();c.pan.value=$i(-.45,.45),s.connect(r),r.connect(a),a.connect(o),o.connect(c),c.connect(this._musicBus),c.connect(this._musicSend);let h=t+$i(-.005,.005);s.start(h,$i(0,1.6)),s.stop(h+.2)}_canSfx(){return this._ready&&this._sfxWanted&&!!this._ctx}_noiseSource(){let t=this._ctx.createBufferSource();return t.buffer=this._noiseBuf,t}playWhoosh(){if(!this._canSfx())return;let t=this._ctx,e=t.currentTime+.02,n=this._noiseSource(),s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.1,s.frequency.setValueAtTime(260,e),s.frequency.exponentialRampToValueAtTime(5200,e+.7),s.frequency.exponentialRampToValueAtTime(700,e+1.25);let r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.42,e+.18),r.gain.exponentialRampToValueAtTime(1e-4,e+1.3),n.connect(s),s.connect(r),r.connect(this._sfxBus),r.connect(this._sfxSend);let a=t.createOscillator();a.type="sine",a.frequency.setValueAtTime(120,e),a.frequency.exponentialRampToValueAtTime(38,e+.7);let o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.34,e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+.95),a.connect(o),o.connect(this._sfxBus),n.start(e,$i(0,.5)),n.stop(e+1.35),a.start(e),a.stop(e+1)}playReform(){if(!this._canSfx())return;let t=this._ctx,e=t.currentTime+.02,n=this._noiseSource(),s=t.createBiquadFilter();s.type="highpass",s.frequency.value=2400;let r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.26,e+.58),r.gain.exponentialRampToValueAtTime(1e-4,e+.74),n.connect(s),s.connect(r),r.connect(this._sfxBus),r.connect(this._sfxSend),[72,76,79,84,88,91].forEach((c,h)=>{this._musicBox(e+h*.055,c,.42,{decayScale:.55,bus:this._sfxBus,send:this._sfxSend,pan:$i(-.2,.2)})});let o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(90,e+.55),o.frequency.exponentialRampToValueAtTime(42,e+1.05);let l=t.createGain();l.gain.setValueAtTime(1e-4,e+.55),l.gain.linearRampToValueAtTime(.2,e+.58),l.gain.exponentialRampToValueAtTime(1e-4,e+1.2),o.connect(l),l.connect(this._sfxBus),n.start(e,$i(0,.8)),n.stop(e+.85),o.start(e+.55),o.stop(e+1.25)}playGrab(){if(!this._canSfx())return;let t=this._ctx.currentTime+.02;this._musicBox(t,62,.5,{decayScale:.5,bus:this._sfxBus,send:this._sfxSend,pan:-.08}),this._musicBox(t+.012,67,.3,{decayScale:.45,bus:this._sfxBus,send:this._sfxSend,pan:.12})}playRelease(){if(!this._canSfx())return;let e=this._ctx.currentTime+.02,n=[84,86,88,91,93,96,98],s=4+(Math.random()*3|0),r=e;for(let a=0;a<s;a++)this._musicBox(r,ky(n),.22+Math.random()*.12,{decayScale:.35,bus:this._sfxBus,send:this._sfxSend,pan:$i(-.55,.55)}),r+=$i(.035,.075)}playClick(){if(!this._canSfx())return;let t=this._ctx,e=t.currentTime+.01;for(let[n,s,r]of[[1e3,.1,.055],[1500,.035,.04]]){let a=t.createOscillator();a.type="triangle",a.frequency.value=n;let o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(s,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+r),a.connect(o),o.connect(this._sfxBus),a.start(e),a.stop(e+r+.02)}}playChime(){if(!this._canSfx())return;let e=this._ctx.currentTime+.02;this._musicBox(e,88,.38,{decayScale:.8,bus:this._sfxBus,send:this._sfxSend,pan:-.15}),this._musicBox(e+.07,91,.3,{decayScale:.8,bus:this._sfxBus,send:this._sfxSend,pan:.15})}};var ps=new URLSearchParams(location.search),TA=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];ps.has("lite")&&(_e.tree.particles=Math.round(_e.tree.particles*.42),_e.tree.garland=Math.round(_e.tree.garland*.5),_e.tree.ornaments=Math.round(_e.tree.ornaments*.5));var Sr={greeting:_e.greeting.text,sub:_e.greeting.sub,music:!0,volume:.72,sensitivity:1,photoSize:1,snow:1,autoRotate:!1,mood:0,preview:!1},Gy=/悦悦|替我记(得|著)|一起走过/;function AA(){try{let i=localStorage.getItem(_e.storageKey);if(!i)return{...Sr};let t=JSON.parse(i),e=t.greeting||Sr.greeting,n=t.sub??Sr.sub;return Gy.test(e)&&(e=Sr.greeting),Gy.test(n)&&(n=Sr.sub),{...Sr,...t,greeting:e,sub:n,mood:ie(Number(t.mood)||0,0,Cn.length-1)}}catch{return{...Sr}}}var g0=class{constructor(){this.canvas=document.getElementById("scene"),this.settings=AA(),this.mode="pointer",this.manualGalaxy=!1,this.gestureGalaxy=0,this.audioReady=!1,this.mouseDown=!1,this.mouse={x:window.innerWidth/2,y:window.innerHeight/2,active:!1},this._handWorld={x:0,y:0,z:0},this._t=0,this._statusTimer=0,this.started=!1,this.gestureOpen=!1,this.gestureSwitchAt=0,this._lastPinchTapAt=0,this._replaceId=null,this.isFileMode=location.protocol==="file:"&&!window.__AURORA_MP_EMBEDDED__}async init(){this.ui=new zd,this.rig=new Ru(this.canvas),this.rig.resize(),this.rig.onContextLost=()=>this._onContextLost(),this.tree=new Cu(this.rig),this.audio=new Gd({volume:this.settings.volume}),this.cloud=new Iu({rig:this.rig,container:document.getElementById("photoCloud"),onGrab:n=>this._onGrab(n),onRelease:n=>this._onRelease(n),onTap:n=>this._onTap(n)}),this.frames=new Nu(this.rig),this.tracker=new kd({video:document.getElementById("webcam"),wasmBase:_e.hand.wasmBase,model:_e.hand.model,onStatus:n=>this._onTrackerStatus(n)}),this._wireUI(),this.ui.applySettings(this.settings),this.rig.setMood(this.settings.mood,!0),this.rig.setAutoRotate(this.settings.autoRotate),this.rig.setSnowDensity(this._snowFraction(this.settings.snow)),this.cloud.setPhotoScale(this.settings.photoSize),this.ui.setMood(this.settings.mood),this._setStatus("pointer","手势未开启"),this.ui.setHint("拖动画面转一圈 · 按住画面整场绽放","滚轮缩放 · 轻点照片放大 · 空格键散作星河"),this.isFileMode&&(this._setStatus("pointer","本地文件 · 鼠标模式"),this.ui.setHint("双击打开的本地页面：拖拽照片即可","想用手势：用线上网址打开（摄像头需要 https）"),document.body.classList.add("file-mode")),this.settings.music||this.ui.setMusicPlaying(!1),this.ui.setLoading(.18,"正在取出照片…"),await this._nextFrame();let t=await this.cloud.load();if(this.ui.applyEnvironment(this.cloud.uploadedCards().length,this.cloud.photos.filter(n=>n.slot).length),this.ui.setLoading(.82,"正在挂上照片…"),await this._nextFrame(),matchMedia("(pointer: coarse)").matches&&this.ui.setHint("轻点照片放大看 · 双指可缩放画面","也可以点右下角「散作星河」"),this.cloud.update(1/60,0),await this._nextFrame(),this.ui.hideLoading(),this._warmupGestureModel(),window.addEventListener("resize",()=>this.rig.resize()),this.drag={active:!1,sx:0,sy:0,lx:0,ly:0,moved:0,hold:!1,timer:0},this.pointers=new Map,this.pinchDist=0,this.holdBloom=!1,this.canvas.addEventListener("pointerdown",n=>this._onCanvasPointerDown(n)),window.addEventListener("pointermove",n=>this._onPointerMove(n)),window.addEventListener("pointerup",n=>this._onPointerUp(n)),window.addEventListener("pointercancel",n=>this._onPointerUp(n)),this.canvas.addEventListener("wheel",n=>this._onWheel(n),{passive:!1}),window.__xmas=this,ps.get("debug")==="1"&&console.info("[xmas] photos:",t,"mode:",this.mode),this._loop(),requestAnimationFrame(()=>this.rig.resize()),window.__xmasApp=this,window.__pendingStart){let n=window.__pendingStart;window.__pendingStart=null,this.start(n).catch(s=>console.warn("[xmas] pending start 失败",s))}if(ps.get("autostart")==="1"){let n=ps.get("mode")==="gesture";this.start(n?"gesture":"pointer").catch(s=>console.warn("[xmas] autostart 失败",s))}(ps.get("mode")==="galaxy"||ps.get("open")==="1")&&(this.manualGalaxy=!0,this.ui.setGalaxy(!0),this.rig.setGalaxy(1)),ps.get("mood")!==null&&this._setMood(Number(ps.get("mood"))||0,!0),ps.get("ui")==="0"&&this.ui.setUIHidden(!0),ps.get("photos")==="0"&&(document.getElementById("photoCloud").style.display="none")}_nextFrame(){return new Promise(t=>requestAnimationFrame(()=>t()))}_wireUI(){let t=this.ui;t.on("start",n=>this.start(n)),t.on("toggleGalaxy",()=>this.toggleGalaxy()),t.on("toggleMusic",()=>this.toggleMusic()),t.on("cycleMood",()=>this._setMood((this.settings.mood+1)%Cn.length)),t.on("setMood",n=>this._setMood(n)),t.on("settings",n=>this._patchSettings(n)),t.on("upload",n=>this._onUpload(n)),t.on("resetPhotos",()=>{this.cloud.resetPositions(),t.toast("照片都回到原来的位置了")}),t.on("restartCamera",()=>this._restartCamera()),t.on("openMyPhotos",()=>{this.ui.renderMyPhotos(this.cloud.listPhotos()),this.ui.openMyPhotos()}),t.on("photoDelete",async({id:n})=>{let s=await this.cloud.removePhoto(n);this.ui.renderMyPhotos(this.cloud.listPhotos()),this.ui.toast(s?"照片已删除 · 相框空出来了":"这张照片已经不在了")}),t.on("photoReplace",({id:n})=>{this._replaceId=n;let s=document.getElementById("fileInput");s&&(s.value="",s.click())}),t.on("photoCaption",({id:n,caption:s})=>{this.cloud.setCaption(n,s),this.ui.toast("说明已保存")});let e=document.getElementById("camDockToggle");e&&e.addEventListener("click",()=>{let n=document.body.classList.toggle("cam-collapsed");e.textContent=n?"+":"–",e.setAttribute("aria-label",n?"展开摄像头预览":"收起摄像头预览")})}_updateCamDock(){let t=document.getElementById("camDockCanvas");if(!t)return;let e=performance.now();if(this._camDrawnAt&&e-this._camDrawnAt<80)return;this._camDrawnAt=e;let n=this.handState,s=document.getElementById("camDockStatus");if(s&&this._statusText){let u=this._gestureLabel(n),d=u&&!this._statusText.includes(u)?`${u} · ${this._statusText}`:this._statusText;s.textContent!==d&&(s.textContent=d)}let r=t.getContext("2d");if(!r)return;let a=t.width,o=t.height;r.clearRect(0,0,a,o);let l=this.tracker?.video;if(!l||l.readyState<2||!l.videoWidth)return;r.drawImage(l,0,0,a,o);let c=this.tracker?.landmarks;if(!c||!n||(n.present||0)<.3)return;let h=u=>u.x*a,f=u=>u.y*o;r.save(),r.lineWidth=1.4,r.lineCap="round",r.strokeStyle="rgba(255, 214, 150, 0.7)",r.shadowColor="rgba(255, 198, 110, 0.9)",r.shadowBlur=3;for(let[u,d]of TA)r.beginPath(),r.moveTo(h(c[u]),f(c[u])),r.lineTo(h(c[d]),f(c[d])),r.stroke();r.shadowBlur=0;for(let u=0;u<c.length;u++){let d=c[u],p=u===4||u===8||u===12||u===16||u===20,v=!!n.pinch&&(u===4||u===8);r.beginPath(),r.arc(h(d),f(d),v?3.6:p?2.6:1.8,0,Math.PI*2),v?(r.fillStyle="rgba(255, 244, 214, 1)",r.shadowColor="rgba(255, 226, 160, 1)",r.shadowBlur=6):(r.fillStyle=p?"rgba(255, 224, 164, 0.95)":"rgba(186, 224, 255, 0.9)",r.shadowBlur=0),r.fill()}r.restore()}_gestureLabel(t){return!t||!t.active||(t.present||0)<.3?"":t.pinch?this.cloud?.grabbed?"捏住拖动":"捏合":t.fist?"握拳":(t.openPalm||0)>.6?"张开":"追踪"}_patchSettings(t){this.settings={...this.settings,...t};try{localStorage.setItem(_e.storageKey,JSON.stringify(this.settings))}catch{}(t.greeting!==void 0||t.sub!==void 0)&&(this.settings.greeting=this.settings.greeting||Sr.greeting,this.ui.setGreeting(this.settings.greeting,this.settings.sub)),t.volume!==void 0&&this.audio?.setVolume?.(this.settings.volume),t.music!==void 0&&this._applyMusic(),t.preview!==void 0&&document.getElementById("previewBox")?.classList.toggle("on",RA(t.preview)),t.sensitivity!==void 0&&this.tracker?.setSensitivity?.(this.settings.sensitivity),t.photoSize!==void 0&&this.cloud?.setPhotoScale?.(this.settings.photoSize),t.snow!==void 0&&this.rig?.setSnowDensity?.(this._snowFraction(this.settings.snow)),t.autoRotate!==void 0&&this.rig?.setAutoRotate?.(this.settings.autoRotate),t.mood!==void 0&&this._setMood(t.mood)}_snowFraction(t){let e=Number(t);return Number.isFinite(e)?e<=.4?.26:e>=1.4?1:.74:.72}_setMood(t,e=!1){let n=ie(Math.round(t),0,Cn.length-1);this.settings.mood=n,this.rig.setMood(n,e),this.ui.setMood(n),this.ui.setHint(null,Cn[n].hint);try{localStorage.setItem(_e.storageKey,JSON.stringify(this.settings))}catch{}}_withTimeout(t,e){return new Promise(n=>{let s=!1,r=()=>{s||(s=!0,n())};Promise.resolve(t).then(r,r),setTimeout(r,e)})}async _initAudio(){try{await this._withTimeout(this.audio.init(),6e3),this.audio.setVolume?.(this.settings.volume),this.audio.setSfxEnabled?.(!0),this.audioReady=!0}catch(t){console.warn("[audio] 初始化失败",t)}}async _applyMusic(){if(!this.audioReady)return;let t=!!this.settings.music;try{t?(await this._withTimeout(this.audio.unlock?.(),2500),this.audio.setMusicEnabled?.(!0),this.ui.setMusicPlaying(!0)):(this.audio.setMusicEnabled?.(!1),this.ui.setMusicPlaying(!1))}catch(e){console.warn("[audio] 播放失败",e)}}async toggleMusic(){this.audioReady||await this._initAudio(),this.settings.music=!this.settings.music,this.settings={...this.settings},this.ui.applySettings(this.settings),await this._applyMusic();try{localStorage.setItem(_e.storageKey,JSON.stringify(this.settings))}catch{}this.ui.toast(this.settings.music?"音乐已开启 · 雪夜八音盒":"音乐已暂停")}async start(t){this.started||(this.started=!0,t==="gesture"&&this.isFileMode&&(t="pointer",this.ui.toast("双击打开的本地页面调不到摄像头：已切到鼠标模式。想用手势请用线上网址打开。",4600)),this.ui.hideStart(),await this._initAudio(),this.tree.burst(.9),t==="gesture"?(this._setMode("gesture"),this.ui.toast(f0()?"手势已就绪 · 把手掌放到镜头前":"手势模型还在下载 · 进度在右下角，先用鼠标也能玩",3600),this._applyMusic().catch(()=>{}),await this.tracker.start()||(this._setMode("pointer"),this.ui.toast("手势没启动成功，先用鼠标 / 触摸玩吧"))):(this._setMode("pointer"),this.ui.toast("轻点照片可以把它拾起来",1800),await this._applyMusic()),this.ui.setLoading(1))}_warmupGestureModel(){if(window.__AURORA_MP_EMBEDDED__)return;Bd(e=>this.ui.setModelStatus(e));let t=navigator.connection||{};t.saveData||typeof t.downlink=="number"&&t.downlink>0&&t.downlink<.4||setTimeout(()=>{this.started||f0()||Ny().catch(()=>{})},1200)}_setMode(t){this.mode=t,document.body.classList.toggle("mode-gesture",t==="gesture"),t==="gesture"?(this.cloud.setSource("hand"),this._setStatus("camera","正在唤醒手势…"),this.ui.setHint("张开手掌 · 圣诞树打开，照片飞出来","握拳收拢 · 捏住照片拖动 · 捏一下放大")):(this.cloud.setSource("mouse"),this._setStatus("pointer","鼠标 / 触摸"),this.ui.setHint("拖动旋转 · 滚轮缩放 · 按住绽放","轻点照片放大 · 空格键散作星河"),this.ui.hideCursor())}_setStatus(t,e){Date.now()<(this._statusLockUntil||0)||this._statusState===t&&this._statusText===e||(this._statusState=t,this._statusText=e,this.ui.setStatus(t,e))}_onTrackerStatus(t){t.state==="loading"?this._setStatus("camera",t.text||"正在唤醒手势…"):t.state==="ready"?(this._setStatus("camera","手势待识别"),this.ui.toast("手势就绪 · 把手掌放到摄像头前试试",2600),this.tree.burst(.6)):t.state==="error"&&(this._setStatus("pointer",t.text||"手势不可用"),this.ui.toast(t.text||"手势不可用，已切换到鼠标模式",3200))}async _restartCamera(){this.tracker.stop(),this.cloud.releaseAll(),this.ui.closeSettings(),this._setMode("gesture"),await this.tracker.start()||this._setMode("pointer")}toggleGalaxy(){this.manualGalaxy=!this.manualGalaxy,this.ui.setGalaxy(this.manualGalaxy),this.tree.burst(this.manualGalaxy?.75:.5),this.audio?.playWhoosh?.({strength:this.manualGalaxy?1:.6}),this.ui.ripple(this.rig.width/2,this.rig.height/2,"rgba(255,214,140,0.6)"),this.manualGalaxy&&this.ui.toast("圣诞树散作星河了 · 再按一次让它回来",1800)}_onGrab(t){this.audio?.playGrab?.(),this.tree.burst(.35),this.ui.ripple(t.sx+t.off.x,t.sy+t.off.y,"rgba(255,226,170,0.8)");let e=this.mode==="gesture"?"camera":"pointer";this._setStatus(e,`拾起了 · ${t.photo.place||"照片"}`),this._statusLockUntil=Date.now()+1600}_onRelease(t){this.audio?.playRelease?.(),this._statusLockUntil=0,this._setStatus(this.mode==="gesture"?"camera":"pointer",this.mode==="gesture"?"手势待识别":"鼠标 / 触摸")}_onTap(t){if(t?.slot){this.ui.toast("先挑一张照片，放进这只空相框",2200),this._openPicker();return}this.audio?.playChime?.(),this.tree.burst(.28),this.ui.openPhoto(t)}_openPicker(){this._replaceId=null;let t=document.getElementById("fileInput");t&&(t.value="",t.click())}_onPinchTap(t){if(!t)return;let e=t.x*this.rig.width,n=t.y*this.rig.height,s=this.cloud.pickAt(e,n);if(s){if(s.photo?.slot){this.ui.toast("捏住这张空相框，或用鼠标点它放进照片");return}this.ui.ripple(e,n,"rgba(255, 226, 170, 0.9)"),this.audio?.playChime?.(),this.tree.burst(.35),this.ui.openPhoto(s.photo)}}_onCanvasPointerDown(t){if(t.target.closest?.(".photo-card"))return;if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.mouseDown=!0,this.pointers.size===2){clearTimeout(this.drag.timer),this._endHoldBloom();let[n,s]=[...this.pointers.values()];this.pinchDist=Math.hypot(n.x-s.x,n.y-s.y),this.drag.active=!1;return}if(this.pointers.size>2)return;let e=this.drag;e.active=!0,e.sx=e.lx=t.clientX,e.sy=e.ly=t.clientY,e.moved=0,e.hold=!1,this.rig.beginOrbit(),this.ui.ripple(t.clientX,t.clientY),this.audio?.playWhoosh?.({strength:.22}),clearTimeout(e.timer),e.timer=setTimeout(()=>{!e.active||e.moved>9||(e.hold=!0,this._startHoldBloom())},240)}_onPointerMove(t){this.mouse.x=t.clientX,this.mouse.y=t.clientY,this.mouse.active=!0;let e=t.clientX/this.rig.width*2-1,n=-(t.clientY/this.rig.height*2-1);if(this.rig.setPointer(e,n),this.pointers.has(t.pointerId)&&this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===2){let[o,l]=[...this.pointers.values()],c=Math.hypot(o.x-l.x,o.y-l.y);this.pinchDist>0&&this.rig.addZoom((this.pinchDist-c)*.0035),this.pinchDist=c;return}let s=this.drag;if(!s.active)return;let r=t.clientX-s.lx,a=t.clientY-s.ly;s.lx=t.clientX,s.ly=t.clientY,s.moved+=Math.abs(r)+Math.abs(a),s.moved>9&&(clearTimeout(s.timer),this.holdBloom&&this._endHoldBloom(),this.rig.beginOrbit(),this.rig.setOrbitDelta(r*.0042,-a*.0024))}_onPointerUp(t){if(this.pointers.delete(t.pointerId),this.pointers.size>0)return;this.mouseDown=!1;let e=this.drag;clearTimeout(e.timer),e.active&&e.moved<=9&&!this.holdBloom&&(this.tree.burst(.22),this.audio?.playClick?.()),this.holdBloom&&this._endHoldBloom(),e.active&&this.rig.endOrbit(),e.active=!1,e.hold=!1,this.pinchDist=0}_onWheel(t){t.preventDefault(),this.rig.addZoom(ie(-t.deltaY*8e-4,-.1,.1))}_startHoldBloom(){if(this.holdBloom)return;this.holdBloom=!0,this.rig.galaxySmooth=Math.max(this.rig.galaxySmooth,.22),this._focusIndex=((this._focusIndex||0)+1)%8;let t=this.cloud.cards.filter(e=>e.photo.featured);this.cloud.setFocus(t[this._focusIndex%Math.max(1,t.length)]||null),this.tree.burst(1),this.audio?.playWhoosh?.({strength:.9}),this.ui.ripple(this.drag.sx,this.drag.sy),this._setStatus(this.mode==="gesture"?"camera":"pointer","拾起这片星河…"),this._statusLockUntil=Date.now()+3e3}_endHoldBloom(){this.holdBloom&&(this.holdBloom=!1,this.cloud.setFocus(null),this.tree.burst(.55),this.audio?.playReform?.(),this._statusLockUntil=0,this._setStatus(this.mode==="gesture"?"camera":"pointer",this.mode==="gesture"?"手势待识别":"鼠标 / 触摸"))}async _onUpload(t){let e=this._replaceId;if(this._replaceId=null,e){let s=t&&t[0];if(!s)return;this.ui.toast("正在替换照片…",1200);let r=await this.cloud.replacePhoto(e,s);this.ui.renderMyPhotos(this.cloud.listPhotos()),this.ui.toast(r?"照片已替换":"这张图读不了，换一张试试");return}this.ui.toast("正在加入照片…",1200);let n=await this.cloud.appendPhotos(t);if(n>0){let s=this.cloud.cards.filter(r=>r.slot&&!r.filled).length;this.ui.toast(s>0?`已放进 ${n} 张照片 · 还有 ${s} 只空相框`:`已加入 ${n} 张照片 · 再按空格看看它们`),this.manualGalaxy=!0,this.ui.setGalaxy(!0),this.ui.renderMyPhotos(this.cloud.listPhotos())}else this.ui.toast("这些文件没能读取，换几张试试？")}_screenToWorld(t,e,n,s){let r=t/Math.max(1,this.rig.width)*2-1,a=-(e/Math.max(1,this.rig.height)*2-1),o=2*n*Math.tan(this.rig.camera.fov*Math.PI/360),l=o*this.rig.camera.aspect;return s.x=this.rig.camera.position.x+r*l/2,s.y=this.rig.camera.position.y+a*o/2,s.z=this.rig.camera.position.z-n,s}_loop(){this._stop=X_(t=>{this._t+=t;let e=this._t,n=0,s=0;if(this.mode==="gesture"&&this.tracker){let l=this.tracker.update(t,this.rig.width,this.rig.height);this.handState=l;let c=performance.now();if(l.active){let h=this.tracker.getWorldPosition(this.rig,this._handWorld),f=ie(l.proximity||0);if(n=ie(l.present*(.55+.45*f)*(.75+l.pinch*.85)),this.tree.setHand(h,n),this.cloud.setPointer(l.x*this.rig.width,l.y*this.rig.height,l.pinch,!0),this.ui.updateCursor(l.x,l.y,{visible:!0,pinch:l.pinch,grab:!!this.cloud.grabbed}),l.fist&&this.gestureOpen&&c-this.gestureSwitchAt>650?(this.gestureOpen=!1,this.gestureSwitchAt=c,this.tree.burst(.45),this.ui.toast("握拳 · 收拢星河",1600),this.audio?.playWhoosh?.({strength:.6})):(l.openPalm||0)>.86&&!this.gestureOpen&&c-this.gestureSwitchAt>650&&(this.gestureOpen=!0,this.gestureSwitchAt=c,this.tree.burst(.85),this.ui.toast("张开手掌 · 星河绽放",1600),this.audio?.playWhoosh?.({strength:1})),l.pinchTap&&c-this._lastPinchTapAt>550&&(this._lastPinchTapAt=c,this._onPinchTap(l.pinchTap)),s=this.gestureOpen?1:0,l.present>.5&&c>(this._statusLockUntil||0)){let u=l.pinch?this.cloud.grabbed?"捏住照片 · 拖动摆好位置":"捏合中 · 捏住照片可以拖动":l.fist?"握拳 · 收拢星河":(l.openPalm||0)>.5?"张开手掌 · 星河绽放":this.gestureOpen?"捏住照片拖动 · 轻捏一下放大":"张开手掌 · 让圣诞树打开";this._setStatus("camera",u)}}else n=0,this.tree.setHand(null,0),this.cloud.setPointer(-9999,-9999,!1,!1),this.ui.hideCursor(),!this.cloud.grabbed&&this.tracker.running&&this.tracker.landmarker&&this._setStatus("camera",this.gestureOpen?"星河已展开 · 握拳收拢":"张开手掌 · 让圣诞树打开");this.gestureGalaxy=s}else{if(this.mouse.active){let l=this.mouseDown?.55:.16,c=this._screenToWorld(this.mouse.x,this.mouse.y,8.2,this._handWorld);this.tree.setHand(c,l),n=l}this.gestureGalaxy=0}this.mode==="gesture"&&this._updateCamDock();let r=this.holdBloom?1:0,a=this.mode==="gesture"?Math.max(this.manualGalaxy?1:0,this.gestureGalaxy,r):Math.max(this.manualGalaxy?1:0,r);this.rig.galaxy=a,this.rig.update(t,e),this.tree.update(t,e),this.cloud.setReveal(Ls(.08,.55,this.rig.galaxySmooth)),this.cloud.update(t,e),this.frames.sync(this.cloud.cards,t);let o=this._readAudioLevel(t);this.tree.setMusicLevel(o),this.rig.setMusicLevel?.(o),this.audioReady&&this.audio.setGestureIntensity?.(ie(n*.8+this.rig.galaxySmooth*.4)),this.rig.render(),this.frames.render()})}_readAudioLevel(t){let e=this.audio?.getAnalyser?.(),n=0;if(e&&this.audio.musicEnabled){(!this._freqData||this._freqData.length!==e.frequencyBinCount)&&(this._freqData=new Uint8Array(e.frequencyBinCount)),e.getByteFrequencyData(this._freqData);let s=Math.min(56,this._freqData.length),r=0;for(let a=0;a<s;a++)r+=this._freqData[a];n=ie(r/Math.max(1,s)/255*1.7,0,1)}return this._audioLevel=ke(this._audioLevel||0,n,7,t),this._audioLevel}_onContextLost(){try{let t=Number(sessionStorage.getItem("xmas-ctx-lost")||0),e=Date.now();if(sessionStorage.setItem("xmas-ctx-lost",String(e)),e-t<1e4){this.ui?.toast?.("画面没有恢复，请手动刷新本页（F5）");return}}catch{}this.ui?.toast?.("画面被系统回收了，正在自动恢复…"),setTimeout(()=>location.reload(),900)}dispose(){this._stop?.(),this.tracker?.stop(),this.audio?.dispose?.(),this.rig?.dispose?.()}};function RA(i){return i===!0||i==="true"||i===1}async function CA(){let i=new g0;try{await i.init()}catch(t){console.error("[xmas] 初始化失败",t);let e=String(t?.message||t||""),n=/webgl|context|gpu|THREE\.WebGLRenderer/i.test(e),s=document.getElementById("loadingTip");s&&(s.textContent=n?"这个浏览器 / 显卡暂时不支持 WebGL2：请用最新版 Chrome 或 Edge 打开，或换一台设备。":"出了一点小问题，刷新一次通常就好："+e);let r=document.getElementById("loadingBar");r&&(r.style.width="100%");return}window.__xmasApp=i}CA();})();
